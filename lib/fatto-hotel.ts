/**
 * Fatto! for hotels and B&Bs: /it/fatto/hotel and /fatto/hotels.
 * A different package from the bar one (lib/fatto.ts): more languages, a page per room, booking requests and
 * messages around the stay. Anything that is identical to the bar offer has to cost the same there and here.
 *
 * DRAFT: Sina has not confirmed the prices or the extras. While `hotelDraft` is true the pages carry a notice,
 * mark what is not built yet, stay out of search engines and are linked from nowhere.
 */

import type { DemoFormCopy } from "@/components/fatto/DemoForm";
import type { FaqItem } from "./faq";
import { fatto, fattoIt, type FattoLang } from "./fatto";

export const hotelDraft = true;

export const hotelPaths = { en: "/fatto/hotels", it: "/it/fatto/hotel" } as const;

/** PROPOSED prices in euros, not confirmed by Sina. In the order of `packages`. */
export const hotelPackages = [
  { setup: 590, monthly: 149 },
  { setup: 1490, monthly: 490 },
  { setup: 2900, monthly: 990 },
] as const;

export interface HotelItem {
  name: string;
  detail: string;
  /** Not built or not switched on yet (checked Dec 31, 2026). Shown only while the page is a draft. */
  todo?: boolean;
}

export interface BillCopy {
  title: string;
  lede: string;
  nights: string;
  rate: string;
  commission: string;
  bill: string;
  month: string;
  year: string;
  /** "{n}" is the number of nights. */
  need: string;
  tooMany: string;
  packages: string;
  note: string;
}

export interface HotelCopy {
  lang: FattoLang;
  path: string;
  other: { lang: FattoLang; path: string; label: string };
  title: string;
  description: string;
  draft: string;
  todo: string;
  nav: { bill: string; stay: string; price: string };
  kicker: string;
  hero: { title: [string, string]; lede: string; free: string };
  hanger: { top: string; title: string; rows: [string, string][]; foot: string };
  cta: string;
  ctaShort: string;
  mail: string;
  bill: BillCopy;
  stay: { title: string; steps: { when: string; title: string; body: string; todo?: boolean }[] };
  pricing: {
    title: string;
    lede: string;
    setup: string;
    monthly: string;
    choose: string;
    packages: { name: string; chooseIf: string; plus?: string; items: HotelItem[] }[];
    extras: string;
  };
  proof: { title: string; body: string; link: string; href: string; alt: string };
  form: { title: string; lede: string } & DemoFormCopy;
  about: { title: string; body: string; alt: string };
  faqTitle: string;
  faqs: FaqItem[];
  by: string;
  main: string;
  mainPath: string;
}

