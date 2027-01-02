"use client";

import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import SiteNav from "@/components/site-nav";
import { ArrowRight, Building2, Check, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { businessDetails } from "@/lib/business-details";

const steps = [
  {
    title: "Klein beginnen",
    text: "We kiezen één proces dat nu te veel tijd kost.",
  },
  {
    title: "Testen in de praktijk",
    text: "Vooraf spreken we af wanneer het geslaagd is.",
  },
  {
    title: "Uitbreiden na bewijs",
    text: "Werkt het niet, dan zeg ik dat ook.",
  },
];

const promises = [
  {
    title: "Mensen beslissen",
    text: "Bij geld, klachten en gevoelige gegevens kijkt altijd een medewerker mee.",
  },
  {
    title: "Duidelijke prijzen",
    text: "Je weet vooraf wat je krijgt en wat het kost.",
  },
  {
    title: "Geen loze beloftes",
    text: "Ik garandeer geen omzet of plek in Google.",
  },
];

const demos = [
  {
    href: "/tools/security-check",
    label: "Security-check",
    title: "Check hoe veilig je eigen site staat",
    text: "Vul je eigen site in en zie binnen enkele seconden je score en de drie belangrijkste verbeterpunten. Gratis en zonder e-mailadres.",
    cta: "Doe de check",
  },
  {
    href: "/demo/serveflow",
    label: "ServeFlow-demo",
    title: "Bekijk een AI-agent in actie",
    text: "Probeer een reserveringschat voor een fictief restaurant: tafel reserveren, openingstijden en allergenen.",
    cta: "Start de demo",
  },
];

export default function OverOnsPage() {
  return (
    <main id="main-content" className="light-site light-subpage min-h-screen">
      <SiteNav />

      <section className="relative px-6 pb-16 pt-36">
        <div className="absolute inset-0 overflow-hidden"></div>
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} className="relative mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-300">Over BonanzaLabs</p>
          <h1 className="mt-5 text-4xl font-black tracking-tight md:text-6xl">Je werkt direct met de persoon die het bouwt</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/60">
            Ik ben Clarence Etnel, eigenaar van BonanzaLabs in Groningen. Ik help bedrijven terugkerend werk te automatiseren:
            van reserveringen, offertes en telefoontjes tot een complete AI-afdeling.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-white/60">
            Je hebt één aanspreekpunt. Wie met je meedenkt, is ook verantwoordelijk voor het resultaat.
          </p>
        </motion.div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-300">Waarom ik dit doe</p>
        <h2 className="mt-4 text-3xl font-black md:text-4xl">Eerst bewijs, dan uitbreiden</h2>
        <div className="mt-6 space-y-4 text-lg leading-relaxed text-white/65">
          <p>
            Elke week zie ik bedrijven betalen voor werk dat een agent 24 uur per dag kan doen: dezelfde vragen
            beantwoorden, offertes overtypen, afspraken heen en weer mailen. Ik bouw liever het systeem dat dat
            overneemt — en test het eerst op één proces, zodat je ziet of het werkt vóór je verder investeert.
          </p>
          <p>
            Ik gebruik AI-agents ook in mijn eigen ondernemingen. Zo merk ik zelf wat werkt en wat in de praktijk
            tegenvalt.
          </p>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0A0E18] px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-300">Zo werk ik</p>
          <h2 className="mt-4 text-3xl font-black md:text-4xl">Klein beginnen, testen, en pas dan uitbreiden</h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <span className="text-sm font-black text-violet-300">Stap {index + 1}</span>
                <h3 className="mt-2 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-300">Waar je op kunt rekenen</p>
        <h2 className="mt-4 text-3xl font-black md:text-4xl">Geen black box, wel afspraken</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {promises.map((item) => (
            <article key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div className="flex items-start gap-3">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
                <div>
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{item.text}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0A0E18] px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-300">Bekijk het zelf</p>
          <h2 className="mt-4 text-3xl font-black md:text-4xl">Twee dingen die je nu kunt proberen</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {demos.map((demo) => (
              <article key={demo.href} className="flex flex-col rounded-3xl border border-cyan-400/20 bg-cyan-400/5 p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">{demo.label}</p>
                <h3 className="mt-3 text-2xl font-black">{demo.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-white/65">{demo.text}</p>
                <Link
                  href={demo.href}
                  className="mt-6 inline-flex items-center gap-2 self-start rounded-xl bg-cyan-300 px-5 py-3 font-bold text-black hover:bg-cyan-200"
                >
                  {demo.cta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 text-center">
        <div className="mx-auto max-w-3xl rounded-3xl border border-amber-400/20 bg-amber-400/5 p-10">
          <h2 className="text-3xl font-black">Kennismaken?</h2>
          <p className="mt-4 text-white/60">
            In een gratis quickscan van 30 minuten bespreken we waar automatisering je tijd kan besparen. Binnen vijf werkdagen
            krijg je een verslag met advies.
          </p>
          <Link
            href="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-amber-400 px-7 py-4 font-bold text-black hover:bg-amber-300"
          >
            Plan een gratis quickscan
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-16">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-emerald-400/20 bg-emerald-400/5 p-8">
            <Building2 className="h-7 w-7 text-emerald-300" />
            <h2 className="mt-4 text-2xl font-black">Officiële bedrijfsgegevens</h2>
            <div className="mt-5 space-y-2 text-sm leading-relaxed text-white/65">
              <p><strong className="text-white">Handelsnaam:</strong> {businessDetails.tradeName}</p>
              <p><strong className="text-white">Rechtsvorm:</strong> {businessDetails.legalForm}</p>
              <p><strong className="text-white">KvK:</strong> {businessDetails.kvkNumber}</p>
              <p><strong className="text-white">Btw:</strong> {businessDetails.vatNumber}</p>
              <p><strong className="text-white">Vestigingsnummer:</strong> {businessDetails.branchNumber}</p>
            </div>
          </article>
          <article className="rounded-3xl border border-cyan-400/20 bg-cyan-400/5 p-8">
            <MapPin className="h-7 w-7 text-cyan-300" />
            <h2 className="mt-4 text-2xl font-black">Hoofdvestiging</h2>
            <p className="mt-5 text-sm leading-relaxed text-white/65">{businessDetails.city}, Nederland</p>
            <a href={`mailto:${businessDetails.contactEmail}`} className="mt-5 inline-flex text-sm font-semibold text-cyan-300 hover:text-cyan-200">{businessDetails.contactEmail}</a>
          </article>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
