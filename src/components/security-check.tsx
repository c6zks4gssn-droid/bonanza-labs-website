"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowRight, CheckCircle2, ShieldAlert, ShieldCheck } from "lucide-react";

interface Check {
  id: string;
  label: string;
  weight: number;
  points: number;
  detail: string;
  fix: string;
}

interface TopItem {
  id: string;
  label: string;
  fix: string;
}

interface Result {
  url: string;
  score: number;
  band: "A" | "B" | "C" | "D";
  bandLabel: string;
  checks: Check[];
  top: TopItem[];
}

const BAND_CLASS: Record<Result["band"], string> = {
  A: "border-emerald-200 bg-emerald-50 text-emerald-800",
  B: "border-lime-200 bg-lime-50 text-lime-800",
  C: "border-amber-200 bg-amber-50 text-amber-800",
  D: "border-red-200 bg-red-50 text-red-800",
};

export default function SecurityCheck() {
  const [url, setUrl] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!url.trim()) {
      setError("Vul je website of domein in.");
      return;
    }
    setState("loading");
    setError("");
    setResult(null);
    try {
      const response = await fetch("/api/security-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(data.error || "De check lukte niet. Probeer het opnieuw.");
        setState("error");
        return;
      }
      setResult(data as Result);
      setState("done");
    } catch {
      setError("De check lukte niet. Probeer het opnieuw.");
      setState("error");
    }
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <label htmlFor="security-url" className="text-sm font-semibold text-slate-900">
          Welke site mogen we bekijken?
        </label>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <input
            id="security-url"
            name="url"
            type="text"
            inputMode="url"
            autoComplete="url"
            placeholder="bonanza-labs.com"
            maxLength={200}
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 focus:border-amber-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          />
          <button
            type="submit"
            disabled={state === "loading"}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
          >
            {state === "loading" ? "Bezig…" : "Check mijn site"}
            {state === "loading" ? null : <ArrowRight className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-slate-500">
          Alleen je eigen site of een site waarvoor je toestemming hebt. We lezen publieke
          headers en DNS — geen poorten, geen wachtwoorden, geen aanval.
        </p>
        {error ? (
          <p className="mt-3 text-sm text-red-600" role="alert">
            {error}
          </p>
        ) : null}
      </form>

      {result ? (
        <div className="mx-auto max-w-4xl space-y-6">
          <div className={`rounded-3xl border p-6 sm:p-8 ${BAND_CLASS[result.band]}`} role="status">
            <p className="text-sm font-semibold uppercase tracking-wide opacity-80">
              {result.url}
            </p>
            <div className="mt-3 flex flex-wrap items-end gap-4">
              <p className="text-5xl font-black leading-none">
                {result.score}
                <span className="text-2xl font-bold opacity-60">/100</span>
              </p>
              <div>
                <p className="text-xl font-black">Cijfer {result.band}</p>
                <p className="text-sm font-medium opacity-80">{result.bandLabel}</p>
              </div>
            </div>
          </div>

          {result.top.length > 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="flex items-center gap-2 text-lg font-black text-slate-900">
                <AlertTriangle className="h-5 w-5 text-amber-600" aria-hidden="true" />
                Begin hiermee
              </h2>
              <ol className="mt-4 space-y-3">
                {result.top.map((item, index) => (
                  <li key={item.id} className="text-sm leading-relaxed text-slate-700">
                    <span className="font-bold text-slate-900">
                      {index + 1}. {item.label}
                    </span>{" "}
                    — {item.fix}
                  </li>
                ))}
              </ol>
            </div>
          ) : null}

          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-lg font-black text-slate-900">Alle onderdelen</h2>
            <ul className="mt-4 space-y-3">
              {result.checks.map((check) => {
                const ok = check.points === check.weight;
                const partial = !ok && check.points > 0;
                const Icon = ok ? CheckCircle2 : partial ? AlertTriangle : ShieldAlert;
                const tone = ok ? "text-emerald-600" : partial ? "text-amber-600" : "text-red-600";
                return (
                  <li key={check.id} className="flex items-start gap-3 border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                    <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${tone}`} aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-semibold text-slate-900">{check.label}</p>
                        <p className="text-xs font-semibold tabular-nums text-slate-500">
                          {check.points}/{check.weight}
                        </p>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{check.detail}</p>
                      {!ok ? (
                        <p className="mt-1 text-sm leading-relaxed text-slate-500">
                          <span className="font-semibold text-slate-700">Fix:</span> {check.fix}
                        </p>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-3xl bg-slate-900 p-6 text-center sm:p-8">
            <ShieldCheck className="mx-auto h-6 w-6 text-amber-300" aria-hidden="true" />
            <h2 className="mt-3 text-xl font-black text-white">
              Laat deze punten rechtzetten
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
              Security hardening: headers, CSP, TLS en mailauthenticatie in orde maken, met een
              korte oplevering en controle. Vaste prijs, via offerte.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
            >
              Plan een gesprek
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}
