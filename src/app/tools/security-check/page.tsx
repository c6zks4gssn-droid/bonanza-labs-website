import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Eye, ShieldCheck, Wrench } from "lucide-react";
import SiteNav from "@/components/site-nav";
import SiteFooter from "@/components/site-footer";
import SecurityCheck from "@/components/security-check";
import { withPageSocialMetadata } from "@/lib/page-metadata";

const PAGE_URL = "https://www.bonanza-labs.com/tools/security-check";

export const metadata: Metadata = withPageSocialMetadata({
  title: "Security-check: hoe veilig staat je site?",
  description:
    "Gratis check van je website op headers, CSP, TLS, SPF, DKIM en DMARC. Je ziet je score en de drie punten om als eerste te fixen — zonder account.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Security-check: hoe veilig staat je site?",
    description:
      "Vul je domein in en zie welke basisbescherming ontbreekt: CSP, HSTS, TLS, SPF, DKIM en DMARC, blootliggende bestanden.",
    url: PAGE_URL,
    type: "website",
  },
});

const assumptions = [
  {
    icon: Eye,
    title: "Alleen publieke informatie",
    text: "We lezen de headers van je homepage, je robots- en security.txt en je DNS-records (SPF, DKIM, DMARC). Geen poorten, geen formulieren, geen wachtwoorden.",
  },
  {
    icon: ShieldCheck,
    title: "Waar we op letten",
    text: "De basisbescherming die elke site hoort te hebben: HTTPS-omleiding, HSTS, TLS, CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy en mailauthenticatie.",
  },
  {
    icon: Wrench,
    title: "Wat de score betekent",
    text: "90–100: goed op orde. 75–89: redelijk. 60–74: kwetsbaar. Onder 60: veel werk. Het is een hygiënecheck, geen penetratietest.",
  },
];

const faqs = [
  {
    question: "Is dit een penetratietest?",
    answer:
      "Nee. De check kijkt naar de publieke configuratie: headers, TLS en DNS. Er wordt niets geprobeerd wat schade kan doen en er worden geen wachtwoorden of injecties getest. Voor een echte test met toestemming en scope is er een apart traject.",
  },
  {
    question: "Mag ik elke site invullen?",
    answer:
      "Alleen je eigen site of een site waarvoor je toestemming hebt. De check doet alleen gewone GET-verzoeken, maar het blijft ophouden waar de ander het niet wil.",
  },
  {
    question: "Wat kost het om het te laten rechtzetten?",
    answer:
      "Security hardening is een vaste klus: headers en CSP in orde, TLS en mailauthenticatie (SPF, DKIM, DMARC) ingesteld, en een korte controle achteraf. Vraag een offerte via het contactformulier.",
  },
  {
    question: "Bewaren jullie mijn gegevens?",
    answer:
      "De check is anoniem: het domein dat je invult wordt niet opgeslagen en er is geen account of e-mailadres nodig. We bewaren alleen een technische teller om misbruik te voorkomen.",
  },
];

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Security-check",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: PAGE_URL,
  description:
    "Gratis check van de publieke beveiliging van een website: headers, CSP, TLS, SPF, DKIM en DMARC, met score en fix-punten.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  publisher: {
    "@type": "LocalBusiness",
    name: "BonanzaLabs",
    url: "https://www.bonanza-labs.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Bloedkoraalstraat 49",
      postalCode: "9743 KB",
      addressLocality: "Groningen",
      addressCountry: "NL",
    },
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.bonanza-labs.com" },
    { "@type": "ListItem", position: 2, name: "Tools", item: "https://www.bonanza-labs.com/tools" },
    { "@type": "ListItem", position: 3, name: "Security-check", item: PAGE_URL },
  ],
};

export default function SecurityCheckPage() {
  return (
    <main id="main-content" className="light-site light-subpage min-h-screen">
      {/* Schema's hieronder zijn auteur-constanten uit dit bestand (geen invoer van
          gebruikers) en dus veilig om als JSON-LD in te sluiten. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <SiteNav />

      <section className="px-6 pb-12 pt-36">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mx-auto inline-flex rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm font-semibold text-amber-700">
            Gratis hygiënecheck
          </div>
          <h1 className="mt-6 text-balance text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Hoe veilig staat je site?
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
            Vul je domein in en zie in een paar seconden welke basisbescherming ontbreekt:
            HTTPS-omleiding, HSTS, TLS, CSP, HTTPS-headers en mailauthenticatie. Je krijgt een
            score en de drie punten om als eerste te fixen.
          </p>
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="mx-auto max-w-4xl">
          <SecurityCheck />
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-balance text-2xl font-bold tracking-tight text-slate-900">
            Hoe deze check werkt
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {assumptions.map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6">
                <item.icon className="h-5 w-5 text-amber-600" aria-hidden="true" />
                <h3 className="mt-4 text-base font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-balance text-2xl font-bold tracking-tight text-slate-900">
            Veelgestelde vragen
          </h2>
          <div className="mt-8 space-y-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="group rounded-2xl border border-slate-200 bg-white p-5">
                <summary className="cursor-pointer list-none text-base font-semibold text-slate-900">
                  {faq.question}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-4xl rounded-3xl bg-slate-900 p-8 text-center sm:p-12">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            De punten rechtzetten?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-300">
            Security hardening: headers, CSP, TLS en mailauthenticatie (SPF, DKIM, DMARC) in
            orde brengen, met een korte controle achteraf. Vaste prijs, via offerte.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
            >
              Plan een gesprek
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/tools"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
            >
              Alle tools
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
