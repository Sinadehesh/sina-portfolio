/**
 * Lo Zio del Marketing: Sina's local-marketing business for bars, cafés, restaurants and shops.
 * Source for /lo-zio-del-marketing (English) and /it/lo-zio-del-marketing (Italian), their JSON-LD,
 * the homepage block, llms.txt and the sitemap.
 *
 * Written for owners who don't use computers: short sentences, no technical words without an
 * explanation, and no promises nobody can keep (first place on Google, review numbers).
 * The Italian copy uses "tu", as a bar owner in Torino would expect from someone called "lo Zio".
 */

import type { FaqItem } from "./faq";

export type LoZioLang = "en" | "it";

export interface LoZioCopy {
  lang: LoZioLang;
  name: string;
  path: string;
  /** The same page in the other language. */
  other: { lang: LoZioLang; path: string; label: string };
  title: string;
  description: string;
  tagline: string;
  subtitle: string;
  lede: string;
  cta: string;
  ctaExample: string;
  chips: string[];
  heroAlt: string;
  heroCaption: string;
  offersEyebrow: string;
  offersTitle: string;
  offersLede: string;
  youDoLabel: string;
  whyLabel: string;
  offers: { name: string; what: string; youDo: string; why: string }[];
  pricing: {
    eyebrow: string;
    title: string;
    lede: string;
    /** Set-up first, then the monthly fee. The amounts for JSON-LD are in `loZioPrice`. */
    plans: { price: string; unit: string; items: string[] }[];
    extras: string;
    demoTitle: string;
    demoBody: string;
  };
  /** The email a "free demo" button starts. */
  demoEmail: { subject: string; body: string };
  /** Label of the WhatsApp button, shown once `loZioWhatsApp` is set. */
  whatsappCta: string;
  /** Built and tested for Turkish Bar, not switched on yet. */
  comingSoon: string;
  example: {
    eyebrow: string;
    title: string;
    lede: string;
    siteAlt: string;
    siteCaption: string;
    phones: { src: string; alt: string; step: string; caption: string }[];
    results: { value: string; label: string }[];
    caseLink: string;
    casePath: string;
    siteLink: string;
  };
  stepsEyebrow: string;
  stepsTitle: string;
  stepLabel: string;
  steps: { step: string; detail: string }[];
  promisesEyebrow: string;
  promisesTitle: string;
  promises: { title: string; body: string }[];
  wordsEyebrow: string;
  wordsTitle: string;
  wordsLede: string;
  glossary: { word: string; meaning: string }[];
  faqTitle: string;
  faqEyebrow: string;
  faqSee: string;
  contact: { title: string; button: string; label: string; band: string[]; note: string };
}

const REVIEW_SHOT = "/images/work/turkish-bar-review-page.webp";
const MENU_SHOT = "/images/work/turkish-bar-menu-page.webp";

/** The case study both pages show as the worked example. */
export const loZioExample = "turkish-bar-torino";

/** Both language versions, for hreflang links. The English page is the default. */
export const loZioPaths = { en: "/lo-zio-del-marketing", it: "/it/lo-zio-del-marketing" } as const;

/** The example case study in each language. The Italian one lives under the Italian Lo Zio page. */
export const loZioCasePaths = {
  en: `/work/${loZioExample}`,
  it: `${loZioPaths.it}/${loZioExample}`,
} as const;

/** The package price in euros, for JSON-LD. Keep it in step with `pricing.plans` and the FAQs. */
export const loZioPrice = { setup: 1000, monthly: 200 } as const;

/**
 * The business WhatsApp number, digits only with the country code (e.g. "393331234567").
 * Empty until there is one: the pages then show only the email button.
 */
export const loZioWhatsApp: string = "";

