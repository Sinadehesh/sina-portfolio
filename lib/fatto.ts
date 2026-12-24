/**
 * Fatto! is Sina's local-marketing business for bars, restaurants, gyms, dentists and shops.
 * Source for /fatto (English) and /it/fatto (Italian), their JSON-LD,
 * the homepage block, llms.txt and the sitemap.
 *
 * Written for owners who don't use computers: short sentences, no technical words without an
 * explanation, and no promises nobody can keep (first place on Google, review numbers).
 * The Italian copy uses "tu", as a bar owner in Torino would expect from a neighbour.
 * Called "Lo Zio del Marketing" until Dec 2026; the old addresses redirect here (public/_redirects).
 */

import type { DemoFormCopy } from "@/components/fatto/DemoForm";
import type { FaqItem } from "./faq";

export type FattoLang = "en" | "it";

export interface FattoCopy {
  lang: FattoLang;
  name: string;
  path: string;
  /** The same page in the other language. */
  other: { lang: FattoLang; path: string; label: string };
  title: string;
  description: string;
  tagline: string;
  lede: string;
  /** The one button of the page, everywhere it appears. */
  cta: string;
  ctaShort: string;
  ctaNote: string;
  hero: { title: [string, string]; lede: string };
  steps: { title: string; items: { step: string; detail: string }[] };
  lists: { title: string; lede: string; you: string; youItems: string[]; me: string; meItems: string[] };
  /** Built from `fattoLimits`, and hidden while that is null. */
  limits: { title: string; places: string; demo: string; live: string; why: string };
  about: { title: string; body: string; alt: string };
  footer: { by: string; caseStudy: string };
  offersTitle: string;
  whyLabel: string;
  offers: { name: string; what: string; why: string }[];
  pricing: {
    eyebrow: string;
    title: string;
    lede: string;
    setup: string;
    monthly: string;
    /** In the order of `fattoPackages`. `plus` names the package this one adds to. */
    packages: { name: string; chooseIf: string; term: string; plus?: string; items: { name: string; detail: string }[] }[];
    /** The label on the package that `fattoPackages` marks as recommended. */
    recommended: string;
    choose: string;
    help: string;
    start: string;
    extras: string;
    demoTitle: string;
    demoBody: string;
  };
  /** The form that writes the visitor's email or WhatsApp message for them. */
  form: { title: [string, string]; lede: string } & DemoFormCopy;
  example: {
    eyebrow: string;
    title: string;
    lede: string;
    beforeLabel: string;
    before: string[];
    afterLabel: string;
    after: string[];
    siteAlt: string;
    siteCaption: string;
    phones: { src: string; alt: string; step: string; caption: string }[];
    results: { value: string; label: string }[];
    caseLink: string;
    casePath: string;
    siteLink: string;
  };
  promisesTitle: string;
  promises: { title: string; body: string }[];
  faqTitle: string;
  faqEyebrow: string;
  faqSee: string;
  contact: { title: string; button: string; label: string; band: string[]; note: string };
}

const REVIEW_SHOT = "/images/work/turkish-bar-review-page.webp";
const MENU_SHOT = "/images/work/turkish-bar-menu-page.webp";

/** The case study both pages show as the worked example. */
export const fattoExample = "turkish-bar-torino";

/** Both language versions, for hreflang links. The English page is the default. */
export const fattoPaths = { en: "/fatto", it: "/it/fatto" } as const;

/** The example case study in each language. The Italian one lives under the Italian Fatto! page. */
export const fattoCasePaths = {
  en: `/work/${fattoExample}`,
  it: `${fattoPaths.it}/${fattoExample}`,
} as const;

/** What each package costs, in euros without IVA, high to low (set by Sina, Dec 23, 2026). The names and contents are in `pricing.packages`. */
export const fattoPackages = [
  { id: "scale", setup: 2900, monthly: 990, recommended: false },
  { id: "growth", setup: 1490, monthly: 490, recommended: true },
  { id: "starter", setup: 590, monthly: 149, recommended: false },
] as const;

/** The lowest price, for "from" lines. */
export const fattoFrom = fattoPackages[2];

/** An amount as each language writes it: €1,000 or €1.000. */
export const fattoEuro = (amount: number, lang: FattoLang) =>
  `€${String(amount).replace(/\B(?=(\d{3})+$)/g, lang === "it" ? "." : ",")}`;

/**
 * The business WhatsApp number, digits only with the country code (e.g. "393331234567").
 * Empty until there is one: the pages then show only the email button.
 */
export const fattoWhatsApp: string = "";

