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
  hero: { title: [string, string]; mapsTitle: [string, string]; lede: string };
  steps: { title: string; items: { step: string; detail: string }[] };
  about: { title: string; body: string; alt: string };
  footer: { by: string; caseStudy: string };
  offersTitle: string;
  offers: { name: string; what: string; why: string }[];
  pricing: {
    eyebrow: string;
    title: string;
    lede: string;
    setup: string;
    monthly: string;
    /** In the order of `fattoPackages`. `plus` names the package this one adds to. */
    packages: { name: string; chooseIf: string; plus?: string; items: { name: string; detail: string }[] }[];
    choose: string;
    help: string;
    start: string;
    extras: string;
    care: string;
  };
  /** Contact options on the static site. */
  form: { title: [string, string]; lede: string } & DemoFormCopy;
  example: {
    eyebrow: string;
    title: string;
    lede: string;
    siteAlt: string;
    phones: { src: string; alt: string }[];
    caseLink: string;
    casePath: string;
    siteLink: string;
  };
  faqTitle: string;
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

/** What each package costs, in euros (set by Sina, Dec 23, 2026). The names and contents are in `pricing.packages`. */
export const fattoPackages = [
  { id: "found", setup: 300, monthly: 50 },
  { id: "return", setup: 500, monthly: 89 },
  { id: "everywhere", setup: 1000, monthly: 200 },
] as const;

/** An amount as each language writes it: €1,000 or €1.000. */
export const fattoEuro = (amount: number, lang: FattoLang) =>
  `€${String(amount).replace(/\B(?=(\d{3})+$)/g, lang === "it" ? "." : ",")}`;

/**
 * The business WhatsApp number, digits only with the country code (e.g. "393331234567").
 * Empty switches off WhatsApp and keeps email available.
 */
