"use client";

import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import SiteNav from "@/components/site-nav";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Clock3,
  Loader2,
  MapPin,
  Menu,
  RefreshCcw,
  ShieldCheck,
  X,
} from "lucide-react";
import { PRICES, VOICE_MINUTES, formatEuro, formatEuroPerMinute } from "@/lib/pricing";

// De prijzen komen uit /src/lib/pricing.ts, dezelfde bron als Stripe.
// Zo kan de tekst op deze pagina niet meer uit de winkelprijs lopen.
// Zie dat bestand voor de onderbouwing.

const offers = [
  {
    id: "serveflow-pilot-14-days",
    name: "ServeFlow 14-dagen pilot",
    price: formatEuro(PRICES.serveflowPilot),
    label: "Primaire pilot voor horeca",
    description:
      "Test één duidelijke reserveringsflow in je eigen zaak, zonder abonnement of automatische verlenging.",
    features: [
      "Eén horecalocatie",
      "Eén reserveringsflow",
      "Intake en inrichting door BonanzaLabs",
      "Bevestiging, herinnering en annuleren/wijzigen",
      "Interne reserveringssamenvatting",
      "Evaluatie na 14 dagen",
      `Daarna optioneel beheer vanaf ${formatEuro(PRICES.beheerBasis)} per maand`,
    ],
    highlighted: true,
  },
  {
    id: "flow-assessment-standaard",
    name: "Flow Assessment",
    price: formatEuro(PRICES.flowAssessment),
    label: "Voor complexere aanvragen",
    description:
      "Voor bedrijven met meerdere processen, teams, locaties of integraties die eerst een gedegen implementatieplan nodig hebben.",
    features: [
      "Uitgebreid procesonderzoek",
      "Tijd-lek- en omzet-lekkaart",
      "Risico- en haalbaarheidsanalyse",
      "Prioriteiten en implementatievolgorde",
      "Rapport met concrete vervolgstappen",
      "Reviewcall met besluitadvies",
      "Verrekend bij implementatie binnen 30 dagen",
    ],
    highlighted: false,
  },
];

const pilotScope = [
  { icon: MapPin, title: "Eén locatie", text: "De pilot geldt voor één horecalocatie." },
  { icon: RefreshCcw, title: "Eén flow", text: "We richten één afgesproken reserveringsflow in." },
  { icon: Clock3, title: "14 dagen", text: "De meetperiode duurt veertien dagen na livegang." },
  { icon: ShieldCheck, title: "Geen verlenging", text: "Er start nooit automatisch een abonnement." },
];

// Doorlopend beheer. Bedragen komen uit stripe-products.ts (19700 / 29700 /
// 49700 cent per maand). De inhoud per pakket is op 15-10-2026 door de eigenaar
// goedgekeurd als prijsupdate. Voeg GEEN scope toe die hier niet staat: noem
// geen aantallen flows, locaties, uren of reactietijden zonder overeenkomst.
const managementTiers = [
  {
    id: "beheer-basis",
    name: "Basis",
    price: formatEuro(PRICES.beheerBasis),
    includes: [
      "Maandelijks beheer van je ingerichte oplossing",
      "Kleine aanpassingen aan afgesproken teksten, vragen en antwoorden",
    ],
  },
  {
    id: "beheer-standaard",
    name: "Standaard",
    price: formatEuro(PRICES.beheerStandaard),
    includes: [
      "Alles uit Basis",
      "Maandelijkse evaluatie van hoe de flow loopt",
      "Verbetervoorstellen op basis van die evaluatie",
    ],
  },
  {
    id: "beheer-uitgebreid",
    name: "Uitgebreid",
    price: formatEuro(PRICES.beheerUitgebreid),
    includes: [
      "Alles uit Standaard",
      "Doorvoeren van afgesproken verbeteringen",
      "Samen uitbreiding bespreken en voorbereiden",
    ],
  },
];