/**
 * The limits Sina works to: new venues a month, hours to the demo, days to going live after the menu arrives.
 * Sina confirmed these on Dec 23, 2026. Only real numbers Sina keeps to; null hides every limit and deadline.
 */
export const fattoLimits: { places: number; demoHours: number; liveDays: number } | null = {
  places: 5,
  demoHours: 48,
  liveDays: 7,
};

export const fatto: FattoCopy = {
  lang: "en",
  name: "Fatto!",
  path: fattoPaths.en,
  other: { lang: "it", path: fattoPaths.it, label: "Leggi in italiano" },
  title: "Fatto! Local marketing for bars, gyms, dentists and shops in Torino",
  description:
    "Fatto! by Sina Dehesh helps bars, restaurants, gyms, dentists and shops in Torino get found on Google Maps, show their menu or services online and get more real reviews. Three packages, from €590 to install and €149 a month, plus IVA. Free demo first.",
  tagline: "Local marketing for bars, restaurants, gyms, dentists and shops",
  lede: "I help bars, restaurants, gyms, dentists and shops get found on Google Maps, show their menu or services online and get more reviews from real customers. You don't need to know anything about computers: if you can send a WhatsApp message, we can work together.",
  cta: "Yes, make my free demo",
  ctaShort: "Free demo",
  ctaNote: "Free. You decide after you've seen it.",
  hero: {
    title: ["You say yes.", "The rest is done."],
    lede: "I get bars, restaurants, gyms, dentists and shops found on Google Maps, build the website, and make it easy for real customers to leave a review. For the free demo, a photo of your menu or price list is enough.",
  },
  steps: {
    title: "Yes. Photo. Done!",
    items: [
      { step: "Say yes", detail: "Leave me the name of your place. That's all I need to start." },
      { step: "Send a photo", detail: "A photo of your menu, price list or timetable, taken with your phone. No long forms, no computer." },
      { step: "Fatto!", detail: "I show you your demo on your phone. If you like it, I set up everything else." },
    ],
  },
  lists: {
    title: "Your to-do list. And mine.",
    lede: "You have a business to run. So your list is the short one.",
    you: "You",
    youItems: ["Say yes", "Send your menu or price list, opening hours and a few photos", "Add me to your Google listing: a few taps, I show you how"],
    me: "Me",
    meItems: [
      "Correct your name, hours and phone on Google Maps",
      "Add photos and the link to your website",
      "Build your website",
      "Write it in Italian and English",
      "Put your menu or services online, with prices and allergens",
      "Make your tap-to-review cards (in Torino, I bring them to you)",
      "Help Google and ChatGPT understand your place",
      "Connect Google's free tools",
      "Change prices, items and holidays when you message me",
      "Write the replies to your reviews, for you to approve",
      "Check that everything keeps working",
    ],
  },
  limits: {
    title: "I take {places} new clients a month. No more.",
    places: "I take {places} new clients a month",
    demo: "Your demo within {demoHours} hours",
    live: "Website live {liveDays} days after you send your menu or price list",
    why: "I do every one myself, so I only take as many as I can do well.",
  },
  about: {
    title: "One person. Not a call centre.",
    body: "I'm Sina. I do the work and I answer your messages. I speak English, Italian, Persian and German.",
    alt: "Sina Dehesh, who runs Fatto!",
  },
  footer: { by: "Fatto! is by Sina Dehesh", caseStudy: "The Turkish Bar story" },
  offersTitle: "In every package",
  whyLabel: "Why it helps:",
  offers: [
    {
      name: "Be found on Google Maps",
      what: "When someone nearby searches “bar near me”, Google shows a map with a few places. I make sure yours is there with the right name, opening hours, phone, photos and a link to your website.",
      why: "Many people choose from the map, before they ever see a website.",
    },
    {
      name: "A website that brings people in",
      what: "A fast website in Italian and English with your menu or services, prices, opening hours, photos and the way to find you. Big, clear buttons: “See the menu”, “Get directions”, “Call”, “WhatsApp”.",
      why: "People check what you offer and what it costs before they come. If they can't find them, they go somewhere else.",
    },
    {
      name: "Tap-to-review cards for your tables or counter",
      what: "Small cards for your tables, counter or front desk. A customer holds their phone near the card and a page opens with two buttons: leave you a Google review, or see your menu or price list. No app to download.",
      why: "Happy customers rarely write a review because it takes too many steps. One tap makes it easy, and more reviews help you show up on the map.",
    },
    {
      name: "Show up when people search",
      what: "I write your website so Google, and assistants like ChatGPT, understand exactly what you are, where you are and when you are open, in Italian and English.",
      why: "People search “bar all'aperto Torino” or ask an assistant for “a nice café near me”. The answer comes from what Google and the assistant can read about you.",
    },
    {
      name: "Buttons and words that bring customers",
      what: "Every button says exactly what happens next, like “See menu and prices” or “Get directions”. One main button on each screen, so nobody gets lost.",
      why: "Clear buttons turn someone looking at a phone into someone walking through your door.",
    },
    {
      name: "Know how many people find you",
      what: "I connect Google's free tools, Search Console and Google Analytics. They show how many people saw you on Google, what they typed, and how many opened your website. If you'd rather have no cookie banner, I use a simple counter without cookies instead of Google Analytics.",
      why: "You see what works, instead of guessing.",
    },
  ],
  pricing: {
    eyebrow: "Packages",
    title: "Pick your Fatto!",
    lede: "Three packages. Growth has everything in Starter, and Scale has everything in Growth. Prices are plus IVA.",
    setup: "once, to install it",
    monthly: "a month",
    packages: [
      {
        name: "Scale",
        chooseIf: "For you if you have 2 or 3 locations, or one busy one with nobody to do the marketing.",
        term: "Minimum 6 months",
        plus: "Everything in “Growth”, plus:",
        items: [
          { name: "Up to 3 locations", detail: "A page and a Google Maps listing for each one" },
          { name: "30 videos a month", detail: "Also on YouTube Shorts, plus 20 picture posts" },
          { name: "An assistant on your website", detail: "It answers customers' questions, only with facts you approved" },
          { name: "Loyalty card for up to 5,000 members", detail: "With up to 4 offers a month on their phones" },
          { name: "30 NFC cards", detail: "And up to 120 changes a month by WhatsApp" },
          { name: "A 30-minute call every month", detail: "We look at the numbers together" },
        ],
      },
      {
        name: "Growth",
        chooseIf: "For you if you have one location and want customers to come back and see you on social media.",
        term: "Minimum 6 months",
        plus: "Everything in “Starter”, plus:",
        items: [
          { name: "15 videos a month", detail: "On Instagram, TikTok and Facebook, plus 12 picture posts" },
          { name: "Loyalty card for up to 1,000 members", detail: "In Apple Wallet or Google Wallet, with no app to download" },
          { name: "Up to 2 offers a month", detail: "Your members get them on their card" },
          { name: "Bluetooth beacon, if you want it", detail: "You pay what the device costs. On iPhone, the card can pop up when a member is near. Apple decides when" },
          { name: "10 NFC cards", detail: "And up to 40 changes a month by WhatsApp" },
          { name: "A report every month", detail: "In plain words" },
        ],
      },
      {
        name: "Starter",
        chooseIf: "For you if people nearby don't find you, or can't see what you offer.",
        term: "Minimum 3 months",
        items: [
          { name: "Website", detail: "In Italian and English, with your menu or services, prices and opening hours" },
          { name: "WhatsApp robot", detail: "Write “cappuccino 1.60” and the price changes on your website. Up to 15 changes a month" },
          { name: "Google Maps", detail: "Your listing corrected, complete and checked every month" },
          { name: "3 NFC cards", detail: "People tap them to leave a review or open your menu or price list" },
          { name: "Replies to your reviews", detail: "I write up to 10 a month, you approve them" },
        ],
      },
    ],
    recommended: "Recommended",
    choose: "Choose this one",
    help: "Not sure? Ask for the free demo and I'll tell you which one fits.",
    start: "Your website goes live first. We agree the start date of the loyalty card, the videos and the website assistant together.",
    extras: "Not included: your website address (about €10 to €20 a year), the beacon, extra NFC cards, WhatsApp messages to your customers and paid adverts. You hear the price before I order anything.",
    demoTitle: "See it before you pay",
    demoBody: "Send me your menu or price list and I prepare a free demo of your website. If you like it, we start. If not, you owe nothing.",
  },
  form: {
    title: ["Say yes.", "Fatto!"],
    lede: "Two lines and one tap. I prepare a free demo of your website. If you like it, we start. If not, you owe nothing.",
    subject: "Yes, make my free demo",
    intro: "Hi Sina, yes, I'd like the free demo.",
    venue: "Name of your business",
    city: "City",
    phone: "Your phone",
    optional: "(if you like)",
    package: "Package",
    packageUnsure: "I don't know, you tell me",
    button: "Yes, make my free demo",
    note: "Your email opens with the message already written. Press send. Done!",
    noteWhatsApp: "WhatsApp opens with the message already written. Press send. Done!",
    photo: "(Attach a photo of your menu or price list here, or send it later.)",
    fallback: "Nothing opened? Write to me:",
  },
  example: {
    eyebrow: "A real example",
    title: "Turkish Bar, Torino",
    lede: "A small kiosk bar in Parco Braccini. It was on Google Maps under the wrong name, with no website and no menu online. Here is what it has now.",
    beforeLabel: "Before",
    before: ["The wrong name on Google Maps", "No website", "No menu online"],
    afterLabel: "Fatto!",
    after: ["The right name on Google Maps", "A fast website in Italian and English", "The menu on every phone, and a review one tap away"],
    siteAlt:
      "The Turkish Bar website on a computer: “il bar all'aperto sotto gli alberi di Torino”, the buttons “Guarda menu e prezzi” and “Come arrivare”, a live “Aperto ora” badge and a photo of the kiosk",
    siteCaption:
      "The website. The first screen answers what people want to know: what it is, where it is, whether it is open now, the menu and the way there. Each is one tap away.",
    phones: [
      {
        src: REVIEW_SHOT,
        alt: "The thank-you page that opens from the table card, with the button to write a Google review",
        step: "1. The guest taps the card",
        caption:
          "A small card sits on each table. The guest holds a phone near it and this page opens: a thank-you, then the button to write a Google review. No app, and the same ask for every guest.",
      },
      {
        src: MENU_SHOT,
        alt: "The phone menu page of Turkish Bar: large text, sections as buttons, prices in clear pills and allergens in words",
        step: "2. Or reads the menu",
        caption:
          "The second button opens the menu, made to read on a phone in the sun: large dark text, prices and allergens in plain words, and three text sizes.",
      },
    ],
    results: [
      { value: "300,000+", label: "times Google Maps showed the bar after its name was corrected (Google's count)" },
      { value: "99 / 100", label: "Google's speed score for the website, on phones / computers" },
      { value: "A", label: "grade from an independent SEO audit (The HOTH)" },
      { value: "1 tap", label: "from the table card to a Google review or the menu" },
    ],
    caseLink: "How it was built: the full case study",
    casePath: fattoCasePaths.en,
    siteLink: "Visit turkishbartorino.it ↗",
  },
  promisesTitle: "What you can count on",
  promises: [
    { title: "Plain words", body: "No technical talk. If I use a word you don't know, I explain it." },
    { title: "Everything stays yours", body: "Your web address and your Google listing are in your business's name. If we stop working together, you keep it all." },
    { title: "Real reviews only", body: "I never write or buy reviews. Fake reviews break Google's rules and EU law, and Google can remove your listing for them." },
    { title: "No empty promises", body: "Nobody honest can promise you first place on Google. I promise a correct, complete listing, a fast website and an easy way to get reviews: the things Google looks at." },
  ],
  faqTitle: "Questions owners ask",
  faqEyebrow: "FAQ",
  faqSee: "See ",
  contact: {
    title: "Run a bar, gym, practice or shop? Tell me about it.",
    button: "Get a free demo",
    label: "(Contact)",
    band: ["Fatto!", "Bars · restaurants · gyms · dentists · shops", "Torino · Milano · Italy"],
    note: "Torino, Milano and the rest of Italy · English, Italian, Persian, German",
  },
};

