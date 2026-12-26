import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileClock, Repeat2, TrendingDown } from "lucide-react";
import SiteNav from "@/components/site-nav";
import SiteFooter from "@/components/site-footer";
import { OffertesCalculator } from "@/components/calculators";
import { withPageSocialMetadata } from "@/lib/page-metadata";

const PAGE_URL = "https://www.bonanza-labs.com/tools/gemiste-offertes";

export const metadata: Metadata = withPageSocialMetadata({
  title: "Wat kost een offerte zonder opvolging? | Reken het uit",
  description:
    "Bereken met je eigen cijfers wat offertes zonder opvolging je per maand kosten. Rekenmodel voor bouw en installatie, met omzet en brutomarge.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Wat kost een offerte zonder opvolging? | BonanzaLabs",
    description:
      "Offertes die je niet opvolgt, doorgerekend: misgelopen omzet per maand en per jaar, inclusief de marge die blijft liggen.",
    url: PAGE_URL,
    type: "website",
  },
});

const assumptions = [
  {
    icon: FileClock,
    title: "Twee weken stilte is geen nee",
    text: "De meeste offertes verdwijnen niet omdat de klant nee zei, maar omdat er niets meer gebeurde. Deze calculator rekent dat verschil door.",
  },
  {
    icon: Repeat2,
    title: "Eén herinnering, één belletje",
    text: "We rekenen alleen met het deel dat met tijdige opvolging alsnog wordt gewonnen. Geen nieuwe leads, geen extra marketing.",
  },
  {
    icon: TrendingDown,
    title: "Omzet is niet winst",
    text: "Na materiaal en onderaanneming blijft er bij installatie vaak 25–40% marge over. Dat tonen we apart, zodat je niet met omzet rekent die je niet houdt.",
  },
];

const faqs = [
  {
    question: "Wat kost een gemiste offerte gemiddeld?",
    answer:
      "Bij een gemiddelde opdracht van €2.400 en 30% kans dat tijdige opvolging de klus binnenhaalt, kost één niet-opgevolgde offerte je ongeveer €720 aan misgelopen omzet. De calculator rekent dit door naar maand en jaar met jouw eigen opdrachtwaarde.",
  },
  {
    question: "Hoeveel offertes blijven er echt liggen?",
    answer:
      "Dat verschilt per bedrijf, maar het patroon is herkenbaar: offertes worden verstuurd in een drukke week, en in de week daarna is er geen moment om terug te bellen. Tel een maand lang hoeveel offertes na veertien dagen nog geen tweede contact hebben gehad. Dat is je nulmeting.",
  },
  {
    question: "Is dit hetzelfde als TradeFlow?",
    answer:
      "Nee. Dit is een rekenmodel dat laat zien wat opvolging je oplevert. TradeFlow is de flow die de opvolging daadwerkelijk doet: herinnering, belmoment en een seintje wanneer een offerte afkoelt.",
  },
  {
    question: "Klopt de uitkomst precies?",
    answer:
      "Nee. Het is een schatting op basis van jouw aannames over opdrachtwaarde, conversie en marge. De waarde zit in de orde van grootte: bij een uitkomst van duizenden euro's per maand loont meten; bij een paar tientjes is dit niet je grootste probleem.",
  },
];

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Gemiste offertes calculator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: PAGE_URL,
  description:
    "Rekenmodel dat met eigen cijfers berekent wat offertes zonder opvolging een bouw- of installatiebedrijf per maand en per jaar kosten.",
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
    { "@type": "ListItem", position: 3, name: "Gemiste offertes", item: PAGE_URL },
  ],
};

export default function GemisteOffertesPage() {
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
            Rekenmodel voor bouw en installatie
          </div>
          <h1 className="mt-6 text-balance text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Wat kost een offerte die je niet opvolgt?
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
            Je stuurt een offerte, de week loopt vol, en veertien dagen later is het stil.
            Vul je eigen cijfers in en zie wat dat per maand kost — inclusief de marge die
            blijft liggen. Gratis, zonder e-mailadres.
          </p>
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="mx-auto max-w-5xl">
          <OffertesCalculator />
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
            <strong className="font-semibold text-slate-900">De formule:</strong> offertes
            zonder opvolging per maand × gemiddelde opdrachtwaarde × conversie = misgelopen
            omzet per maand. De brutomarge is dat bedrag × je margepercentage. Alles wat je
            niet invult, wordt niet meegerekend.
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
            Laat meten hoeveel offertes er echt blijven liggen
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-300">
            Een calculator rekent met wat je denkt. Een quickscan kijkt in je offerteproces:
            hoeveel er uitgaan, welke opvolging krijgen en waar het stilvalt.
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
              href="/tools/gemiste-reserveringen"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
            >
              Ik zit in de horeca
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
