import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bot, Calculator, HardHat, Search, ShieldCheck, UtensilsCrossed } from "lucide-react";
import SiteNav from "@/components/site-nav";
import SiteFooter from "@/components/site-footer";
import { withPageSocialMetadata } from "@/lib/page-metadata";

const PAGE_URL = "https://www.bonanza-labs.com/tools";

export const metadata: Metadata = withPageSocialMetadata({
  title: "Rekentools: gemiste reserveringen, offertes en AI-potentieel",
  description:
    "Drie gratis rekenmodellen plus twee site-checks (security en GEO): wat gemiste reserveringen, offertes en AI-potentieel je opleveren, en of Google en AI je site kunnen lezen.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Rekentools: gemiste reserveringen, offertes en AI-potentieel",
    description:
      "Bereken wat gemiste reserveringen, niet-opgevolgde offertes en AI je kosten of opleveren. Met je eigen cijfers.",
    url: PAGE_URL,
    type: "website",
  },
});

const tools = [
  {
    href: "/tools/gemiste-reserveringen",
    icon: UtensilsCrossed,
    sector: "Horeca",
    title: "Gemiste reserveringen",
    text: "Telefoon tijdens de dienst, berichten na sluitingstijd: bereken wat elke gemiste aanvraag je per maand kost.",
    cta: "Bereken je gemiste omzet",
  },
  {
    href: "/tools/security-check",
    icon: ShieldCheck,
    sector: "Elke site",
    title: "Security-check",
    text: "Headers, CSP, TLS en mailauthenticatie: zie in seconden hoe je site ervoor staat en wat je eerst fixt.",
    cta: "Check je site",
  },
  {
    href: "/tools/geo-scan",
    icon: Search,
    sector: "Elke site",
    title: "GEO-scan",
    text: "Kan AI je site lezen? Tekst in de HTML, AI-crawlers, schema, llms.txt en sitemap — met score en drie fixes.",
    cta: "Check je GEO-basis",
  },
  {
    href: "/tools/ai-check",
    icon: Bot,
    sector: "Grotere organisaties",
    title: "AI-potentieel",
    text: "Mensen, uren en uurtarief: bereken wat er jaarlijks te winnen is met AI en welk traject erbij past.",
    cta: "Bereken je potentieel",
  },
  {
    href: "/tools/gemiste-offertes",
    icon: HardHat,
    sector: "Bouw en installatie",
    title: "Offertes zonder opvolging",
    text: "Offertes die na veertien dagen stil worden: bereken wat tijdige opvolging je aan opdrachten oplevert.",
    cta: "Bereken je gemiste opdrachten",
  },
];

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.bonanza-labs.com" },
    { "@type": "ListItem", position: 2, name: "Tools", item: PAGE_URL },
  ],
};

export default function ToolsPage() {
  return (
    <main id="main-content" className="light-site light-subpage min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <SiteNav />

      <section className="px-6 pb-12 pt-36">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto inline-flex rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm font-semibold text-amber-700">
            Gratis, geen account nodig
          </div>
          <h1 className="mt-6 text-balance text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Reken eerst uit wat het je kost
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
            Reken met je eigen cijfers — en check in seconden de techniek van je site:
            security en GEO. Drie rekenmodellen, de security-check en de GEO-scan. Zonder account.
          </p>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group flex flex-col rounded-3xl border border-slate-200 bg-white p-7 transition hover:border-amber-400 hover:shadow-lg"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10">
                  <tool.icon className="h-5 w-5 text-amber-600" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {tool.sector}
                </span>
              </div>
              <h2 className="mt-5 text-xl font-bold tracking-tight text-slate-900">
                {tool.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{tool.text}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-900">
                {tool.cta}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-4xl rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <div className="flex items-start gap-3">
            <Calculator className="mt-0.5 h-5 w-5 text-slate-500" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-slate-600">
              Alle tools rekenen alleen met wat je zelf invult; de waarden staan in de link,
              niet in een database. Alleen als je bij de AI-check je e-mail invult om de
              uitkomst te ontvangen, bewaren we dat e-mailadres en je berekening
              (twee jaar, zie de privacyverklaring).
            </p>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