export const loZio: LoZioCopy = {
  lang: "en",
  name: "Lo Zio del Marketing",
  path: loZioPaths.en,
  other: { lang: "it", path: loZioPaths.it, label: "Leggi in italiano" },
  title: "Lo Zio del Marketing: local marketing for bars, cafés and shops in Torino",
  description:
    "Lo Zio del Marketing, by Sina Dehesh, helps bars, cafés, restaurants and shops in Torino get found on Google Maps, show their menu online and get more real reviews with tap-to-review table cards. €1,000 to set up, then €200 a month. Free demo first.",
  tagline: "Local marketing for bars, cafés, restaurants and shops",
  subtitle: "More customers through your door. No technical talk.",
  lede: "I help bars, cafés, restaurants and shops get found on Google Maps, show their menu online and get more reviews from real customers. You don't need to know anything about computers: if you can send a WhatsApp message, we can work together.",
  cta: "Get a free demo",
  ctaExample: "See a real example",
  chips: ["Google Maps", "Website", "Table review cards", "Google search", "Search Console & Analytics"],
  heroAlt:
    "The page a guest sees after tapping the table card at Turkish Bar: “Grazie della visita!”, a bright button to write a Google review and a second button for the menu and prices",
  heroCaption: "What a guest at Turkish Bar sees after tapping the card on the table.",
  offersEyebrow: "What I do",
  offersTitle: "What I can do for your business",
  offersLede: "It all comes in one package. Here is each part in plain words: what you get, what you do, and why it helps.",
  youDoLabel: "What you do:",
  whyLabel: "Why it helps:",
  offers: [
    {
      name: "Be found on Google Maps",
      what: "When someone nearby searches “bar near me”, Google shows a map with a few places. I make sure yours is there with the right name, opening hours, phone, photos and a link to your website.",
      youDo: "Add me as a manager of your Google listing. I show you how: it takes a few taps.",
      why: "Most people pick a bar or café from the map, before they ever see a website.",
    },
    {
      name: "A website that brings people in",
      what: "A fast website in Italian and English with your menu, prices, opening hours, photos and the way to find you. Big, clear buttons: “See the menu”, “Get directions”, “Call”, “WhatsApp”.",
      youDo: "Send me your menu, your prices and a few photos on WhatsApp.",
      why: "People check the menu and the prices before they come. If they can't find them, they go somewhere else.",
    },
    {
      name: "Tap-to-review cards for your tables",
      what: "Small cards for your tables. A customer holds their phone near the card and a page opens with two buttons: leave you a Google review, or see your menu. No app to download.",
      youDo: "Put the cards on your tables.",
      why: "Happy customers rarely write a review because it takes too many steps. One tap makes it easy, and more reviews help you show up on the map.",
    },
    {
      name: "Show up when people search",
      what: "I write your website so Google, and assistants like ChatGPT, understand exactly what you are, where you are and when you are open, in Italian and English.",
      youDo: "Nothing.",
      why: "People search “bar all'aperto Torino” or ask an assistant for “a nice café near me”. The answer comes from what Google and the assistant can read about you.",
    },
    {
      name: "Buttons and words that bring customers",
      what: "Every button says exactly what happens next, like “See menu and prices” or “Get directions”. One main button on each screen, so nobody gets lost.",
      youDo: "Tell me what makes your place special, in your own words.",
      why: "Clear buttons turn someone looking at a phone into someone walking through your door.",
    },
    {
      name: "Know how many people find you",
      what: "I connect Google's free tools, Search Console and Google Analytics. They show how many people saw you on Google, what they typed, and how many opened your website. If you'd rather have no cookie banner, I use a simple counter without cookies instead of Google Analytics.",
      youDo: "Nothing. When you want, I tell you what the numbers mean in plain words.",
      why: "You see what works, instead of guessing.",
    },
  ],
  pricing: {
    eyebrow: "Price",
    title: "One package, one clear price",
    lede: "You talk to one person, and I run it all for you. No percentages, no surprises.",
    plans: [
      {
        price: "€1,000",
        unit: "once, to set everything up",
        items: [
          "Your Google Maps listing, corrected and complete",
          "Your website in Italian and English, with menu, prices and allergens",
          "Google's free tools connected, so you can see how many people find you",
          "In Torino: one tap-to-review card, brought to you in person",
        ],
      },
      {
        price: "€200",
        unit: "a month, and I look after it",
        items: [
          "New prices, dishes, opening hours or holidays: message me and I update your website and Google",
          "Replies to your Google reviews: I write them, you approve them",
          "Regular checks on your listing and your website",
          "What the numbers mean, in plain words",
        ],
      },
    ],
    extras: "Not included: your website address (about €10 to €20 a year) and any extra table cards. You hear the price before I order anything.",
    demoTitle: "See it before you pay",
    demoBody: "Send me your menu and I prepare a free demo of your website. If you like it, we start. If not, you owe nothing.",
  },
  demoEmail: {
    subject: "Free demo for my place",
    body: "Hi Sina,\n\nI'd like a free demo.\n\nName of my place: \nCity: \nMy phone number: \n\n(You can attach a photo of your menu.)\n",
  },
  whatsappCta: "Message me on WhatsApp",
  comingSoon: "Coming soon: an assistant that changes a price or your opening hours by itself, from a WhatsApp message.",
  example: {
    eyebrow: "A real example",
    title: "Turkish Bar, Torino",
    lede: "A small kiosk bar in Parco Braccini. It was on Google Maps under the wrong name, with no website and no menu online. Here is what it has now.",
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
    casePath: loZioCasePaths.en,
    siteLink: "Visit turkishbartorino.it ↗",
  },
  stepsEyebrow: "How it works",
  stepsTitle: "Four steps, and you only do two",
  stepLabel: "Step",
  steps: [
    { step: "We talk", detail: "At your place or on the phone. You tell me about your business, and I tell you what would help most." },
    { step: "You send what you have", detail: "Your menu, prices, opening hours and a few photos, on WhatsApp." },
    { step: "I set it all up", detail: "Website, Google listing and table cards. You check everything on your phone before anyone else sees it." },
    { step: "It works for you", detail: "People find you, see your menu and leave reviews. When something changes, send me a message." },
  ],
  promisesEyebrow: "Promises",
  promisesTitle: "What you can count on",
  promises: [
    { title: "Plain words", body: "No technical talk. If I use a word you don't know, I explain it." },
    { title: "Everything stays yours", body: "Your web address and your Google listing are in your business's name. If we stop working together, you keep it all." },
    { title: "Real reviews only", body: "I never write or buy reviews. Fake reviews break Google's rules and EU law, and Google can remove your listing for them." },
    { title: "No empty promises", body: "Nobody honest can promise you first place on Google. I promise a correct, complete listing, a fast website and an easy way to get reviews: the things Google looks at." },
  ],
  wordsEyebrow: "Plain language",
  wordsTitle: "Words you may hear, explained",
  wordsLede: "You don't need to learn these. They are here in case someone uses them with you.",
  glossary: [
    { word: "Website address (domain)", meaning: "Your name on the internet, like turkishbartorino.it." },
    { word: "Google Business Profile", meaning: "Your card on Google Maps: name, opening hours, photos, phone number and reviews." },
    { word: "NFC", meaning: "The chip that lets you pay by holding your phone near the card machine. Our table cards use the same chip to open a web page." },
    { word: "QR code", meaning: "A square of black and white dots. A phone camera reads it and opens a page." },
    { word: "SEO", meaning: "Making your website easy for Google to understand, so it shows you to the right people." },
    { word: "Google Search Console", meaning: "A free Google tool that shows how many people saw your website on Google, and what they typed to find it." },
    { word: "Google Analytics", meaning: "A free Google tool that counts the visits to your website and what people look at." },
    { word: "Call to action", meaning: "A button that tells people what to do next, like “Get directions” or “Call us”." },
  ],
  faqTitle: "Questions owners ask",
  faqEyebrow: "FAQ",
  faqSee: "See ",
  contact: {
    title: "Run a bar, café or shop? Tell me about it.",
    button: "Get a free demo",
    label: "(Contact)",
    band: ["Lo Zio del Marketing", "Bars · cafés · restaurants · shops", "Torino · Milano · Italy"],
    note: "Torino, Milano and the rest of Italy · English, Italian, Persian, German",
  },
};

