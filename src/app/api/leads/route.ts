import { NextRequest, NextResponse } from "next/server";
import {
  incrementRateLimit,
  isRedisConfigured,
  storeJsonRecord,
} from "@/lib/server-store";
import { storeAnalyticsEvent } from "@/lib/analytics-store";
import { type AiToolsAnswer, aiToolsLabel, parseAiToolsAnswer } from "@/lib/ai-tools-question";
import { PRICES, formatEuro } from "@/lib/pricing";

type LeadSource = "contact-form" | "chat-widget" | "ai-potentieel-check" | "unknown";

interface AiCheckResult {
  people: number;
  hours: number;
  rate: number;
  adoption: number;
  annualCost: number;
  low: number;
  high: number;
  tier: string;
}

interface Lead {
  id: string;
  name: string;
  email: string;
  message: string;
  // Optionele vraag in het quickscanformulier; null als die niet is beantwoord.
  aiTools: AiToolsAnswer | null;
  source: LeadSource;
  // Alleen gevuld door de AI-potentieel-check: server herberekent de uitkomst.
  aiCheck: AiCheckResult | null;
  page: string;
  ip: string;
  userAgent: string;
  createdAt: string;
  // Uitkomst van de notificatiemail, direct na de verzendpoging bijgewerkt.
  // Zonder deze velden is een geweigerde verzending spoorloos: Resend maakt
  // bij een afwijzing geen mailrecord aan, dus de controle op last_event in
  // de waakhond ziet hem nooit. Zie src/app/api/cron/mail-watch/route.ts.
  notified: boolean;
  notificationId: string | null;
  notificationError: string | null;
  notifiedAt: string | null;
  // Uitkomst van de mail aan de bezoeker (AI-check); null als die niet is verstuurd.
  confirmationSent?: boolean;
  confirmationId?: string | null;
  confirmationError?: string | null;
}

// Zelfde banden als in het scherm (ai-potentieel-check.tsx); de server rekent na.
const AI_CHECK_ADOPTION: [number, number][] = [
  [0.2, 0.35],
  [0.25, 0.4],
  [0.3, 0.5],
  [0.4, 0.6],
];

function clampNumber(value: unknown, min: number, max: number): number | null {
  const n =
    typeof value === "number" ? value : typeof value === "string" ? Number(value) : NaN;
  if (!Number.isFinite(n)) return null;
  return Math.min(Math.max(n, min), max);
}

function parseAiCheck(body: unknown): AiCheckResult | null {
  if (!body || typeof body !== "object") return null;
  const record = body as Record<string, unknown>;
  const people = clampNumber(record.people, 0, 500);
  const hours = clampNumber(record.hours, 0, 40);
  const rate = clampNumber(record.rate, 0, 200);
  const adoptionRaw = clampNumber(record.adoption, 0, 3);
  if (people === null || hours === null || rate === null || adoptionRaw === null) return null;
  const adoption = Math.round(adoptionRaw);
  const [lowShare, highShare] = AI_CHECK_ADOPTION[adoption] ?? AI_CHECK_ADOPTION[1];
  const annualCost = Math.round(people * hours * 52 * rate);
  const low = Math.round(annualCost * lowShare);
  const high = Math.round(annualCost * highShare);
  const tier =
    annualCost < 50000
      ? "AI Readiness Scan"
      : annualCost < 200000
        ? "AI-afdeling — Basis"
        : "AI-afdeling — Embedded";
  return { people, hours, rate, adoption, annualCost, low, high, tier };
}

function euro(n: number): string {
  return new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(n);
}

const RESEND_API_KEY = process.env.RESEND_API_KEY || "";
const RESEND_FROM_EMAIL = process.env.RESEND_FROM_EMAIL || "";
const LEAD_NOTIFICATION_EMAIL =
  process.env.LEAD_NOTIFICATION_EMAIL || "info@bonanza-labs.com";

// Twee jaar. Ook gebruikt bij het bijwerken van het record na de verzendpoging,
// zodat de bewaartermijn niet stilletjes verandert.
const LEAD_TTL_SECONDS = 60 * 60 * 24 * 730;

function clean(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>'"]/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "'": "&#39;",
      '"': "&quot;",
    };
    return entities[character];
  });
}

