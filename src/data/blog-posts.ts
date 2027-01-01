export type BlogAccent = "cyan" | "amber" | "violet" | "emerald";

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  accent: BlogAccent;
  intro: string;
  sections: BlogSection[];
  /** Optionele YouTube-video onder de intro (id van youtu.be/<id>, lokale poster in /public). */
  video?: { id: string; title: string; poster: string };
}

export const blogPosts: BlogPost[] = [
  {
    slug: "7-processen-die-mkb-bedrijven-kunnen-automatiseren",
    title: "7 processen die MKB-bedrijven vandaag al kunnen automatiseren",
    description:
      "Een praktische lijst van terugkerend werk dat vaak als eerste geautomatiseerd kan worden, zonder je hele bedrijfssysteem te vervangen.",
    category: "Automatisering",
    publishedAt: "2026-07-28",
    updatedAt: "2026-07-28",
    readTime: "7 min",
    accent: "cyan",
    intro:
      "Automatisering begint niet bij een AI-tool. Het begint bij werk dat vaak terugkomt, voorspelbare regels volgt en nu onnodig tijd kost. Deze zeven processen leveren meestal de snelste eerste verbeteringen op.",
    sections: [
      {
        heading: "1. Nieuwe aanvragen verzamelen",
        paragraphs: [
          "Aanvragen komen vaak binnen via e-mail, WhatsApp, telefoon en losse formulieren. Daardoor ontbreekt één overzicht en is niet duidelijk wie moet opvolgen.",
          "Een centraal intakeformulier kan de juiste vragen stellen, foto’s of documenten verzamelen en direct een lead in de pipeline aanmaken.",
        ],
        bullets: [
          "Bedrijfs- en contactgegevens",
          "Type aanvraag en gewenste planning",
          "Budgetindicatie en locatie",
          "Foto’s, documenten of menukeuzes",
        ],
      },
      {
        heading: "2. Offertes voorbereiden",
        paragraphs: [
          "Veel offertes bestaan voor een groot deel uit herbruikbare onderdelen. Denk aan standaardwerkzaamheden, voorwaarden, materialen en vaste uitleg.",
          "Automatisering kan een eerste concept maken op basis van de intake. Een medewerker controleert prijzen, uitzonderingen en de uiteindelijke belofte voordat de offerte wordt verzonden.",
        ],
      },
      {
        heading: "3. Opvolging na een aanvraag",
        paragraphs: [
          "Een goede aanvraag verliest waarde wanneer er dagenlang geen reactie komt. Met automatische ontvangstbevestigingen, interne taken en herinneringen blijft opvolging zichtbaar.",
        ],
        callout:
          "Automatiseer de herinnering, niet de relatie. Persoonlijke opvolging blijft belangrijk bij grote of complexe opdrachten.",
      },
      {
        heading: "4. Afspraken en reserveringen",
        paragraphs: [
          "Laat klanten beschikbare momenten kiezen en stuur direct een bevestiging. Voeg waar nodig een herinnering, route, voorbereiding of annuleringslink toe.",
        ],
      },
      {
        heading: "5. Veelgestelde vragen",
        paragraphs: [
          "Openingstijden, werkgebied, levertijd, beschikbaarheid en werkwijze hoeven niet telkens handmatig te worden beantwoord. Een goede kennisbank of assistent kan deze vragen afvangen en ingewikkelde gevallen doorsturen.",
        ],
      },
      {
        heading: "6. Reviews en nazorg",
        paragraphs: [
          "Na een afgeronde opdracht of bezoek kan automatisch een bedankbericht, onderhoudstip of reviewverzoek worden gestuurd. Timing en toon moeten passen bij de klantreis.",
        ],
      },
      {
        heading: "7. Interne rapportage",
        paragraphs: [
          "Een wekelijks overzicht van nieuwe leads, openstaande offertes, no-shows en gemiste oproepen maakt snel zichtbaar waar aandacht nodig is.",
        ],
        bullets: [
          "Aantal nieuwe aanvragen",
          "Gemiddelde reactietijd",
          "Openstaande offertes",
          "Afspraken, annuleringen en no-shows",
          "Belangrijkste blokkades voor de komende week",
        ],
      },
      {
        heading: "Waar begin je?",
        paragraphs: [
          "Kies één proces dat vaak voorkomt, merkbare irritatie veroorzaakt en eenvoudig meetbaar is. Leg eerst de huidige stappen vast. Automatiseer daarna alleen de onderdelen die voorspelbaar zijn.",
          "Een Flow Assessment helpt om processen te rangschikken op impact, risico en benodigde inspanning.",
        ],
      },
    ],
  },
  {
    slug: "van-whatsapp-chaos-naar-een-strak-offerteproces",
    title: "Van WhatsApp-chaos naar een strak offerteproces",
    description:
      "Zo voorkom je dat aanvragen, foto’s, prijsafspraken en opvolging verspreid raken over telefoons en losse gesprekken.",
    category: "TradeFlow",
    publishedAt: "2026-07-25",
    updatedAt: "2026-07-28",
    readTime: "6 min",
    accent: "violet",
    intro:
      "WhatsApp is snel en vertrouwd, maar wordt problematisch wanneer het tegelijk inbox, CRM, archief en offerteproces moet zijn. De oplossing is niet om WhatsApp te verbieden, maar om het op de juiste plaats in het proces te gebruiken.",
    sections: [
      {
        heading: "Waarom aanvragen zoekraken",
        paragraphs: [
          "Een klant stuurt eerst een vraag, later een foto en daarna extra informatie. Een medewerker antwoordt tussendoor, maar noteert niets in een centraal systeem. Na een drukke dag is niet meer duidelijk wat is afgesproken.",
        ],
        bullets: [
          "Informatie staat in meerdere gesprekken",
          "Geen eigenaar of volgende actie",
          "Geen vaste intakevragen",
          "Prijsafspraken zijn moeilijk terug te vinden",
          "Opvolging hangt af van geheugen",
        ],
      },
      {
        heading: "De ideale rol van WhatsApp",
        paragraphs: [
          "Gebruik WhatsApp voor snelle communicatie, bevestigingen en korte updates. Sla de zakelijke kerninformatie op in een centrale lead- of projectkaart.",
        ],
        callout:
          "WhatsApp blijft het gesprek. Je CRM of pipeline wordt het geheugen van je bedrijf.",
      },
      {
        heading: "Een praktisch proces in zes stappen",
        paragraphs: [
          "Een werkbaar proces hoeft niet zwaar te zijn. Het moet vooral duidelijk maken wat er nu moet gebeuren.",
        ],
        bullets: [
          "Aanvraag komt binnen via formulier, telefoon of WhatsApp",
          "Klant ontvangt een korte bevestiging",
          "Ontbrekende informatie wordt automatisch uitgevraagd",
          "Lead krijgt een eigenaar en status",
          "Offerteconcept wordt voorbereid en gecontroleerd",
          "Herinneringen volgen wanneer de klant nog niet reageert",
        ],
      },
      {
        heading: "Welke statussen heb je werkelijk nodig?",
        paragraphs: [
          "Begin klein. Voor veel bedrijven zijn Nieuw, Informatie nodig, Offerte maken, Offerte verzonden, Gewonnen en Verloren voldoende.",
          "Te veel statussen maken het systeem zwaarder dan het probleem. Voeg pas iets toe wanneer het team er aantoonbaar beter door werkt.",
        ],
      },
      {
        heading: "Wat automatiseer je niet?",
        paragraphs: [
          "Prijsafwijkingen, technische uitzonderingen en belangrijke klantbeloftes vragen menselijke controle. Ook een afwijzing of probleemmelding verdient persoonlijke aandacht.",
        ],
      },
      {
        heading: "De eerste meetpunten",
        bullets: [
          "Tijd tot eerste reactie",
          "Aantal aanvragen zonder volgende actie",
          "Tijd tussen intake en offerte",
          "Percentage offertes met opvolging",
          "Redenen waarom opdrachten verloren gaan",
        ],
        paragraphs: [
          "Met deze meetpunten zie je of het proces werkelijk beter wordt, in plaats van alleen digitaler.",
        ],
      },
    ],
  },
  {
    slug: "no-shows-verminderen-zonder-gasten-te-irriteren",
    title: "No-shows verminderen zonder gasten te irriteren",
    description:
      "Een gastvriendelijk proces voor reserveringsbevestigingen, herinneringen en eenvoudige annuleringen in de horeca.",
    category: "ServeFlow",
    publishedAt: "2026-07-22",
    updatedAt: "2026-07-28",
    readTime: "6 min",
    accent: "amber",
    video: { id: "lwMP32CDZOM", title: "No-shows verminderen zonder je gasten te irriteren", poster: "/video/yt-no-shows-verminderen.jpg" },
    intro:
      "No-showpreventie werkt het beste wanneer gasten duidelijkheid en controle krijgen. Een reeks agressieve herinneringen helpt niet. Een goede bevestiging, één passend herinneringsmoment en eenvoudig annuleren vaak wel.",
    sections: [
      {
        heading: "Begin bij een complete bevestiging",
        paragraphs: [
          "De eerste bevestiging moet alle informatie bevatten die een gast later nodig heeft. Dat voorkomt vragen en vergissingen.",
        ],
        bullets: [
          "Datum, tijd en aantal personen",
          "Naam en adres van de locatie",
          "Link om te wijzigen of annuleren",
          "Belangrijke voorwaarden",
          "Contactmogelijkheid voor bijzondere wensen",
        ],
      },
      {
        heading: "Kies het juiste herinneringsmoment",
        paragraphs: [
          "Het ideale moment hangt af van het type zaak en de reservering. Een dinerreservering vraagt een andere aanpak dan een groepsboeking of evenement.",
          "Test één duidelijke herinnering en voeg alleen een tweede moment toe wanneer de gegevens aantonen dat dit nodig is.",
        ],
      },
      {
        heading: "Maak annuleren eenvoudig",
        paragraphs: [
          "Een gast die niet kan komen moet zonder ongemak kunnen annuleren. Een duidelijke knop of korte reply voorkomt dat de tafel onnodig bezet blijft in het systeem.",
        ],
        callout:
          "Een tijdige annulering is operationeel waardevoller dan een gast die uit schaamte niets laat horen.",
      },
      {
        heading: "Wanneer is een aanbetaling passend?",
        paragraphs: [
          "Een aanbetaling kan zinvol zijn bij groepen, speciale menu’s, feestdagen of beperkte capaciteit. Leg vooraf helder uit waarom de betaling nodig is en onder welke voorwaarden deze wordt terugbetaald.",
        ],
      },
      {
        heading: "Gebruik telefonie als vangnet",
        paragraphs: [
          "Niet iedere gast wil een formulier gebruiken. Een telefoonassistent kan buiten openingstijden basisinformatie verzamelen, de reservering registreren of een terugbelverzoek aanmaken.",
        ],
      },
      {
        heading: "Meet meer dan alleen no-shows",
        bullets: [
          "Annuleringen per kanaal",
          "Tijdstip waarop gasten annuleren",
          "Aantal onbeantwoorde oproepen",
          "Wijzigingen in groepsgrootte",
          "Bezetting per tijdsblok",
        ],
        paragraphs: [
          "Deze gegevens helpen niet alleen bij no-shows, maar ook bij personeelsplanning en tafelbezetting.",
        ],
      },
    ],
  },
  {
    slug: "wat-kost-ai-telefonie-voor-een-mkb-bedrijf",
    title: "Wat kost AI-telefonie voor een MKB-bedrijf?",
    description:
      "Welke kostenposten horen bij AI-telefonie en wanneer is een voice-assistent financieel en operationeel zinvol?",
    category: "Bonanza Voice",
    publishedAt: "2026-07-18",
    updatedAt: "2026-07-28",
    readTime: "7 min",
    accent: "emerald",
    video: { id: "sBnPc_qw5-U", title: "Wat kost een AI-telefonist voor je bedrijf? (eerlijke uitleg)", poster: "/video/yt-wat-kost-ai-telefonist.jpg" },
    intro:
      "De prijs van AI-telefonie bestaat niet alleen uit minuten. De echte kosten worden bepaald door ontwerp, integraties, gespreksvolume, uitzonderingen en het gewenste serviceniveau.",
    sections: [
      {
        heading: "De vier belangrijkste kostenblokken",
        bullets: [
          "Eenmalige inrichting en gespreksscenario’s",
          "Telefonienummers en gespreksminuten",
          "AI-verwerking voor spraak en antwoorden",
          "Integraties, beheer en optimalisatie",
        ],
        paragraphs: [
          "Vraag daarom altijd om een uitsplitsing tussen implementatie, vast beheer en variabel verbruik.",
        ],
      },
      {
        heading: "Wat maakt een implementatie eenvoudig?",
        paragraphs: [
          "Een assistent die openingstijden deelt en terugbelverzoeken verzamelt is eenvoudiger dan een systeem dat afspraken maakt, meerdere agenda’s controleert en betalingen verwerkt.",
        ],
        bullets: [
          "Beperkt aantal gesprekstypen",
          "Duidelijke bedrijfsregels",
          "Eén agenda of reserveringssysteem",
          "Actuele kennisbank",
          "Heldere momenten voor doorverbinden",
        ],
      },
      {
        heading: "Wanneer levert voice waarde op?",
        paragraphs: [
          "De waarde is het grootst wanneer veel oproepen gemist worden, medewerkers vaak dezelfde vragen beantwoorden of de telefoon tijdens werkzaamheden en service niet kan worden opgenomen.",
        ],
      },
      {
        heading: "Bereken de businesscase nuchter",
        paragraphs: [
          "Vergelijk de totale maandkosten met de waarde van teruggewonnen medewerkersuren, extra beantwoorde aanvragen en betere bereikbaarheid. Gebruik conservatieve aannames en meet na livegang wat werkelijk verandert.",
        ],
        callout:
          "AI-telefonie is geen doel op zichzelf. Het is zinvol wanneer bereikbaarheid stijgt zonder dat kwaliteit en controle verdwijnen.",
      },
      {
        heading: "Welke gesprekken moeten naar een mens?",
        bullets: [
          "Klachten of emotionele situaties",
          "Complexe prijs- of contractvragen",
          "Spoed en veiligheidsmeldingen",
          "Gesprekken waarbij de assistent onzeker is",
          "Bestaande klanten met een gevoelig dossier",
        ],
        paragraphs: [
          "Ontwerp deze overdracht voordat de assistent live gaat. Een goede exit is net zo belangrijk als een goed antwoord.",
        ],
      },
      {
        heading: "Start met een beperkte pilot",
        paragraphs: [
          "Begin met één duidelijk gesprekstype of met oproepen buiten openingstijden. Analyseer transcripties en overdrachten, verbeter de kennisbank en breid daarna gecontroleerd uit.",
        ],
      },
    ],
  },

  {
    slug: "wat-kost-een-ai-afdeling",
    title: "Wat kost een AI-afdeling? Scan, retainer en projecten",
    description:
      "Wat een AI-afdeling als dienst kost: een betaalde readiness-scan, een vast maandbedrag voor een fractional Head of AI en projecten met vaste prijzen.",
    category: "AI-afdeling",
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    readTime: "6 min",
    accent: "violet",
    intro:
      "Een eigen AI-afdeling kost al snel een paar ton per jaar. Een fractional Head of AI met een vaste maandprijs is de tussenweg. Dit zijn de drie bouwstenen en wat ze kosten.",
    sections: [
      {
        heading: "Drie manieren om AI in huis te halen",
        paragraphs: [
          "Je kunt een Chief AI Officer in dienst nemen, een intern team bouwen of de functie als dienst afnemen. De eerste twee zijn duur en traag; de derde is sneller en kleiner.",
        ],
        bullets: [
          "Fulltime Head of AI: hoge salariskosten en maanden werving",
          "Intern team: één leider plus twee bouwers, moeilijk te vinden",
          "Fractional: vaste dagen per maand, direct starten",
        ],
      },
      {
        heading: "Wat de markt vraagt",
        paragraphs: [
          "Fulltime chief AI officers zitten in de VS op een basissalaris van ruwweg $300.000 tot $750.000 per jaar. Fractional rollen liggen tussen de $3.000 en $30.000 per maand, afhankelijk van het aantal dagen en de verantwoordelijkheid.",
        ],
        callout:
          "Een fractional Head of AI kost in de VS doorgaans $8.000 tot $14.000 per maand bij ongeveer 14 uur per week.",
      },
      {
        heading: "Het model bij BonanzaLabs",
        paragraphs: [
          "Wij werken met drie vaste stappen, zodat je vooraf weet waar je aan begint.",
        ],
        bullets: [
          "AI Readiness Scan, €4.500 eenmalig: twee weken audit van processen, data en tools, quick wins, een 12-maands roadmap en een KPI-baseline. Verrekend met de eerste maand.",
          "AI-afdeling Basis, €12.500 per maand: ongeveer 6 dagen per maand, zes maanden minimum.",
          "AI-afdeling Embedded, €17.500 per maand: ongeveer 10 dagen per maand, vanaf maand 4.",
          "Projecten met vast tarief: support-agent €8.500, voice-agent €9.500, KYC- en fraudetriage €7.500, contentpipeline €5.500.",
        ],
      },
      {
        heading: "Waarom een scan eerst",
        paragraphs: [
          "Zonder baseline kun je niet zien of het werkt. De scan legt twee dingen vast: welke processen genoeg volume en vaste regels hebben om te automatiseren, en hoe je over zes maanden toetst of het iets opleverde.",
        ],
      },
      {
        heading: "Waar je op moet letten bij een aanbieder",
        bullets: [
          "Is het budget per maand of per dag, en hoeveel dagen krijg je echt?",
          "Wie is eigenaar van de code, prompts en data?",
          "Hoe is de KPI-baseline vastgelegd voordat je start?",
          "Mag je opzeggen na de minimumtermijn, en met welke termijn?",
          "Wordt er menselijke goedkeuring gebruikt waar geld of klanten in het spel zijn?",
        ],
        paragraphs: [
          "Vraag ook wat er niet inbegrepen is. Een aanbieder die daar geen antwoord op heeft, heeft de scope niet doordacht.",
        ],
      },
      {
        heading: "Wanneer het zich terugverdient",
        paragraphs: [
          "Een rekenvoorbeeld: drie medewerkers die samen 18 uur per week aan repetitief werk besteden, tegen €45 per uur, kosten €42.000 per jaar. Wordt de helft daarvan overgenomen door een agent, dan is dat €21.000 per jaar; dat dekt bijna twee maanden van de basis.",
        ],
        callout:
          "Reken met wat je zeker weet: uren, tarief en het deel dat echt over te dragen is. De rest is belofte.",
      },
      {
        heading: "Wat niet inbegrepen is",
        paragraphs: [
          "We doen geen waardebepaling, geen juridisch of fiscaal advies en geen licentie-aanvragen. En we beloven geen posities in zoekmachines, AI-citaties of omzet.",
        ],
      },
    ],
  },
  {
    slug: "ai-readiness-scan-12-vragen",
    title: "De AI-readiness scan: 12 vragen die bepalen of AI iets oplevert",
    description:
      "Twaalf vragen waarmee je zelf inschat of AI bij jullie iets oplevert, en welke antwoorden een goede reden zijn om er nog niet aan te beginnen.",
    category: "AI-afdeling",
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    readTime: "8 min",
    accent: "cyan",
    intro:
      "AI werkt niet in elk bedrijf even goed. Deze twaalf vragen zijn de kern van een readiness scan: ze gaan over volume, regels, data en mensen. Je kunt ze in een uur zelf beantwoorden.",
    sections: [
      {
        heading: "Volume: is er iets te winnen?",
        paragraphs: [
          "Zonder volume verdient geen enkele automatisering zich terug.",
        ],
        bullets: [
          "Hoeveel uur per week gaat er op aan hetzelfde terugkerende werk?",
          "Hoeveel mensen doen dat werk?",
          "Wat kost een uur van hen, all-in?",
        ],
      },
      {
        heading: "Regels: kan een machine dit doen?",
        paragraphs: [
          "Hoe vaster de regels, hoe betrouwbaarder het resultaat.",
        ],
        bullets: [
          "Zijn de stappen altijd hetzelfde, of is elke klant maatwerk?",
          "Staat vast wat er in elke situatie moet gebeuren?",
          "Weten jullie wat een fout antwoord een keer kost?",
        ],
      },
      {
        heading: "Data en systemen: kan het erbij?",
        bullets: [
          "Staat de informatie op één plek, of verspreid over mail, WhatsApp en hoofden?",
          "Is er API-toegang of export uit je systemen?",
          "Mag de data naar de cloud, of moet het lokaal blijven?",
        ],
        paragraphs: [
          "Deze vraag bepaalt of je met een cloudmodel werkt of met een eigen model op eigen hardware. Beide kunnen; de kosten en het beheer verschillen.",
        ],
      },
      {
        heading: "Mensen en governance: durven jullie het aan?",
        paragraphs: [
          "Een agent heeft een eigenaar nodig: iemand die beslist wanneer hij live mag en die de kwaliteit bewaakt. Zonder die persoon wordt het een pilot die na drie maanden stopt.",
        ],
        bullets: [
          "Wie beslist of een agent live mag?",
          "Is er iemand die de antwoorden controleert als het spannend wordt?",
          "Wat doe je als de agent onzeker is of fout zit?",
        ],
        callout:
          "De beste kandidaten zijn processen met veel volume, vaste regels en een meetbare uitkomst. Antwoorden die beginnen met 'dat verschilt per klant' zijn een uitnodiging om eerst een proces te standaardiseren.",
      },
      {
        heading: "Wanneer de uitkomst 'nog niet doen' is",
        paragraphs: [
          "Zijn er geen van deze vragen met ja te beantwoorden, dan is AI nu niet je grootste hefboom. Begin dan met het vastleggen van één proces of met een simpele regelautomatisering. Dat is geen verlies: je hebt de eerste stap van de roadmap dan al.",
        ],
      },
      {
        heading: "Wat een readiness scan oplevert",
        paragraphs: [
          "Een goede scan is geen rapport van tachtig pagina's. Hij levert vier dingen op.",
        ],
        bullets: [
          "Proceskaart van de twee of drie meest kansrijke stromen",
          "Berekening van uren en kosten per stroom",
          "Roadmap met wat eerst, wat later en wat niet",
          "Een KPI-baseline om over zes maanden te toetsen",
        ],
        callout:
          "Bij BonanzaLabs duurt de scan twee weken en kost hij €4.500 excl. btw. Het bedrag wordt verrekend met de eerste maand als je daarna doorgaat.",
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