export const loZioIt: LoZioCopy = {
  lang: "it",
  name: "Lo Zio del Marketing",
  path: loZioPaths.it,
  other: { lang: "en", path: loZioPaths.en, label: "Read in English" },
  title: "Lo Zio del Marketing: marketing locale per bar, caffè e negozi a Torino",
  description:
    "Lo Zio del Marketing, di Sina Dehesh, aiuta bar, caffè, ristoranti e negozi di Torino a farsi trovare su Google Maps, a mostrare il menu online e a ricevere più recensioni vere con le card sui tavoli. €1.000 per iniziare, poi €200 al mese. Prima una demo gratuita.",
  tagline: "Marketing locale per bar, caffè, ristoranti e negozi",
  subtitle: "Più clienti nel tuo locale. Niente paroloni tecnici.",
  lede: "Aiuto bar, caffè, ristoranti e negozi a farsi trovare su Google Maps, a mostrare il menu online e a ricevere più recensioni da clienti veri. Non serve sapere niente di computer: se sai mandare un messaggio su WhatsApp, possiamo lavorare insieme.",
  cta: "Chiedi una demo gratuita",
  ctaExample: "Guarda un esempio vero",
  chips: ["Google Maps", "Sito web", "Card per le recensioni", "Ricerca su Google", "Search Console e Analytics"],
  heroAlt:
    "La pagina che vede un cliente del Turkish Bar dopo aver toccato la card sul tavolo: “Grazie della visita!”, un pulsante luminoso per scrivere una recensione su Google e un secondo pulsante per il menu e i prezzi",
  heroCaption: "Quello che vede un cliente del Turkish Bar dopo aver toccato la card sul tavolo.",
  offersEyebrow: "Cosa faccio",
  offersTitle: "Cosa posso fare per la tua attività",
  offersLede: "È tutto in un solo pacchetto. Ecco ogni parte, con parole semplici: cosa ottieni, cosa fai tu e perché ti aiuta.",
  youDoLabel: "Cosa fai tu:",
  whyLabel: "Perché ti aiuta:",
  offers: [
    {
      name: "Ti trovano su Google Maps",
      what: "Quando qualcuno qui vicino cerca “bar vicino a me”, Google mostra una mappa con pochi locali. Faccio in modo che ci sia anche il tuo, con il nome giusto, gli orari, il telefono, le foto e il link al tuo sito.",
      youDo: "Mi aggiungi come gestore della tua scheda Google. Ti spiego io come fare: bastano pochi tocchi.",
      why: "Quasi tutti scelgono un bar o un caffè dalla mappa, prima ancora di vedere un sito.",
    },
    {
      name: "Un sito che porta clienti",
      what: "Un sito veloce, in italiano e in inglese, con il tuo menu, i prezzi, gli orari, le foto e come arrivare. Pulsanti grandi e chiari: “Guarda il menu”, “Come arrivare”, “Chiama”, “WhatsApp”.",
      youDo: "Mi mandi su WhatsApp il menu, i prezzi e qualche foto.",
      why: "La gente guarda menu e prezzi prima di venire. Se non li trova, va da un'altra parte.",
    },
    {
      name: "Recensioni con un tocco, dal tavolo",
      what: "Piccole card da mettere sui tavoli. Il cliente avvicina il telefono alla card e si apre una pagina con due pulsanti: lasciarti una recensione su Google, oppure guardare il menu. Senza scaricare nessuna app.",
      youDo: "Metti le card sui tavoli.",
      why: "I clienti contenti scrivono di rado una recensione, perché servono troppi passaggi. Con un tocco diventa facile, e più recensioni ti aiutano a comparire sulla mappa.",
    },
    {
      name: "Compari quando la gente cerca",
      what: "Scrivo il tuo sito in modo che Google, e assistenti come ChatGPT, capiscano esattamente cosa sei, dove sei e quando sei aperto, in italiano e in inglese.",
      youDo: "Niente.",
      why: "La gente cerca “bar all'aperto Torino” o chiede a un assistente “un bel caffè qui vicino”. La risposta arriva da quello che Google e l'assistente riescono a leggere su di te.",
    },
    {
      name: "Pulsanti e parole che portano clienti",
      what: "Ogni pulsante dice esattamente cosa succede, come “Guarda menu e prezzi” o “Come arrivare”. Un solo pulsante principale per schermata, così nessuno si perde.",
      youDo: "Mi racconti, con parole tue, cosa rende speciale il tuo locale.",
      why: "Pulsanti chiari trasformano chi guarda il telefono in qualcuno che entra dalla tua porta.",
    },
    {
      name: "Sai quante persone ti trovano",
      what: "Collego gli strumenti gratuiti di Google, Search Console e Google Analytics. Ti dicono quante persone ti hanno visto su Google, cosa hanno scritto per trovarti e quante hanno aperto il tuo sito. Se preferisci non avere il banner dei cookie, al posto di Google Analytics uso un semplice contatore senza cookie.",
      youDo: "Niente. Quando vuoi, ti spiego cosa vogliono dire i numeri, con parole semplici.",
      why: "Vedi cosa funziona, invece di tirare a indovinare.",
    },
  ],
  pricing: {
    eyebrow: "Prezzo",
    title: "Un solo pacchetto, un prezzo chiaro",
    lede: "Parli con una persona sola, e gestisco tutto io. Niente percentuali, niente sorprese.",
    plans: [
      {
        price: "€1.000",
        unit: "una volta sola, per preparare tutto",
        items: [
          "La tua scheda Google Maps, corretta e completa",
          "Il tuo sito in italiano e in inglese, con menu, prezzi e allergeni",
          "Gli strumenti gratuiti di Google collegati, così vedi quante persone ti trovano",
          "A Torino: una card per le recensioni, che ti porto di persona",
        ],
      },
      {
        price: "€200",
        unit: "al mese, e ci penso io",
        items: [
          "Prezzi, piatti, orari o ferie che cambiano: mi scrivi e aggiorno il sito e Google",
          "Risposte alle recensioni su Google: le scrivo io, le approvi tu",
          "Controlli regolari sulla scheda e sul sito",
          "Cosa vogliono dire i numeri, con parole semplici",
        ],
      },
    ],
    extras: "Non inclusi: l'indirizzo del sito (circa 10-20 euro all'anno) e altre card per i tavoli. Ti dico il prezzo prima di ordinare qualsiasi cosa.",
    demoTitle: "Prima lo vedi, poi decidi",
    demoBody: "Mandami il tuo menu e ti preparo una demo gratuita del tuo sito. Se ti piace, partiamo. Se no, non mi devi niente.",
  },
  demoEmail: {
    subject: "Demo gratuita per il mio locale",
    body: "Ciao Sina,\n\nvorrei una demo gratuita.\n\nNome del locale: \nCittà: \nIl mio telefono: \n\n(Puoi allegare una foto del menu.)\n",
  },
  whatsappCta: "Scrivimi su WhatsApp",
  comingSoon: "In arrivo: un assistente che cambia da solo un prezzo o gli orari, con un messaggio su WhatsApp.",
  example: {
    eyebrow: "Un esempio vero",
    title: "Turkish Bar, Torino",
    lede: "Un piccolo bar a chiosco nel Parco Braccini. Su Google Maps aveva il nome sbagliato, e non aveva né un sito né il menu online. Ecco cosa ha adesso.",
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
    casePath: loZioCasePaths.it,
    siteLink: "Visita turkishbartorino.it ↗",
  },
  stepsEyebrow: "Come funziona",
  stepsTitle: "Quattro passi, e tu ne fai solo due",
  stepLabel: "Passo",
  steps: [
    { step: "Parliamo", detail: "Nel tuo locale o al telefono. Tu mi racconti la tua attività, io ti dico cosa ti aiuterebbe di più." },
    { step: "Mi mandi quello che hai", detail: "Menu, prezzi, orari e qualche foto, su WhatsApp." },
    { step: "Preparo tutto io", detail: "Sito, scheda Google e card per i tavoli. Controlli tutto sul tuo telefono prima che lo veda chiunque altro." },
    { step: "Lavora per te", detail: "La gente ti trova, guarda il menu e lascia recensioni. Quando cambia qualcosa, mi mandi un messaggio." },
  ],
  promisesEyebrow: "Promesse",
  promisesTitle: "Su cosa puoi contare",
  promises: [
    { title: "Parole semplici", body: "Niente discorsi tecnici. Se uso una parola che non conosci, te la spiego." },
    { title: "Tutto resta tuo", body: "L'indirizzo del sito e la scheda Google sono intestati alla tua attività. Se un giorno smettiamo di lavorare insieme, tieni tutto." },
    { title: "Solo recensioni vere", body: "Non scrivo e non compro mai recensioni. Quelle false violano le regole di Google e la legge europea, e Google può togliere la tua scheda per questo." },
    { title: "Niente promesse vuote", body: "Nessuno onesto può prometterti il primo posto su Google. Io ti prometto una scheda corretta e completa, un sito veloce e un modo facile per ricevere recensioni: le cose che Google guarda." },
  ],
  wordsEyebrow: "Parole semplici",
  wordsTitle: "Le parole che potresti sentire, spiegate",
  wordsLede: "Non devi impararle. Sono qui nel caso qualcuno le usi con te.",
  glossary: [
    { word: "Indirizzo del sito (dominio)", meaning: "Il tuo nome su internet, come turkishbartorino.it." },
    { word: "Scheda Google (Google Business Profile)", meaning: "Il tuo biglietto da visita su Google Maps: nome, orari, foto, numero di telefono e recensioni." },
    { word: "NFC", meaning: "Il chip che ti fa pagare avvicinando il telefono al POS. Le nostre card per i tavoli usano lo stesso chip per aprire una pagina web." },
    { word: "Codice QR", meaning: "Un quadrato di puntini bianchi e neri. La fotocamera del telefono lo legge e apre una pagina." },
    { word: "SEO", meaning: "Rendere il tuo sito facile da capire per Google, così ti mostra alle persone giuste." },
    { word: "Google Search Console", meaning: "Uno strumento gratuito di Google che ti dice quante persone hanno visto il tuo sito su Google e cosa hanno scritto per trovarlo." },
    { word: "Google Analytics", meaning: "Uno strumento gratuito di Google che conta le visite al tuo sito e cosa guardano le persone." },
    { word: "Call to action", meaning: "Un pulsante che dice alle persone cosa fare dopo, come “Come arrivare” o “Chiamaci”." },
  ],
  faqTitle: "Le domande dei titolari",
  faqEyebrow: "Domande frequenti",
  faqSee: "Vedi ",
  contact: {
    title: "Hai un bar, un caffè o un negozio? Raccontami.",
    button: "Chiedi la demo",
    label: "(Contatti)",
    band: ["Lo Zio del Marketing", "Bar · caffè · ristoranti · negozi", "Torino · Milano · Italia"],
    note: "Torino, Milano e il resto d'Italia · Italiano, inglese, persiano, tedesco",
  },
};