// Abonnementen (voorgesteld 21-10-2026, goedgekeurd 02-11-2026). Niet in Stripe:
// afsluiten gaat via een afzonderlijke overeenkomst.
// TODO: per-minuutkosten (ElevenLabs + telefonie) blijven narekenen tegen de bundels.
const subscriptionTiers = [
  {
    id: "abonnement-start",
    name: "Start",
    price: formatEuro(PRICES.abonnementStart),
    minutes: "300 belminuten per maand",
    extra: `Extra minuut ${formatEuroPerMinute(VOICE_MINUTES.start.extraPerMinute)}`,
    includes: [
      "Bonanza Voice óf één ServeFlow-reserveringsflow",
      "Eén locatie, één telefoonnummer",
      "Beantwoordt afgesproken vragen en noteert terugbelverzoeken",
      "Samenvatting per gesprek per e-mail",
      "Kleine tekstaanpassingen per maand",
      "Support per e-mail",
    ],
  },
  {
    id: "abonnement-groei",
    name: "Groei",
    price: formatEuro(PRICES.abonnementGroei),
    minutes: "800 belminuten per maand",
    extra: `Extra minuut ${formatEuroPerMinute(VOICE_MINUTES.groei.extraPerMinute)}`,
    highlighted: true,
    includes: [
      "Bonanza Voice én ServeFlow samen",
      "Eén locatie",
      "Afspraken of reserveringen doorzetten naar je agenda of reserveringssysteem (als koppeling mogelijk is)",
      "Doorverbinden naar jou of een collega",
      "Maandelijkse evaluatie met verbetervoorstellen (tot 1 uur)",
      "Support per e-mail en telefoon",
    ],
  },
  {
    id: "abonnement-pro",
    name: "Pro",
    price: formatEuro(PRICES.abonnementPro),
    minutes: "1.000 belminuten per maand",
    extra: `Extra minuut ${formatEuroPerMinute(VOICE_MINUTES.pro.extraPerMinute)}`,
    includes: [
      "Alles uit Groei",
      "Tot drie locaties of telefoonnummers",
      "Koppeling met je eigen systeem, volgens afspraak",
      "Afgesproken verbeteringen doorvoeren, tot 2 uur per maand",
      "Voorrang bij support en aanpassingen",
    ],
  },
];

