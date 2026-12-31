/**
 * Fatto! for one kind of business at a time: dentists, garages, gyms, hotels.
 * Every page has the same sections (components/fatto/trade/TradePage.tsx); the words, colours, prices and
 * one graphic of its own come from here. Each text is written once in both languages with `t(italian, english)`.
 *
 * DRAFT: Sina approved the colours and the prices (Dec 31, 2026). Publishing still needs a yes.
 * While `tradeDraft` is true the pages carry a notice, stay out of search engines and are linked from nowhere.
 * Everything in the packages exists (Jan 1, 2027): the parts with `to` can be tried on the example websites and are
 * switched on for each customer (venue-kit, docs/reminders.md, monthly-count.md, phone-cards.md).
 * Anything identical to the bar offer has to cost the same there and here.
 * Sina, Dec 31: a page opens with what the problem costs in a year, readable in one glance, never as a percentage.
 *
 * Rules for the words: "tu", never "Lei"; no first-place, "guaranteed" or "most popular"; no rewards for reviews;
 * for dentists only information, never offers or promises (L. 145/2018, art. 1, c. 525).
 */

import type { IconName } from "@/components/fatto/trade/icons";
import { fatto, fattoIt, type FattoLang } from "./fatto";

export const tradeDraft = true;

export interface Text { it: string; en: string }
const t = (it: string, en: string): Text => ({ it, en });

/** The same data with every text in one language. */
export type Said<X> = X extends Text ? string : X extends readonly (infer U)[] ? Said<U>[] : X extends object ? { [K in keyof X]: Said<X[K]> } : X;
export function say<X>(value: X, lang: FattoLang): Said<X> {
  if (Array.isArray(value)) return value.map((v) => say(v, lang)) as Said<X>;
  if (value && typeof value === "object") {
    const keys = Object.keys(value);
    if (keys.length === 2 && "it" in value && "en" in value) return (value as unknown as Text)[lang] as Said<X>;
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, say(v, lang)])) as Said<X>;
  }
  return value as Said<X>;
}

export type TradeId = "dentist" | "garage" | "gym" | "hotel";

export interface Place {
  rows: { icon: IconName; label: Text; value: Text; ok?: boolean }[];
  act: Text;
  wait: Text;
  /** What happens, and why. */
  out: [Text, Text];
}

export interface Trade {
  id: TradeId;
  icon: IconName;
  /** The colour of the phone browser's own bar. */
  theme: string;
  path: Text;
  short: Text;
  kicker: Text;
  title: Text;
  description: Text;
  moment: { time: string; need: Text; seek: Text };
  hero: { title: [Text, Text]; lede: Text };
  map: {
    title: Text;
    lede: Text;
    query: Text; prompt: Text; names: [Text, Text, Text]; places: [Place, Place, Place]; verdict: Text;
  };
  /** The section that shows how it works. Hotels go straight from the bill to the map. */
  scene?: { title: Text; lede: Text };
  /** The example website of this trade, tried inside a phone. Pages: public/esempi, written by tools/demo.mjs in the venue-kit repository. */
  play: { title: Text; lede: Text; alt: Text; picks: { icon: IconName; name: Text; to: Text }[] };
  chat: { rows: { label: Text; value: Text }[]; asks: { say: Text; confirm: Text; row: number; value: Text }[] };
  week: { name: Text; hours: Text; services: Text[]; button: Text };
  /** to: where the visitor can try it, on the example website. */
  packs: { name: Text; when: Text; items: { icon: IconName; name: Text; detail: Text; to?: Text }[] }[];
  packsNote: Text;
  first: Text;
  form: { title: Text; subject: Text; intro: Text; venue: Text; placeholder: Text };
  faqs: { question: Text; answer: Text }[];
}

/** Prices in euros. Sina said yes to them for these four trades on Dec 31, 2026; bars keep their own. */
export const tradePrices: Record<TradeId, readonly { setup: number; monthly: number }[]> = {
  dentist: [{ setup: 590, monthly: 149 }, { setup: 1490, monthly: 490 }, { setup: 2900, monthly: 990 }],
  garage: [{ setup: 590, monthly: 149 }, { setup: 1490, monthly: 490 }, { setup: 2900, monthly: 990 }],
  gym: [{ setup: 590, monthly: 149 }, { setup: 1490, monthly: 490 }, { setup: 2900, monthly: 990 }],
  hotel: [{ setup: 590, monthly: 149 }, { setup: 1490, monthly: 490 }, { setup: 2900, monthly: 990 }],
};

export const tradeUi = {
  draft: t(
    "Anteprima per Sina: non è ancora online.",
    "Preview for Sina: not public yet.",
  ),
  example: t("Esempio", "Example"),
  nav: { how: t("Come funziona", "How it works"), price: t("Prezzi", "Prices") },
  cta: t("Demo su WhatsApp", "Demo on WhatsApp"),
  ctaShort: t("Demo gratis", "Free demo"),
  mail: t("Via email", "By email"),
  free: t("Gratis, entro 48 ore. Poi decidi tu.", "Free, within 48 hours. Then you decide."),
  map: {
    want: t("Voglio essere questo", "I want to be this one"),
    another: t("Prova un altro", "Try another"),
    again: t("Ricomincia", "Start again"),
  },
  chat: {
    title: [t("Scrivi.", "Text it."), t("Rispondi SÌ.", "Reply YES."), t("Cambiato.", "Changed.")],
    lede: t(
      "Cambi il sito dal telefono, come scrivi a un amico. Provalo adesso.",
      "You change your website from your phone, the way you text a friend. Try it now.",
    ),
    phone: t("Il tuo telefono", "Your phone"),
    empty: t("Tocca un messaggio", "Tap a message"),
    another: t("Prova un altro", "Try another"),
    yes: t("SÌ", "YES"),
    site: t("Il tuo sito", "Your website"),
    fresh: t("Aggiornato adesso", "Updated just now"),
  },
  play: {
    tap: t("Tocca il telefono per provare il sito", "Tap the phone to try the website"),
    note: t("Nomi, prezzi e persone sono inventati. Se mandi un messaggio, arriva a Fatto!", "Names, prices and people are made up. If you send a message, it comes to Fatto!"),
    full: t("Aprilo a tutto schermo", "Open it full screen"),
  },
  week: {
    title: t("Una foto oggi.\nOnline tra 7 giorni.", "One photo today.\nOnline in 7 days."),
    lede: t("Trascina il cerchio e guarda il tuo sito che si monta.", "Drag the circle and watch your website come together."),
    slider: t("Giorni", "Days"),
    stops: [t("Oggi", "Today"), t("48 ore", "48 hours"), t("7 giorni", "7 days")],
    steps: [
      { head: t("Mi mandi il nome e una foto.", "You send me the name and a photo."), body: t("Cinque minuti, su WhatsApp.", "Five minutes, on WhatsApp.") },
      { head: t("Provi la demo sul tuo telefono.", "You try the demo on your phone."), body: t("È gratis. Se non ti piace, la cancello.", "It’s free. If you don’t like it, I delete it.") },
      { head: t("Dici sì e finisco il resto.", "You say yes and I finish the rest."), body: t("Testi, lingue, mappa e scheda Google.", "Texts, languages, map and Google listing.") },
      { head: t("Sei online.", "You’re online."), body: t("Da oggi lo cambi con un messaggio.", "From today you change it with a message.") },
    ],
  },
  packs: {
    title: t("Quanto vuoi che faccia io?", "How much should I do for you?"),
    lede: t("Scegli dopo aver provato la demo.", "Choose after you’ve tried the demo."),
    setup: t("una tantum", "one-time setup"),
    monthly: t("al mese", "a month"),
    plus: t("Tutto il pacchetto prima, più:", "Everything in the one before, plus:"),
    open: t("Guarda cosa c’è", "See what’s inside"),
    trial: t("Provalo", "Try it"),
    choose: t("Comincia con una demo gratis", "Start with a free demo"),
    extras: t(
      "Inserzioni e costi dei messaggi WhatsApp si pagano a parte. Te li dico prima di iniziare.",
      "Ads and WhatsApp message fees are paid separately. I tell you the cost before we start.",
    ),
  },
  proof: {
    body: t(
      "Il lavoro che posso mostrarti oggi è di un bar, Turkish Bar a Torino: scheda Google corretta, sito in due lingue e card ai tavoli.",
      "The work I can show you today is for a bar, Turkish Bar in Torino: a corrected Google listing, a website in two languages and cards on the tables.",
    ),
    link: t("Leggi la storia", "Read the story"),
    href: t(fattoIt.example.casePath, fatto.example.casePath),
    alt: t("Il sito del Turkish Bar sul telefono", "Turkish Bar website on a phone"),
  },
  formLede: t(
    "Scrivimi il nome e la città. Entro 48 ore provi la demo sul tuo telefono, poi decidi tu.",
    "Send me the name and town. Within 48 hours you try the demo on your phone, then you decide.",
  ),
  formNote: t(
    "Puoi aggiungere una foto prima di premere Invia oppure mandarla dopo.",
    "You can add a photo before pressing Send, or send it later.",
  ),
  faq: t("Domande che mi fanno", "Questions I get"),
  by: t("Fatto! è di Sina Dehesh", "Fatto! is by Sina Dehesh"),
  hub: t("Tutte le attività", "All trades"),
};