export const fattoWhatsApp: string = "393515884832";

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
    "Fatto! by Sina Dehesh helps bars, restaurants, gyms, dentists and shops in Torino get found on Google Maps, show their menu or services online and get more real reviews. Three packages, from €300 to install and €50 a month. Free demo first.",
  tagline: "Local marketing for bars, restaurants, gyms, dentists and shops",
  lede: "I help bars, restaurants, gyms, dentists and shops get found on Google Maps, show their menu or services online and get more reviews from real customers. You don't need to know anything about computers: if you can send a WhatsApp message, we can work together.",
  cta: "Demo on WhatsApp",
  ctaShort: "Free demo",
  hero: {
    title: ["Your website,", "from one photo."],
    mapsTitle: ["They found you on Google.", "What’s next?"],
    lede: "Send me a photo of your menu, price list or timetable. {preview} Once you approve, people who find you on Google Maps can see prices, hours and directions.",
  },
  steps: {
    title: "From your phone to theirs.",
    items: [
      { step: "Send a photo", detail: "Tell me your business name and town. A phone photo of your menu, services or opening hours is enough. You can send it later." },
      { step: "Try the free demo", detail: "Open the preview on your phone. Check the prices and see how a customer can call or get directions. You decide whether to go ahead." },
      { step: "I take it live", detail: "Once you approve, I publish in Italian and English, update Google Maps and set up your review card. You keep the website and listing." },
    ],
  },
  about: {
    title: "Hi, I’m Sina.",
    body: "I build your site and answer your messages myself. We can work in English, Italian, Persian or German.",
    alt: "Sina Dehesh, founder of Fatto!",
  },
  footer: { by: "Fatto! is by Sina Dehesh", caseStudy: "The Turkish Bar story" },
  offersTitle: "In every package",
  offers: [
    {
      name: "Be found on Google Maps",
      what: "When someone nearby searches “bar near me”, Google shows a map with a few places. I update your profile with the right name, opening hours, phone, photos and a link to your website.",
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
      why: "Visitors can act without searching for the next step.",
    },
    {
      name: "Know how many people find you",
      what: "I connect Google's free tools, Search Console and Google Analytics. They show how many people saw you on Google, what they typed, and how many opened your website. If you'd rather have no cookie banner, I use a simple counter without cookies instead of Google Analytics.",
      why: "You see what works, instead of guessing.",
    },
  ],
  pricing: {
    eyebrow: "Packages",
    title: "What does it cost?",
    lede: "Start with the website and Google Maps. Add a loyalty card or daily posts only if you need them. You can try the demo before choosing.",
    setup: "one-time setup",
    monthly: "a month",
    packages: [
      {
        name: "Get found",
        chooseIf: "For customers looking up your prices, hours and directions.",
        items: [
          { name: "Website", detail: "In Italian and English, with prices, services or menu and allergens" },
          { name: "WhatsApp updates", detail: "Write “cappuccino 1.60” and the price changes on your website" },
          { name: "Google Maps", detail: "Your listing corrected, complete and looked after" },
          { name: "1 NFC card", detail: "Guests tap it to leave a review or open the menu" },
        ],
      },
      {
        name: "Bring them back",
        chooseIf: "For rewarding customers who come back regularly.",
        plus: "Everything in “Get found”, plus:",
        items: [
          { name: "Loyalty card", detail: "Your regulars collect points and rewards" },
          { name: "On their phone", detail: "The card sits in Apple Wallet or Google Wallet, with no app to download" },
          { name: "Bluetooth beacon", detail: "On iPhone, the card can pop up when a member is near. Apple decides when" },
        ],
      },
      {
        name: "Seen every day",
        chooseIf: "For keeping your social feeds active without writing daily posts.",
        plus: "Everything in “Bring them back”, plus:",
        items: [
          { name: "A post every day", detail: "On Instagram, TikTok and Facebook" },
          { name: "All automatic", detail: "The posts are made and published for you" },
        ],
      },
    ],
    choose: "Request a free demo",
    help: "Need help choosing? Ask me for a free demo.",
    care: "The monthly fee covers updates to prices and hours, care of your Google listing and site checks. I draft replies to reviews for you to approve.",
    start: "Your website goes live first. We agree on start dates for loyalty cards and social posts separately.",
    extras: "Your web address is extra (about €10 to €20 a year). Extra review cards and paid ads are separate. I confirm prices with you first.",
  },
  form: {
    title: ["Let’s try it", "with your business."],
    lede: "Tell me the name of your business and where it is. I’ll prepare a free demo. You decide whether to publish the site.",
    subject: "Fatto! | Free website demo",
    intro: "Hi Sina, I’d like a free website demo.",
    venue: "Business name and town",
    placeholder: "e.g. Turkish Bar, Torino",
    optional: "optional",
    package: "I’m interested in",
    clear: "Remove",
    button: "Email",
    note: "Check the draft and press Send in your email app.",
    noteWhatsApp: "Add the photo before pressing Send or share it later.",
    fallback: "Prefer another email app?",
    copy: "Copy message",
    copied: "Copied. Paste into your email and send.",
    manual: "Select and copy the message below.",
  },
  example: {
    eyebrow: "A real example",
    title: "Turkish Bar, Torino",
    lede: "This kiosk in Parco Braccini had the wrong name on Google Maps and no online menu. I fixed the listing and built a bilingual website. At the table, one tap opens the menu or the option to leave a review.",
    siteAlt:
      "The Turkish Bar website on a computer: “il bar all'aperto sotto gli alberi di Torino”, the buttons “Guarda menu e prezzi” and “Come arrivare”, a live “Aperto ora” badge and a photo of the kiosk",
    phones: [
      { src: MENU_SHOT, alt: "Turkish Bar’s menu with prices, allergens and adjustable text size" },
      { src: REVIEW_SHOT, alt: "Turkish Bar’s table card opens a choice between leaving a review and reading the menu" },
    ],
    caseLink: "Read the case study",
    casePath: fattoCasePaths.en,
    siteLink: "Visit turkishbartorino.it ↗",
  },
  faqTitle: "Questions owners ask",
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
    "Fatto! di Sina Dehesh aiuta bar, ristoranti, palestre, dentisti e negozi di Torino a farsi trovare su Google Maps, a mostrare menu o servizi online e a ricevere più recensioni vere. Tre pacchetti, da €300 per iniziare e €50 al mese. Prima una demo gratuita.",
  tagline: "Marketing locale per bar, ristoranti, palestre, dentisti e negozi",
  lede: "Aiuto bar, ristoranti, palestre, dentisti e negozi a farsi trovare su Google Maps, a mostrare menu o servizi online e a ricevere più recensioni da clienti veri. Non serve sapere niente di computer: se sai mandare un messaggio su WhatsApp, possiamo lavorare insieme.",
  cta: "Demo su WhatsApp",
  ctaShort: "Demo gratis",
  hero: {
    title: ["Il tuo sito,", "da una foto."],
    mapsTitle: ["Ti cercano su Google.", "Cosa trovano?"],
    lede: "Mandami una foto del menu, del listino o degli orari. {preview} Se confermi, chi ti cerca su Google Maps potrà vedere prezzi, orari e indicazioni.",
  },
  steps: {
    title: "Dal tuo telefono al loro.",
    items: [
      { step: "Mandami una foto", detail: "Scrivimi il nome della tua attività e la città. Basta una foto del menu, dei servizi o degli orari. Se non ce l’hai a portata di mano, mandala dopo." },
      { step: "Prova la demo gratis", detail: "Apri l’anteprima sul telefono. Controlla i prezzi e prova a chiamare o a cercare la strada come farebbe un cliente. Decidi tu se partire." },
      { step: "Lo metto online", detail: "Con il tuo sì, pubblico il sito in italiano e inglese, aggiorno Google Maps e preparo la card per le recensioni. Il sito e la scheda restano tuoi." },
    ],
  },
  about: {
    title: "Ciao, sono Sina.",
    body: "Creo io il tuo sito e rispondo di persona ai tuoi messaggi. Parlo italiano, inglese, persiano e tedesco.",
    alt: "Sina Dehesh, fondatore di Fatto!",
  },
  footer: { by: "Fatto! è di Sina Dehesh", caseStudy: "La storia del Turkish Bar" },
  offersTitle: "In ogni pacchetto",
  offers: [
    {
      name: "Ti trovano su Google Maps",
      what: "Quando qualcuno qui vicino cerca “bar vicino a me”, Google mostra una mappa con pochi nomi. Aggiorno la tua scheda con il nome giusto, gli orari, il telefono, le foto e il link al tuo sito.",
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
      why: "Chi visita il sito trova subito il passo successivo.",
    },
    {
      name: "Sai quante persone ti trovano",
      what: "Collego gli strumenti gratuiti di Google, Search Console e Google Analytics. Ti dicono quante persone ti hanno visto su Google, cosa hanno scritto per trovarti e quante hanno aperto il tuo sito. Se preferisci non avere il banner dei cookie, al posto di Google Analytics uso un semplice contatore senza cookie.",
      why: "Vedi cosa funziona, invece di tirare a indovinare.",
    },
  ],
  pricing: {
    eyebrow: "Pacchetti",
    title: "Quanto costa?",
    lede: "Parti dal sito e da Google Maps. Aggiungi la tessera o i post quotidiani solo se ti servono. Puoi provare la demo prima di scegliere.",
    setup: "una tantum",
    monthly: "al mese",
    packages: [
      {
        name: "Ti trovano",
        chooseIf: "Per chi cerca prezzi, orari e indicazioni per raggiungerti.",
        items: [
          { name: "Sito web", detail: "In italiano e in inglese, con prezzi, servizi o menu e allergeni" },
          { name: "Aggiornamenti via WhatsApp", detail: "Scrivi “cappuccino 1,60” e il prezzo cambia sul sito" },
          { name: "Google Maps", detail: "La tua scheda corretta, completa e seguita" },
          { name: "1 card NFC", detail: "Il cliente la tocca con il telefono e lascia una recensione o apre il menu" },
        ],
      },
      {
        name: "Tornano",
        chooseIf: "Per premiare i clienti che tornano spesso.",
        plus: "Tutto quello che c'è in “Ti trovano”, più:",
        items: [
          { name: "Tessera fedeltà", detail: "I clienti abituali raccolgono punti e premi" },
          { name: "Sul loro telefono", detail: "La tessera sta in Apple Wallet o Google Wallet, senza scaricare app" },
          { name: "Beacon Bluetooth", detail: "Su iPhone la tessera può comparire quando un iscritto è vicino. Decide Apple quando" },
        ],
      },
      {
        name: "Ti vedono ogni giorno",
        chooseIf: "Per essere sui social senza scrivere un post ogni giorno.",
        plus: "Tutto quello che c'è in “Tornano”, più:",
        items: [
          { name: "Un post ogni giorno", detail: "Su Instagram, TikTok e Facebook" },
          { name: "Tutto automatico", detail: "I post vengono creati e pubblicati per te" },
        ],
      },
    ],
    choose: "Chiedi la demo gratis",
    help: "Non sai quale scegliere? Chiedimi una demo gratis.",
    care: "Il canone include le modifiche a prezzi e orari, la gestione della scheda Google e i controlli del sito. Per le recensioni preparo le risposte e tu le approvi.",
    start: "Prima va online il sito. Concordiamo insieme quando far partire la tessera e i post.",
    extras: "L’indirizzo del sito costa a parte (circa 10–20 € all’anno). Sono escluse le card aggiuntive e le inserzioni a pagamento. Ti confermo i costi prima di procedere.",
  },
  form: {
    title: ["Proviamo con", "la tua attività."],
    lede: "Dimmi come si chiama la tua attività e dove si trova. Ti preparo una demo gratis. Decidi tu se pubblicare il sito.",
    subject: "Fatto! | Demo gratuita del sito",
    intro: "Ciao Sina, mi piacerebbe vedere una demo gratuita del sito per la mia attività.",
    venue: "Nome dell’attività e città",
    placeholder: "Es. Turkish Bar, Torino",
    optional: "facoltativo",
    package: "Mi interessa",
    clear: "Rimuovi",
    button: "Email",
    note: "Controlla la bozza e premi Invia nella tua app di posta.",
    noteWhatsApp: "Puoi aggiungere la foto prima di premere Invia oppure mandarla dopo.",
    fallback: "Usi un’altra app di posta?",
    copy: "Copia messaggio",
    copied: "Copiato. Incollalo nella tua email e invia.",
    manual: "Seleziona e copia il messaggio qui sotto.",
  },
  example: {
    eyebrow: "Un esempio vero",
    title: "Turkish Bar, Torino",
    lede: "Il chiosco del Parco Braccini aveva il nome sbagliato su Google Maps e nessun menu online. Ho corretto la scheda e creato un sito bilingue. Ora, al tavolo, basta avvicinare il telefono alla card per scegliere tra menu e recensione.",
    siteAlt:
      "Il sito del Turkish Bar su un computer: “il bar all'aperto sotto gli alberi di Torino”, i pulsanti “Guarda menu e prezzi” e “Come arrivare”, l'indicazione “Aperto ora” e una foto del chiosco",
    phones: [
      { src: MENU_SHOT, alt: "Il menu del Turkish Bar con prezzi, allergeni e dimensione del testo regolabile" },
      { src: REVIEW_SHOT, alt: "La pagina del Turkish Bar per lasciare una recensione o aprire il menu" },
    ],
    caseLink: "Leggi il caso completo",
    casePath: fattoCasePaths.it,
    siteLink: "Visita turkishbartorino.it ↗",
  },
  faqTitle: "Le domande dei titolari",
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
    question: "Quanto costano i tre pacchetti?",
    answer:
      "Ci sono tre pacchetti. Ti trovano: 300 euro una volta sola e 50 euro al mese, con sito, aggiornamenti via WhatsApp, Google Maps e una card NFC. Tornano: 500 euro e 89 euro al mese, con in più la tessera fedeltà sul telefono dei clienti e un beacon. Ti vedono ogni giorno: 1.000 euro e 200 euro al mese, con in più un post al giorno su Instagram, TikTok e Facebook. Prima ricevi una demo gratuita, e decidi dopo averla vista.",
    proof: ["turkish-bar-torino"],
  },
  {
    question: "Non ho un bar. Funziona anche per palestre e dentisti?",
    answer:
      "Sì. Per una palestra il sito mostra corsi, orari e prezzi, e con “Tornano” gli iscritti hanno la tessera sul telefono. Per dentisti e studi medici preparo il sito e la scheda Google Maps con servizi, orari e come prenotare, e ogni testo lo approva il direttore sanitario. Per gli studi medici niente sconti, offerte, tessera fedeltà o promesse sulle cure, e il pacchetto lo adattiamo insieme. Per ora l'esempio vero che posso mostrarti è un bar.",
    proof: ["turkish-bar-torino"],
  },
  {
    question: "Devo saper usare il computer?",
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
      "No, mai. Le card NFC rendono facile lasciarne una ai tuoi clienti veri, e chiedono a tutti la stessa cosa, contenti o no.",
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
      "L'indirizzo del sito: un indirizzo .it costa tra 10 e 20 euro all'anno. Il sito di una piccola attività può stare su un piano di hosting gratuito intestato a te, e Google Maps, Search Console e Analytics sono gratuiti. Una card per le recensioni è inclusa in ogni pacchetto; altre card sono una piccola spesa una tantum, e ti dico il prezzo prima di ordinare qualsiasi cosa.",
    proof: [],
  },
  {
    question: "Di chi sono il sito e la scheda Google?",
    answer:
      "Tuoi. L'indirizzo del sito e la scheda Google sono intestati alla tua attività, e Fatto! viene aggiunto come gestore. Se smettiamo di lavorare insieme, tieni tutto.",
    proof: [],
  },
];