export const fattoIt: FattoCopy = {
  lang: "it",
  name: "Fatto!",
  path: fattoPaths.it,
  other: { lang: "en", path: fattoPaths.en, label: "Read in English" },
  title: "Fatto! Marketing locale per bar, palestre, dentisti e negozi a Torino",
  description:
    "Fatto! di Sina Dehesh aiuta bar, ristoranti, palestre, dentisti e negozi di Torino a farsi trovare su Google Maps, a mostrare menu o servizi online e a ricevere più recensioni vere. Tre pacchetti, da €590 per iniziare e €149 al mese, più IVA. Prima una demo gratuita.",
  tagline: "Marketing locale per bar, ristoranti, palestre, dentisti e negozi",
  lede: "Aiuto bar, ristoranti, palestre, dentisti e negozi a farsi trovare su Google Maps, a mostrare menu o servizi online e a ricevere più recensioni da clienti veri. Non serve sapere niente di computer: se sai mandare un messaggio su WhatsApp, possiamo lavorare insieme.",
  cta: "Sì, voglio la demo gratis",
  ctaShort: "Demo gratis",
  ctaNote: "È gratis. Decidi dopo averla vista.",
  hero: {
    title: ["Tu dici sì.", "Il resto è fatto."],
    lede: "Per bar, ristoranti, palestre, dentisti e negozi: ti faccio trovare su Google Maps, preparo il tuo sito e rendo facile ai clienti veri lasciarti una recensione. Per la demo gratis basta una foto del menu o del listino.",
  },
  steps: {
    title: "Sì. Foto. Fatto!",
    items: [
      { step: "Dici sì", detail: "Mi lasci il nome della tua attività. Per partire mi basta quello." },
      { step: "Mandi una foto", detail: "Una foto del menu, del listino o degli orari, fatta con il telefono. Niente moduli lunghi, niente computer." },
      { step: "Fatto!", detail: "Ti mostro la demo sul tuo telefono. Se ti piace, preparo tutto il resto io." },
    ],
  },
  lists: {
    title: "La tua lista. E la mia.",
    lede: "Tu hai un'attività da mandare avanti. Per questo la lista corta è la tua.",
    you: "Tu",
    youItems: ["Dici sì", "Mi mandi menu o listino, orari e qualche foto", "Mi aggiungi alla tua scheda Google: pochi tocchi, ti guido io"],
    me: "Io",
    meItems: [
      "Correggo nome, orari e telefono su Google Maps",
      "Aggiungo le foto e il link al tuo sito",
      "Costruisco il tuo sito",
      "Lo scrivo in italiano e in inglese",
      "Metto online menu o servizi, con prezzi e allergeni",
      "Preparo le card per le recensioni (a Torino te le porto io)",
      "Aiuto Google e ChatGPT a capire la tua attività",
      "Collego gli strumenti gratuiti di Google",
      "Cambio prezzi, voci e ferie quando mi scrivi",
      "Scrivo le risposte alle recensioni, tu le approvi",
      "Controllo che tutto continui a funzionare",
    ],
  },
  limits: {
    title: "Prendo {places} clienti nuovi al mese. Non di più.",
    places: "Prendo {places} clienti nuovi al mese",
    demo: "La tua demo entro {demoHours} ore",
    live: "Sito online {liveDays} giorni dopo che mi mandi menu o listino",
    why: "Li seguo tutti io, uno per uno. Ne prendo solo quanti riesco a farne bene.",
  },
  about: {
    title: "Una persona. Non un call center.",
    body: "Sono Sina. Il lavoro lo faccio io e ai tuoi messaggi rispondo io. Parlo italiano, inglese, persiano e tedesco.",
    alt: "Sina Dehesh, che gestisce Fatto!",
  },
  footer: { by: "Fatto! è di Sina Dehesh", caseStudy: "La storia del Turkish Bar" },
  offersTitle: "In ogni pacchetto",
  whyLabel: "Perché ti aiuta:",
  offers: [
    {
      name: "Ti trovano su Google Maps",
      what: "Quando qualcuno qui vicino cerca “bar vicino a me”, Google mostra una mappa con pochi nomi. Faccio in modo che ci sia anche il tuo, con il nome giusto, gli orari, il telefono, le foto e il link al tuo sito.",
      why: "Molti scelgono dalla mappa, prima ancora di vedere un sito.",
    },
    {
      name: "Un sito che porta clienti",
      what: "Un sito veloce, in italiano e in inglese, con il tuo menu o i tuoi servizi, i prezzi, gli orari, le foto e come arrivare. Pulsanti grandi e chiari: “Guarda il menu”, “Come arrivare”, “Chiama”, “WhatsApp”.",
      why: "La gente guarda cosa offri e quanto costa prima di venire. Se non lo trova, va da un'altra parte.",
    },
    {
      name: "Recensioni con un tocco, dal tavolo o dal banco",
      what: "Piccole card da mettere sui tavoli, al banco o alla reception. Il cliente avvicina il telefono alla card e si apre una pagina con due pulsanti: lasciarti una recensione su Google, oppure guardare menu o listino. Senza scaricare nessuna app.",
      why: "I clienti contenti scrivono di rado una recensione, perché servono troppi passaggi. Con un tocco diventa facile, e più recensioni ti aiutano a comparire sulla mappa.",
    },
    {
      name: "Compari quando la gente cerca",
      what: "Scrivo il tuo sito in modo che Google, e assistenti come ChatGPT, capiscano esattamente cosa sei, dove sei e quando sei aperto, in italiano e in inglese.",
      why: "La gente cerca “bar all'aperto Torino” o chiede a un assistente “un bel caffè qui vicino”. La risposta arriva da quello che Google e l'assistente riescono a leggere su di te.",
    },
    {
      name: "Pulsanti e parole che portano clienti",
      what: "Ogni pulsante dice esattamente cosa succede, come “Guarda menu e prezzi” o “Come arrivare”. Un solo pulsante principale per schermata, così nessuno si perde.",
      why: "Pulsanti chiari trasformano chi guarda il telefono in qualcuno che entra dalla tua porta.",
    },
    {
      name: "Sai quante persone ti trovano",
      what: "Collego gli strumenti gratuiti di Google, Search Console e Google Analytics. Ti dicono quante persone ti hanno visto su Google, cosa hanno scritto per trovarti e quante hanno aperto il tuo sito. Se preferisci non avere il banner dei cookie, al posto di Google Analytics uso un semplice contatore senza cookie.",
      why: "Vedi cosa funziona, invece di tirare a indovinare.",
    },
  ],
  pricing: {
    eyebrow: "Pacchetti",
    title: "Scegli il tuo Fatto!",
    lede: "Tre pacchetti. Growth ha tutto quello che c'è in Starter, e Scale tutto quello che c'è in Growth. Prezzi più IVA.",
    setup: "una volta sola, per installarlo",
    monthly: "al mese",
    packages: [
      {
        name: "Scale",
        chooseIf: "Per te se hai 2 o 3 sedi, o una sola molto piena e nessuno che segue il marketing.",
        term: "Minimo 6 mesi",
        plus: "Tutto quello che c'è in “Growth”, più:",
        items: [
          { name: "Fino a 3 sedi", detail: "Una pagina e una scheda Google Maps per ognuna" },
          { name: "30 video al mese", detail: "Anche su YouTube Shorts, più 20 post con foto o grafica" },
          { name: "Un assistente sul tuo sito", detail: "Risponde alle domande dei clienti, solo con informazioni approvate da te" },
          { name: "Tessera fedeltà fino a 5.000 iscritti", detail: "Con un massimo di 4 offerte al mese sul loro telefono" },
          { name: "30 card NFC", detail: "E fino a 120 modifiche al mese su WhatsApp" },
          { name: "Una chiamata di 30 minuti ogni mese", detail: "Guardiamo i numeri insieme" },
        ],
      },
      {
        name: "Growth",
        chooseIf: "Per te se hai una sede e vuoi che i clienti tornino e ti vedano sui social.",
        term: "Minimo 6 mesi",
        plus: "Tutto quello che c'è in “Starter”, più:",
        items: [
          { name: "15 video al mese", detail: "Su Instagram, TikTok e Facebook, più 12 post con foto o grafica" },
          { name: "Tessera fedeltà fino a 1.000 iscritti", detail: "In Apple Wallet o Google Wallet, senza scaricare app" },
          { name: "Fino a 2 offerte al mese", detail: "I tuoi iscritti le ricevono sulla tessera" },
          { name: "Beacon Bluetooth, se lo vuoi", detail: "Paghi solo il costo del dispositivo. Su iPhone la tessera può comparire quando un iscritto è vicino. Decide Apple quando" },
          { name: "10 card NFC", detail: "E fino a 40 modifiche al mese su WhatsApp" },
          { name: "Un resoconto ogni mese", detail: "Con parole semplici" },
        ],
      },
      {
        name: "Starter",
        chooseIf: "Per te se chi è in zona non ti trova, o non riesce a vedere cosa offri.",
        term: "Minimo 3 mesi",
        items: [
          { name: "Sito web", detail: "In italiano e in inglese, con menu o servizi, prezzi e orari" },
          { name: "Robot su WhatsApp", detail: "Scrivi “cappuccino 1,60” e il prezzo cambia sul sito. Fino a 15 modifiche al mese" },
          { name: "Google Maps", detail: "La tua scheda corretta, completa e controllata ogni mese" },
          { name: "3 card NFC", detail: "Il cliente le tocca con il telefono e lascia una recensione o apre menu o listino" },
          { name: "Risposte alle recensioni", detail: "Ne scrivo fino a 10 al mese, tu le approvi" },
        ],
      },
    ],
    recommended: "Consigliato",
    choose: "Scelgo questo",
    help: "Non sai quale? Chiedi la demo gratis e ti dico io qual è quello giusto.",
    start: "Il sito va online per primo. La data di partenza della tessera, dei video e dell'assistente sul sito la decidiamo insieme.",
    extras: "Non inclusi: l'indirizzo del sito (circa 10-20 euro all'anno), il beacon, altre card NFC, i messaggi WhatsApp ai tuoi clienti e la pubblicità a pagamento. Ti dico il prezzo prima di ordinare qualsiasi cosa.",
    demoTitle: "Prima lo vedi, poi decidi",
    demoBody: "Mandami il menu o il listino e ti preparo una demo gratuita del tuo sito. Se ti piace, partiamo. Se no, non mi devi niente.",
  },
  form: {
    title: ["Detto?", "Fatto!"],
    lede: "Due righe e un tocco. Ti preparo una demo gratuita del tuo sito. Se ti piace, partiamo. Se no, non mi devi niente.",
    subject: "Sì, voglio la demo gratis",
    intro: "Ciao Sina, sì, voglio la demo gratuita.",
    venue: "Nome della tua attività",
    city: "Città",
    phone: "Il tuo telefono",
    optional: "(se vuoi)",
    package: "Pacchetto",
    packageUnsure: "Non lo so, consigliami tu",
    button: "Sì, voglio la demo gratis",
    note: "Si apre la tua email con il messaggio già scritto. Premi Invia. Fatto!",
    noteWhatsApp: "Si apre WhatsApp con il messaggio già scritto. Premi Invia. Fatto!",
    photo: "(Allega qui una foto del menu o del listino, o mandala dopo.)",
    fallback: "Non si è aperto niente? Scrivimi:",
  },
  example: {
    eyebrow: "Un esempio vero",
    title: "Turkish Bar, Torino",
    lede: "Un piccolo bar a chiosco nel Parco Braccini. Su Google Maps aveva il nome sbagliato, e non aveva né un sito né il menu online. Ecco cosa ha adesso.",
    beforeLabel: "Prima",
    before: ["Il nome sbagliato su Google Maps", "Nessun sito", "Nessun menu online"],
    afterLabel: "Fatto!",
    after: ["Il nome giusto su Google Maps", "Un sito veloce, in italiano e in inglese", "Il menu su ogni telefono, e una recensione a un tocco"],
    siteAlt:
      "Il sito del Turkish Bar su un computer: “il bar all'aperto sotto gli alberi di Torino”, i pulsanti “Guarda menu e prezzi” e “Come arrivare”, l'indicazione “Aperto ora” e una foto del chiosco",
    siteCaption:
      "Il sito. La prima schermata risponde a quello che la gente vuole sapere: cos'è, dov'è, se è aperto adesso, il menu e come arrivare. Ognuna di queste cose è a un tocco di distanza.",
    phones: [
      {
        src: REVIEW_SHOT,
        alt: "La pagina di ringraziamento che si apre dalla card sul tavolo, con il pulsante per scrivere una recensione su Google",
        step: "1. Il cliente tocca la card",
        caption:
          "Su ogni tavolo c'è una piccola card. Il cliente avvicina il telefono e si apre questa pagina: un grazie, poi il pulsante per scrivere una recensione su Google. Nessuna app, e la stessa richiesta per tutti.",
      },
      {
        src: MENU_SHOT,
        alt: "Il menu del Turkish Bar sul telefono: testo grande, sezioni come pulsanti, prezzi ben visibili e allergeni scritti a parole",
        step: "2. Oppure guarda il menu",
        caption:
          "Il secondo pulsante apre il menu, fatto per leggerlo sul telefono anche sotto il sole: testo grande e scuro, prezzi e allergeni a parole, e tre grandezze del testo.",
      },
    ],
    results: [
      { value: "300.000+", label: "volte che Google Maps ha mostrato il bar dopo la correzione del nome (dato di Google)" },
      { value: "99 / 100", label: "il voto di Google alla velocità del sito, su telefono / computer" },
      { value: "A", label: "il voto di un controllo SEO indipendente (The HOTH)" },
      { value: "1 tocco", label: "dalla card sul tavolo a una recensione su Google o al menu" },
    ],
    caseLink: "Come è stato costruito: il caso completo",
    casePath: fattoCasePaths.it,
    siteLink: "Visita turkishbartorino.it ↗",
  },
  promisesTitle: "Su cosa puoi contare",
  promises: [
    { title: "Parole semplici", body: "Niente discorsi tecnici. Se uso una parola che non conosci, te la spiego." },
    { title: "Tutto resta tuo", body: "L'indirizzo del sito e la scheda Google sono intestati alla tua attività. Se un giorno smettiamo di lavorare insieme, tieni tutto." },
    { title: "Solo recensioni vere", body: "Non scrivo e non compro mai recensioni. Quelle false violano le regole di Google e la legge europea, e Google può togliere la tua scheda per questo." },
    { title: "Niente promesse vuote", body: "Nessuno onesto può prometterti il primo posto su Google. Io ti prometto una scheda corretta e completa, un sito veloce e un modo facile per ricevere recensioni: le cose che Google guarda." },
  ],
  faqTitle: "Le domande dei titolari",
  faqEyebrow: "Domande frequenti",
  faqSee: "Vedi ",
  contact: {
    title: "Hai un bar, una palestra, uno studio o un negozio? Raccontami.",
    button: "Chiedi la demo",
    label: "(Contatti)",
    band: ["Fatto!", "Bar · ristoranti · palestre · dentisti · negozi", "Torino · Milano · Italia"],
    note: "Torino, Milano e il resto d'Italia · Italiano, inglese, persiano, tedesco",
  },
};

