import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import SiteFooter from "@/components/site-footer";
import SiteNav from "@/components/site-nav";
import { PRICES, formatEuro } from "@/lib/pricing";

const audience = [
  "Je hebt ideeën genoeg, maar niemand die ze uitvoert.",
  "Je agents of automatiseringen draaien niet door als de pilot stopt.",
  "Leveranciers, tools en data lopen door elkaar.",
  "Je wilt AI inzetten zonder data of regie uit handen te geven.",
];

const pillars = [
  {
    title: "Strategie & governance",
    text: "12-maands roadmap, modelkeuze (cloud of lokaal), AI-beleid, rollen en een heldere KPI-baseline.",
    icon: Workflow,
  },
  {
    title: "Bouw",
    text: "AI-agents, support- en contentautomatisering, SEO/GEO en rapportage. In productie, met menselijke goedkeuring waar het geld of klanten raakt.",
    icon: Bot,
  },
  {
    title: "Beheer & meting",
    text: "Monitoring, kwaliteit, incidenten, maandrapport en bijsturen op cijfers.",
    icon: BarChart3,
  },
];

const tiers = [
  {
    name: "AI Readiness Scan",
    price: formatEuro(PRICES.aiReadinessScan),
    unit: "eenmalig, excl. btw",
    text: "Twee weken: audit van processen, data en tools, quick wins, 12-maands roadmap en KPI-baseline. Wordt verrekend met de eerste maand.",
    highlight: false,
  },
  {
    name: "AI-afdeling — Basis",
    price: formatEuro(PRICES.aiDepartmentBasis),
    unit: "per maand, excl. btw",
    text: "± 6 dagen per maand. Roadmap, governance, prioriteiten, aansturen van de uitvoering en maandrapport. Zes maanden minimum.",
    highlight: true,
  },
  {
    name: "AI-afdeling — Embedded",
    price: formatEuro(PRICES.aiDepartmentEmbedded),
    unit: "per maand, excl. btw",
    text: "± 10 dagen per maand, vanaf maand 4. Meerdere werkstromen live; stuurt interne en externe bouwers aan.",
    highlight: false,
  },
];

const projects = [
  { name: "Support-agent (chat en ticket-triage)", price: PRICES.aiProjectSupport },
  { name: "Voice-agent (telefonie, NL/EN, overdracht naar mens)", price: PRICES.aiProjectVoice },
  { name: "KYC- en fraudetriage (met auditlog)", price: PRICES.aiProjectKyc },
  { name: "Contentpipeline (guides, FAQ, schema)", price: PRICES.aiProjectContent },
];

