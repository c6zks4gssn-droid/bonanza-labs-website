import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, PhoneMissed, Clock3, TrendingDown } from "lucide-react";
import SiteNav from "@/components/site-nav";
import SiteFooter from "@/components/site-footer";
import { HorecaCalculator } from "@/components/calculators";
import { withPageSocialMetadata } from "@/lib/page-metadata";

const PAGE_URL = "https://www.bonanza-labs.com/tools/gemiste-reserveringen";

export const metadata: Metadata = withPageSocialMetadata({
  title: "Wat kost een gemiste reservering? | Reken het uit",
  description:
    "Vul je eigen cijfers in en zie wat gemiste telefoontjes en reserveringsaanvragen je per maand kosten. Rekenmodel voor horeca, met omzet en brutomarge.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Wat kost een gemiste reservering? | BonanzaLabs",
    description:
      "Gemiste reserveringen, doorgerekend met jouw cijfers: omzet per maand, per jaar en de brutomarge die je misloopt.",
    url: PAGE_URL,
    type: "website",
  },
});

const assumptions = [
  {
    icon: PhoneMissed,
    title: "Alleen wat je zelf invult",
    text: "De calculator gebruikt jouw aantal gemiste aanvragen, jouw gemiddelde besteding en jouw conversie. Geen branchegemiddelden die niet over jouw zaak gaan.",
  },
  {
    icon: Clock3,
    title: "Een week telt door naar een maand",
    text: "We rekenen een week gemiste aanvragen door naar 52/12 weken per maand, zodat seizoenspieken niet worden weggemiddeld.",
  },
  {
    icon: TrendingDown,
    title: "Omzet is niet winst",
    text: "Daarom tonen we ook de brutomarge. Bij 30–35% foodcost blijft er ongeveer 65% over van de omzet die je misloopt.",
  },
];

const faqs = [
  {
    question: "Wat kost een gemiste reservering gemiddeld?",
    answer:
      "Dat hangt volledig af van je gemiddelde besteding per tafel en het deel van de bellers dat anders had geboekt. Met een gemiddelde besteding van €95 en 70% conversie kost één gemiste reservering je ongeveer €66 aan omzet. De calculator rekent dit door naar maand en jaar met jouw eigen cijfers.",
  },
  {
    question: "Hoe weet ik hoeveel reserveringen ik mis?",
    answer:
      "Tel een week lang elke keer dat de telefoon overgaat terwijl niemand kan opnemen, plus de berichten die na sluitingstijd binnenkomen. Dat getal is je nulmeting. Herhaal het een tweede week om te zien of het stabiel is voordat je conclusies trekt.",
  },
  {
    question: "Is dit hetzelfde als een AI-telefonist?",
    answer:
      "Nee. Dit is een rekenmodel, geen product en geen garantie. Het laat zien wat er misloopt; of een AI-telefonist of een betere reserveringsflow dat oplost, hangt af van je zaak. Bonanza Voice is de telefonie-oplossing, ServeFlow de reserveringsflow.",
  },
  {
    question: "Klopt de uitkomst precies?",
    answer:
      "Nee, en dat claimen we niet. Het is een schatting met jouw aannames. De waarde zit in de orde van grootte: als er €2.000 per maand uitkomt, is het de moeite om te meten; komt er €80 uit, dan is dit je grootste probleem niet.",
  },
];

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Gemiste reserveringen calculator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: PAGE_URL,
  description:
    "Rekenmodel dat met eigen cijfers berekent wat gemiste reserveringen een horecazaak per maand en per jaar kosten.",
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
    { "@type": "ListItem", position: 3, name: "Gemiste reserveringen", item: PAGE_URL },
  ],
};

export default function GemisteReserveringenPage() {
  return (
    <main id="main-content" className="light-site light-subpage min-h-screen">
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
            Rekenmodel voor horeca
          </div>
          <h1 className="mt-6 text-balance text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Wat kost een gemiste reservering je per maand?
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
            De telefoon gaat tijdens de dienst, een bericht komt na sluitingstijd binnen, en
            de gast boekt ergens anders. Vul je eigen cijfers in en zie wat dat per maand
            kost — inclusief de marge die je misloopt. Gratis, geen e-mailadres nodig.
          </p>
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="mx-auto max-w-5xl">
          <HorecaCalculator />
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
            <strong className="font-semibold text-slate-900">De formule:</strong> gemiste
            aanvragen per week × 52 ÷ 12 × gemiddelde besteding × conversie = misgelopen
            omzet per maand. De brutomarge is dat bedrag × je margepercentage. Er zit geen
            verborgen aanname in: alles wat je niet invult, wordt niet meegerekend.
          </p>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-balance text-2xl font-bold tracking-tight text-slate-900">Veelgestelde vragen</h2>
          <div className="mt-8 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200 bg-white p-5"
              >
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
            Wil je weten hoeveel er echt misloopt?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-300">
            Een calculator rekent met wat je denkt. Een quickscan meet wat er werkelijk
            gebeurt: hoeveel aanvragen er binnenkomen, welke je mist en wat er nodig is om ze
            op te vangen.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
            >
              Vraag de quickscan aan
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/tools/gemiste-offertes"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
            >
              Ik zit in de bouw of installatie
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