const GOOGLE = {
  icon: "pin" as const,
  name: t("Google Maps", "Google Maps"),
  detail: t("La tua scheda corretta, completa e seguita", "Your listing corrected, complete and looked after"),
};
/**
 * The example websites' pages where one part can be tried, a customer's phone beside what the staff see (venue-kit,
 * tools/demo.mjs): clienti the messages, conto the monthly count, tessera and libretto the cards. They send nothing.
 */
const TRY = (site: string, part: "clienti" | "conto" | "tessera" | "libretto") => t(`/esempi/${site}/${part}/`, `/esempi/${site}/en/${part}/`);
const COUNT = (site: string) => ({
  icon: "chart" as const,
  name: t("Il conto ogni mese", "The monthly count"),
  detail: t("Quante richieste sono arrivate dal sito", "How many requests came from the website"),
  to: TRY(site, "conto"),
});
const BRANCHES = {
  icon: "building" as const,
  name: t("Fino a 3 sedi", "Up to 3 locations"),
  detail: t("Un sito e una scheda Google per ognuna", "A website and a Google listing for each one"),
};
const CLOCK = t("Oggi", "Today");
const NOBODY = t("non si sa", "unknown");
const CALL = { act: t("Chiama", "Call"), wait: t("Squilla…", "Ringing…") };

const dentist: Trade = {
  id: "dentist",
  icon: "tooth",
  theme: "#8cc9ad",
  path: t("/it/fatto/dentisti", "/fatto/dentists"),
  short: t("Dentisti", "Dentists"),
  kicker: t("Per studi dentistici", "For dental practices"),
  title: t("Fatto! per dentisti: sito e Google Maps sempre aggiornati", "Fatto! for dentists: a website and Google listing that stay up to date"),
  description: t(
    "Sito informativo, scheda Google curata e orari che cambi con un messaggio. Per studi dentistici, senza promozioni. Demo gratuita.",
    "An informative website, a well-kept Google listing and opening hours you change with a message. For dental practices in Italy. Free demo.",
  ),
  moment: { time: "14:30", need: t("Mal di denti.", "Toothache."), seek: t("Cerca un dentista aperto adesso.", "Looking for a dentist who’s open now.") },
  hero: {
    title: [t("Dieci prenotano.", "Ten book."), t("Nove vengono.", "Nine turn up.")],
    lede: t(
      "La poltrona resta vuota, le spese corrono. Io faccio due cose: ricordo l’appuntamento ai tuoi pazienti, e ti faccio trovare da chi cerca un dentista.",
      "The chair sits empty, the bills keep coming. I do two things: remind your patients of their appointment, and help new ones find you.",
    ),
  },
  map: {
    title: t("Mal di denti.\nChi chiami?", "Toothache.\nWho do you call?"),
    lede: t(
      "Chi sta male vuole sapere tre cose: se sei aperto, dove sei e se lo puoi aiutare. Faccio in modo che le trovi subito, sul tuo sito e su Google.",
      "Someone in pain wants to know three things: if you’re open, where you are and if you can help. I make sure they find out at once, on your website and on Google.",
    ),
    query: t("dentista aperto adesso", "dentist open now"),
    prompt: t("Hai mal di denti. Tocca uno studio.", "You have a toothache. Tap a practice."),
    names: [t("Studio 1", "Practice 1"), t("Studio 2", "Practice 2"), t("Il tuo studio", "Your practice")],
    places: [
      {
        rows: [
          { icon: "clock", label: CLOCK, value: t("orari non indicati", "no hours listed") },
          { icon: "tooth", label: t("Urgenze", "Emergencies"), value: NOBODY },
          { icon: "parking", label: t("Parcheggio", "Parking"), value: NOBODY },
        ],
        ...CALL,
        out: [t("Squilla a vuoto.", "No answer."), t("Oggi è chiuso, ma non c’era scritto.", "They’re closed today, but it didn’t say so.")],
      },
      {
        rows: [
          { icon: "clock", label: CLOCK, value: t("orari del 2023", "hours from 2023") },
          { icon: "globe", label: t("Sito", "Website"), value: t("non si apre", "won’t open") },
          { icon: "phone", label: t("Telefono", "Phone"), value: t("un vecchio numero", "an old number") },
        ],
        ...CALL,
        out: [t("Numero inesistente.", "Number not in use."), t("Lo studio lo ha cambiato l’anno scorso.", "The practice changed it last year.")],
      },
      {
        rows: [
          { icon: "clock", label: CLOCK, value: t("aperto fino alle 19", "open until 7 pm"), ok: true },
          { icon: "tooth", label: t("Urgenze", "Emergencies"), value: t("sì, chiama prima", "yes, call first"), ok: true },
          { icon: "parking", label: t("Parcheggio", "Parking"), value: t("nel cortile", "in the courtyard"), ok: true },
        ],
        ...CALL,
        out: [t("Rispondono.", "They pick up."), t("E sai già dove parcheggiare.", "And you already know where to park.")],
      },
    ],
    verdict: t("Hai scelto come sceglie un paziente.", "You just chose the way a patient does."),
  },
  scene: {
    title: t("Chi viene domani?\nLo sai già oggi.", "Who’s coming tomorrow?\nYou know today."),
    lede: t("Rispondi al messaggio di Giulia e guarda la poltrona.", "Answer Giulia’s message and watch the chair."),
  },
  play: {
    title: t("Fai il paziente\nper un minuto.", "Be the patient\nfor a minute."),
    lede: t("Lo studio è inventato, il sito funziona davvero. Toccalo.", "The practice is made up, the website really works. Tap it."),
    alt: t("Il sito d’esempio di uno studio dentistico, sul telefono", "An example dental website on a phone"),
    picks: [
      { icon: "calendar", name: t("Chiedi un appuntamento", "Ask for an appointment"), to: t("/esempi/dentista/", "/esempi/dentista/en/") },
      { icon: "tooth", name: t("Leggi come si fa un impianto", "Read how an implant is done"), to: t("/esempi/dentista/cure/impianto/", "/esempi/dentista/en/treatments/implant/") },
      { icon: "globe", name: t("Leggilo in arabo", "Read it in Arabic"), to: t("/esempi/dentista/ar/", "/esempi/dentista/ar/") },
    ],
  },
  chat: {
    rows: [
      { label: t("Lunedì", "Monday"), value: t("dalle 9 alle 19", "9 am to 7 pm") },
      { label: t("Sabato", "Saturday"), value: t("dalle 9 alle 13", "9 am to 1 pm") },
      { label: t("Ferie", "Holidays"), value: t("nessuna", "none") },
    ],
    asks: [
      { say: t("Sabato siamo chiusi", "We’re closed on Saturday"), confirm: t("Questo sabato: chiuso. Lo scrivo sul sito?", "This Saturday: closed. Shall I put it on the website?"), row: 1, value: t("chiuso", "closed") },
      { say: t("Lunedì apriamo alle 14", "On Monday we open at 2"), confirm: t("Questo lunedì: dalle 14 alle 19. Lo scrivo sul sito?", "This Monday: 2 pm to 7 pm. Shall I put it on the website?"), row: 0, value: t("dalle 14 alle 19", "2 pm to 7 pm") },
      { say: t("Ferie dal 10 al 20 agosto", "Closed 10 to 20 August"), confirm: t("Dal 10 al 20 agosto: chiuso per ferie. Lo scrivo sul sito?", "10 to 20 August: closed for holidays. Shall I put it on the website?"), row: 2, value: t("dal 10 al 20 agosto", "10 to 20 August") },
    ],
  },
  week: {
    name: t("Il tuo studio", "Your practice"),
    hours: t("Oggi aperto fino alle 19", "Open today until 7 pm"),
    services: [t("Igiene", "Hygiene"), t("Urgenze", "Emergencies"), t("Bambini", "Children")],
    button: t("Chiama lo studio", "Call the practice"),
  },
  packs: [
    {
      name: t("Ti trovano", "They find you"),
      when: t("Per farti trovare con le informazioni giuste.", "To be found with the right information."),
      items: [
        { icon: "globe", name: t("Sito informativo", "Informative website"), detail: t("Orari, persone, cure e come arrivare, in italiano e inglese", "Hours, people, treatments and directions, in Italian and English") },
        { icon: "page", name: t("Una pagina per ogni cura", "A page for each treatment"), detail: t("In parole semplici, approvata da te", "In plain words, approved by you") },
        GOOGLE,
        { icon: "chat", name: t("Orari con un messaggio", "Hours by message"), detail: t("Chiusure e ferie, cambiate da te in un minuto", "Closures and holidays, changed by you in a minute") },
        { icon: "card", name: t("3 card per le recensioni", "3 review cards"), detail: t("Lo stesso invito per tutti, senza premi", "The same invitation for everyone, with no rewards") },
      ],
    },
    {
      name: t("Ti scrivono", "They write to you"),
      when: t("Per ricevere richieste anche a studio chiuso.", "To get requests even when you’re closed."),
      items: [
        { icon: "calendar", name: t("Richieste di appuntamento", "Appointment requests"), detail: t("Nome, giorno e ora. Nessun dato sulla salute", "Name, day and time. No health details") },
        { icon: "bell", name: t("Promemoria il giorno prima", "A reminder the day before"), detail: t("Il paziente conferma o sposta con un tocco", "Patients confirm or move it with one tap"), to: TRY("dentista", "clienti") },
        { icon: "globe", name: t("Due lingue in più", "Two more languages"), detail: t("Quelle che parlano i tuoi pazienti", "The ones your patients speak") },
        COUNT("dentista"),
      ],
    },
    {
      name: t("Ti conoscono", "They know you"),
      when: t("Per chi ha più sedi o vuole farsi conoscere nel quartiere.", "For several locations, or to become known in your area."),
      items: [
        { icon: "post", name: t("Tre post a settimana", "Three posts a week"), detail: t("Spiegano le cure, senza offerte. Li approvi tu", "They explain treatments, with no offers. You approve them") },
        { icon: "people", name: t("I volti dello studio", "The faces of the practice"), detail: t("Una pagina e un breve video per ogni persona", "A page and a short video for each person") },
        BRANCHES,
      ],
    },
  ],
  packsNote: t(
    "Solo informazioni, come chiede la legge per gli studi sanitari: niente sconti, premi o promesse.",
    "Information only, as Italian law requires for health practices: no discounts, rewards or promises.",
  ),
  first: t("Il primo studio dentistico puoi essere tu.", "You could be the first dental practice."),
  form: {
    title: t("Vediamo il tuo studio.", "Let’s look at your practice."),
    subject: t("Fatto! | Demo per studio dentistico", "Fatto! | Dental practice demo"),
    intro: t("Ciao Sina, vorrei una demo gratuita di Fatto! per il mio studio dentistico.", "Hi Sina, I’d like a free Fatto! demo for my dental practice."),
    venue: t("Nome dello studio e città", "Practice name and town"),
    placeholder: t("Es. Studio Rossi, Torino", "E.g. Studio Rossi, Torino"),
  },
  faqs: [
    {
      question: t("È in regola con la pubblicità sanitaria?", "Does it follow the rules on health advertising?"),
      answer: t(
        "Il sito dà informazioni: orari, persone, cure e, se vuoi, costi. Niente sconti, premi, promesse o foto prima e dopo. Approvi tu ogni testo prima che vada online e, se hai un dubbio, chiedi al tuo Ordine.",
        "The website gives information: hours, people, treatments and, if you like, costs. No discounts, rewards, promises or before-and-after photos. You approve every text before it goes online, and if you’re unsure you can ask your professional body.",
      ),
    },
    {
      question: t("Dal sito arrivano dati sulla salute?", "Do health details come through the website?"),
      answer: t("No. Partono solo nome, giorno e ora. Il resto lo raccontano a te.", "No. It only sends a name, a day and a time. The rest they tell you."),
    },
    {
      question: t("Mi garantisci più pazienti?", "Do you guarantee more patients?"),
      answer: t(
        "No, nessuno può farlo onestamente. Posso farti trovare con le informazioni giuste e rendere facile contattarti.",
        "No, nobody can do that honestly. I can help people find the right information and make it easy to reach you.",
      ),
    },
    {
      question: t("Perché costa più che per un bar?", "Why does it cost more than for a bar?"),
      answer: t(
        "Perché il lavoro è di più: una pagina per ogni cura, testi da approvare e regole da rispettare. Se ti serve solo quello che ha un bar, paghi come un bar.",
        "Because there’s more work: a page for each treatment, texts to approve and rules to follow. If you only need what a bar gets, you pay what a bar pays.",
      ),
    },
  ],
};

