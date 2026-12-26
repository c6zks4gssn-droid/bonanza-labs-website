"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, RotateCcw } from "lucide-react";

export type CalculatorField = {
  key: string;
  label: string;
  help?: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  unit: string;
  /** "per_week" rekent door naar maand/jaar, "per_maand" niet */
  period?: "per_week" | "per_maand";
};

export type CalculatorConfig = {
  slug: string;
  title: string;
  fields: CalculatorField[];
  unitLabel: string;
  /** conversie-verlies als aandeel (0-1) */
  conversionField: string;
  /** optionele marge als aandeel (0-1) */
  marginField?: string;
  interpret: (values: Record<string, number>) => {
    monthly: number;
    yearly: number;
    marginYearly?: number;
    perUnit: number;
    unitCountMonthly: number;
  };
  ctaLabel: string;
  ctaHref: string;
};

function formatEuro(value: number): string {
  return new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

function formatNumber(value: number): string {
  return new Intl.NumberFormat("nl-NL", { maximumFractionDigits: 1 }).format(value);
}

export default function KostenCalculator({ config }: { config: CalculatorConfig }) {
  const defaults = useMemo(() => {
    const base: Record<string, number> = {};
    for (const field of config.fields) base[field.key] = field.defaultValue;
    return base;
  }, [config.fields]);

  const [values, setValues] = useState<Record<string, number>>(defaults);
  const [copied, setCopied] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Deelbare link: lees waarden uit de URL bij het laden.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromUrl: Record<string, number> = { ...defaults };
    let found = false;
    for (const field of config.fields) {
      const raw = params.get(field.key);
      if (raw !== null && raw !== "") {
        const parsed = Number(raw.replace(",", "."));
        if (Number.isFinite(parsed)) {
          fromUrl[field.key] = Math.min(Math.max(parsed, field.min), field.max);
          found = true;
        }
      }
    }
    if (found) setValues(fromUrl);
    setHydrated(true);
  }, [config.fields, defaults]);

  // Houd de URL synchroon zodat de calculator deelbaar is.
  useEffect(() => {
    if (!hydrated) return;
    const params = new URLSearchParams();
    for (const field of config.fields) {
      const value = values[field.key];
      if (value !== undefined && value !== field.defaultValue) {
        params.set(field.key, String(value));
      }
    }
    const query = params.toString();
    const next = `${window.location.pathname}${query ? `?${query}` : ""}`;
    window.history.replaceState(null, "", next);
  }, [values, config.fields, hydrated]);

  const result = config.interpret(values);

  const update = useCallback((key: string, raw: string) => {
    const parsed = Number(raw.replace(",", "."));
    if (!Number.isFinite(parsed)) return;
    setValues((prev) => ({ ...prev, [key]: parsed }));
  }, []);

  const copyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }, []);

  const reset = useCallback(() => {
    setValues(defaults);
  }, [defaults]);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="space-y-7">
          {config.fields.map((field) => {
            const value = values[field.key] ?? field.defaultValue;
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
                      spellCheck={false}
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
                {field.help ? (
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">{field.help}</p>
                ) : null}
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={copyLink}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
          >
            {copied ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" aria-hidden="true" />
            )}
            {copied ? "Link gekopieerd" : "Kopieer deze berekening"}
          </button>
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
            Geschatte misgelopen omzet
          </p>
          <p className="mt-3 text-5xl font-black tabular-nums tracking-tight text-slate-900">
            {formatEuro(result.monthly)}
          </p>
          <p className="mt-1 text-sm font-medium text-slate-600">per maand</p>
          <div className="mt-5 space-y-2 border-t border-amber-500/20 pt-4 text-sm text-slate-700">
            <div className="flex items-center justify-between gap-3">
              <span>Per jaar</span>
              <span className="font-bold tabular-nums text-slate-900">{formatEuro(result.yearly)}</span>
            </div>
            {result.marginYearly !== undefined ? (
              <div className="flex items-center justify-between gap-3">
                <span>Daarvan brutomarge</span>
                <span className="font-bold tabular-nums text-slate-900">
                  {formatEuro(result.marginYearly)}
                </span>
              </div>
            ) : null}
            <div className="flex items-center justify-between gap-3">
              <span>Gemist per {config.unitLabel}</span>
              <span className="font-bold tabular-nums text-slate-900">
                {formatNumber(result.unitCountMonthly)} per maand
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <p className="text-sm leading-relaxed text-slate-600">
            Dit is een rekenmodel, geen belofte. Het telt alleen wat je zelf invult: aantal
            gemiste aanvragen, gemiddelde waarde en het deel dat je anders had kunnen
            afronden.
          </p>
          <Link
            href={config.ctaHref}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
          >
            {config.ctaLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export { formatEuro };
