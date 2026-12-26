"use client";

import KostenCalculator, { type CalculatorConfig } from "@/components/kosten-calculator";

/** Horeca: gemiste reserveringen per week → misgelopen omzet per maand/jaar. */
const horecaConfig: CalculatorConfig = {
  slug: "gemiste-reserveringen",
  title: "Wat kost een gemiste reservering?",
  unitLabel: "reservering",
  conversionField: "conversie",
  marginField: "marge",
  fields: [
    {
      key: "gemist",
      label: "Gemiste reserveringen per week",
      help: "Aanvragen die binnenkomen terwijl niemand kan opnemen: telefoon tijdens de dienst, berichten na sluitingstijd.",
      min: 0,
      max: 60,
      step: 1,
      defaultValue: 10,
      unit: "per week",
      period: "per_week",
    },
    {
      key: "waarde",
      label: "Gemiddelde besteding per reservering",
      help: "Reken met je gemiddelde tafelomzet, niet met je duurste arrangement.",
      min: 20,
      max: 400,
      step: 5,
      defaultValue: 95,
      unit: "euro",
    },
    {
      key: "conversie",
      label: "Deel dat je anders had kunnen boeken",
      help: "Niet iedereen die geen gehoor krijgt, boekt later alsnog. 60–75% is realistisch.",
      min: 20,
      max: 100,
      step: 5,
      defaultValue: 70,
      unit: "%",
    },
    {
      key: "marge",
      label: "Brutomarge op een reservering",
      help: "Omzet is niet winst. Met 30–35% foodcost zit je rond 65% marge.",
      min: 30,
      max: 90,
      step: 5,
      defaultValue: 65,
      unit: "%",
    },
  ],
  interpret: (values) => {
    const unitCountMonthly = (values.gemist ?? 0) * (52 / 12);
    const perUnit = (values.waarde ?? 0) * ((values.conversie ?? 0) / 100);
    const monthly = unitCountMonthly * perUnit;
    const yearly = monthly * 12;
    return {
      monthly,
      yearly,
      marginYearly: yearly * ((values.marge ?? 0) / 100),
      perUnit,
      unitCountMonthly,
    };
  },
  ctaLabel: "Bespreek je cijfers met Clarence",
  ctaHref: "/contact",
};

/** Installatie: gemiste offerte-opvolgingen → misgelopen omzet per maand/jaar. */
const offertesConfig: CalculatorConfig = {
  slug: "gemiste-offertes",
  title: "Wat kost een offerte die je niet opvolgt?",
  unitLabel: "offerte",
  conversionField: "conversie",
  marginField: "marge",
  fields: [
    {
      key: "offertes",
      label: "Offertes zonder opvolging per maand",
      help: "Verstuurde offertes waar na twee weken geen belletje of herinnering achteraan ging.",
      min: 0,
      max: 60,
      step: 1,
      defaultValue: 8,
      unit: "per maand",
      period: "per_maand",
    },
    {
      key: "waarde",
      label: "Gemiddelde opdrachtwaarde",
      help: "Je gemiddelde klus, niet je grootste project.",
      min: 200,
      max: 20000,
      step: 50,
      defaultValue: 2400,
      unit: "euro",
    },
    {
      key: "conversie",
      label: "Deel dat met tijdige opvolging wint",
      help: "Eén herinnering en één belletje extra levert bij de meeste installateurs 20–35% op.",
      min: 10,
      max: 80,
      step: 5,
      defaultValue: 30,
      unit: "%",
    },
    {
      key: "marge",
      label: "Brutomarge op een opdracht",
      help: "Na materiaal en onderaanneming blijft er vaak 25–40% over.",
      min: 10,
      max: 60,
      step: 5,
      defaultValue: 35,
      unit: "%",
    },
  ],
  interpret: (values) => {
    const unitCountMonthly = values.offertes ?? 0;
    const perUnit = (values.waarde ?? 0) * ((values.conversie ?? 0) / 100);
    const monthly = unitCountMonthly * perUnit;
    const yearly = monthly * 12;
    return {
      monthly,
      yearly,
      marginYearly: yearly * ((values.marge ?? 0) / 100),
      perUnit,
      unitCountMonthly,
    };
  },
  ctaLabel: "Laat je offerteproces doorlichten",
  ctaHref: "/tradeflow",
};

export function HorecaCalculator() {
  return <KostenCalculator config={horecaConfig} />;
}

export function OffertesCalculator() {
  return <KostenCalculator config={offertesConfig} />;
}