const garage: Trade = {
  id: "garage",
  icon: "wrench",
  theme: "#6ea5e0",
  path: t("/it/fatto/officine", "/fatto/garages"),
  short: t("Officine e auto", "Garages and cars"),
  kicker: t("Per officine e concessionarie", "For garages and car dealers"),
  title: t("Fatto! per officine: sito, Google Maps e scadenze", "Fatto! for garages: website, Google Maps and due dates"),
  description: t(
    "Sito, scheda Google curata e prezzi che cambi con un messaggio. Per officine e concessionarie. Demo gratuita.",
    "A website, a well-kept Google listing and prices you change with a message. For garages and car dealers in Italy. Free demo.",
  ),
  moment: { time: "17:00", need: t("Si accende una spia.", "A warning light comes on."), seek: t("Cerca un’officina aperta.", "Looking for a garage that’s open.") },
  hero: {
    title: [t("Un’auto spende €800 l’anno.", "A car spends €800 a year."), t("Da te?", "With you?")],
    lede: t(
      "Se nessuno gli ricorda la scadenza, il cliente va dove capita. Io faccio due cose: gliela ricordo, e ti faccio trovare da chi ha un problema adesso.",
      "If nobody reminds them, customers go wherever is handy. I do two things: remind them when something is due, and help drivers with a problem find you.",
    ),
  },
  map: {
    title: t("Si accende una spia.\nA chi telefoni?", "A warning light.\nWho do you call?"),
    lede: t(
      "Chi ha un problema con l’auto vuole sapere se sei aperto, se lavori sulla sua marca e quando può venire. Faccio in modo che lo trovi subito, sul tuo sito e su Google.",
      "Drivers with a problem want to know if you’re open, if you work on their make and when they can come in. I make sure they find out at once, on your website and on Google.",
    ),
    query: t("officina aperta adesso", "garage open now"),
    prompt: t("Hai la spia accesa. Tocca un’officina.", "Your warning light is on. Tap a garage."),
    names: [t("Officina 1", "Garage 1"), t("Officina 2", "Garage 2"), t("La tua officina", "Your garage")],
    places: [
      {
        rows: [
          { icon: "clock", label: CLOCK, value: t("orari non indicati", "no hours listed") },
          { icon: "wrench", label: t("Marche", "Makes"), value: NOBODY },
          { icon: "calendar", label: t("Primo posto", "Next slot"), value: NOBODY },
        ],
        ...CALL,
        out: [t("Squilla a vuoto.", "No answer."), t("Avevano chiuso alle 16.", "They closed at 4 pm.")],
      },
      {
        rows: [
          { icon: "camera", label: t("Foto", "Photos"), value: t("nessuna", "none") },
          { icon: "wrench", label: t("Marche", "Makes"), value: t("non indicate", "not listed") },
          { icon: "euro", label: t("Prezzi", "Prices"), value: t("da chiedere", "ask us") },
        ],
        ...CALL,
        out: [t("“Passa domani, vediamo.”", "“Come by tomorrow, we’ll see.”"), t("Torni a casa con la spia accesa.", "You drive home with the light on.")],
      },
      {
        rows: [
          { icon: "clock", label: CLOCK, value: t("aperta fino alle 18:30", "open until 6:30 pm"), ok: true },
          { icon: "wrench", label: t("Marche", "Makes"), value: t("tutte, anche ibride", "all, hybrids too"), ok: true },
          { icon: "calendar", label: t("Primo posto", "Next slot"), value: t("oggi alle 17:30", "today at 5:30 pm"), ok: true },
        ],
        ...CALL,
        out: [t("“Passa pure adesso.”", "“Come over now.”"), t("Sapevi già che lavorano sulla tua marca.", "You already knew they work on your make.")],
      },
    ],
    verdict: t("Hai scelto come sceglie chi guida.", "You just chose the way drivers do."),
  },
  scene: {
    title: t("Il cliente se ne dimentica.\nIl messaggio no.", "Your customer forgets.\nThe message doesn’t."),
    lede: t("La revisione si rifà ogni due anni. Fai passare i mesi e guarda cosa succede.", "In Italy the car inspection is due every two years. Let the months go by and see what happens."),
  },
  play: {
    title: t("Fai il cliente\nper un minuto.", "Be the customer\nfor a minute."),
    lede: t("L’officina è inventata, il sito funziona davvero. Toccalo.", "The garage is made up, the website really works. Tap it."),
    alt: t("Il sito d’esempio di un’officina, sul telefono", "An example garage website on a phone"),
    picks: [
      { icon: "camera", name: t("Manda la foto di un guasto", "Send a photo of a fault"), to: t("/esempi/officina/", "/esempi/officina/en/") },
      { icon: "wrench", name: t("Prenota i freni", "Book the brakes"), to: t("/esempi/officina/lavori/freni/", "/esempi/officina/en/jobs/brakes/") },
      { icon: "car", name: t("Guarda un’auto in vendita", "Look at a car for sale"), to: t("/esempi/officina/auto/yaris-ibrida-2021/", "/esempi/officina/en/cars/yaris-hybrid-2021/") },
    ],
  },
  chat: {
    rows: [
      { label: t("Sabato", "Saturday"), value: t("dalle 8 alle 12", "8 am to noon") },
      { label: t("Cambio gomme", "Tyre change"), value: t("€45", "€45") },
      { label: t("Primo posto", "Next slot"), value: t("venerdì", "Friday") },
    ],
    asks: [
      { say: t("Sabato aperti fino alle 13", "Open on Saturday until 1"), confirm: t("Questo sabato: dalle 8 alle 13. Lo scrivo sul sito?", "This Saturday: 8 am to 1 pm. Shall I put it on the website?"), row: 0, value: t("dalle 8 alle 13", "8 am to 1 pm") },
      { say: t("Cambio gomme a 40 euro", "Tyre change for 40 euros"), confirm: t("Cambio gomme: da €45 a €40. Cambio il prezzo?", "Tyre change: from €45 to €40. Shall I change the price?"), row: 1, value: t("€40", "€40") },
      { say: t("Fino a lunedì siamo pieni", "We’re full until Monday"), confirm: t("Pieni fino a lunedì. Primo posto libero: martedì. Lo scrivo sul sito?", "Full until Monday. Next free slot: Tuesday. Shall I put it on the website?"), row: 2, value: t("martedì", "Tuesday") },
    ],
  },
  week: {
    name: t("La tua officina", "Your garage"),
    hours: t("Oggi aperta fino alle 18:30", "Open today until 6:30 pm"),
    services: [t("Tagliandi", "Servicing"), t("Gomme", "Tyres"), t("Revisioni", "Inspections")],
    button: t("Chiama l’officina", "Call the garage"),
  },
  packs: [
    {
      name: t("Ti chiamano", "They call you"),
      when: t("Per farti trovare da chi ha bisogno adesso.", "To be found by drivers who need you now."),
      items: [
        { icon: "globe", name: t("Sito dell’officina", "Garage website"), detail: t("Orari, servizi, marche e prezzi di partenza", "Hours, services, makes and starting prices") },
        { icon: "page", name: t("Una pagina per ogni lavoro", "A page for each job"), detail: t("Tagliando, gomme, freni, revisione: cosa fai e da quanto", "Servicing, tyres, brakes, inspections: what you do and from how much") },
        { icon: "camera", name: t("Preventivo con una foto", "A quote from a photo"), detail: t("Il cliente manda marca, problema e foto su WhatsApp", "Customers send make, problem and photo on WhatsApp") },
        { icon: "chat", name: t("Cambi con un messaggio", "Changes by message"), detail: t("Prezzi, orari e primo posto libero, in un minuto", "Prices, hours and next free slot, in a minute") },
        GOOGLE,
        { icon: "card", name: t("3 card al banco", "3 cards for the counter"), detail: t("Contatti e recensioni con un tocco, lo stesso invito per tutti", "Contacts and reviews in one tap, the same invitation for everyone") },
      ],
    },
    {
      name: t("Tornano da te", "They come back"),
      when: t("Per non perdere revisioni, tagliandi e cambi gomme.", "So you don’t lose inspections, services and tyre changes."),
      items: [
        { icon: "bell", name: t("Promemoria delle scadenze", "Due-date reminders"), detail: t("Revisione, tagliando e gomme, a chi ti ha detto sì", "Inspection, service and tyres, to customers who said yes"), to: TRY("officina", "clienti") },
        { icon: "calendar", name: t("Richieste di appuntamento", "Booking requests"), detail: t("Giorno, ora e modello, su WhatsApp", "Day, time and model, on WhatsApp") },
        { icon: "mobile", name: t("Libretto nel telefono", "Service book on the phone"), detail: t("I lavori fatti e il prossimo, sempre con il cliente", "Work done and what’s next, always with the customer"), to: TRY("officina", "libretto") },
        COUNT("officina"),
      ],
    },
    {
      name: t("Vendi anche le auto", "You sell cars too"),
      when: t("Per concessionarie e officine con auto usate.", "For dealers and garages with used cars."),
      items: [
        { icon: "car", name: t("Una pagina per ogni auto", "A page for every car"), detail: t("Mandi foto, prezzo e km, la preparo io. Venduta? Basta un messaggio", "You send photos, price and mileage, I build it. Sold? One message is enough") },
        { icon: "post", name: t("Un post ogni giorno", "A post every day"), detail: t("Lavori, auto e consigli su Instagram, TikTok e Facebook", "Jobs, cars and tips on Instagram, TikTok and Facebook") },
        BRANCHES,
      ],
    },
  ],
  packsNote: t("I promemoria arrivano solo ai clienti che hanno detto sì.", "Reminders only go to customers who said yes."),
  first: t("La prima officina puoi essere tu.", "You could be the first garage."),
  form: {
    title: t("Vediamo la tua officina.", "Let’s look at your garage."),
    subject: t("Fatto! | Demo per officina", "Fatto! | Garage demo"),
    intro: t("Ciao Sina, vorrei una demo gratuita di Fatto! per la mia officina.", "Hi Sina, I’d like a free Fatto! demo for my garage."),
    venue: t("Nome dell’officina e città", "Garage name and town"),
    placeholder: t("Es. Autofficina Rossi, Torino", "E.g. Autofficina Rossi, Torino"),
  },
  faqs: [
    {
      question: t("Devo scrivere i prezzi?", "Do I have to show prices?"),
      answer: t("No, decidi tu. Un prezzo di partenza aiuta chi confronta, e lo cambi con un messaggio.", "No, it’s up to you. A starting price helps people who compare, and you change it with a message."),
    },
    {
      question: t("Posso mandare promemoria a tutti i clienti?", "Can I send reminders to every customer?"),
      answer: t("Solo a chi ha detto sì. Lo chiedi quando lascia l’auto, e può smettere quando vuole.", "Only to those who said yes. You ask when they drop off the car, and they can stop whenever they like."),
    },
    {
      question: t("Mi garantisci più lavoro?", "Do you guarantee more work?"),
      answer: t(
        "No, nessuno può farlo onestamente. Posso farti trovare con le informazioni giuste e rendere facile contattarti.",
        "No, nobody can do that honestly. I can help people find the right information and make it easy to reach you.",
      ),
    },
    {
      question: t("Perché costa più che per un bar?", "Why does it cost more than for a bar?"),
      answer: t(
        "Perché il lavoro è di più: una pagina per ogni lavoro, le richieste con foto e le scadenze da seguire. Se ti serve solo quello che ha un bar, paghi come un bar.",
        "Because there’s more work: a page for each job, requests with photos and due dates to follow. If you only need what a bar gets, you pay what a bar pays.",
      ),
    },
  ],
};