interface NotificationOutcome {
  ok: boolean;
  emailId: string | null;
  error: string | null;
}

async function sendLeadNotification(lead: Lead): Promise<NotificationOutcome> {
  if (!RESEND_API_KEY || !RESEND_FROM_EMAIL) {
    return {
      ok: false,
      emailId: null,
      error: "Resend is niet geconfigureerd: RESEND_API_KEY of RESEND_FROM_EMAIL ontbreekt.",
    };
  }

  try {
    return await postToResend(lead);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Onbekende fout bij het versturen";
    console.error("Resend notification error:", message);
    return { ok: false, emailId: null, error: message };
  }
}

async function postToResend(lead: Lead): Promise<NotificationOutcome> {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
      "User-Agent": "BonanzaLabs/1.0",
      "Idempotency-Key": lead.id,
    },
    body: JSON.stringify({
      from: RESEND_FROM_EMAIL,
      to: [LEAD_NOTIFICATION_EMAIL],
      reply_to: lead.email,
      subject: `Nieuwe BonanzaLabs lead — ${lead.name}`,
      html: `
        <h2>Nieuwe lead via ${escapeHtml(lead.source)}</h2>
        <p><strong>Naam:</strong> ${escapeHtml(lead.name)}</p>
        <p><strong>E-mail:</strong> ${escapeHtml(lead.email)}</p>
        <p><strong>Pagina:</strong> ${escapeHtml(lead.page || "onbekend")}</p>
        <p><strong>Bericht:</strong></p>
        <p>${escapeHtml(lead.message || "Geen bericht ingevuld").replace(/\n/g, "<br />")}</p>
        <p><strong>AI-tools:</strong> ${escapeHtml(aiToolsLabel(lead.aiTools) || "niet beantwoord")}</p>
      `,
      text: [
        `Nieuwe lead via ${lead.source}`,
        `Naam: ${lead.name}`,
        `E-mail: ${lead.email}`,
        `Pagina: ${lead.page || "onbekend"}`,
        `Bericht: ${lead.message || "Geen bericht ingevuld"}`,
        `AI-tools: ${aiToolsLabel(lead.aiTools) || "niet beantwoord"}`,
      ].join("\n"),
    }),
  });

  if (!response.ok) {
    const detail = (await response.text()).slice(0, 300);
    console.error("Resend notification failed:", detail);
    return {
      ok: false,
      emailId: null,
      error: `Resend gaf status ${response.status}: ${detail}`,
    };
  }

  const payload = (await response.json().catch(() => null)) as { id?: string } | null;
  return { ok: true, emailId: payload?.id ?? null, error: null };
}