export const hotelIt: HotelCopy = {
  lang: "it",
  path: hotelPaths.it,
  other: { lang: "en", path: hotelPaths.en, label: "Read in English" },
  title: "Fatto! per hotel e B&B: più prenotazioni dirette",
  description:
    "Un sito in quattro lingue con una pagina per ogni camera, la scheda Google curata e le richieste di prenotazione che arrivano a te. Per hotel e B&B. Demo gratuita.",
  draft: "Anteprima per Sina. I prezzi sono proposte e le voci con “Da costruire” non esistono ancora.",
  todo: "Da costruire",
  nav: { bill: "Quanto paghi ai portali", stay: "Come funziona", price: "Prezzi" },
  kicker: "Per hotel e B&B",
  hero: {
    title: ["La stanza è tua.", "Anche la prenotazione."],
    lede: "Chi ti trova su un portale può cercare anche il tuo nome su Google. Faccio in modo che trovi il tuo sito, nella sua lingua, e che ti scriva per prenotare.",
    free: "Mandami le foto di una camera. Ti preparo una demo gratis entro 48 ore.",
  },
  hanger: {
    top: "Esempio",
    title: "Prenotata da te",
    rows: [
      ["Camera", "Doppia, vista cortile"],
      ["Notti", "2"],
      ["Arriva da", "Il tuo sito"],
      ["Commissione", "€0"],
    ],
    foot: "Si prega di non disturbare",
  },
  cta: "Demo su WhatsApp",
  ctaShort: "Demo gratis",
  mail: "Via email",
  bill: {
    title: "Quanto lasci ai portali?",
    lede: "Metti i tuoi numeri. Il conto si aggiorna da solo e resta sul tuo telefono.",
    nights: "Notti al mese vendute dai portali",
    rate: "Prezzo medio di una notte",
    commission: "Commissione che paghi",
    bill: "Il conto dei portali",
    month: "Al mese",
    year: "In un anno",
    need: "{n} notti dirette al mese",
    tooMany: "Con questi numeri non ti conviene",
    packages: "Quante notti devi spostare sul tuo sito per ripagare ogni pacchetto",
    note: "È un calcolo, non una promessa. Conta il canone e l’attivazione divisa in 12 mesi. I numeri iniziali sono un esempio: la tua commissione è scritta nel tuo contratto.",
  },
  stay: {
    title: "Prima, durante e dopo il soggiorno",
    steps: [
      {
        when: "Prima",
        title: "Ti trova e ti scrive",
        body: "Su Google vede le foto giuste, i servizi e il link al tuo sito. Sceglie la camera e le date, e la richiesta ti arriva su WhatsApp o via email. Tu confermi.",
        todo: true,
      },
      {
        when: "Durante",
        title: "Sa già tutto",
        body: "Prima dell’arrivo riceve come raggiungerti, l’orario del check-in e a chi scrivere. Meno telefonate alla reception.",
        todo: true,
      },
      {
        when: "Dopo",
        title: "Torna da te",
        body: "Riceve un grazie, il link per lasciare una recensione e l’invito a prenotare la prossima volta dal tuo sito.",
        todo: true,
      },
    ],
  },
  pricing: {
    title: "Tre pacchetti per chi ha camere",
    lede: "Scegli dopo aver visto la demo gratuita.",
    setup: "una tantum",
    monthly: "al mese",
    choose: "Chiedi la demo gratis",
    packages: [
      {
        name: "Ti prenotano",
        chooseIf: "Per ricevere richieste dal tuo sito, senza passare da un portale.",
        items: [
          { name: "Sito in 4 lingue", detail: "Italiano, inglese, francese e tedesco", todo: true },
          { name: "Una pagina per ogni camera", detail: "Foto, servizi, prezzo di partenza e il tuo CIN", todo: true },
          { name: "Richieste di prenotazione", detail: "Camera e date già scritte, su WhatsApp o via email", todo: true },
          { name: "Google Maps", detail: "La tua scheda corretta, completa e seguita" },
          { name: "3 card NFC", detail: "Per reception e colazione: recensioni e informazioni utili" },
        ],
      },
      {
        name: "Tornano da te",
        chooseIf: "Per far prenotare direttamente chi ha già dormito da te.",
        plus: "Tutto quello che c’è in “Ti prenotano”, più:",
        items: [
          { name: "Messaggi prima dell’arrivo", detail: "Strada, check-in e consigli, nella lingua dell’ospite", todo: true },
          { name: "Messaggi dopo la partenza", detail: "Un grazie, il link per la recensione e il tuo sito per la prossima volta", todo: true },
          { name: "Tessera dell’ospite", detail: "Nel telefono, con il vantaggio che scegli tu per chi torna", todo: true },
          { name: "Il conto ogni mese", detail: "Quante richieste sono arrivate dal sito e quanto valgono", todo: true },
        ],
      },
      {
        name: "Anche fuori stagione",
        chooseIf: "Per chi ha più strutture o molte camere vuote fuori stagione.",
        plus: "Tutto quello che c’è in “Tornano da te”, più:",
        items: [
          { name: "Un post ogni giorno", detail: "Su Instagram, TikTok e Facebook, in italiano e in inglese" },
          { name: "Pagine per i periodi vuoti", detail: "Fiere, concerti e weekend, con le tue offerte", todo: true },
          { name: "Fino a 3 strutture", detail: "Un sito e una scheda Google per ognuna", todo: true },
        ],
      },
    ],
    extras:
      "Messaggi WhatsApp agli ospiti, inserzioni e gestionale delle prenotazioni si pagano a parte. Ti dico il costo prima di iniziare.",
  },
  proof: {
    title: "Il primo hotel puoi essere tu",
    body: "Il lavoro che posso mostrarti oggi è di un bar, Turkish Bar a Torino: scheda Google corretta, sito in due lingue e card ai tavoli. Google Maps lo ha mostrato più di 300.000 volte dopo la correzione del nome. Per gli hotel parto adesso.",
    link: "Leggi la storia del Turkish Bar",
    href: fattoIt.example.casePath,
    alt: "Il sito del Turkish Bar sul telefono",
  },
  form: {
    ...fattoIt.form,
    title: "Vediamo la tua struttura.",
    lede: "Scrivimi il nome e la città. Con le foto di una camera ti preparo una pagina da provare sul telefono. Poi decidi tu.",
    subject: "Fatto! | Demo per hotel e B&B",
    intro: "Ciao Sina, vorrei una demo gratuita di Fatto! per la mia struttura.",
    venue: "Nome della struttura e città",
    placeholder: "Es. B&B Via Po, Torino",
    noteWhatsApp: "Puoi aggiungere le foto della camera prima di premere Invia oppure mandarle dopo.",
  },
  about: fattoIt.about,
  faqTitle: "Le domande di chi ha camere",
  faqs: [
    {
      question: "Devo togliere la mia struttura dai portali?",
      answer: "No. I portali ti portano ospiti nuovi. Il tuo sito serve a chi ti ha già trovato, a chi cerca il tuo nome e a chi è già stato da te.",
      proof: [],
    },
    {
      question: "L’ospite paga sul sito?",
      answer: "No. Dal sito parte una richiesta con camera e date, e tu rispondi e confermi come fai oggi. Se usi già un gestionale con il pagamento online, il pulsante del sito può aprire quello.",
      proof: [],
    },
    {
      question: "Perché il prezzo è diverso da quello per i bar?",
      answer: "Perché il lavoro è diverso: quattro lingue invece di due, una pagina per ogni camera, le richieste di prenotazione e i messaggi agli ospiti. Se ti serve solo quello che ha un bar, paghi come un bar.",
      proof: [],
    },
    {
      question: "Mi garantisci più prenotazioni?",
      answer: "No, nessuno può farlo onestamente. Posso farti trovare con le informazioni giuste e rendere facile scriverti. Ogni mese contiamo le richieste arrivate dal sito, così vedi se il canone si ripaga.",
      proof: [],
    },
    {
      question: "Regali qualcosa a chi lascia una recensione?",
      answer: "No, mai. Il link arriva a tutti gli ospiti, contenti o no, e senza premi in cambio.",
      proof: [],
    },
  ],
  by: "Fatto! è di Sina Dehesh",
  main: "Fatto! per bar e negozi",
  mainPath: fattoIt.path,
};