const gym: Trade = {
  id: "gym",
  icon: "dumbbell",
  theme: "#141414",
  path: t("/it/fatto/palestre", "/fatto/gyms"),
  short: t("Palestre", "Gyms"),
  kicker: t("Per palestre e studi", "For gyms and studios"),
  title: t("Fatto! per palestre: farsi trovare e non perdere iscritti", "Fatto! for gyms: be found, and keep your members"),
  description: t(
    "Prove prenotate con un tocco, corsi sempre aggiornati e un messaggio a chi non viene da due settimane. Per palestre e studi. Demo gratuita.",
    "Trials booked in one tap, classes always up to date and a message to people who haven’t come for two weeks. For gyms and studios in Italy. Free demo.",
  ),
  moment: { time: "19:00", need: t("“Da lunedì mi alleno.”", "“I’ll start on Monday.”"), seek: t("Cerca una palestra vicino.", "Looking for a gym nearby.") },
  hero: {
    title: [t("Gennaio riempie.", "January fills your gym."), t("Marzo svuota.", "March empties it.")],
    lede: t(
      "Prima smettono di venire, poi disdicono. Io faccio due cose: ti aiuto a trovare persone nuove e a non perdere quelle che hai già.",
      "First they stop coming, then they cancel. I do two things: help new people find you, and help you keep the ones you have.",
    ),
  },
  map: {
    title: t("“Da lunedì mi alleno.”\nSì, ma dove?", "“I’ll start on Monday.”\nSure, but where?"),
    lede: t(
      "Chi vuole iniziare cerca corsi, orari e prezzi. Se non li trova, rimanda. Tocca le tre palestre, come farebbe lui.",
      "People who want to start look for classes, times and prices. If they can’t find them, they put it off. Tap the three gyms, the way they would.",
    ),
    query: t("palestra vicino a me", "gym near me"),
    prompt: t("Vuoi iniziare. Tocca una palestra.", "You want to start. Tap a gym."),
    names: [t("Palestra 1", "Gym 1"), t("Palestra 2", "Gym 2"), t("La tua palestra", "Your gym")],
    places: [
      {
        rows: [
          { icon: "calendar", label: t("Corsi", "Classes"), value: t("una foto del 2023", "a photo from 2023") },
          { icon: "euro", label: t("Prezzi", "Prices"), value: t("chiedere in sede", "ask at the desk") },
          { icon: "clock", label: CLOCK, value: t("orari non indicati", "no hours listed") },
        ],
        act: t("Ci vado", "I’ll go there"),
        wait: t("Ci vai…", "On your way…"),
        out: [t("Il corso non c’è più.", "That class is gone."), t("La foto degli orari era vecchia.", "The photo of the timetable was old.")],
      },
      {
        rows: [
          { icon: "camera", label: t("Foto", "Photos"), value: t("nessuna", "none") },
          { icon: "euro", label: t("Prezzi", "Prices"), value: NOBODY },
          { icon: "ticket", label: t("Prova", "Trial"), value: NOBODY },
        ],
        act: t("Ci vado", "I’ll go there"),
        wait: t("Ci pensi…", "Thinking about it…"),
        out: [t("Rimandi a lunedì prossimo.", "You put it off to next Monday."), t("Troppe cose da chiedere.", "Too many things to ask.")],
      },
      {
        rows: [
          { icon: "calendar", label: t("Stasera", "Tonight"), value: t("Funzionale, 19:30", "Functional, 7:30 pm"), ok: true },
          { icon: "euro", label: t("Prezzi", "Prices"), value: t("€45 al mese", "€45 a month"), ok: true },
          { icon: "ticket", label: t("Prova", "Trial"), value: t("gratis, scrivi qui", "free, write here"), ok: true },
        ],
        act: t("Prenota la prova", "Book the trial"),
        wait: t("Scrivi…", "Writing…"),
        out: [t("Stasera ti alleni.", "You’re training tonight."), t("Un messaggio dal sito e il posto è tuo.", "One message from the website and the spot is yours.")],
      },
    ],
    verdict: t("Hai scelto come sceglie chi inizia.", "You just chose the way a beginner does."),
  },
  scene: {
    title: t("Chi sta per smettere\nsi vede prima.", "You can see who’s\nabout to quit."),
    lede: t(
      "Due settimane senza una visita e il nome si accende. Un messaggio, e la persona sa che l’aspetti.",
      "Two weeks without a visit and the name lights up. One message, and they know you’re expecting them.",
    ),
  },
  play: {
    title: t("Fai il nuovo iscritto\nper un minuto.", "Be the new member\nfor a minute."),
    lede: t("La palestra è inventata, il sito funziona davvero. Toccalo.", "The gym is made up, the website really works. Tap it."),
    alt: t("Il sito d’esempio di una palestra, sul telefono", "An example gym website on a phone"),
    picks: [
      { icon: "calendar", name: t("Prova una lezione", "Try a class"), to: t("/esempi/palestra/", "/esempi/palestra/en/") },
      { icon: "dumbbell", name: t("Guarda la boxe", "Look at boxing"), to: t("/esempi/palestra/corsi/boxe/", "/esempi/palestra/en/classes/boxing/") },
      { icon: "page", name: t("Apri la pagina di gennaio", "Open the January page"), to: t("/esempi/palestra/gennaio/", "/esempi/palestra/en/january/") },
    ],
  },
  chat: {
    rows: [
      { label: t("Yoga", "Yoga"), value: t("giovedì 19:00", "Thursday 7 pm") },
      { label: t("Spinning stasera", "Spinning tonight"), value: t("c’è posto", "spots left") },
      { label: t("Mensile", "Monthly"), value: t("€49", "€49") },
    ],
    asks: [
      { say: t("Ogni giovedì yoga alle 20", "Yoga every Thursday at 8"), confirm: t("Yoga, ogni giovedì: 19:00 → 20:00. Cambio l’orario?", "Yoga, every Thursday: 7 pm → 8 pm. Shall I change it?"), row: 0, value: t("giovedì 20:00", "Thursday 8 pm") },
      { say: t("Spinning stasera è pieno", "Spinning is full tonight"), confirm: t("Spinning stasera: al completo. Lo scrivo sul sito?", "Spinning tonight: full. Shall I put it on the website?"), row: 1, value: t("al completo", "full") },
      { say: t("Mensile a 45 euro", "Monthly for 45 euros"), confirm: t("Mensile: da €49 a €45. Cambio il prezzo?", "Monthly: from €49 to €45. Shall I change the price?"), row: 2, value: t("€45", "€45") },
    ],
  },
  week: {
    name: t("La tua palestra", "Your gym"),
    hours: t("Oggi aperta fino alle 22", "Open today until 10 pm"),
    services: [t("Funzionale", "Functional"), t("Yoga", "Yoga"), t("Spinning", "Spinning")],
    button: t("Prenota una prova", "Book a trial"),
  },
  packs: [
    {
      name: t("Ti provano", "They try you"),
      when: t("Per trasformare chi cerca in una prova prenotata.", "To turn a search into a booked trial."),
      items: [
        { icon: "globe", name: t("Sito della palestra", "Gym website"), detail: t("Corsi, istruttori, prezzi e foto vere", "Classes, trainers, prices and real photos") },
        { icon: "calendar", name: t("Orario dei corsi", "Class timetable"), detail: t("Sempre quello di oggi. Lo cambi con un messaggio", "Always today’s. You change it with a message") },
        { icon: "ticket", name: t("Prova con un tocco", "Trial in one tap"), detail: t("Corso e giorno già scritti, su WhatsApp", "Class and day already filled in, on WhatsApp") },
        GOOGLE,
        { icon: "card", name: t("3 card all’ingresso", "3 cards at the door"), detail: t("Iscrizioni e recensioni con un tocco, lo stesso invito per tutti", "Sign-ups and reviews in one tap, the same invitation for everyone") },
      ],
    },
    {
      name: t("Restano", "They stay"),
      when: t("Per accorgerti di chi sta per smettere, prima che disdica.", "To notice who’s about to quit, before they cancel."),
      items: [
        { icon: "chat", name: t("“Ci manchi”", "“We miss you”"), detail: t("Un messaggio a chi non viene da due settimane", "A message to people who haven’t come for two weeks"), to: TRY("palestra", "clienti") },
        { icon: "mobile", name: t("Tessera nel telefono", "Card on the phone"), detail: t("Ogni ingresso conta: alla fine, per esempio, una settimana in più", "Every visit counts towards a reward, such as an extra week"), to: TRY("palestra", "tessera") },
        { icon: "bell", name: t("Messaggi per i posti liberi", "Messages about free spots"), detail: t("A chi ti ha detto sì", "To people who said yes"), to: TRY("palestra", "clienti") },
        COUNT("palestra"),
      ],
    },
    {
      name: t("Ti seguono", "They follow you"),
      when: t("Per chi ha più sedi o vuole farsi vedere ogni giorno.", "For several locations, or to be seen every day."),
      items: [
        { icon: "post", name: t("Un post ogni giorno", "A post every day"), detail: t("Corsi, istruttori e vita in palestra su Instagram, TikTok e Facebook", "Classes, trainers and gym life on Instagram, TikTok and Facebook") },
        { icon: "page", name: t("Pagine per gennaio e settembre", "Pages for January and September"), detail: t("Quando tutti vogliono iniziare", "When everyone wants to start") },
        BRANCHES,
      ],
    },
  ],
  packsNote: t("I messaggi arrivano solo a chi ha detto sì.", "Messages only go to people who said yes."),
  first: t("La prima palestra puoi essere tu.", "You could be the first gym."),
  form: {
    title: t("Vediamo la tua palestra.", "Let’s look at your gym."),
    subject: t("Fatto! | Demo per palestra", "Fatto! | Gym demo"),
    intro: t("Ciao Sina, vorrei una demo gratuita di Fatto! per la mia palestra.", "Hi Sina, I’d like a free Fatto! demo for my gym."),
    venue: t("Nome della palestra e città", "Gym name and town"),
    placeholder: t("Es. Studio Pilates Po, Torino", "E.g. Studio Pilates Po, Torino"),
  },
  faqs: [
    {
      question: t("Uso già un gestionale. Va bene lo stesso?", "I already use booking software. Does it still work?"),
      answer: t("Sì. Il pulsante del sito può aprire quello che usi già per prenotare i corsi.", "Yes. The button on the website can open whatever you already use for class bookings."),
    },
    {
      question: t("A chi arrivano i messaggi?", "Who gets the messages?"),
      answer: t("Solo a chi ha detto sì. Lo chiedi quando si iscrive, e può smettere quando vuole.", "Only people who said yes. You ask when they sign up, and they can stop whenever they like."),
    },
    {
      question: t("Mi garantisci i corsi pieni?", "Do you guarantee full classes?"),
      answer: t(
        "No, nessuno può farlo onestamente. Posso farti trovare con le informazioni giuste e rendere facile prenotare una prova.",
        "No, nobody can do that honestly. I can help people find the right information and make it easy to book a trial.",
      ),
    },
    {
      question: t("Perché costa più che per un bar?", "Why does it cost more than for a bar?"),
      answer: t(
        "Perché il lavoro è di più: l’orario dei corsi, le prove da prenotare e i messaggi agli iscritti. Se ti serve solo quello che ha un bar, paghi come un bar.",
        "Because there’s more work: the class timetable, trials to book and messages to members. If you only need what a bar gets, you pay what a bar pays.",
      ),
    },
  ],
};