async function sendAiCheckConfirmation(lead: Lead): Promise<NotificationOutcome> {
  const calc = lead.aiCheck;
  if (!calc) return { ok: false, emailId: null, error: "Geen berekening" };
  if (!RESEND_API_KEY || !RESEND_FROM_EMAIL) {
    return { ok: false, emailId: null, error: "Resend is niet geconfigureerd" };
  }
  const voornaam = lead.name === "AI-check bezoeker" ? "" : lead.name;
  const aanhef = voornaam ? `Hoi ${voornaam},` : "Hoi,";
  const onderwerp = `Jouw AI-potentieel: ${euro(calc.low)} – ${euro(calc.high)} per jaar`;
  const scanPrijs = formatEuro(PRICES.aiReadinessScan);
  const html = `
    <p>${escapeHtml(aanhef)}</p>
    <p>Je hebt de AI-potentieel-check op bonanza-labs.com ingevuld. Dit is de uitkomst:</p>
    <ul>
      <li>Mensen: ${calc.people} &middot; uren per week: ${calc.hours} &middot; uurtarief: &euro; ${calc.rate} &middot; adoptie: ${calc.adoption}</li>
      <li>Kosten nu: ${euro(calc.annualCost)} per jaar</li>
      <li>Realistisch over te dragen: ${Math.round((calc.low / (calc.annualCost || 1)) * 100)}–${Math.round((calc.high / (calc.annualCost || 1)) * 100)}%</li>
      <li>Indicatie besparing: <strong>${euro(calc.low)} &ndash; ${euro(calc.high)} per jaar</strong></li>
      <li>Passend startpunt: ${escapeHtml(calc.tier)}</li>
    </ul>
    <p>Dit is een rekenmodel, geen belofte: het gaat om de orde van grootte. De AI Readiness Scan
    (twee weken, ${scanPrijs}, verrekend met de eerste maand) toetst de aannames aan je processen
    en data en levert een roadmap met KPI-baseline.</p>
    <p>Wil je dat eerst bespreken? <a href="https://www.bonanza-labs.com/contact">Plan 30 minuten</a>.</p>
    <p>Met vriendelijke groet,<br />Clarence Etnel &mdash; BonanzaLabs</p>
    <p style="font-size:12px;color:#666">Je gegevens staan niet in een nieuwsbrief; deze mail komt &eacute;&eacute;n keer.
    Wil je dat ik ze verwijder? Antwoord met &quot;verwijder&quot; en het is binnen een werkdag weg.</p>
  `;
  const text = [
    aanhef,
    "",
    "Je hebt de AI-potentieel-check op bonanza-labs.com ingevuld. Dit is de uitkomst:",
    `- Mensen: ${calc.people}, uren per week: ${calc.hours}, uurtarief: EUR ${calc.rate}, adoptie: ${calc.adoption}`,
    `- Kosten nu: ${euro(calc.annualCost)} per jaar`,
    `- Indicatie besparing: ${euro(calc.low)} - ${euro(calc.high)} per jaar`,
    `- Passend startpunt: ${calc.tier}`,
    "",
    `Dit is een rekenmodel, geen belofte. De AI Readiness Scan (twee weken, ${scanPrijs}, verrekend met de eerste maand) toetst de aannames.`,
    "Wil je dat eerst bespreken? https://www.bonanza-labs.com/contact",
    "",
    "Clarence Etnel - BonanzaLabs",
    "",
    'Je gegevens staan niet in een nieuwsbrief; deze mail komt een keer. Antwoord met "verwijder" en het is binnen een werkdag weg.',
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "User-Agent": "BonanzaLabs/1.0",
        "Idempotency-Key": `${lead.id}-visitor`,
      },
      body: JSON.stringify({
        from: RESEND_FROM_EMAIL,
        to: [lead.email],
        reply_to: LEAD_NOTIFICATION_EMAIL,
        subject: onderwerp,
        html,
        text,
      }),
    });
    if (!response.ok) {
      const detail = (await response.text()).slice(0, 300);
      console.error("Resend bevestiging failed:", detail);
      return { ok: false, emailId: null, error: `Resend gaf status ${response.status}: ${detail}` };
    }
    const payload = (await response.json().catch(() => null)) as { id?: string } | null;
    return { ok: true, emailId: payload?.id ?? null, error: null };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Onbekende fout bij het versturen";
    console.error("Resend bevestiging error:", message);
    return { ok: false, emailId: null, error: message };
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (clean(body.company, 200) || clean(body.website, 200)) {
      return NextResponse.json({ success: true });
    }

    const name = clean(body.name, 120);
    const email = clean(body.email, 254).toLowerCase();
    const message = clean(body.message, 5000);
    const aiTools = parseAiToolsAnswer(body.aiTools);
    const page = clean(body.page, 500);
    const source: LeadSource =
      body.source === "contact-form" ||
      body.source === "chat-widget" ||
      body.source === "ai-potentieel-check"
        ? body.source
        : "unknown";
    const aiCheck = source === "ai-potentieel-check" ? parseAiCheck(body.aiCheck) : null;

    if (source !== "ai-potentieel-check" && name.length < 2) {
      return NextResponse.json({ error: "Naam is vereist" }, { status: 400 });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Geldig e-mailadres vereist" },
        { status: 400 },
      );
    }

    if (source === "contact-form" && message.length < 10) {
      return NextResponse.json(
        { error: "Bericht moet minimaal 10 tekens bevatten" },
        { status: 400 },
      );
    }

    const forwardedFor = req.headers.get("x-forwarded-for") || "unknown";
    const ip = forwardedFor.split(",")[0]?.trim() || "unknown";
    const rateCount = await incrementRateLimit(`rate:leads:${ip}`, 10 * 60);
    if (rateCount > 5) {
      return NextResponse.json(
        { error: "Te veel verzoeken. Probeer het later opnieuw." },
        { status: 429 },
      );
    }

    const lead: Lead = {
      id: `lead_${crypto.randomUUID()}`,
      name: name || "AI-check bezoeker",
      email,
      message: aiCheck
        ? message ||
          `AI-check: ${aiCheck.people} mensen, ${aiCheck.hours} uur/week, €${aiCheck.rate}/uur, adoptie ${aiCheck.adoption} → ${euro(aiCheck.low)}–${euro(aiCheck.high)} per jaar; advies: ${aiCheck.tier}`
        : message,
      aiTools,
      source,
      aiCheck,
      page,
      ip,
      userAgent: clean(req.headers.get("user-agent"), 500),
      createdAt: new Date().toISOString(),
      notified: false,
      notificationId: null,
      notificationError: null,
      notifiedAt: null,
    };

    const persisted = await storeJsonRecord({
      key: `lead:${lead.id}`,
      value: lead,
      ttlSeconds: LEAD_TTL_SECONDS,
      recentList: "leads:recent",
      recentValue: lead.id,
      recentLimit: 2000,
    });

    // Meetpunt: hoeveel aanvragen komen er daadwerkelijk binnen per bron.
    // Bewust ná het honeypot- en validatiepoort, zodat een bot of een leeg
    // formulier niet als lead meetelt.
    await storeAnalyticsEvent("lead_submit", source, page.split("?")[0] || undefined);

    if (!persisted) {
      console.error("Lead storage is not configured", lead);
      return NextResponse.json(
        { error: "Leadopslag is nog niet geconfigureerd" },
        { status: 503 },
      );
    }

    const outcome = await sendLeadNotification(lead);

    // De uitkomst op het record bijwerken. Bewust zonder recentList: dat zou
    // hetzelfde id een tweede keer in de lijst zetten. Mislukt deze
    // boekhouding, dan mag dat een geslaagde lead niet tot een fout maken —
    // de bezoeker heeft zijn aanvraag immers al zien slagen.
    try {
      await storeJsonRecord({
        key: `lead:${lead.id}`,
        value: {
          ...lead,
          notified: outcome.ok,
          notificationId: outcome.emailId,
          notificationError: outcome.error,
          notifiedAt: new Date().toISOString(),
        },
        ttlSeconds: LEAD_TTL_SECONDS,
      });
    } catch (error) {
      console.error("Kon notificatiestatus niet bijwerken", lead.id, error);
    }

    if (lead.aiCheck) {
      const confirmation = await sendAiCheckConfirmation(lead);
      try {
        await storeJsonRecord({
          key: `lead:${lead.id}`,
          value: {
            ...lead,
            notified: outcome.ok,
            notificationId: outcome.emailId,
            notificationError: outcome.error,
            notifiedAt: new Date().toISOString(),
            confirmationSent: confirmation.ok,
            confirmationId: confirmation.emailId,
            confirmationError: confirmation.error,
          },
          ttlSeconds: LEAD_TTL_SECONDS,
        });
      } catch (error) {
        console.error("Kon confirmatiestatus niet bijwerken", lead.id, error);
      }
      if (!confirmation.ok) {
        console.error("AI-check bevestiging mislukt", { id: lead.id, error: confirmation.error });
      }
    }

    if (!outcome.ok) {
      console.error("Lead notification failed", { id: lead.id, error: outcome.error });
    } else {
      console.log("Lead stored", {
        id: lead.id,
        source: lead.source,
        resendId: outcome.emailId,
      });
    }

    // De foutmelding blijft intern: dit endpoint is publiek en een
    // infrastructuurmelding van de verzendpartij hoort daar niet.
    return NextResponse.json({
      success: true,
      id: lead.id,
      notified: outcome.ok,
    });
  } catch (error) {
    console.error("Lead API error:", error);
    return NextResponse.json({ error: "Interne fout" }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    service: "BonanzaLabs Leads",
    storageConfigured: isRedisConfigured,
    emailConfigured: Boolean(RESEND_API_KEY && RESEND_FROM_EMAIL),
  });
}