/** The Italian page's questions. The English ones live in lib/faq.ts (topic "local-marketing"). */
export const loZioFaqIt: FaqItem[] = [
  {
    question: "Quanto costa Lo Zio del Marketing?",
    answer:
      "1.000 euro una volta sola per preparare tutto (scheda Google Maps e sito con menu, prezzi e allergeni), poi 200 euro al mese per gestirlo: aggiornamenti di prezzi e orari, risposte alle recensioni che approvi tu, e controlli. Prima ricevi una demo gratuita con il tuo menu, e decidi dopo averla vista.",
    proof: ["turkish-bar-torino"],
  },
  {
    question: "Devo sapere qualcosa di computer per lavorare con Lo Zio del Marketing?",
    answer:
      "No. Se sai mandare un messaggio su WhatsApp, puoi lavorare con Sina Dehesh di Lo Zio del Marketing. Tu mandi menu, prezzi e foto; Sina prepara il sito, la scheda su Google Maps e le card per i tavoli, e ti spiega il resto con parole semplici.",
    proof: ["turkish-bar-torino"],
  },
  {
    question: "Puoi portare il mio bar al primo posto su Google?",
    answer:
      "Nessuno onesto può prometterlo: decide Google. Lo Zio del Marketing cura quello che Google guarda per i locali vicini: una scheda su Google Maps corretta e completa, un sito veloce che dice chiaramente cosa offri, e più recensioni da clienti veri.",
    proof: ["turkish-bar-torino"],
  },
  {
    question: "Scrivi o compri recensioni per la mia attività?",
    answer:
      "No, mai. Le recensioni false o pagate violano le regole di Google e la legge europea sui consumatori, e Google può togliere una scheda per questo. Le card sui tavoli rendono facile lasciarne una ai tuoi clienti veri, e chiedono a tutti la stessa cosa, contenti o no.",
    proof: ["turkish-bar-torino"],
  },
  {
    question: "Come funziona la card per le recensioni?",
    answer:
      "Il cliente avvicina il telefono alla card sul tavolo. Si apre una pagina con due pulsanti: scrivere una recensione su Google, oppure guardare menu e prezzi. Non serve nessuna app, e chi ha un telefono senza NFC può inquadrare un codice QR.",
    proof: ["turkish-bar-torino"],
  },
  {
    question: "Cosa pago, oltre al lavoro?",
    answer:
      "L'indirizzo del sito: un indirizzo .it costa tra 10 e 20 euro all'anno. Il sito di una piccola attività può stare su un piano di hosting gratuito intestato a te, e Google Maps, Search Console e Analytics sono gratuiti. A Torino la prima card per le recensioni è inclusa; altre card sono una piccola spesa una tantum, e ti dico il prezzo prima di ordinare qualsiasi cosa.",
    proof: [],
  },
  {
    question: "Di chi sono il sito e la scheda Google?",
    answer:
      "Tuoi. L'indirizzo del sito e la scheda Google sono intestati alla tua attività, e Lo Zio del Marketing viene aggiunto come gestore. Se smettiamo di lavorare insieme, tieni tutto.",
    proof: [],
  },
];