const hotel: Trade = {
  id: "hotel",
  icon: "bed",
  theme: "#e2936f",
  path: t("/it/fatto/hotel", "/fatto/hotels"),
  short: t("Hotel, B&B e ostelli", "Hotels, B&Bs and hostels"),
  kicker: t("Per hotel, B&B e ostelli", "For hotels, B&Bs and hostels"),
  title: t("Fatto! per hotel, B&B e ostelli: prenotazioni dirette", "Fatto! for hotels, B&Bs and hostels: direct bookings"),
  description: t(
    "Un sito in quattro lingue con una pagina per ogni camera, la scheda Google curata e le richieste che arrivano a te. Per hotel, B&B e ostelli. Demo gratuita.",
    "A website in four languages with a page for every room, a well-kept Google listing and requests that come straight to you. For hotels, B&Bs and hostels in Italy. Free demo.",
  ),
  moment: { time: "22:00", need: t("Due notti a Torino.", "Two nights in Torino."), seek: t("Cerca una stanza in centro.", "Looking for a room in the centre.") },
  hero: {
    title: [t("La stanza è tua.", "It’s your room."), t("Anche la prenotazione.", "Make it your booking.")],
    lede: t(
      "I portali ti portano ospiti, e su ogni notte tengono una parte. Con un sito tuo, chi ti ha già trovato può prenotare da te.",
      "Booking sites bring you guests, and keep a part of every night. With your own website, people who already found you can book with you.",
    ),
  },
  map: {
    title: t("Due notti a Torino.\nDove prenoti?", "Two nights in Torino.\nWhere do you book?"),
    lede: t(
      "Chi ti vede su un portale può cercare il tuo nome su Google. Faccio in modo che trovi il tuo sito, nella sua lingua. Adesso l’ospite sei tu: tocca i tre B&B.",
      "People who see you on a booking site may look your name up on Google. I make sure they find your own website, in their language. Now you’re the guest: tap the three B&Bs.",
    ),
    query: t("b&b centro torino", "b&b central torino"),
    prompt: t("Cerchi una stanza. Tocca un B&B.", "You need a room. Tap a B&B."),
    names: [t("B&B 1", "B&B 1"), t("B&B 2", "B&B 2"), t("Il tuo B&B", "Your B&B")],
    places: [
      {
        rows: [
          { icon: "camera", label: t("Foto", "Photos"), value: t("due, buie", "two, dark") },
          { icon: "euro", label: t("Prezzo", "Price"), value: t("non indicato", "not listed") },
          { icon: "globe", label: t("Sito", "Website"), value: t("nessuno", "none") },
        ],
        act: t("Prenota", "Book"),
        wait: t("Cerchi come…", "Looking how…"),
        out: [t("Passi al prossimo.", "You move on."), t("Non hai capito com’è la stanza.", "You couldn’t tell what the room is like.")],
      },
      {
        rows: [
          { icon: "camera", label: t("Foto", "Photos"), value: t("belle", "nice"), ok: true },
          { icon: "euro", label: t("Prezzo", "Price"), value: t("€120 a notte", "€120 a night"), ok: true },
          { icon: "globe", label: t("Sito", "Website"), value: t("solo il portale", "booking site only") },
        ],
        act: t("Prenota", "Book"),
        wait: t("Paghi il portale…", "Paying the booking site…"),
        out: [t("€18 vanno al portale.", "€18 goes to the booking site."), t("Con il 15% di commissione, al B&B restano €102.", "With a 15% commission, the B&B keeps €102.")],
      },
      {
        rows: [
          { icon: "camera", label: t("Foto", "Photos"), value: t("12, vere", "12 real ones"), ok: true },
          { icon: "euro", label: t("Prezzo", "Price"), value: t("€120 a notte", "€120 a night"), ok: true },
          { icon: "chat", label: t("Prenoti", "Book"), value: t("scrivendo qui", "by writing here"), ok: true },
        ],
        act: t("Scrivi al B&B", "Write to the B&B"),
        wait: t("Scrivi…", "Writing…"),
        out: [t("Prenotata da te.", "Booked with you."), t("I €120 restano tutti al B&B.", "The B&B keeps the whole €120.")],
      },
    ],
    verdict: t("Hai scelto come sceglie un ospite.", "You just chose the way a guest does."),
  },
  play: {
    title: t("Fai l’ospite\nper un minuto.", "Be the guest\nfor a minute."),
    lede: t("L’hotel è inventato, il sito funziona davvero. Toccalo.", "The hotel is made up, the website really works. Tap it."),
    alt: t("Il sito d’esempio di un hotel, sul telefono", "An example hotel website on a phone"),
    picks: [
      { icon: "calendar", name: t("Chiedi due notti", "Ask for two nights"), to: t("/esempi/hotel/", "/esempi/hotel/en/") },
      { icon: "bed", name: t("Guarda una camera", "Look at a room"), to: t("/esempi/hotel/camere/matrimoniale/", "/esempi/hotel/en/rooms/double/") },
      { icon: "globe", name: t("Leggilo in tedesco", "Read it in German"), to: t("/esempi/hotel/de/", "/esempi/hotel/de/") },
    ],
  },
  chat: {
    rows: [
      { label: t("Camera verde", "Green room"), value: t("€105 a notte", "€105 a night") },
      { label: t("Stanotte", "Tonight"), value: t("c’è posto", "rooms free") },
      { label: t("Check-in", "Check-in"), value: t("fino alle 20", "until 8 pm") },
    ],
    asks: [
      { say: t("Camera verde a 95 euro", "Green room for 95 euros"), confirm: t("Camera verde: da €105 a €95 a notte. Cambio il prezzo?", "Green room: from €105 to €95 a night. Shall I change the price?"), row: 0, value: t("€95 a notte", "€95 a night") },
      { say: t("Stanotte siamo al completo", "We’re full tonight"), confirm: t("Stanotte: al completo. Prima notte libera: domani. Lo scrivo sul sito?", "Tonight: full. First free night: tomorrow. Shall I put it on the website?"), row: 1, value: t("al completo", "full") },
      { say: t("Check-in fino alle 22", "Check-in until 10"), confirm: t("Check-in: fino alle 22. Cambio l’orario?", "Check-in: until 10 pm. Shall I change it?"), row: 2, value: t("fino alle 22", "until 10 pm") },
    ],
  },
  week: {
    name: t("Il tuo B&B", "Your B&B"),
    hours: t("Check-in dalle 15 alle 22", "Check-in 3 pm to 10 pm"),
    services: [t("Colazione", "Breakfast"), t("In centro", "Central"), t("Wi-Fi", "Wi-Fi")],
    button: t("Chiedi una camera", "Ask for a room"),
  },
  packs: [
    {
      name: t("Ti prenotano", "They book you"),
      when: t("Per ricevere richieste dal tuo sito, senza un portale in mezzo.", "To get requests from your own website, with no booking site in between."),
      items: [
        { icon: "globe", name: t("Sito in 4 lingue", "Website in 4 languages"), detail: t("Italiano, inglese, francese e tedesco", "Italian, English, French and German") },
        { icon: "bed", name: t("Una pagina per ogni camera", "A page for every room"), detail: t("Foto, servizi, prezzo di partenza e il tuo CIN", "Photos, services, starting price and your CIN code") },
        { icon: "calendar", name: t("Richieste di prenotazione", "Booking requests"), detail: t("Camera e date già scritte, su WhatsApp o via email", "Room and dates already filled in, on WhatsApp or by email") },
        { icon: "chat", name: t("Cambi con un messaggio", "Changes by message"), detail: t("Prezzi, chiusure e notti al completo, in un minuto", "Prices, closures and full nights, in a minute") },
        GOOGLE,
        { icon: "card", name: t("3 card NFC", "3 NFC cards"), detail: t("In reception e a colazione: recensioni e informazioni utili", "At reception and breakfast: reviews and useful information") },
      ],
    },
    {
      name: t("Tornano da te", "They come back"),
      when: t("Per far prenotare da te chi ha già dormito da te.", "To get past guests to book with you directly."),
      items: [
        { icon: "chat", name: t("Messaggi prima dell’arrivo", "Messages before arrival"), detail: t("Strada, check-in e consigli, in quattro lingue", "Directions, check-in and tips, in four languages"), to: TRY("hotel", "clienti") },
        { icon: "bell", name: t("Messaggi dopo la partenza", "Messages after they leave"), detail: t("Un grazie, il link per la recensione e il tuo sito", "A thank-you, the review link and your website"), to: TRY("hotel", "clienti") },
        { icon: "mobile", name: t("Tessera dell’ospite", "Guest card"), detail: t("Nel telefono, con il vantaggio che scegli tu per chi torna", "On their phone, with the returning-guest perk you choose"), to: TRY("hotel", "tessera") },
        COUNT("hotel"),
      ],
    },
    {
      name: t("Anche fuori stagione", "Out of season too"),
      when: t("Per più strutture o molte camere vuote fuori stagione.", "For several properties, or many empty rooms out of season."),
      items: [
        { icon: "post", name: t("Un post ogni giorno", "A post every day"), detail: t("Su Instagram, TikTok e Facebook, in italiano e inglese", "On Instagram, TikTok and Facebook, in Italian and English") },
        { icon: "page", name: t("Pagine per i periodi vuoti", "Pages for quiet periods"), detail: t("Fiere, concerti e weekend, con le tue offerte", "Trade fairs, concerts and weekends, with your offers") },
        { icon: "building", name: t("Fino a 3 strutture", "Up to 3 properties"), detail: t("Un sito e una scheda Google per ognuna", "A website and a Google listing for each one") },
      ],
    },
  ],
  packsNote: t(
    "Le notti sono un calcolo con €120 a notte e il 15% di commissione, non una promessa.",
    "The nights are a sum based on €120 a night and a 15% commission, not a promise.",
  ),
  first: t("Il primo hotel puoi essere tu.", "You could be the first hotel."),
  form: {
    title: t("Vediamo la tua struttura.", "Let’s look at your place."),
    subject: t("Fatto! | Demo per hotel e B&B", "Fatto! | Hotel and B&B demo"),
    intro: t("Ciao Sina, vorrei una demo gratuita di Fatto! per la mia struttura.", "Hi Sina, I’d like a free Fatto! demo for my hotel or B&B."),
    venue: t("Nome della struttura e città", "Property name and town"),
    placeholder: t("Es. B&B Via Po, Torino", "E.g. B&B Via Po, Torino"),
  },
  faqs: [
    {
      question: t("Devo togliere la mia struttura dai portali?", "Do I have to leave the booking sites?"),
      answer: t(
        "No. I portali ti portano ospiti nuovi. Il tuo sito serve a chi ti ha già trovato, a chi cerca il tuo nome e a chi è già stato da te.",
        "No. They bring you new guests. Your own website is for people who already found you, who search for your name, or who have stayed with you before.",
      ),
    },
    {
      question: t("L’ospite paga sul sito?", "Do guests pay on the website?"),
      answer: t(
        "No. Dal sito parte una richiesta con camera e date, e tu confermi come fai oggi. Se usi già un gestionale con il pagamento online, il pulsante può aprire quello.",
        "No. The website sends a request with the room and dates, and you confirm as you do today. If you already use booking software with online payment, the button can open that instead.",
      ),
    },
    {
      question: t("Mi garantisci più prenotazioni?", "Do you guarantee more bookings?"),
      answer: t(
        "No, nessuno può farlo onestamente. Posso farti trovare con le informazioni giuste e rendere facile scriverti.",
        "No, nobody can do that honestly. I can help people find the right information and make it easy to write to you.",
      ),
    },
    {
      question: t("Perché costa più che per un bar?", "Why does it cost more than for a bar?"),
      answer: t(
        "Perché il lavoro è di più: quattro lingue invece di due, una pagina per ogni camera e le richieste da seguire. Se ti serve solo quello che ha un bar, paghi come un bar.",
        "Because there’s more work: four languages instead of two, a page for every room and requests to handle. If you only need what a bar gets, you pay what a bar pays.",
      ),
    },
  ],
};

