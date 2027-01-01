import { NextRequest, NextResponse } from "next/server";
import tls from "node:tls";
import { resolveCname, resolveTxt } from "node:dns/promises";
import { incrementRateLimit } from "@/lib/server-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const USER_AGENT =
  "BonanzaLabs-SecurityCheck/1.0 (+https://www.bonanza-labs.com/tools/security-check)";

interface CheckOutcome {
  id: string;
  label: string;
  weight: number;
  points: number;
  detail: string;
  fix: string;
}

const BLOCKED_HOSTS = new Set(["localhost", "0.0.0.0", "127.0.0.1", "::1"]);

function normaliseUrl(raw: unknown): URL | null {
  if (typeof raw !== "string") return null;
  let value = raw.trim();
  if (!value) return null;
  if (!/^https?:\/\//i.test(value)) value = `https://${value}`;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return null;
  const host = url.hostname.toLowerCase();
  if (!host || BLOCKED_HOSTS.has(host) || host.endsWith(".local")) return null;
  if (/^\d+\.\d+\.\d+\.\d+$/.test(host)) {
    const [a, b] = host.split(".").map(Number);
    if (a === 10 || a === 127 || (a === 192 && b === 168) || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31)) {
      return null;
    }
  }
  return url;
}

async function txtRecords(name: string): Promise<string[]> {
  try {
    const rows = await resolveTxt(name);
    return rows.map((parts) => parts.join(""));
  } catch {
    return [];
  }
}

async function hasCname(name: string): Promise<boolean> {
  try {
    const rows = await resolveCname(name);
    return rows.length > 0;
  } catch {
    return false;
  }
}

function tlsOnce(host: string): Promise<{ protocol: string | null; daysLeft: number | null; authorized: boolean }> {
  return new Promise((resolve) => {
    let finished = false;
    const finish = (value: { protocol: string | null; daysLeft: number | null; authorized: boolean }) => {
      if (finished) return;
      finished = true;
      try {
        socket.destroy();
      } catch {
        // socket al gesloten
      }
      resolve(value);
    };
    const socket = tls.connect(
      { host, port: 443, servername: host, rejectUnauthorized: false, timeout: 6000, ALPNProtocols: ["http/1.1"] },
      () => {
        const cert = socket.getPeerCertificate();
        const validTo = cert?.valid_to ? Date.parse(cert.valid_to) : NaN;
        const daysLeft = Number.isFinite(validTo) ? Math.round((validTo - Date.now()) / 86_400_000) : null;
        finish({ protocol: socket.getProtocol() ?? null, daysLeft, authorized: socket.authorized !== false });
      },
    );
    socket.on("timeout", () => finish({ protocol: null, daysLeft: null, authorized: false }));
    socket.on("error", () => finish({ protocol: null, daysLeft: null, authorized: false }));
  });
}

async function tlsInfo(host: string): Promise<{ protocol: string | null; daysLeft: number | null; authorized: boolean }> {
  // rejectUnauthorized staat uit om het certificaat te kunnen uitlezen als het
  // ongeldig is (dan rapporteren we dat juist). Er gaat geen data over deze
  // verbinding en de socket wordt direct gesloten.
  const first = await tlsOnce(host);
  if (first.protocol) return first;
  return tlsOnce(host);
}

async function fetchHeaders(url: string): Promise<{ status: number; headers: Headers; finalUrl: string } | null> {
  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "follow",
      headers: { "User-Agent": USER_AGENT, Accept: "text/html,application/xhtml+xml,*/*" },
      signal: AbortSignal.timeout(9000),
    });
    const headers = res.headers;
    const finalUrl = res.url || url;
    await res.body?.cancel().catch(() => undefined);
    return { status: res.status, headers, finalUrl };
  } catch {
    return null;
  }
}

async function statusOf(url: string): Promise<number | null> {
  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "manual",
      headers: { "User-Agent": USER_AGENT },
      signal: AbortSignal.timeout(6000),
    });
    await res.body?.cancel().catch(() => undefined);
    return res.status;
  } catch {
    return null;
  }
}

function setCookieList(headers: Headers): string[] {
  const withGetter = headers as unknown as { getSetCookie?: () => string[] };
  if (typeof withGetter.getSetCookie === "function") return withGetter.getSetCookie();
  const single = headers.get("set-cookie");
  return single ? [single] : [];
}

