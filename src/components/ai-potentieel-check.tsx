"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw } from "lucide-react";

const DEFAULTS = {
  people: 12,
  hours: 6,
  rate: 45,
  adoption: 1,
};

type Adoption = {
  value: number;
  label: string;
  low: number;
  high: number;
};

const ADOPTION_LEVELS: Adoption[] = [
  { value: 0, label: "Nog niets", low: 0.2, high: 0.35 },
  { value: 1, label: "Losse pilots gehad", low: 0.25, high: 0.4 },
  { value: 2, label: "Meerdere pilots lopen", low: 0.3, high: 0.5 },
  { value: 3, label: "AI in productie", low: 0.4, high: 0.6 },
];

const PAGE_MAX = { people: 500, hours: 40, rate: 200 };

function formatEuro(value: number): string {
  return new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export default function AiPotentieelCheck() {
  const [values, setValues] = useState(DEFAULTS);
  const [hydrated, setHydrated] = useState(false);
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [sendState, setSendState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [sendError, setSendError] = useState("");

  // Deelbare link: waarden uit de URL lezen bij het laden.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const next = { ...DEFAULTS };
    for (const key of ["people", "hours", "rate", "adoption"] as const) {
      const raw = params.get(key);
      if (raw === null || raw === "") continue;
      const parsed = Number(raw.replace(",", "."));
      if (!Number.isFinite(parsed)) continue;
      if (key === "adoption") next.adoption = clamp(Math.round(parsed), 0, 3);
      else next[key] = clamp(parsed, 0, PAGE_MAX[key]);
    }
    setValues(next);
    setHydrated(true);
  }, []);

  // Houd de URL synchroon zodat de check deelbaar is.
  useEffect(() => {
    if (!hydrated) return;
    const params = new URLSearchParams();
    (Object.keys(DEFAULTS) as (keyof typeof DEFAULTS)[]).forEach((key) => {
      if (values[key] !== DEFAULTS[key]) params.set(key, String(values[key]));
    });
    const query = params.toString();
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${query ? `?${query}` : ""}`
    );
  }, [values, hydrated]);

  const adoption = useMemo(
    () => ADOPTION_LEVELS.find((level) => level.value === values.adoption) ?? ADOPTION_LEVELS[1],
    [values.adoption]
  );

  const result = useMemo(() => {
    const annualCost = values.people * values.hours * 52 * values.rate;
    const low = annualCost * adoption.low;
    const high = annualCost * adoption.high;
    let tier: { name: string; href: string; note: string };
    if (annualCost < 50000) {
      tier = {
        name: "AI Readiness Scan",
        href: "/ai-afdeling",
        note: "Eerst uitzoeken waar de uren zitten en wat je KPI-baseline is.",
      };
    } else if (annualCost < 200000) {
      tier = {
        name: "AI-afdeling — Basis",
        href: "/ai-afdeling",
        note: "Genoeg volume voor een vast ritme van ± 6 dagen per maand.",
      };
    } else {
      tier = {
        name: "AI-afdeling — Embedded",
        href: "/ai-afdeling",
        note: "Meerdere werkstromen tegelijk; ± 10 dagen per maand.",
      };
    }
    return { annualCost, low, high, tier };
  }, [values, adoption]);

  const update = useCallback((key: "people" | "hours" | "rate", raw: string) => {
    const parsed = Number(raw.replace(",", "."));
    if (!Number.isFinite(parsed)) return;
    setValues((prev) => ({ ...prev, [key]: clamp(parsed, 0, PAGE_MAX[key]) }));
  }, []);

  const reset = useCallback(() => setValues(DEFAULTS), []);

  const sliderFields = [
    {
      key: "people" as const,
      label: "Medewerkers die repetitief werk doen",
      help: "Iedereen die dagelijks hetzelfde soort administratie, intake of opvolging doet.",
      min: 1,
      max: 200,
      step: 1,
      unit: "mensen",
    },
    {
      key: "hours" as const,
      label: "Uren per week per medewerker daaraan",
      help: "Reken alleen het terugkerende werk dat vaste stappen heeft.",
      min: 0,
      max: 30,
      step: 1,
      unit: "uur/week",
    },
    {
      key: "rate" as const,
      label: "Kosten per uur, all-in",
      help: "Salaris plus werkgeverslasten en doorbelaste overhead.",
      min: 20,
      max: 150,
      step: 1,
      unit: "euro",
    },
  ];

  const handleSend = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setSendError("Voer een geldig e-mailadres in.");
        return;
      }
      if (!consent) {
        setSendError("Zet het vinkje voor toestemming.");
        return;
      }
      setSendState("sending");
      setSendError("");
      try {
        const response = await fetch("/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: firstName.trim() || "AI-check bezoeker",
            email: email.trim(),
            source: "ai-potentieel-check",
            page: window.location.href,
            website: honeypot,
            aiCheck: {
              people: values.people,
              hours: values.hours,
              rate: values.rate,
              adoption: values.adoption,
            },
          }),
        });
        if (!response.ok) {
          const data = await response.json().catch(() => ({}));
          setSendError(data.error || "Er ging iets mis. Probeer het later opnieuw.");
          setSendState("error");
          return;
        }
        setSendState("done");
      } catch {
        setSendError("Er ging iets mis. Probeer het later opnieuw.");
        setSendState("error");
      }
    },
    [email, firstName, consent, honeypot, values]
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="space-y-7">
          {sliderFields.map((field) => {
            const value = values[field.key];
            return (
              <div key={field.key}>
                <div className="flex items-baseline justify-between gap-4">
                  <label htmlFor={field.key} className="text-sm font-semibold text-slate-900">
                    {field.label}
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id={`${field.key}-number`}
                      name={field.key}
                      type="number"
                      inputMode="decimal"
                      autoComplete="off"
                      min={field.min}
                      max={field.max}
                      step={field.step}
                      value={value}
                      onChange={(event) => update(field.key, event.target.value)}
                      className="w-24 rounded-xl border border-slate-300 px-3 py-1.5 text-right text-sm font-semibold tabular-nums text-slate-900 focus:border-amber-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                      aria-label={field.label}
                    />
                    <span className="min-w-14 text-sm text-slate-500">{field.unit}</span>
                  </div>
                </div>
                <input
                  id={field.key}
                  type="range"
                  min={field.min}
                  max={field.max}
                  step={field.step}
                  value={value}
                  onChange={(event) => update(field.key, event.target.value)}
                  className="mt-3 w-full accent-amber-500"
                />
                <p className="mt-1 text-xs leading-relaxed text-slate-500">{field.help}</p>
              </div>
            );
          })}

          <fieldset>
            <legend className="text-sm font-semibold text-slate-900">
              Hoe ver is AI al ingevoerd?
            </legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {ADOPTION_LEVELS.map((level) => (
                <label
                  key={level.value}
                  className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700"
                >
                  <input
                    type="radio"
                    name="adoption"
                    value={level.value}
                    checked={values.adoption === level.value}
                    onChange={() => setValues((prev) => ({ ...prev, adoption: level.value }))}
                    className="h-4 w-4 accent-amber-500"
                  />
                  {level.label}
                </label>
              ))}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-500">
              Bepaalt welk deel van het werk realistisch over te dragen is.
            </p>
          </fieldset>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-slate-500 transition hover:text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <div
          className="rounded-3xl border border-amber-500/30 bg-amber-50 p-6 sm:p-8"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          <p className="text-sm font-semibold uppercase tracking-wide text-amber-700">
            Geschat besparingspotentieel
          </p>
          <p className="mt-3 text-4xl font-black tabular-nums tracking-tight text-slate-900">
            {formatEuro(result.low)} – {formatEuro(result.high)}
          </p>
          <p className="mt-1 text-sm font-medium text-slate-600">per jaar, indicatie</p>

          <div className="mt-5 space-y-2 border-t border-amber-500/20 pt-4 text-sm text-slate-700">
            <div className="flex items-center justify-between gap-3">
              <span>Dit werk kost nu per jaar</span>
              <span className="font-bold tabular-nums text-slate-900">
                {formatEuro(result.annualCost)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span>Realistisch over te dragen</span>
              <span className="font-bold tabular-nums text-slate-900">
                {Math.round(adoption.low * 100)}–{Math.round(adoption.high * 100)}%
              </span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span>Per maand</span>
              <span className="font-bold tabular-nums text-slate-900">
                {formatEuro(result.low / 12)} – {formatEuro(result.high / 12)}
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Passend startpunt
          </p>
          <p className="mt-2 text-xl font-black text-slate-900">{result.tier.name}</p>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">{result.tier.note}</p>
          <Link
            href={result.tier.href}
            className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-slate-900 underline"
          >
            Bekijk het AI-afdeling-model
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <p className="text-sm leading-relaxed text-slate-600">
            Dit is een rekenmodel, geen belofte. Het telt alleen wat je zelf invult: aantal
            mensen, uren, uurtarief en het deel dat realistisch over te dragen is. Zolang je
            niets invult, blijft alles in je browser.
          </p>

          {sendState === "done" ? (
            <p
              className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
              role="status"
            >
              Gedaan — je krijgt de berekening binnen een minuut in je mailbox. Geen mail? Kijk
              in je spam.
            </p>
          ) : (
            <form onSubmit={handleSend} className="mt-5 space-y-3">
              <p className="text-sm font-semibold text-slate-900">
                Wil je deze berekening in je mailbox?
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block text-sm">
                  <span className="mb-1 block text-slate-600">Voornaam (optioneel)</span>
                  <input
                    type="text"
                    name="firstName"
                    autoComplete="given-name"
                    maxLength={60}
                    value={firstName}
                    onChange={(event) => setFirstName(event.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-amber-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                  />
                </label>
                <label className="block text-sm">
                  <span className="mb-1 block text-slate-600">E-mail</span>
                  <input
                    type="email"
                    name="email"
                    required
                    maxLength={254}
                    autoComplete="email"
                    placeholder="je@bedrijf.nl"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-amber-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                  />
                </label>
              </div>
              <input
                type="text"
                name="website"
                value={honeypot}
                onChange={(event) => setHoneypot(event.target.value)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <label className="flex items-start gap-2 text-xs leading-relaxed text-slate-600">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(event) => setConsent(event.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-amber-500"
                />
                <span>
                  Ik geef toestemming om mijn e-mail te gebruiken voor deze berekening en het
                  antwoord daarop. Zie de{" "}
                  <Link href="/privacy" className="underline">
                    privacyverklaring
                  </Link>
                  .
                </span>
              </label>
              {sendError ? (
                <p className="text-sm text-red-600" role="alert">
                  {sendError}
                </p>
              ) : null}
              <button
                type="submit"
                disabled={sendState === "sending"}
                className="inline-flex items-center gap-2 rounded-full border border-slate-900 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-900 hover:text-white disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
              >
                {sendState === "sending" ? "Bezig…" : "Stuur mij de berekening"}
              </button>
            </form>
          )}

          <Link
            href="/contact"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
          >
            Plan een AI-scan van 30 minuten
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