export const trades: Record<TradeId, Trade> = { dentist, garage, gym, hotel };

/* The one graphic that only that trade has. */

/*
 * The three scenes with a message use the words the customer really gets (venue-kit, site/assets-trade/js/remind-text.js).
 */

/** The reminder never says what the appointment is for: that would be health data. */
export const dayBefore = {
  when: t("Domani, 15:00", "Tomorrow, 3 pm"),
  asking: t("Giulia viene?", "Is Giulia coming?"),
  coming: t("Giulia viene.", "Giulia is coming."),
  free: t("Posto libero. Fai in tempo a chiamare Chen.", "A free place. There’s time to call Chen."),
  taken: t("Viene Chen.", "Chen is coming."),
  phone: t("Il telefono di Giulia", "Giulia’s phone"),
  message: t("Ciao Giulia, ti aspettiamo domani alle\u00a015. Vieni? Rispondi con un tocco.", "Hi Giulia, we’re expecting you tomorrow at 3\u00a0pm. Are you coming? Just tap to answer."),
  yes: t("Sì, vengo", "Yes, I’m coming"),
  no: t("Non posso", "I can’t make it"),
  offer: t("Nessun problema. Ti va bene giovedì alle\u00a010?", "No problem. Would Thursday at 10\u00a0am suit you?"),
  agreed: t("Sì, va bene", "Yes, that’s fine"),
  slots: [t("Domani 15:00", "Tomorrow 3 pm"), t("Giovedì 10:00", "Thursday 10 am")],
  done: [t("Confermato, senza una telefonata.", "Confirmed, without a phone call."), t("Una poltrona che restava vuota.", "A chair that would have stayed empty.")],
  again: t("Prova l’altra risposta", "Try the other answer"),
  note: t("Esempio. Il promemoria arriva solo a chi lo vuole, e non dice mai per quale cura.", "Example. The reminder only goes to patients who want it, and never says what the visit is for."),
};