/** The Italian page's questions. The English ones live in lib/faq.ts (topic "local-marketing"). */
export const fattoFaqIt: FaqItem[] = [
  {
    question: "Quanto costa Fatto!?",
    answer:
      "Ci sono tre pacchetti, più IVA. Starter: 590 euro una volta sola e 149 euro al mese, con sito, robot su WhatsApp, Google Maps e 3 card NFC, minimo 3 mesi. Growth: 1.490 euro e 490 euro al mese, con in più 15 video al mese e la tessera fedeltà sul telefono dei clienti, minimo 6 mesi. Scale: 2.900 euro e 990 euro al mese, fino a 3 sedi, con 30 video al mese e un assistente sul sito, minimo 6 mesi. Prima ricevi una demo gratuita, e decidi dopo averla vista.",
    proof: ["turkish-bar-torino"],
  },
  {
    question: "Non ho un bar. Funziona anche per palestre e dentisti?",
    answer:
      "Sì. Per una palestra il sito mostra corsi, orari e prezzi, e con Growth gli iscritti hanno la tessera sul telefono. Per dentisti e studi medici preparo il sito e la scheda Google Maps con servizi, orari e come prenotare, e ogni testo lo approva il direttore sanitario. In Italia la pubblicità sanitaria promozionale è vietata: per gli studi medici niente sconti, offerte, tessera fedeltà o promesse sulle cure, e il pacchetto lo adattiamo insieme. Per ora l'esempio vero che posso mostrarti è un bar.",
    proof: ["turkish-bar-torino"],
  },
  {
    question: "Devo sapere qualcosa di computer per lavorare con te e con Fatto!?",
    answer:
      "No. Se sai mandare un messaggio su WhatsApp, puoi lavorare con Fatto! e con Sina Dehesh, che lo gestisce. Tu mandi menu o listino, prezzi e foto; Sina prepara il sito, la scheda su Google Maps e le card per le recensioni, e ti spiega il resto con parole semplici.",
    proof: ["turkish-bar-torino"],
  },
  {
    question: "Puoi portarmi al primo posto su Google?",
    answer:
      "Nessuno onesto può prometterlo: decide Google. Fatto! cura quello che Google guarda per le attività vicine: una scheda su Google Maps corretta e completa, un sito veloce che dice chiaramente cosa offri, e più recensioni da clienti veri.",
    proof: ["turkish-bar-torino"],
  },
  {
    question: "Scrivi o compri recensioni per la mia attività?",
    answer:
      "No, mai. Le recensioni false o pagate violano le regole di Google e la legge europea sui consumatori, e Google può togliere una scheda per questo. Le card NFC rendono facile lasciarne una ai tuoi clienti veri, e chiedono a tutti la stessa cosa, contenti o no.",
    proof: ["turkish-bar-torino"],
  },
  {
    question: "Come funziona la card per le recensioni?",
    answer:
      "Il cliente avvicina il telefono alla card, sul tavolo o al banco. Si apre una pagina con due pulsanti: scrivere una recensione su Google, oppure guardare menu o listino. Non serve nessuna app, e chi ha un telefono senza NFC può inquadrare un codice QR.",
    proof: ["turkish-bar-torino"],
  },
  {
    question: "Cosa pago, oltre al lavoro?",
    answer:
      "L'indirizzo del sito: un indirizzo .it costa tra 10 e 20 euro all'anno. Il sito di una piccola attività può stare su un piano di hosting gratuito intestato a te, e Google Maps, Search Console e Analytics sono gratuiti. Starter include 3 card NFC, Growth 10 e Scale 30; altre card, il beacon, i messaggi WhatsApp ai tuoi clienti e la pubblicità a pagamento sono a parte, e ti dico il prezzo prima di ordinare qualsiasi cosa.",
    proof: [],
  },
  {
    question: "Di chi sono il sito e la scheda Google?",
    answer:
      "Tuoi. L'indirizzo del sito e la scheda Google sono intestati alla tua attività, e Fatto! viene aggiunto come gestore. Se smettiamo di lavorare insieme, tieni tutto.",
    proof: [],
  },
];
