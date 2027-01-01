import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock3, Layers, Target } from "lucide-react";
import SiteNav from "@/components/site-nav";
import SiteFooter from "@/components/site-footer";
import AiPotentieelCheck from "@/components/ai-potentieel-check";
import { PRICES, formatEuro } from "@/lib/pricing";
import { withPageSocialMetadata } from "@/lib/page-metadata";

const PAGE_URL = "https://www.bonanza-labs.com/tools/ai-check";

export const metadata: Metadata = withPageSocialMetadata({
  title: "AI-potentieel check: wat kan AI je opleveren?",
  description:
    "Bereken met je eigen cijfers hoeveel uren en euro's er jaarlijks te winnen zijn met AI. Zonder account; je e-mail is alleen nodig als je de uitkomst wilt ontvangen.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "AI-potentieel check: wat kan AI je opleveren?",
    description:
      "Vul aantal mensen, uren en uurtarief in en zie wat er jaarlijks te winnen is — en welk AI-traject erbij past.",
    url: PAGE_URL,
    type: "website",
  },
});

const assumptions = [
  {
    icon: Layers,
    title: "Van uren naar kosten",
    text: "Medewerkers, uren per week en het all-in uurtarief geven de jaarlijkse kosten van het werk dat je nu met de hand doet.",
  },
  {
    icon: Target,
    title: "Niet alles verdwijnt",
    text: "AI neemt een deel over. Hoe meer pilots al lopen of productie, hoe hoger het deel dat realistisch over te dragen is: 20 tot 60 procent.",
  },
  {
    icon: Clock3,
    title: "Wat het model niet weet",
    text: "Kwaliteit, foutkosten en doorlooptijd zitten er niet in. De check geeft een orde van grootte, geen businesscase.",
  },
];

const faqs = [
  {
    question: "Klopt de uitkomst?",
    answer:
      "Nee, het is een indicatie op basis van jouw aannames over aantal mensen, uren, uurtarief en hoe ver AI al is ingevoerd. De waarde zit in de orde van grootte: bij een uitkomst van honderdduizend euro per jaar loont een scan; bij een paar duizend euro is dit niet je grootste probleem.",
  },
  {
    question: "Wat betekent 'realistisch over te dragen'?",
    answer:
      "Niet al het werk verdwijnt en niet elke taak verdient automatisering. Zonder ervaring is 20 tot 35 procent realistisch; met pilots die lopen 30 tot 50 procent; als AI al in productie is 40 tot 60 procent.",
  },
  {
    question: "Wat kost de AI-scan?",
    answer: `De AI Readiness Scan kost ${formatEuro(PRICES.aiReadinessScan)} eenmalig, tweeweken, en wordt verrekend met de eerste maand als je daarna doorgaat. Daarna kost de AI-afdeling ${formatEuro(PRICES.aiDepartmentBasis)} per maand (basis) of ${formatEuro(PRICES.aiDepartmentEmbedded)} per maand (embedded).`,
  },
  {
    question: "Wat is het verschil met de AI-afdeling?",
    answer:
      "Deze check is een rekenmodel dat je zelf invult. De AI-afdeling is het traject waarin wij de roadmap maken, de agents bouwen en het beheer op ons nemen. De check helpt om te bepalen of zo'n gesprek de moeite is.",
  },
];

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "AI-potentieel check",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: PAGE_URL,
  description:
    "Rekenmodel dat met eigen cijfers het jaarlijkse besparingspotentieel van AI berekent: medewerkers, uren, uurtarief en adoptie.",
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
    { "@type": "ListItem", position: 3, name: "AI-potentieel check", item: PAGE_URL },
  ],
};

export default function AiCheckPage() {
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
            Rekenmodel voor grotere organisaties
          </div>
          <h1 className="mt-6 text-balance text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Hoeveel kan AI bij jullie opleveren?
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
            Vul aantal mensen, uren en uurtarief in. De check laat zien wat het werk nu kost,
            welk deel realistisch over te dragen is en welk AI-traject erbij past. Gratis; je
            e-mail is alleen nodig als je de uitkomst in je mailbox wilt.
          </p>
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="mx-auto max-w-5xl">
          <AiPotentieelCheck />
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-balance text-2xl font-bold tracking-tight text-slate-900">
            Hoe deze berekening werkt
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
          <p className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-relaxed text-slate-600">
            <strong className="font-semibold text-slate-900">De formule:</strong> medewerkers ×
            uren per week × 52 × uurtarief = kosten per jaar. Dat bedrag × het overdraagbare deel
            is het geschatte besparingspotentieel. Alles wat je niet invult, wordt niet
            meegerekend.
          </p>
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
            Laat de cijfers toetsen in een scan
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-300">
            De check rekent met wat je denkt. De AI Readiness Scan kijkt twee weken in je
            processen, data en tools en levert een roadmap met een KPI-baseline.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
            >
              Plan een AI-scan van 30 minuten
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/ai-afdeling"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
            >
              Bekijk de AI-afdeling
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