export const hotelEn: HotelCopy = {
  lang: "en",
  path: hotelPaths.en,
  other: { lang: "it", path: hotelPaths.it, label: "Leggi in italiano" },
  title: "Fatto! for hotels and B&Bs: more direct bookings",
  description:
    "A website in four languages with a page for every room, a well-kept Google listing and booking requests that come straight to you. For hotels and B&Bs in Italy. Free demo.",
  draft: "Preview for Sina. The prices are proposals, and anything marked “To build” does not exist yet.",
  todo: "To build",
  nav: { bill: "What portals cost you", stay: "How it works", price: "Pricing" },
  kicker: "For hotels and B&Bs",
  hero: {
    title: ["It’s your room.", "Make it your booking."],
    lede: "Guests who find you on a booking site may look up your name on Google too. I make sure they find your own website, in their language, and can write to you to book.",
    free: "Send me photos of one room. Try your free demo within 48 hours.",
  },
  hanger: {
    top: "Example",
    title: "Booked with you",
    rows: [
      ["Room", "Double, courtyard view"],
      ["Nights", "2"],
      ["Came from", "Your website"],
      ["Commission", "€0"],
    ],
    foot: "Please do not disturb",
  },
  cta: "Demo on WhatsApp",
  ctaShort: "Free demo",
  mail: "By email",
  bill: {
    title: "What do booking sites cost you?",
    lede: "Put in your own numbers. The bill updates as you go and stays on your phone.",
    nights: "Nights a month sold by booking sites",
    rate: "Average price of a night",
    commission: "Commission you pay",
    bill: "Your booking site bill",
    month: "A month",
    year: "In a year",
    need: "{n} direct nights a month",
    tooMany: "Not worth it with these numbers",
    packages: "Nights you need to move to your own website to cover each package",
    note: "This is a sum, not a promise. It counts the monthly fee and the setup spread over 12 months. The starting numbers are an example: your commission is in your contract.",
  },
  stay: {
    title: "Before, during and after the stay",
    steps: [
      {
        when: "Before",
        title: "They find you and write",
        body: "On Google they see the right photos, your services and the link to your website. They pick a room and dates, and the request reaches you on WhatsApp or by email. You confirm.",
        todo: true,
      },
      {
        when: "During",
        title: "They already know",
        body: "Before arriving they get directions, the check-in time and who to write to. Fewer calls to reception.",
        todo: true,
      },
      {
        when: "After",
        title: "They come back to you",
        body: "They get a thank-you, a link to leave a review and an invitation to book on your website next time.",
        todo: true,
      },
    ],
  },
  pricing: {
    title: "Three packages for people with rooms",
    lede: "Choose after you’ve seen your free demo.",
    setup: "one-time setup",
    monthly: "a month",
    choose: "Get a free demo",
    packages: [
      {
        name: "They book you",
        chooseIf: "Get requests from your own website, without a booking site in between.",
        items: [
          { name: "Website in 4 languages", detail: "Italian, English, French and German", todo: true },
          { name: "A page for every room", detail: "Photos, services, starting price and your CIN code", todo: true },
          { name: "Booking requests", detail: "Room and dates already filled in, on WhatsApp or by email", todo: true },
          { name: "Google Maps", detail: "Your listing corrected, complete and looked after" },
          { name: "3 NFC cards", detail: "For reception and breakfast: reviews and useful information" },
        ],
      },
      {
        name: "They come back",
        chooseIf: "Get past guests to book with you directly.",
        plus: "Everything in “They book you”, plus:",
        items: [
          { name: "Messages before arrival", detail: "Directions, check-in and tips, in the guest’s language", todo: true },
          { name: "Messages after they leave", detail: "A thank-you, the review link and your website for next time", todo: true },
          { name: "Guest card", detail: "On their phone, with the returning-guest perk you choose", todo: true },
          { name: "The monthly count", detail: "How many requests came from your website and what they’re worth", todo: true },
        ],
      },
      {
        name: "Out of season too",
        chooseIf: "For several properties, or many empty rooms out of season.",
        plus: "Everything in “They come back”, plus:",
        items: [
          { name: "A post every day", detail: "On Instagram, TikTok and Facebook, in Italian and English" },
          { name: "Pages for quiet periods", detail: "Trade fairs, concerts and weekends, with your offers", todo: true },
          { name: "Up to 3 properties", detail: "A website and a Google listing for each one", todo: true },
        ],
      },
    ],
    extras: "WhatsApp messages to guests, ads and booking software are paid separately. I tell you the cost before we start.",
  },
  proof: {
    title: "You could be the first hotel",
    body: "The work I can show you today is for a bar, Turkish Bar in Torino: a corrected Google listing, a website in two languages and cards on the tables. Google Maps has shown it more than 300,000 times since the name was corrected. I’m starting with hotels now.",
    link: "Read the Turkish Bar story",
    href: fatto.example.casePath,
    alt: "Turkish Bar website on a phone",
  },
  form: {
    ...fatto.form,
    title: "Let’s look at your place.",
    lede: "Send me its name and town. With photos of one room I’ll make a page you can try on your phone. Then you decide.",
    subject: "Fatto! | Hotel and B&B demo",
    intro: "Hi Sina, I’d like a free Fatto! demo for my hotel or B&B.",
    venue: "Property name and town",
    placeholder: "E.g. B&B Via Po, Torino",
    noteWhatsApp: "You can add the room photos before pressing Send, or send them later.",
  },
  about: fatto.about,
  faqTitle: "Questions from people with rooms",
  faqs: [
    {
      question: "Do I have to leave the booking sites?",
      answer: "No. They bring you new guests. Your own website is for people who already found you, who search for your name, or who have stayed with you before.",
      proof: [],
    },
    {
      question: "Do guests pay on the website?",
      answer: "No. The website sends a request with the room and dates, and you reply and confirm as you do today. If you already use booking software with online payment, the button can open that instead.",
      proof: [],
    },
    {
      question: "Why is the price different from the one for bars?",
      answer: "Because the work is different: four languages instead of two, a page for every room, booking requests and messages to guests. If you only need what a bar gets, you pay what a bar pays.",
      proof: [],
    },
    {
      question: "Do you guarantee more bookings?",
      answer: "No, nobody can do that honestly. I can help people find the right information and make it easy to write to you. Every month we count the requests from your website, so you can see whether the fee pays for itself.",
      proof: [],
    },
    {
      question: "Do guests get anything for leaving a review?",
      answer: "No, never. Every guest gets the same link, happy or not, with no reward in return.",
      proof: [],
    },
  ],
  by: "Fatto! is by Sina Dehesh",
  main: "Fatto! for bars and shops",
  mainPath: fatto.path,
};