/** What a direct night saves, in euros: the hotel packages say how many of them cover the price. */
export const nightSaved = 120 * 0.15;
export const nightCover = t("Si ripaga con {n} notti dirette al mese", "Pays for itself with {n} direct nights a month");

/**
 * Hotels: a year of commission, by name. Rates in percent, checked on Dec 31, 2026:
 * Booking.com 15 = its base rate in Italy (AGCM, case A558, par. 11: 18 for preferred partners and in Rome or Florence);
 * Expedia 18 = inside the 15 to 20 range TeamSystem gives for hotels in Italy; Airbnb 15.5 = its own help page, hotels;
 * Hostelworld 15 = its 2025 annual report. The nights are examples: Italian hotels sell 21% of their nights through
 * booking sites (HOTREC 2026), about 70% of those through Booking.com. The names are written, never shown as logos.
 */
export const yearBill = {
  kind: t("Che struttura hai?", "What do you run?"),
  head: t("Le commissioni di un anno", "A year of commission"),
  total: t("Totale in un anno", "Total in a year"),
  kinds: [
    {
      name: t("Hotel", "Hotel"),
      priceLabel: t("Prezzo di una notte", "Price of a night"),
      nights: { start: 110, min: 10, max: 600, step: 10 },
      price: { start: 120, min: 40, max: 400, step: 5 },
      sites: [{ name: "Booking.com", part: 80, rate: 15 }, { name: "Expedia", part: 20, rate: 18 }, { name: "Airbnb", part: 10, rate: 15.5 }],
    },
    {
      name: t("B&B", "B&B"),
      priceLabel: t("Prezzo di una notte", "Price of a night"),
      nights: { start: 50, min: 5, max: 200, step: 5 },
      price: { start: 85, min: 30, max: 250, step: 5 },
      sites: [{ name: "Booking.com", part: 31, rate: 15 }, { name: "Airbnb", part: 15, rate: 15.5 }, { name: "Expedia", part: 4, rate: 18 }],
    },
    {
      name: t("Ostello", "Hostel"),
      priceLabel: t("Prezzo di un letto", "Price of a bed"),
      nights: { start: 500, min: 50, max: 2000, step: 50 },
      price: { start: 28, min: 12, max: 80, step: 1 },
      sites: [{ name: "Booking.com", part: 26, rate: 15 }, { name: "Hostelworld", part: 22, rate: 15 }, { name: "Expedia", part: 2, rate: 18 }],
    },
  ],
  nights: t("Notti al mese dai portali", "Nights a month from booking sites"),
  note: t(
    "Un esempio, non una promessa: muovi i numeri e metti i tuoi. Commissioni usate: {rates}. La tua è nel tuo contratto. Fatto! non è legato a questi siti.",
    "An example, not a promise: move the numbers and put in your own. Commission used: {rates}. Yours is in your contract. Fatto! isn’t connected to these sites.",
  ),
};

/**
 * Gyms: who is still there after 3, 6 and 12 months. 78.2%, 66.2% and 54.4% of 12.4 million memberships in 38 countries
 * (Health & Fitness Association, 2026 Global Retention Report, in Health Club Management, Dec 2026).
 */
export const whoStays = {
  left: t("su 100 se ne vanno entro un anno.", "out of 100 leave within a year."),
  when: t("Guarda in quale mese", "Choose the month"),
  months: [t("Gennaio", "January"), t("Marzo", "March"), t("Giugno", "June"), t("Dicembre", "December")],
  toll: t("di quote all’anno se ne vanno con loro", "a year in fees leaves with them"),
  knobs: { joined: t("Nuovi iscritti in un anno", "New members in a year"), fee: t("Quota al mese", "Monthly fee") },
  note: t(
    "Dati: Health & Fitness Association, 2026, 12,4 milioni di iscrizioni in 38 Paesi. La tua palestra può andare meglio o peggio: metti i tuoi numeri.",
    "Data: Health & Fitness Association, 2026, 12.4 million memberships in 38 countries. Your gym may do better or worse: put in your own numbers.",
  ),
};

/**
 * Dentists: a week in the appointment book, and what its empty chairs cost in a year of 44 working weeks.
 * One in ten: 10.2% of dental appointments missed in Torino's public clinics, 2022 and 2023 (Healthcare 2025, 13(15), 1869).
 */
export const emptyChairs = {
  days: [t("Lun", "Mon"), t("Mar", "Tue"), t("Mer", "Wed"), t("Gio", "Thu"), t("Ven", "Fri")],
  /** Made up: one for each place in the week. */
  names: [
    "Rossi", "Ferrero", "Greco", "Bruno", "Popescu", "Gallo", "Conti", "Hassan", "Costa", "Marino", "Russo", "Chen", "Fontana",
    "Riva", "Amato", "Villa", "Moretti", "Testa", "Longo", "Serra", "Leone", "Fabbri", "Bianchi", "Ricci", "Romano", "Gatti",
    "Ionescu", "Barbero", "Rizzo", "Sala", "Caruso", "Orlando", "Vitale", "Negri", "Ponzo", "Mancini", "Giraudo", "Silva", "Bosco",
    "Palma", "Ferri", "Grasso", "Basso", "Colombo", "Martini", "Donati", "Parisi", "Salvi", "Neri", "Rinaldi",
  ],
  toll: t("l’anno in poltrone vuote", "a year in empty chairs"),
  knobs: { missed: t("Appuntamenti saltati in una settimana", "Missed appointments in a week"), worth: t("Valore di un appuntamento", "What an appointment is worth") },
  note: t(
    "Un esempio, non una promessa, con 44 settimane di lavoro. Negli ambulatori pubblici di Torino salta un appuntamento dal dentista su dieci. Il tuo studio può andare meglio: metti i tuoi numeri.",
    "An example, not a promise, with 44 working weeks. In Torino’s public clinics one dental appointment in ten is missed. Your practice may do better: put in your own numbers.",
  ),
};

