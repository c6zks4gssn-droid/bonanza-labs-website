import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Eye, Search, Wrench } from "lucide-react";
import SiteNav from "@/components/site-nav";
import SiteFooter from "@/components/site-footer";
import GeoCheck from "@/components/geo-check";
import { withPageSocialMetadata } from "@/lib/page-metadata";

const PAGE_URL = "https://www.bonanza-labs.com/tools/geo-scan";

export const metadata: Metadata = withPageSocialMetadata({
  title: "GEO-scan: kan AI je site lezen en citeren?",
  description:
    "Gratis check of je site klaar is voor Google en AI: tekst in de server-HTML, AI-crawlers, structured data, llms.txt, sitemap en meta. Je ziet je score en de drie belangrijkste fixes — zonder account.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "GEO-scan: kan AI je site lezen en citeren?",
    description:
      "Vul je domein in en zie of zoekmachines en AI-assistenten je content kunnen lezen: server-HTML, GPTBot-toegang, JSON-LD, llms.txt en sitemap.",
    url: PAGE_URL,
    type: "website",
  },
});

const assumptions = [
  {
    icon: Eye,
    title: "Alleen publieke informatie",
    text: "We halen je homepage op zoals een bezoeker en zoals een AI-crawler dat doen, plus robots.txt, sitemap.xml en llms.txt. Geen wachtwoorden, geen formulieren, geen aanval.",
  },
  {
    icon: Search,
    title: "Waar we op letten",
    text: "Of de tekst in de server-HTML staat (niet pas na JavaScript), of AI-crawlers zoals GPTBot 200 krijgen, hoeveel H1's er zijn, of er JSON-LD is, en of title, description, og:image, llms.txt en sitemap kloppen.",
  },
  {
    icon: Wrench,
    title: "Wat de score betekent",
    text: "90–100: klaar voor Google en AI. 75–89: redelijk. 60–74: kwetsbaar. Onder 60: veel werk. Het is een technische basischeck, geen ranking- of AI-citatiegarantie.",
  },
];

const faqs = [
  {
    question: "Is dit een SEO-rapport?",
    answer:
      "Nee. Dit is de technische basis: kan een crawler je content lezen en vertrouwen? Posities in Google en citaties in ChatGPT/Perplexity meten we apart — dat vraagt Google Search Console en een vast meetmoment.",
  },
  {
    question: "Waarom telt tekst in de server-HTML zo zwaar?",
    answer:
      "Omdat de meeste AI-crawlers geen JavaScript uitvoeren en Google pas na renderen inhoud ziet. Staat je tekst alleen in JavaScript, dan is de pagina voor hen leeg — hoe mooi hij er in de browser ook uitziet.",
  },
  {
    question: "Mag ik elke site invullen?",
    answer:
      "Alleen je eigen site of een site waarvoor je toestemming hebt. De check doet alleen gewone GET-verzoeken met een normale user-agent.",
  },
  {
    question: "Bewaren jullie mijn gegevens?",
    answer:
      "De check is anoniem: het domein wordt niet opgeslagen en er is geen account of e-mailadres nodig. We bewaren alleen een technische teller om misbruik te voorkomen.",
  },
];

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "GEO-scan",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: PAGE_URL,
  description:
    "Gratis check of een website leesbaar is voor zoekmachines en AI-assistenten: server-HTML, AI-crawler-toegang, H1, JSON-LD, meta, llms.txt, sitemap en robots.txt, met score en fix-punten.",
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
    { "@type": "ListItem", position: 3, name: "GEO-scan", item: PAGE_URL },
  ],
};

export default function GeoScanPage() {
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
            Gratis GEO-scan
          </div>
          <h1 className="mt-6 text-balance text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Kan AI je site lezen en citeren?
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
            Vul je domein in en zie in een paar seconden of zoekmachines en AI-assistenten je content
            kunnen lezen: staat de tekst in de server-HTML, krijgen AI-crawlers als GPTBot je pagina,
            is er structured data en een llms.txt? Je krijgt een score en de drie belangrijkste fixes.
          </p>
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="mx-auto max-w-4xl">
          <GeoCheck />
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-balance text-2xl font-bold tracking-tight text-slate-900">
            Hoe deze scan werkt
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
            GEO-basis: content server-rendered, AI-crawlers open, structured data en llms.txt in orde.
            Vaste scope, via offerte.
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