export default function PricingPage() {
  const [checkoutProduct, setCheckoutProduct] = useState<string | null>(null);
  const [checkoutError, setCheckoutError] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);

  const startCheckout = async (product: string) => {
    if (!termsAccepted) {
      setCheckoutError("Ga eerst akkoord met de algemene voorwaarden en bevestig dat je de privacyverklaring hebt gelezen.");
      return;
    }

    setCheckoutProduct(product);
    setCheckoutError("");

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.url) {
        throw new Error(data.error || "Checkout kon niet worden gestart");
      }

      window.location.assign(data.url);
    } catch (error) {
      console.error("Checkout error:", error);
      setCheckoutError(
        "Betalen is nu niet beschikbaar. Gebruik het contactformulier, dan controleren we de configuratie.",
      );
      setCheckoutProduct(null);
    }
  };

  return (
    <main id="main-content" className="light-site light-subpage min-h-screen">
      <SiteNav />

      <section className="border-b border-white/10 bg-gradient-to-br from-amber-950/20 via-[#050508] to-blue-950/20 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-300">Begin klein en meetbaar</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-black tracking-tight md:text-6xl">
            Een helder startpunt voor jouw automatisering.
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/60">
            Vergelijk ServeFlow, TradeFlow, Bonanza Voice en het Flow Assessment. Kies een afgebakende pilot, procesonderzoek of een inrichting op maat. Alle prijzen zijn excl. btw.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {offers.map((offer, index) => (
            <motion.article
              key={offer.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className={`relative flex flex-col rounded-3xl border p-8 ${
                offer.highlighted
                  ? "border-amber-400/50 bg-gradient-to-br from-amber-500/15 via-orange-500/8 to-[#0D1220]"
                  : "border-white/10 bg-white/[0.04]"
              }`}
            >
              <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${offer.highlighted ? "bg-amber-300/10 text-amber-200" : "bg-cyan-300/10 text-cyan-200"}`}>
                {offer.label}
              </span>
              <h2 className="mt-5 text-2xl font-black">{offer.name}</h2>
              <p className={`mt-2 text-4xl font-black ${offer.highlighted ? "text-amber-300" : "text-cyan-300"}`}>{offer.price}</p>
              <p className="mt-1 text-sm text-white/60">Eenmalig, excl. btw</p>
              <p className="mt-4 text-sm leading-relaxed text-white/60">{offer.description}</p>
              <ul className="mt-7 flex-1 space-y-3">
                {offer.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-white/75">
                    <Check className={`mt-0.5 h-4 w-4 shrink-0 ${offer.highlighted ? "text-amber-300" : "text-cyan-300"}`} />
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => startCheckout(offer.id)}
                disabled={checkoutProduct !== null}
                data-track="boek-en-betaal"
                data-track-label={offer.id}
                className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-semibold transition disabled:cursor-wait disabled:opacity-60 ${
                  offer.highlighted ? "bg-amber-400 text-black hover:bg-amber-300" : "bg-[#2563EB] hover:bg-[#1D4ED8]"
                }`}
              >
                {checkoutProduct === offer.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
                {checkoutProduct === offer.id ? "Stripe wordt geopend…" : `Boek en betaal ${offer.price}`}
              </button>
            </motion.article>
          ))}
        </div>

        <label className="mt-8 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm text-white/70">
          <input
            type="checkbox"
            checked={termsAccepted}
            onChange={(event) => setTermsAccepted(event.target.checked)}
            className="mt-1 h-4 w-4 accent-amber-400"
          />
          <span>
            Ik ga akkoord met de <Link href="/voorwaarden" className="text-cyan-300 underline">algemene voorwaarden</Link> (<a href="/algemene-voorwaarden-bonanzalabs.pdf" download className="text-cyan-300 underline">PDF</a>) en heb de <Link href="/privacy" className="text-cyan-300 underline">privacyverklaring</Link> gelezen. Ik begrijp dat de ServeFlow-pilot geen omzet, reserveringen of een specifieke daling van no-shows garandeert.
          </span>
        </label>

        {checkoutError && (
          <div className="mt-5 rounded-xl border border-amber-400/30 bg-amber-400/10 px-5 py-4 text-sm text-amber-100" role="alert">
            {checkoutError}
          </div>
        )}
        <p className="mt-4 text-center text-xs text-white/40">Veilige betaling via Stripe. Na betaling plannen we de intake.</p>
      </section>

      <section id="abonnementen" className="mx-auto max-w-6xl px-6 pb-16" aria-labelledby="abonnementen-titel">
        <h2 id="abonnementen-titel" className="mb-4 text-3xl font-black">Abonnementen voor Bonanza Voice en ServeFlow</h2>
        <p className="max-w-3xl text-white/60">
          Voor horeca, bouw en installatie. Wij richten alles in, testen het met je en houden het daarna bij. Belminuten zitten in het maandbedrag. Eenmalige inrichting {formatEuro(PRICES.bonanzaVoiceSetup)} (Start en Groei); bij Pro volgens offerte. Minimale looptijd 3 maanden, daarna maandelijks opzegbaar. Niet gebruikte minuten vervallen aan het eind van de maand; zie de <Link href="/voorwaarden" className="underline">voorwaarden</Link>. Alle prijzen excl. btw.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {subscriptionTiers.map((tier) => (
            <article key={tier.id} className={`flex flex-col rounded-3xl border p-8 ${tier.highlighted ? "border-amber-400/50 bg-amber-500/5" : "border-white/10"}`}>
              <h3 className="text-xl font-black">{tier.name}</h3>
              <p className="mt-3 text-3xl font-black">
                {tier.price}
                <span className="text-base font-semibold text-white/60"> per maand</span>
              </p>
              <p className="mt-1 text-sm text-white/60">Excl. btw · {tier.minutes}</p>
              <p className="text-sm text-white/60">{tier.extra}</p>
              <ul className="mt-5 flex-1 space-y-2 text-sm leading-relaxed text-white/70">
                {tier.includes.map((item) => (
                  <li key={item} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{item}</li>
                ))}
              </ul>
              <Link href="/contact" className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-5 py-3 font-semibold hover:bg-white/5" data-track="prijzen-bespreek" data-track-label={tier.id}>
                Vraag {tier.name} aan <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-white/50">
          Een gesprek duurt vaak een paar minuten; hoeveel gesprekken in een bundel passen hangt af van je bellers. Bij elk gesprek meldt de assistent dat de beller met AI spreekt. Afsluiten gaat via een afzonderlijke overeenkomst, niet via een knop op deze pagina.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16" aria-labelledby="doorlopend-beheer">
        <h2 id="doorlopend-beheer" className="mb-4 text-3xl font-black">Doorlopend beheer</h2>
        <p className="max-w-3xl text-white/60">
          Doorlopend beheer is er in drie vormen, per maand. Dit loopt via een afzonderlijke overeenkomst; de exacte afspraken staan daarin.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {managementTiers.map((tier) => (
            <article key={tier.id} className="rounded-3xl border border-white/10 p-8">
              <h3 className="text-xl font-black">Beheer en Optimalisatie — {tier.name}</h3>
              <p className="mt-3 text-3xl font-black">
                {tier.price}
                <span className="text-base font-semibold text-white/60"> per maand</span>
              </p>
              <p className="mt-1 text-sm text-white/60">Excl. btw</p>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-white/60">
                {tier.includes.map((item) => (
                  <li key={item} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{item}</li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 font-semibold underline"
              >
                Bespreek beheer <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-white/50">
          Deze vorm gaat via een afzonderlijke overeenkomst, niet via een knop op deze pagina.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16" aria-labelledby="extra-diensten">
        <h2 id="extra-diensten" className="mb-4 text-3xl font-black">Subsidiehulp en review-automatisering</h2>
        <p className="max-w-3xl text-white/60">
          Twee losse diensten naast onze automatiseringen. Alle prijzen excl. btw. Je boekt ze via een kennismaking, niet via een knop op deze pagina.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <article id="subsidiehulp" className="rounded-3xl border border-white/10 p-8">
            <h3 className="text-xl font-black">Subsidiehulp</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/60">
              Hulp bij het voorbereiden en indienen van een aanvraag voor een digitaliseringssubsidie, zoals de SNN-regeling Mkb digitalisering en robotisering 2.0.
            </p>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-white/60">
              <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /><span><strong>Subsidiecheck: €195</strong>. In de gratis quickscan bespreken we kort of subsidie voor jou interessant kan zijn. De subsidiecheck is het uitzoekwerk daarna: we toetsen je bedrijf en je plan aan de voorwaarden van de regeling. Neem je daarna aanvraaghulp af, dan verrekenen we dit bedrag.</span></li>
              <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /><span><strong>Aanvraaghulp: €695 vast</strong>. Hulp bij projectplan, begroting en het invullen van de aanvraag. Jij dient de aanvraag zelf in, op naam van je bedrijf.</span></li>
              <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /><span><strong>Succesfee: 8% van de verleende subsidie</strong>, maximaal €2.500. Alleen verschuldigd als de subsidie wordt verleend.</span></li>
            </ul>
            <p className="mt-4 text-sm text-white/50">
              Geen garantie op toekenning: de subsidieverstrekker (bijvoorbeeld SNN) beslist over je aanvraag, en budgetten kunnen op raken voordat een regeling sluit.
            </p>
          </article>
          <article id="review-automatisering" className="rounded-3xl border border-white/10 p-8">
            <h3 className="text-xl font-black">Review-automatisering</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/60">
              Na een bezoek of een afgeronde klus krijgt je klant automatisch een vriendelijk verzoek om een Google-review te schrijven, met een directe link naar je bedrijfsprofiel.
            </p>
            <p className="mt-3 text-3xl font-black">€59<span className="text-base font-semibold text-white/60"> per maand</span></p>
            <p className="mt-1 text-sm text-white/60">Plus €149 eenmalige inrichting. Excl. btw.</p>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-white/60">
              <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />Eén locatie, verzoeken per e-mail (sms of WhatsApp volgens afspraak)</li>
              <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />Eén herinnering, en geen nieuwe verzoeken na een afmelding</li>
              <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />Iedere klant krijgt hetzelfde verzoek: we filteren niet op tevreden klanten en bieden geen beloning voor een review, conform de regels van Google</li>
              <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />Maandelijks opzegbaar</li>
            </ul>
            <p className="mt-4 text-sm text-white/50">We beloven geen aantal reviews of hogere score.</p>
          </article>
        </div>
      </section>

      <section id="ai-afdeling" className="mx-auto max-w-6xl px-6 pb-16" aria-labelledby="ai-afdeling-titel">
        <h2 id="ai-afdeling-titel" className="mb-4 text-3xl font-black">AI-afdeling (doorlopend)</h2>
        <p className="max-w-3xl text-white/60">
          Voor grotere organisaties: wij nemen de AI-agenda over tegen een vaste maandprijs. We starten altijd met de betaalde Readiness Scan en daarna een vast ritme van zes maanden. Alle prijzen excl. btw.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <article className="rounded-3xl border border-white/10 p-8">
            <h3 className="text-xl font-black">AI Readiness Scan</h3>
            <p className="mt-3 text-3xl font-black">{formatEuro(PRICES.aiReadinessScan)}</p>
            <p className="mt-1 text-sm text-white/60">eenmalig, excl. btw · verrekend met de eerste maand</p>
            <p className="mt-4 text-sm leading-relaxed text-white/60">Twee weken: audit van processen, data en tools, quick wins, 12-maands roadmap en KPI-baseline.</p>
          </article>
          <article className="rounded-3xl border border-white/10 p-8">
            <h3 className="text-xl font-black">AI-afdeling — Basis</h3>
            <p className="mt-3 text-3xl font-black">{formatEuro(PRICES.aiDepartmentBasis)}<span className="text-base font-semibold text-white/60"> per maand</span></p>
            <p className="mt-1 text-sm text-white/60">excl. btw · ± 6 dagen per maand · 6 maanden minimum</p>
            <p className="mt-4 text-sm leading-relaxed text-white/60">Roadmap, governance, prioriteiten, aansturen van de uitvoering en maandrapport.</p>
          </article>
          <article className="rounded-3xl border border-white/10 p-8">
            <h3 className="text-xl font-black">AI-afdeling — Embedded</h3>
            <p className="mt-3 text-3xl font-black">{formatEuro(PRICES.aiDepartmentEmbedded)}<span className="text-base font-semibold text-white/60"> per maand</span></p>
            <p className="mt-1 text-sm text-white/60">excl. btw · ± 10 dagen per maand · vanaf maand 4</p>
            <p className="mt-4 text-sm leading-relaxed text-white/60">Meerdere werkstromen live; stuurt interne en externe bouwers aan.</p>
          </article>
        </div>
        <p className="mt-6 text-sm text-white/50">
          Projecten apart (support-agent, voice-agent, KYC-triage, contentpipeline) volgens offerte.{" "}
          <Link href="/ai-afdeling" className="underline">Bekijk de AI-afdeling</Link>.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16" aria-labelledby="maatwerk-prijzen">
        <h2 id="maatwerk-prijzen" className="mb-8 text-3xl font-black">Inrichting op maat</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-white/10 p-8">
            <h3 className="text-2xl font-black">TradeFlow</h3>
            <p className="mt-3 text-3xl font-black">Vanaf {formatEuro(PRICES.tradeflowImplementation)}</p>
            <p className="mt-1 text-sm text-white/60">Implementatie, excl. btw</p>
            <p className="mt-4 text-white/60">Intake, offertevoorbereiding en opvolging voor bouw en installatie. De definitieve scope en prijs bepalen we na de intake; je team beoordeelt de offerte.</p>
            <Link href="/tradeflow" className="mt-6 inline-flex items-center gap-2 font-semibold underline">Bekijk TradeFlow <ArrowRight className="h-4 w-4" /></Link>
          </article>
          <article className="rounded-3xl border border-white/10 p-8">
            <h3 className="text-2xl font-black">Bonanza Voice</h3>
            <p className="mt-3 text-3xl font-black">{formatEuro(PRICES.bonanzaVoiceSetup)}</p>
            <p className="mt-1 text-sm text-white/60">{formatEuro(PRICES.bonanzaVoiceSetup)} inrichting, excl. btw</p>
            <p className="mt-4 text-white/60">Een AI-telefonist voor basisvragen en terugbel- of offerteverzoeken. Per klant ingericht en getest. Daarbij hoort een abonnement: Start {formatEuro(PRICES.abonnementStart)}, Groei {formatEuro(PRICES.abonnementGroei)} of Pro {formatEuro(PRICES.abonnementPro)} per maand, met belminuten inbegrepen; minimaal 3 maanden. Maatwerk, extra koppelingen of meerdere locaties volgens offerte.</p>
            <Link href="/bonanza-voice" className="mt-6 inline-flex items-center gap-2 font-semibold underline">Bekijk Bonanza Voice <ArrowRight className="h-4 w-4" /></Link>
          </article>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0A0E18] px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-300">Vaste pilotscope</p>
          <h2 className="mt-4 text-3xl font-black md:text-4xl">Duidelijk vóór je betaalt</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-4">
            {pilotScope.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <Icon className="h-6 w-6 text-amber-300" />
                <h3 className="mt-4 font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{text}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-6 text-sm leading-relaxed text-white/70">
            <strong className="text-emerald-300">Leveringsgarantie:</strong> kunnen wij de vooraf schriftelijk afgesproken reserveringsflow niet werkend opleveren, dan betalen wij het pilotbedrag terug. De garantie geldt niet voor omzetresultaten, aantallen reserveringen of een specifiek no-showpercentage.
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16 text-center">
        <h2 className="text-3xl font-black">Twijfel je welke route past?</h2>
        <p className="mt-4 text-white/60">De pilot is voor één concrete horeca-flow. Voor meerdere processen, locaties of complexe koppelingen kies je het Flow Assessment. Weet je het nog niet? Begin met een gratis quickscan van 30 minuten; je krijgt binnen vijf werkdagen een kort verslag met advies.</p>
        <Link href="/contact" className="mt-7 inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3 font-semibold hover:bg-white/5" data-track="prijzen-einde-bespreek">
          Vraag gratis quickscan aan <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      <SiteFooter />
    </main>
  );
}