/**
 * Garages: what one car spends in a year, and what leaves with the customers who don't come back.
 * 2025: €26.8 billion on servicing and repairs, €7.8 billion on tyres, 41.8 million cars (ACI yearbook 2026).
 * Rounded to hundreds: the totals also hold a small share for motorcycles.
 */
export const carYear = {
  plate: t("L’ANNO", "A YEAR"),
  service: t("Tagliandi e riparazioni", "Servicing and repairs"),
  tyres: t("Gomme", "Tyres"),
  toll: t("l’anno in clienti che non tornano", "a year in customers who don’t come back"),
  knobs: { gone: t("Clienti che non tornano", "Customers who don’t come back"), each: t("Spesa di un’auto in un anno", "What a car spends in a year") },
  note: t(
    "Un esempio, non una promessa: muovi i numeri e metti i tuoi. €800 è la spesa media di un’auto in Italia, arrotondata (dati ACI, 2026).",
    "An example, not a promise: move the numbers and put in your own. €800 is what a car in Italy spends on average, rounded (ACI data, 2026).",
  ),
};

/** Gyms: the people who come, and the one who has stopped. */
export const visitBoard = {
  names: ["Giulia", "Omar", "Marco", "Sara", "Elena"],
  week: t("Settimana", "Week"),
  flag: t("Manca da 14 giorni", "Away for 14 days"),
  phone: t("Messaggio a Marco", "Message to Marco"),
  message: t(
    "Ciao Marco, non ti vediamo da due settimane. Ti teniamo un posto a Funzionale per giovedì alle\u00a019? Rispondi con un tocco.",
    "Hi Marco, we haven’t seen you for two weeks. Shall we keep you a place in Functional for Thursday at 7\u00a0pm? Just tap to answer.",
  ),
  send: t("Scrivi a Marco", "Write to Marco"),
  waiting: t("Sta leggendo…", "Reading…"),
  yes: t("Sì, ci sono", "Yes, I’m in"),
  back: t("Marco è tornato.", "Marco is back."),
  again: t("Ricomincia", "Start again"),
  note: t(
    "Chi viene due volte a settimana resta iscritto quasi il doppio: 22 mesi invece di 11. Esempio: il messaggio arriva solo a chi ti ha detto sì, e tornare dipende da loro.",
    "People who come twice a week stay almost twice as long: 22 months instead of 11. This is an example: the message only goes to people who said yes, and coming back is up to them.",
  ),
};

/** Garages: two years on the road. When the inspection is due, the message goes out. */
export const serviceRoad = {
  slider: t("Mesi dall’ultima revisione", "Months since the last inspection"),
  since: t("dall’ultima revisione", "since the last inspection"),
  one: t("mese", "month"),
  many: t("mesi", "months"),
  sign: t("Revisione", "Inspection"),
  go: t("Fai passare i mesi", "Let the months go by"),
  phone: t("Il telefono di Marco", "Marco’s phone"),
  wait: t("Marco non ci pensa.", "Marco isn’t thinking about it."),
  message: t(
    "Ciao Marco, la revisione della tua auto (Panda) scade a fine mese. Ti teniamo un posto giovedì alle\u00a09? Rispondi con un tocco.",
    "Hi Marco, the inspection for your car (Panda) runs out at the end of the month. Shall we keep a slot for you on Thursday at 9\u00a0am? Just tap to answer.",
  ),
  yes: t("Sì, va bene", "Yes, that’s fine"),
  booked: t("Giovedì 9:00", "Thursday 9 am"),
  who: t("Marco, Panda, revisione", "Marco, Panda, inspection"),
  done: t("Un lavoro che stavi per perdere.", "A job you were about to lose."),
  again: t("Ricomincia", "Start again"),
  note: t("Esempio. Il messaggio arriva solo a chi ti ha detto sì.", "Example. The message only goes to customers who said yes."),
};

/* The first screen: the visitor picks their trade. Three ideas for Sina to choose from (Dec 31, 2026); two of them go. */

export const hubPath = t("/it/fatto/per-chi", "/fatto/who-for");
export const hub = {
  title: t("Fatto! per la tua attività", "Fatto! for your kind of business"),
  description: t(
    "Bar, dentisti, officine, palestre e hotel: scegli la tua attività e guarda cosa faccio per te.",
    "Bars, dentists, garages, gyms and hotels: choose your trade and see what I do for you.",
  ),
  bars: { path: t("/it/fatto", "/fatto"), short: t("Bar e ristoranti", "Bars and restaurants") },
  /** A. A street with five doors. */
  street: {
    h1: t("Dove lavori?", "Where do you work?"),
    lede: t("Tocca la tua porta.", "Tap your door."),
    enter: t("Entra", "Come in"),
    signs: {
      bar: [t("Bar", "Bar"), t("e ristoranti", "and restaurants")],
      dentist: [t("Dentista", "Dentist"), t("e cliniche", "and clinics")],
      garage: [t("Officina", "Garage"), t("e gommisti", "and tyre shops")],
      gym: [t("Palestra", "Gym"), t("e studi", "and studios")],
      hotel: [t("Hotel", "Hotel"), t("B&B e ostelli", "B&Bs and hostels")],
    },
  },
  /** B. One sentence that fills the screen. */
  sentence: {
    label: t("Scegli la tua frase", "Choose your sentence"),
    have: t("Ho", "I run"),
    go: t("Fammi vedere", "Show me"),
    rows: {
      bar: [t("un bar", "a bar"), t("e voglio più clienti.", "and I want more customers.")],
      dentist: [t("uno studio dentistico", "a dental practice"), t("e non voglio più poltrone vuote.", "and I’m done with empty chairs.")],
      garage: [t("un’officina", "a garage"), t("e voglio che i clienti tornino.", "and I want customers to come back.")],
      gym: [t("una palestra", "a gym"), t("e voglio che gli iscritti restino.", "and I want members to stay.")],
      hotel: [t("un hotel", "a hotel"), t("e voglio meno commissioni.", "and I want to pay less commission.")],
    },
  },
  /**
   * C. What a year costs each trade. Every number is an example worked out in the note:
   * - bar: delivery sites take about 30% (Deliveroo 30%, Glovo 25 to 30%: in3giorni.com; "up to 30%", Linkiesta, Oct 2020)
   * - the others: the same sums as on their own pages (emptyChairs, carYear, whoStays, yearBill)
   */
  race: {
    h1: t("Quanto se ne va in un anno?", "How much slips away in a year?"),
    lede: t("Tocca il tuo.", "Tap yours."),
    months: [
      t("Gennaio", "January"), t("Febbraio", "February"), t("Marzo", "March"), t("Aprile", "April"), t("Maggio", "May"), t("Giugno", "June"),
      t("Luglio", "July"), t("Agosto", "August"), t("Settembre", "September"), t("Ottobre", "October"), t("Novembre", "November"), t("Dicembre", "December"),
    ],
    names: { bar: t("Bar e ristoranti", "Bars and restaurants"), dentist: t("Dentisti", "Dentists"), garage: t("Officine", "Garages"), gym: t("Palestre", "Gyms"), hotel: t("Hotel e B&B", "Hotels and B&Bs") },
    lost: {
      bar: { euro: 18000, to: t("a Glovo, Deliveroo e Just Eat", "to Glovo, Deliveroo and Just Eat") },
      dentist: { euro: 17600, to: t("in poltrone rimaste vuote", "in chairs left empty") },
      garage: { euro: 16000, to: t("in clienti che non tornano", "in customers who don’t come back") },
      gym: { euro: 24800, to: t("in iscritti che smettono", "in members who quit") },
      hotel: { euro: 24700, to: t("a Booking.com, Expedia e Airbnb", "to Booking.com, Expedia and Airbnb") },
    },
    note: t(
      "Esempi, non promesse. Bar: 200 consegne al mese da €25, commissione 30%. Dentista: 10 appuntamenti al giorno da €80, 220 giorni, uno su dieci saltato. Officina: 20 clienti persi da €800 l’anno. Palestra: 100 nuovi iscritti a €45 al mese, 46 smettono. Hotel: 110 notti al mese dai portali a €120. Fatto! non è legato a questi siti.",
      "Examples, not promises. Bar: 200 deliveries a month at €25, 30% commission. Dentist: 10 appointments a day at €80, 220 days, one in ten missed. Garage: 20 lost customers worth €800 a year. Gym: 100 new members at €45 a month, 46 quit. Hotel: 110 nights a month from booking sites at €120. Fatto! isn’t connected to these sites.",
    ),
  },
};