const faq = [
  {
    q: "Wat is een fractional Head of AI?",
    a: "Iemand die de AI-agenda leidt zonder dat je een fulltime dienstverband aangaat: vaste dagen per maand, besluitrecht binnen het budget en verantwoording over resultaten.",
  },
  {
    q: "Waarom minimaal zes maanden?",
    a: "Resultaten op het gebied van support, SEO en GEO komen pas na drie tot zes maanden. Bij een kortere termijn kun je niet bijsturen op cijfers.",
  },
  {
    q: "Wat kost het?",
    a: `De Readiness Scan kost ${formatEuro(PRICES.aiReadinessScan)} en wordt verrekend met de eerste maand. Daarna kost de basis ${formatEuro(PRICES.aiDepartmentBasis)} per maand; embedded ${formatEuro(PRICES.aiDepartmentEmbedded)} per maand. Projecten worden apart geoffreerd.`,
  },
  {
    q: "Wat als we minder willen?",
    a: "Dan beginnen we met de Readiness Scan of met één project tegen een vast tarief. Kleinere scope, geen korting op hetzelfde werk.",
  },
  {
    q: "Kunnen jullie bij ons in de systemen?",
    a: "Ja, met een geheimhoudingsverklaring en een verwerkersovereenkomst. Wijzigingen gaan via een pull request en review; wij beheren geen spelersgelden.",
  },
  {
    q: "Doen jullie ook de uitvoering?",
    a: "Ja. Wij bouwen en beheren zelf, of sturen jullie developers aan als het team er al is.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI-afdeling als dienst",
  provider: {
    "@type": "Organization",
    name: "BonanzaLabs",
    url: "https://www.bonanza-labs.com",
  },
  areaServed: {
    "@type": "Country",
    name: "Netherlands",
  },
  serviceType: "Fractional head of AI: strategy, build and management of AI agents",
  url: "https://www.bonanza-labs.com/ai-afdeling",
  offers: [
    {
      "@type": "Offer",
      name: "AI Readiness Scan",
      price: (PRICES.aiReadinessScan / 100).toString(),
      priceCurrency: "EUR",
    },
    {
      "@type": "Offer",
      name: "AI-afdeling — Basis",
      price: (PRICES.aiDepartmentBasis / 100).toString(),
      priceCurrency: "EUR",
    },
    {
      "@type": "Offer",
      name: "AI-afdeling — Embedded",
      price: (PRICES.aiDepartmentEmbedded / 100).toString(),
      priceCurrency: "EUR",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function AiAfdelingPage() {
  return (
    <main id="main-content" className="light-site light-subpage min-h-screen">
      <SiteNav active="/ai-afdeling" />

      {/* Beide schema's hieronder zijn auteur-constanten uit dit bestand (geen
          invoer van gebruikers), dus veilig om als JSON-LD in te sluiten. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="relative px-6 pb-20 pt-36">
        <div className="relative mx-auto max-w-5xl text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-sm font-semibold text-cyan-200">
            <Bot className="h-4 w-4" />
            AI-afdeling · voor grotere organisaties
          </div>
          <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-black tracking-tight md:text-6xl">
            Je eigen AI-afdeling, zonder ze te hoeven bouwen.
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-white/60">
            BonanzaLabs neemt de AI-agenda over: roadmap, agents in productie en het beheer
            eromheen. Eén aanspreekpunt, vaste maandprijs, zes maanden minimum.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              data-track="ai-afdeling-scan"
              data-cta="ai-afdeling-hero"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-500 px-7 py-4 font-bold text-white hover:opacity-90"
            >
              Plan een AI-scan van 30 minuten <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#model"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-7 py-4 font-semibold text-white/80 hover:border-white/30"
            >
              Bekijk het model
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0A0E18] px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">Voor wie</p>
          <h2 className="mt-4 text-3xl font-black md:text-4xl">Wanneer een AI-afdeling ontbreekt</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {audience.map((item) => (
              <article key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" />
                <p className="text-sm leading-relaxed text-white/70">{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-300">Wat je krijgt</p>
        <h2 className="mt-4 text-3xl font-black md:text-4xl">Drie pijlers, één aanspreekpunt</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article key={pillar.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <Icon className="h-7 w-7 text-violet-300" />
                <h3 className="mt-4 font-bold">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{pillar.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section id="model" className="border-y border-white/10 bg-[#0A0E18] px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">Het model</p>
          <h2 className="mt-4 text-3xl font-black md:text-4xl">Beginnen met een scan, daarna een vast ritme</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {tiers.map((tier) => (
              <article
                key={tier.name}
                className={`rounded-3xl border p-7 ${
                  tier.highlight
                    ? "border-cyan-400/50 bg-gradient-to-br from-cyan-500/15 via-violet-500/10 to-[#0D1220]"
                    : "border-white/10 bg-white/[0.03]"
                }`}
              >
                <h3 className="text-xl font-black">{tier.name}</h3>
                <p className="mt-3 text-3xl font-black">{tier.price}</p>
                <p className="text-sm text-white/55">{tier.unit}</p>
                <p className="mt-4 text-sm leading-relaxed text-white/65">{tier.text}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="font-bold">Projecten (apart, vast tarief)</h3>
              <ul className="mt-3 space-y-2 text-sm text-white/70">
                {projects.map((project) => (
                  <li key={project.name} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                    {project.name} — {formatEuro(project.price)}
                  </li>
                ))}
              </ul>
            </div>
            <div className="text-sm leading-relaxed text-white/60">
              <p>Alle prijzen excl. btw. Betaling per maand vooraf, factuurtermijn 14 dagen.</p>
              <p className="mt-2">
                Looptijd zes maanden; daarna maandelijks opzegbaar met 60 dagen opzegtermijn.
              </p>
              <p className="mt-2">
                We doen geen waardebepaling, geen juridisch of fiscaal advies en geen
                licentie-aanvragen. We geven geen garantie op posities in zoekmachines,
                AI-citaten of omzet.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-300">Vragen</p>
        <h2 className="mt-4 text-3xl font-black md:text-4xl">Veelgestelde vragen</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {faq.map((item) => (
            <article key={item.q} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <h3 className="font-bold">{item.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{item.a}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="px-6 pb-20">
        <div className="mx-auto max-w-4xl rounded-3xl border border-cyan-400/20 bg-cyan-400/5 p-8 text-center md:p-12">
          <h2 className="text-3xl font-black">Eerst een gesprek van 30 minuten</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-white/60">
            We bekijken waar AI het meeste oplevert, wat er al ligt en of dit model past.
            Daarna besluit je of we de Readiness Scan starten.
          </p>
          <Link
            href="/contact"
            data-track="ai-afdeling-scan"
            data-cta="ai-afdeling-footer"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-500 px-7 py-4 font-bold text-white hover:opacity-90"
          >
            Plan een AI-scan van 30 minuten <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
