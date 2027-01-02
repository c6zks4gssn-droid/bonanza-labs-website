import { NextRequest, NextResponse } from "next/server";
import { incrementRateLimit } from "@/lib/server-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const USER_AGENT = "BonanzaLabs-GeoCheck/1.0 (+https://www.bonanza-labs.com/tools/geo-scan)";
// Zoals een AI-crawler zich aanmeldt; hiermee testen we of de site hem doorlaat.
const AI_USER_AGENT =
  "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; GPTBot/1.2; +https://openai.com/gptbot";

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

interface Doc {
  status: number;
  ok: boolean;
  text: string;
  contentType: string;
}

async function fetchDoc(url: string, ua = USER_AGENT): Promise<Doc | null> {
  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "follow",
      headers: { "User-Agent": ua, Accept: "text/html,application/xhtml+xml,text/plain,*/*" },
      signal: AbortSignal.timeout(9000),
    });
    const text = (await res.text()).slice(0, 600_000);
    return { status: res.status, ok: res.ok, text, contentType: res.headers.get("content-type") || "" };
  } catch {
    return null;
  }
}

function visibleText(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function metaContent(html: string, attr: "name" | "property", key: string): string {
  const re = new RegExp(`<meta[^>]+${attr}=["']${key}["'][^>]*>`, "i");
  const tag = (html.match(re) || [""])[0];
  if (!tag) return "";
  const content = tag.match(/content=["']([^"']*)["']/i);
  return content ? content[1].trim() : "";
}

function bandFor(score: number): { band: "A" | "B" | "C" | "D"; bandLabel: string } {
  if (score >= 90) return { band: "A", bandLabel: "Goed op orde" };
  if (score >= 75) return { band: "B", bandLabel: "Redelijk" };
  if (score >= 60) return { band: "C", bandLabel: "Kwetsbaar" };
  return { band: "D", bandLabel: "Veel werk" };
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
    const rateCount = await incrementRateLimit(`rate:geo-check:${ip}`, 60 * 60);
    if (rateCount > 5) {
      return NextResponse.json(
        { error: "Te veel checks vanaf dit adres. Probeer het over een uur opnieuw." },
        { status: 429 },
      );
    }

    const host = url.hostname.toLowerCase();
    const origin = `${url.protocol}//${url.host}`;

    const home = await fetchDoc(`${origin}/`);
    if (!home) {
      return NextResponse.json(
        { error: "De site reageert niet of kan niet worden bereikt." },
        { status: 502 },
      );
    }
    const html = home.text;
    const text = visibleText(html);
    const wordCount = text ? text.split(/\s+/).length : 0;

    const checks: CheckOutcome[] = [];

    // 1. Tekst in de server-HTML (20)
    checks.push({
      id: "servertext",
      label: "Leesbare tekst in de server-HTML",
      weight: 20,
      points: wordCount >= 300 ? 20 : wordCount >= 100 ? 10 : 0,
      detail:
        wordCount >= 300
          ? `ongeveer ${wordCount} woorden in de HTML die de server terugstuurt`
          : `ongeveer ${wordCount} woorden in de server-HTML — te weinig voor zoekmachines en AI`,
      fix: "Render de kerncontent server-side (of prerender), zodat de pagina zonder JavaScript leesbaar is.",
    });

    // 2. AI-crawlers toegestaan (20)
    const aiDoc = await fetchDoc(`${origin}/`, AI_USER_AGENT);
    const aiStatus = aiDoc ? aiDoc.status : 0;
    const aiOk = aiStatus === 200;
    checks.push({
      id: "aicrawler",
      label: "AI-crawlers krijgen de pagina (GPTBot)",
      weight: 20,
      points: aiOk ? 20 : 0,
      detail: aiOk
        ? "GPTBot krijgt HTTP 200 en dezelfde HTML"
        : `GPTBot krijgt HTTP ${aiStatus || "geen antwoord"}`,
      fix: "Zet in Cloudflare/WAF de AI-bots (GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot) open; robots.txt zegt nu misschien Allow maar de firewall blokkeert.",
    });

    // 3. H1 (10)
    const h1Matches = html.match(/<h1[\s>]/gi) || [];
    const h1Count = h1Matches.length;
    checks.push({
      id: "h1",
      label: "Eén duidelijke H1",
      weight: 10,
      points: h1Count === 1 ? 10 : h1Count === 0 ? 0 : 5,
      detail: h1Count === 1 ? "precies één H1" : h1Count === 0 ? "geen H1 gevonden" : `${h1Count} H1's gevonden`,
      fix: "Zet per pagina precies één beschrijvende H1 die het onderwerp van de pagina noemt.",
    });

    // 4. Structured data (15)
    const jsonLdBlocks = html.match(/application\/ld\+json/gi) || [];
    const ldCount = jsonLdBlocks.length;
    checks.push({
      id: "jsonld",
      label: "Structured data (JSON-LD)",
      weight: 15,
      points: ldCount > 0 ? 15 : 0,
      detail: ldCount > 0 ? `${ldCount} JSON-LD-blok(ken) gevonden` : "geen JSON-LD gevonden",
      fix: "Voeg Organization, WebSite, BreadcrumbList en (waar van toepassing) FAQPage/Article toe.",
    });

    // 5. Title + meta description (10)
    const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]?.trim() || "";
    const desc = metaContent(html, "name", "description");
    const titleOk = title.length >= 30 && title.length <= 65;
    const descOk = desc.length >= 120 && desc.length <= 160;
    checks.push({
      id: "meta",
      label: "Title en meta-description",
      weight: 10,
      points: titleOk && descOk ? 10 : titleOk || descOk ? 5 : 0,
      detail: `title ${title.length} tekens, description ${desc.length} tekens`,
      fix: "Title 30–65 tekens, description 120–160 tekens met de kernbelofte van de pagina.",
    });

    // 6. llms.txt (10)
    const llms = await fetchDoc(`${origin}/llms.txt`);
    const llmsOk = Boolean(llms && llms.ok && llms.text.trim().length > 40);
    checks.push({
      id: "llms",
      label: "/llms.txt aanwezig",
      weight: 10,
      points: llmsOk ? 10 : 0,
      detail: llmsOk ? "gevonden en leesbaar" : llms ? `HTTP ${llms.status}` : "niet gevonden",
      fix: "Zet een llms.txt op de root met je naam, aanbod, feiten en links (voor AI-assistenten).",
    });

    // 7. Sitemap (5)
    const sitemap = await fetchDoc(`${origin}/sitemap.xml`);
    const robots = await fetchDoc(`${origin}/robots.txt`);
    const robotsText = robots && robots.ok ? robots.text : "";
    const sitemapOk = Boolean(sitemap && sitemap.ok) || /sitemap/i.test(robotsText);
    checks.push({
      id: "sitemap",
      label: "Sitemap bereikbaar",
      weight: 5,
      points: sitemapOk ? 5 : 0,
      detail: sitemapOk ? "sitemap gevonden" : "geen /sitemap.xml en geen sitemap-verwijzing in robots.txt",
      fix: "Zet een sitemap.xml op de root en verwijs ernaar vanuit robots.txt.",
    });

    // 8. og:image (5)
    const ogImage = metaContent(html, "property", "og:image");
    checks.push({
      id: "ogimage",
      label: "og:image (deel-afbeelding)",
      weight: 5,
      points: ogImage ? 5 : 0,
      detail: ogImage ? "aanwezig" : "ontbreekt",
      fix: "Voeg een og:image van 1200×630 toe; dan zien posts en AI-kaarten er goed uit.",
    });

    // 9. robots.txt (5)
    const robotsBlocksAll = /^\s*Disallow:\s*\/\s*$/im.test(robotsText);
    const robotsOk = robots && robots.ok && !robotsBlocksAll;
    checks.push({
      id: "robots",
      label: "robots.txt",
      weight: 5,
      points: robotsOk ? 5 : 0,
      detail: robotsOk ? "aanwezig, blokkeert niet alles" : robotsBlocksAll ? "blokkeert de hele site" : "ontbreekt of niet leesbaar",
      fix: "Zet een robots.txt op de root die de site niet blokkeert en de sitemap noemt.",
    });

    const totalWeight = checks.reduce((sum, c) => sum + c.weight, 0);
    const score = Math.round((checks.reduce((sum, c) => sum + c.points, 0) / totalWeight) * 100);
    const { band, bandLabel } = bandFor(score);
    const top = [...checks]
      .filter((c) => c.points < c.weight)
      .sort((a, b) => b.weight - b.points - (a.weight - a.points))
      .slice(0, 3);

    return NextResponse.json({
      url: `${url.protocol}//${host}`,
      score,
      band,
      bandLabel,
      checks,
      top: top.map((c) => ({ id: c.id, label: c.label, fix: c.fix })),
    });
  } catch {
    return NextResponse.json({ error: "Interne fout bij de check" }, { status: 500 });
  }
}