function bandFor(score: number): { band: "A" | "B" | "C" | "D"; label: string } {
  if (score >= 90) return { band: "A", label: "Goed op orde" };
  if (score >= 75) return { band: "B", label: "Redelijk" };
  if (score >= 60) return { band: "C", label: "Kwetsbaar" };
  return { band: "D", label: "Veel werk" };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const url = normaliseUrl(body?.url);
    if (!url) {
      return NextResponse.json(
        { error: "Vul een geldige publieke https-URL in (eigen site of met toestemming)." },
        { status: 400 },
      );
    }

    const forwardedFor = req.headers.get("x-forwarded-for") || "unknown";
    const ip = forwardedFor.split(",")[0]?.trim() || "unknown";
    const rateCount = await incrementRateLimit(`rate:security-check:${ip}`, 60 * 60);
    if (rateCount > 5) {
      return NextResponse.json(
        { error: "Te veel checks vanaf dit adres. Probeer het over een uur opnieuw." },
        { status: 429 },
      );
    }

    const host = url.hostname.toLowerCase();
    const dnsDomain = host.replace(/^www\./, "");
    const origin = `${url.protocol}//${url.host}`;
    const page = await fetchHeaders(origin + "/");
    if (!page) {
      return NextResponse.json(
        { error: "De site reageert niet of kan niet worden bereikt." },
        { status: 502 },
      );
    }

    const h = page.headers;
    const csp = h.get("content-security-policy") || "";
    const hsts = h.get("strict-transport-security") || "";
    const hstsAge = Number((hsts.match(/max-age=(\d+)/i) || [])[1] || 0);
    const tls = await tlsInfo(host);

    // http → https
    let httpsRedirect = 0;
    try {
      const httpRes = await fetch(`http://${host}/`, {
        method: "GET",
        redirect: "manual",
        headers: { "User-Agent": USER_AGENT },
        signal: AbortSignal.timeout(6000),
      });
      httpsRedirect = httpRes.status;
      await httpRes.body?.cancel().catch(() => undefined);
    } catch {
      httpsRedirect = 0;
    }
    const httpsOk = httpsRedirect === 301 || httpsRedirect === 308 || url.protocol === "https:" && httpsRedirect === 0;

    // DNS / mail
    const spf = (await txtRecords(dnsDomain)).find((r) => /^v=spf1/i.test(r)) || "";
    const spfLookups = (spf.match(/\b(include|a|mx|ptr|exists|redirect)\b/gi) || []).length;
    const spfOk = Boolean(spf) && spfLookups <= 10;

    let dkimOk = false;
    for (const selector of ["default", "google", "selector1", "selector2", "k1", "mail", "dkim", "resend"]) {
      if ((await txtRecords(`${selector}._domainkey.${dnsDomain}`)).length > 0 || (await hasCname(`${selector}._domainkey.${dnsDomain}`))) {
        dkimOk = true;
        break;
      }
    }

    const dmarc = (await txtRecords(`_dmarc.${dnsDomain}`)).find((r) => /^v=DMARC1/i.test(r)) || "";
    const dmarcPolicy = (dmarc.match(/p=([a-z]+)/i) || [])[1]?.toLowerCase() || "";
    const dmarcPoints = dmarcPolicy === "reject" ? 10 : dmarcPolicy === "quarantine" ? 7 : dmarc ? 3 : 0;

    // Blootliggende bestanden
    const gitStatus = await statusOf(`${origin}/.git/HEAD`);
    const envStatus = await statusOf(`${origin}/.env`);
    const exposedOk = gitStatus !== 200 && envStatus !== 200;

    const secTxt = await statusOf(`${origin}/.well-known/security.txt`);
    const cookies = setCookieList(h);
    const tracking = cookies.filter((c) => /^(_ga|_gid|_fbp|_fbc|ide|test_cookie)=/i.test(c.trim()));
    const cookiesOk = tracking.length === 0;

    const serverHeader = `${h.get("server") || ""} ${h.get("x-powered-by") || ""}`.trim();
    const serverOk = serverHeader === "" || !/\d/.test(serverHeader);

    const checks: CheckOutcome[] = [
      {
        id: "https",
        label: "http → https omleiding",
        weight: 5,
        points: httpsOk ? 5 : 0,
        detail: httpsOk ? "http stuurt door naar https" : `http geeft status ${httpsRedirect || "geen antwoord"}`,
        fix: "Laat http:// met een 301 omleiden naar https://.",
      },
      {
        id: "hsts",
        label: "HSTS",
        weight: 10,
        points: hstsAge >= 15552000 ? 10 : hsts ? 4 : 0,
        detail: hsts ? `max-age=${hstsAge}` : "geen Strict-Transport-Security header",
        fix: "Strict-Transport-Security: max-age=31536000; includeSubDomains.",
      },
      {
        id: "tls",
        label: "TLS-versie en certificaat",
        weight: 5,
        points: tls.protocol && tls.protocol >= "TLSv1.2" && tls.authorized && (tls.daysLeft ?? 0) > 30 ? 5 : 0,
        detail: tls.protocol ? `${tls.protocol}, certificaat ${tls.daysLeft ?? "?"} dagen geldig` : "TLS niet vast te stellen",
        fix: "TLS 1.2 of hoger en een geldig certificaat dat langer dan 30 dagen meegaat.",
      },
      {
        id: "csp",
        label: "Content-Security-Policy",
        weight: 15,
        points: !csp ? 0 : /script-src[^;]*'unsafe-inline'/i.test(csp) ? 6 : 15,
        detail: csp ? (/'unsafe-inline'/.test(csp) ? "aanwezig, maar unsafe-inline in script-src" : "aanwezig") : "geen CSP-header",
        fix: "Een CSP met script-src zonder 'unsafe-inline' (bijvoorbeeld met nonces).",
      },
      {
        id: "xframe",
        label: "Clickjacking-bescherming",
        weight: 5,
        points: h.get("x-frame-options") || /frame-ancestors/i.test(csp) ? 5 : 0,
        detail: h.get("x-frame-options") || (/frame-ancestors/i.test(csp) ? "frame-ancestors in CSP" : "geen X-Frame-Options of frame-ancestors"),
        fix: "X-Frame-Options: DENY of CSP met frame-ancestors 'none'.",
      },
      {
        id: "nosniff",
        label: "X-Content-Type-Options",
        weight: 5,
        points: /nosniff/i.test(h.get("x-content-type-options") || "") ? 5 : 0,
        detail: h.get("x-content-type-options") || "header ontbreekt",
        fix: "X-Content-Type-Options: nosniff.",
      },
      {
        id: "referrer",
        label: "Referrer-Policy",
        weight: 5,
        points: h.get("referrer-policy") ? 5 : 0,
        detail: h.get("referrer-policy") || "header ontbreekt",
        fix: "Referrer-Policy: strict-origin-when-cross-origin.",
      },
      {
        id: "permissions",
        label: "Permissions-Policy",
        weight: 5,
        points: h.get("permissions-policy") ? 5 : 0,
        detail: h.get("permissions-policy") ? "aanwezig" : "header ontbreekt",
        fix: "Beperk camera, microfoon en locatie met een Permissions-Policy.",
      },
      {
        id: "spf",
        label: "SPF",
        weight: 10,
        points: spfOk ? 10 : spf ? 4 : 0,
        detail: spf ? `gevonden (${spfLookups} lookups)` : "geen SPF-record",
        fix: "Een SPF-record met maximaal 10 lookups (v=spf1 … -all).",
      },
      {
        id: "dkim",
        label: "DKIM",
        weight: 5,
        points: dkimOk ? 5 : 0,
        detail: dkimOk ? "selector gevonden" : "geen bekende DKIM-selector gevonden",
        fix: "DKIM aanzetten bij je mailprovider en de selector publiceren.",
      },
      {
        id: "dmarc",
        label: "DMARC",
        weight: 10,
        points: dmarcPoints,
        detail: dmarc ? `p=${dmarcPolicy || "?"}` : "geen DMARC-record",
        fix: "Start met p=none en ga via quarantine naar p=reject.",
      },
      {
        id: "server",
        label: "Server-informatie",
        weight: 5,
        points: serverOk ? 5 : 0,
        detail: serverHeader || "geen serverheader met versie",
        fix: "Verberg versienummers in Server en X-Powered-By.",
      },
      {
        id: "exposed",
        label: "Blootliggende bestanden",
        weight: 10,
        points: exposedOk ? 10 : 0,
        detail: exposedOk ? "geen .git of .env gevonden" : "een van .git/.env geeft status 200",
        fix: "Sluit .git en .env af (weigeren op serverniveau) en verwijder ze uit de webroot.",
      },
      {
        id: "securitytxt",
        label: "security.txt",
        weight: 2,
        points: secTxt === 200 ? 2 : 0,
        detail: secTxt === 200 ? "aanwezig" : "niet gevonden",
        fix: "Publiceer /.well-known/security.txt met een contactadres.",
      },
      {
        id: "cookies",
        label: "Tracking-cookies op de eerste pagina",
        weight: 3,
        points: cookiesOk ? 3 : 0,
        detail: cookiesOk ? `${cookies.length} cookie(s), geen tracking` : `${tracking.length} tracking-cookie(s) zonder keuze`,
        fix: "Laad analytics en marketing pas na toestemming (consent-modus).",
      },
    ];

    const score = checks.reduce((sum, c) => sum + c.points, 0);
    const { band, label } = bandFor(score);
    const top = [...checks].filter((c) => c.points < c.weight).sort((a, b) => b.weight - a.weight).slice(0, 3);

    return NextResponse.json({
      url: origin,
      score,
      band,
      bandLabel: label,
      checks,
      top: top.map((c) => ({ id: c.id, label: c.label, fix: c.fix })),
    });
  } catch (error) {
    console.error("Security check error:", error);
    return NextResponse.json({ error: "Interne fout bij de check" }, { status: 500 });
  }
}
