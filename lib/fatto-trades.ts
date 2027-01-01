/**
 * Fatto! for one kind of business at a time: dentists, garages, gyms, hotels.
 * Every page has the same sections (components/fatto/trade/TradePage.tsx); the words, colours, prices and
 * one graphic of its own come from here. Each text is written once in both languages with `t(italian, english)`.
 *
 * DRAFT: Sina approved the colours (Dec 31, 2026) and wants changes before anything goes public (Jan 1, 2027).
 * While `tradeDraft` is true the pages carry a notice, stay out of search engines and are linked from nowhere.
 *
 * THE OFFER (Sina, Jan 1, 2027: "stick to the bar and restaurants first … provide similar things for the other ones
 * … unless there is a clear thing that we can do"). Everybody gets the same three steps as a bar, under the same
 * names; only the words change. Nothing the owner has to keep up to date by hand, no cameras, no messages to send.
 * Something of its own only where the need is clear: the date of the next inspection or check-up, which customers
 * save in the calendar of their own phone. Parts with `to` can be tried on the example websites (venue-kit).
 * Sina, Dec 31: a page opens with what the problem costs in a year, readable in one glance, never as a percentage.
 *
 * Rules for the words: "tu", never "Lei"; no first-place, "guaranteed" or "most popular"; no rewards for reviews;
 * for dentists only information, never offers or promises (L. 145/2018, art. 1, c. 525).
 */

import type { IconName } from "@/components/fatto/trade/icons";
import { fatto, fattoIt, fattoPackages, type FattoLang } from "./fatto";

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

/** What the owner writes, and what the robot reads back before it changes anything. Both work (venue-kit, docs/trade-sites.md). */
interface Ask { say: Text; confirm: Text }

interface Item { icon: IconName; name: Text; detail: Text; to?: Text }
/** to: where the visitor can try it, on the example website. */
interface Pack { name: Text; when: Text; items: Item[] }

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
  /** When somebody looks for this business on the map. */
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
  /** One message that changes the website: the sign goes from `before` to `after`, and the second message brings it back. */
  chat: { label: Text; before: Text; after: Text; asks: [Ask, Ask] };
  week: { name: Text; hours: Text; services: Text[]; button: Text };
  packs: Pack[];
  packsNote: Text;
  first: Text;
  form: { subject: Text; intro: Text; placeholder: Text };
  faqs: { question: Text; answer: Text }[];
}

/** A bigger website than a bar's (a page for every room, class, job or treatment) costs this much more, once. */
const BIGGER_SITE = 290;
/**
 * Prices in euros: a bar's, plus the bigger website. The months cost the same as for a bar.
 * Proposed to Sina on Jan 1, 2027. The list of Dec 31 (€590, €1,490, €2,900 and €149, €490, €990 a month) was for work
 * that is no longer in the packages.
 */
export const tradePrices = fattoPackages.map((p) => ({ setup: p.setup + BIGGER_SITE, monthly: p.monthly }));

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
      "Orari, ferie, prezzi: scrivi un messaggio e il sito cambia. Tocca SÌ.",
      "Hours, holidays, prices: send a message and your website changes. Tap YES.",
    ),
    yes: t("SÌ", "YES"),
    /** After the "Fatto!" that answers the YES. */
    done: t("", "That’s “done” in Italian."),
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
    choose: t("Prova la demo gratis", "Start with a free demo"),
    /** What the months pay for, and what is not in the price: the same words as for a bar. */
    care: t(fattoIt.pricing.care, fatto.pricing.care),
    extras: t(fattoIt.pricing.extras, fatto.pricing.extras),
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
  formTitle: t("Mandami il nome.\nIl peso lo alzo io.", "Send me the name.\nI’ll do the lifting."),
  formLede: t(
    "Entro 48 ore provi la demo gratis, poi decidi tu.",
    "Try your free demo within 48 hours, then you decide.",
  ),
  formName: t("Nome e città", "Name and town"),
  formButton: t("Demo gratis su WhatsApp", "Free demo on WhatsApp"),
  formNote: t(
    "Puoi aggiungere una foto prima di premere Invia oppure mandarla dopo.",
    "You can add a photo before pressing Send, or send it later.",
  ),
  faq: t("Domande che mi fanno", "Questions I get"),
  by: t("Fatto! è di Sina Dehesh", "Fatto! is by Sina Dehesh"),
  hub: t("Tutte le attività", "All trades"),
};

/** Words that are the same for a bar, from the bar's own page. */
const bar = (step: 0 | 1 | 2, what: "name" | "chooseIf") => t(fattoIt.pricing.packages[step][what], fatto.pricing.packages[step][what]);
const GOOGLE: Item = {
  icon: "pin",
  name: t("Google Maps", "Google Maps"),
  detail: t("La tua scheda corretta, completa e seguita", "Your listing corrected, complete and looked after"),
};
const REVIEWS: Item = {
  icon: "card",
  name: t("3 card per le recensioni", "3 review cards"),
  detail: t("Un tocco con il telefono, lo stesso invito per tutti", "One tap with the phone, the same invitation for everyone"),
};
const MESSAGE = (detail: Text): Item => ({ icon: "chat", name: t("Aggiornamenti via WhatsApp", "WhatsApp updates"), detail });
/**
 * The example websites' pages where one part can be tried (venue-kit, tools/demo.mjs): conto the monthly count,
 * tessera the card of a gym or a hotel, promemoria the date that customers save in their calendar. They send nothing.
 */
const TRY = (site: string, part: "conto" | "tessera" | "promemoria") => t(`/esempi/${site}/${part}/`, `/esempi/${site}/en/${part}/`);
const COUNT = (site: string): Item => ({
  icon: "chart",
  name: t("Il conto ogni mese", "The monthly count"),
  detail: t("Quante richieste sono arrivate dal sito", "How many requests came from the website"),
  to: TRY(site, "conto"),
});
const DAILY: Item[] = [
  { icon: "post", name: t("Un post ogni giorno", "A post every day"), detail: t("Su Instagram, TikTok e Facebook", "On Instagram, TikTok and Facebook") },
  { icon: "check", name: t("Tutto automatico", "All automatic"), detail: t("I post vengono creati e pubblicati per te", "The posts are made and published for you") },
];
/** The bar's three steps: they find you, they come back, they see you every day. */
const steps = (found: Item[], backWhen: Text, back: Item[], daily = DAILY): Pack[] => [
  { name: bar(0, "name"), when: bar(0, "chooseIf"), items: found },
  { name: bar(1, "name"), when: backWhen, items: back },
  { name: bar(2, "name"), when: bar(2, "chooseIf"), items: daily },
];
const NO_UPKEEP = (answer: Text) => ({ question: t("Devo tenere aggiornato qualcosa?", "Do I have to keep anything up to date?"), answer });
const WHY_MORE = (reason: Text) => ({
  question: t("Perché costa più che per un bar?", "Why does it cost more than for a bar?"),
  answer: t(
    `Sono €${BIGGER_SITE} in più, una volta sola, perché il sito è più grande: ${reason.it}. Al mese paghi quanto un bar.`,
    `It’s €${BIGGER_SITE} more, once, because the website is bigger: ${reason.en}. Each month you pay the same as a bar.`,
  ),
});
const TODAY = t("Oggi", "Today");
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
  hero: {
    title: [t("Dieci controlli.", "Ten check-ups."), t("Quattro saltati.", "Four skipped.")],
    lede: t(
      "Chi non torna si fa vivo solo quando ha male. Io faccio due cose: ti faccio trovare da chi cerca un dentista, e metto il prossimo controllo nel telefono dei tuoi pazienti.",
      "People who don’t come back only call when it hurts. I do two things: help people who need a dentist find you, and put the next check-up on your patients’ phones.",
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
          { icon: "sign", label: TODAY, value: t("orari non indicati", "no hours listed") },
          { icon: "tooth", label: t("Urgenze", "Emergencies"), value: NOBODY },
          { icon: "parking", label: t("Parcheggio", "Parking"), value: NOBODY },
        ],
        ...CALL,
        out: [t("Squilla a vuoto.", "No answer."), t("Oggi è chiuso, ma non c’era scritto.", "They’re closed today, but it didn’t say so.")],
      },
      {
        rows: [
          { icon: "sign", label: TODAY, value: t("orari del 2023", "hours from 2023") },
          { icon: "globe", label: t("Sito", "Website"), value: t("non si apre", "won’t open") },
          { icon: "phone", label: t("Telefono", "Phone"), value: t("un vecchio numero", "an old number") },
        ],
        ...CALL,
        out: [t("Numero inesistente.", "Number not in use."), t("Lo studio lo ha cambiato l’anno scorso.", "The practice changed it last year.")],
      },
      {
        rows: [
          { icon: "sign", label: TODAY, value: t("aperto fino alle 19", "open until 7 pm"), ok: true },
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
    title: t("Passano sei mesi.\nGiulia torna.", "Six months go by.\nGiulia comes back."),
    lede: t(
      "Prima di uscire inquadra il cartello in reception e sceglie quando tornare. Poi ci pensa il telefono. Prova: quando torna Giulia?",
      "Before leaving, patients scan the sign at the desk and choose when to come back. Their phone does the rest. Try it: when will Giulia be back?",
    ),
  },
  play: {
    title: t("Fai il paziente\nper un minuto.", "Be the patient\nfor a minute."),
    lede: t("Lo studio è inventato, il sito funziona davvero. Toccalo.", "The practice is made up, the website really works. Tap it."),
    alt: t("Il sito d’esempio di uno studio dentistico, sul telefono", "An example dental website on a phone"),
    picks: [
      { icon: "calendar", name: t("Chiedi un appuntamento", "Ask for an appointment"), to: t("/esempi/dentista/", "/esempi/dentista/en/") },
      { icon: "tooth", name: t("Leggi come si fa un impianto", "Read how an implant is done"), to: t("/esempi/dentista/cure/impianto/", "/esempi/dentista/en/treatments/implant/") },
      { icon: "bell", name: t("Salva il prossimo controllo", "Save your next check-up"), to: TRY("dentista", "promemoria") },
    ],
  },
  chat: {
    label: t("Sabato", "Saturday"),
    before: t("Aperto", "Open"),
    after: t("Chiuso", "Closed"),
    asks: [
      { say: t("Sabato siamo chiusi", "We’re closed on Saturday"), confirm: t("Questo sabato: chiuso. Lo scrivo sul sito?", "This Saturday: closed. Shall I put it on your website?") },
      { say: t("Sabato siamo aperti", "We’re open on Saturday after all"), confirm: t("Questo sabato: aperto dalle 9 alle 13. Lo scrivo sul sito?", "This Saturday: open 9 am to 1 pm. Shall I put it on your website?") },
    ],
  },
  week: {
    name: t("Il tuo studio", "Your practice"),
    hours: t("Oggi aperto fino alle 19", "Open today until 7 pm"),
    services: [t("Igiene", "Hygiene"), t("Urgenze", "Emergencies"), t("Bambini", "Children")],
    button: t("Chiama lo studio", "Call the practice"),
  },
  packs: steps(
    [
      GOOGLE,
      { icon: "globe", name: t("Sito web", "Website"), detail: t("In italiano e in inglese, con orari, persone e come arrivare", "In Italian and English, with hours, people and directions") },
      { icon: "page", name: t("Una pagina per ogni cura", "A page for every treatment"), detail: t("In parole semplici, approvata da te", "In plain words, approved by you") },
      { icon: "calendar", name: t("Richieste di appuntamento", "Appointment requests"), detail: t("Nome, giorno e ora, su WhatsApp. Nessun dato sulla salute", "Name, day and time, on WhatsApp. No health details") },
      MESSAGE(t("Scrivi “ferie dal 9 al 20 agosto” e il sito cambia", "Write “closed 9 to 20 August” and your website changes")),
      REVIEWS,
    ],
    t("Per non lasciare al caso il prossimo controllo.", "So the next check-up isn’t left to chance."),
    [
      { icon: "bell", name: t("Il prossimo controllo nel loro telefono", "The next check-up on their phone"), detail: t("Tra sei mesi o un anno, nel calendario del paziente, con il tuo nome", "In six months or a year, in the patient’s calendar, with your name"), to: TRY("dentista", "promemoria") },
      { icon: "scan", name: t("Tu non scrivi niente", "Nothing for you to write"), detail: t("Il paziente inquadra il cartello in reception. Allo studio non arriva nessun dato", "Patients scan the sign at the desk. No data reaches the practice") },
      COUNT("dentista"),
    ],
    [
      { icon: "post", name: t("Un post ogni giorno", "A post every day"), detail: t("Consigli e persone dello studio, mai offerte. Su Instagram, TikTok e Facebook", "Tips and the people of the practice, never offers. On Instagram, TikTok and Facebook") },
      { icon: "check", name: t("Li vedi prima tu", "You see them first"), detail: t("Tutti quelli del mese insieme. Dici sì e li pubblico io", "The whole month’s posts together. You say yes and I publish them") },
    ],
  ),
  packsNote: t(
    "Solo informazioni, come chiede la legge per gli studi sanitari: niente sconti, premi o promesse.",
    "Information only, as Italian law requires for health practices: no discounts, rewards or promises.",
  ),
  first: t("Il primo studio dentistico puoi essere tu.", "You could be the first dental practice."),
  form: {
    subject: t("Fatto! | Demo per studio dentistico", "Fatto! | Dental practice demo"),
    intro: t("Ciao Sina, vorrei una demo gratuita di Fatto! per il mio studio dentistico.", "Hi Sina, I’d like a free Fatto! demo for my dental practice."),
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
      answer: t(
        "No. Partono solo nome, giorno e ora. E la data del prossimo controllo resta nel telefono del paziente: allo studio non arriva niente.",
        "No. It only sends a name, a day and a time. And the date of the next check-up stays on the patient’s own phone: nothing reaches the practice.",
      ),
    },
    NO_UPKEEP(t(
      "No. Scrivi solo quando cambia qualcosa davvero: un orario, le ferie. Le date dei controlli stanno nel telefono dei pazienti, e i post li preparo io.",
      "No. You only write when something really changes: your hours or your holidays. The check-up dates live on your patients’ phones, and I prepare the posts.",
    )),
    {
      question: t("Mi garantisci più pazienti?", "Do you guarantee more patients?"),
      answer: t(
        "No, nessuno può farlo onestamente. Posso farti trovare con le informazioni giuste e rendere facile contattarti.",
        "No, nobody can do that honestly. I can help people find the right information and make it easy to reach you.",
      ),
    },
    WHY_MORE(t("una pagina per ogni cura, con testi da approvare", "a page for every treatment, with texts you approve")),
  ],
};

const garage: Trade = {
  id: "garage",
  icon: "wrench",
  theme: "#6ea5e0",
  path: t("/it/fatto/officine", "/fatto/garages"),
  short: t("Officine", "Garages"),
  kicker: t("Per officine e gommisti", "For garages and tyre shops"),
  title: t("Fatto! per officine: sito, Google Maps e scadenze", "Fatto! for garages: website, Google Maps and due dates"),
  description: t(
    "Sito, scheda Google curata e la data della revisione nel telefono dei tuoi clienti. Per officine e gommisti. Demo gratuita.",
    "A website, a well-kept Google listing and the inspection date on your customers’ phones. For garages and tyre shops in Italy. Free demo.",
  ),
  hero: {
    title: [t("Un’auto spende €800 l’anno.", "A car spends €800 a year."), t("Da te?", "With you?")],
    lede: t(
      "Se nessuno gli ricorda la scadenza, il cliente va dove capita. Io faccio due cose: ti faccio trovare da chi ha un problema adesso, e metto la scadenza nel telefono dei tuoi clienti, con il tuo nome accanto.",
      "If nothing reminds them, customers go wherever is handy. I do two things: help drivers with a problem find you, and put the due date on your customers’ phones, with your name next to it.",
    ),
  },
  map: {
    title: t("Si accende una spia.\nA chi telefoni?", "A warning light.\nWho do you call?"),
    lede: t(
      "Chi ha un problema con l’auto vuole sapere se sei aperto, se lavori sulla sua marca e quanto spende. Faccio in modo che lo trovi subito, sul tuo sito e su Google.",
      "Drivers with a problem want to know if you’re open, if you work on their make and what it will cost. I make sure they find out at once, on your website and on Google.",
    ),
    query: t("officina aperta adesso", "garage open now"),
    prompt: t("Hai la spia accesa. Tocca un’officina.", "Your warning light is on. Tap a garage."),
    names: [t("Officina 1", "Garage 1"), t("Officina 2", "Garage 2"), t("La tua officina", "Your garage")],
    places: [
      {
        rows: [
          { icon: "sign", label: TODAY, value: t("orari non indicati", "no hours listed") },
          { icon: "wrench", label: t("Marche", "Makes"), value: NOBODY },
          { icon: "camera", label: t("Preventivo", "Quote"), value: NOBODY },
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
          { icon: "sign", label: TODAY, value: t("aperta fino alle 18:30", "open until 6:30 pm"), ok: true },
          { icon: "wrench", label: t("Marche", "Makes"), value: t("tutte, anche ibride", "all, hybrids too"), ok: true },
          { icon: "camera", label: t("Preventivo", "Quote"), value: t("con una foto", "from a photo"), ok: true },
        ],
        ...CALL,
        out: [t("“Passa pure adesso.”", "“Come over now.”"), t("Sapevi già che lavorano sulla tua marca.", "You already knew they work on your make.")],
      },
    ],
    verdict: t("Hai scelto come sceglie chi guida.", "You just chose the way drivers do."),
  },
  scene: {
    title: t("Il cliente se ne dimentica.\nIl suo telefono no.", "Your customer forgets.\nTheir phone doesn’t."),
    lede: t(
      "Quando ritira l’auto inquadra il cartello al banco, e la data della revisione va nel suo calendario. Fai passare i mesi.",
      "When customers pick up the car, they scan the sign at your counter and the inspection date goes into their calendar. Let the months go by.",
    ),
  },
  play: {
    title: t("Fai il cliente\nper un minuto.", "Be the customer\nfor a minute."),
    lede: t("L’officina è inventata, il sito funziona davvero. Toccalo.", "The garage is made up, the website really works. Tap it."),
    alt: t("Il sito d’esempio di un’officina, sul telefono", "An example garage website on a phone"),
    picks: [
      { icon: "camera", name: t("Manda la foto di un guasto", "Send a photo of a fault"), to: t("/esempi/officina/", "/esempi/officina/en/") },
      { icon: "wrench", name: t("Prenota i freni", "Book the brakes"), to: t("/esempi/officina/lavori/freni/", "/esempi/officina/en/jobs/brakes/") },
      { icon: "bell", name: t("Salva la data della revisione", "Save your inspection date"), to: TRY("officina", "promemoria") },
    ],
  },
  chat: {
    label: t("Sabato", "Saturday"),
    before: t("Chiuso", "Closed"),
    after: t("Aperto", "Open"),
    asks: [
      { say: t("Sabato siamo aperti", "We’re open this Saturday"), confirm: t("Questo sabato: aperto dalle 9 alle 13. Lo scrivo sul sito?", "This Saturday: open 9 am to 1 pm. Shall I put it on your website?") },
      { say: t("Sabato restiamo chiusi", "We’re staying closed on Saturday"), confirm: t("Questo sabato: chiuso. Lo scrivo sul sito?", "This Saturday: closed. Shall I put it on your website?") },
    ],
  },
  week: {
    name: t("La tua officina", "Your garage"),
    hours: t("Oggi aperta fino alle 18:30", "Open today until 6:30 pm"),
    services: [t("Tagliandi", "Servicing"), t("Gomme", "Tyres"), t("Revisioni", "Inspections")],
    button: t("Chiama l’officina", "Call the garage"),
  },
  packs: steps(
    [
      GOOGLE,
      { icon: "globe", name: t("Sito web", "Website"), detail: t("In italiano e in inglese, con orari, marche e prezzi di partenza", "In Italian and English, with hours, makes and starting prices") },
      { icon: "page", name: t("Una pagina per ogni lavoro", "A page for every job"), detail: t("Tagliando, gomme, freni, revisione: cosa fai e da quanto", "Servicing, tyres, brakes, inspections: what you do and from how much") },
      { icon: "camera", name: t("Preventivo con una foto", "A quote from a photo"), detail: t("Il cliente manda modello, problema e foto su WhatsApp", "Customers send the model, the problem and a photo on WhatsApp") },
      MESSAGE(t("Scrivi “cambio gomme 40” e il prezzo cambia sul sito", "Write “tyre change 40” and the price changes on your website")),
      REVIEWS,
    ],
    t("Perché alla prossima scadenza vengano da te.", "So that the next due date brings them to you."),
    [
      { icon: "bell", name: t("La scadenza nel loro telefono", "The due date on their phone"), detail: t("Revisione, tagliando o gomme: nel calendario del cliente, con il tuo nome", "Inspection, service or tyres: in the customer’s calendar, with your name"), to: TRY("officina", "promemoria") },
      { icon: "scan", name: t("Tu non scrivi niente", "Nothing for you to write"), detail: t("Il cliente inquadra il cartello al banco e sceglie la data", "Customers scan the sign at your counter and choose the date") },
      COUNT("officina"),
    ],
  ),
  packsNote: t(
    "La data la salva il cliente nel suo telefono: nessuna lista da tenere e nessun messaggio da pagare.",
    "Customers save the date on their own phone: no list to keep and no messages to pay for.",
  ),
  first: t("La prima officina puoi essere tu.", "You could be the first garage."),
  form: {
    subject: t("Fatto! | Demo per officina", "Fatto! | Garage demo"),
    intro: t("Ciao Sina, vorrei una demo gratuita di Fatto! per la mia officina.", "Hi Sina, I’d like a free Fatto! demo for my garage."),
    placeholder: t("Es. Autofficina Rossi, Torino", "E.g. Autofficina Rossi, Torino"),
  },
  faqs: [
    {
      question: t("Devo scrivere i prezzi?", "Do I have to show prices?"),
      answer: t("No, decidi tu. Un prezzo di partenza aiuta chi confronta, e lo cambi con un messaggio.", "No, it’s up to you. A starting price helps people who compare, and you change it with a message."),
    },
    {
      question: t("Chi scrive le date delle revisioni?", "Who writes down the due dates?"),
      answer: t(
        "Nessuno di voi. Il cliente inquadra il cartello al banco, sceglie la data e la salva nel suo calendario. Quel giorno il suo telefono gli mostra il tuo nome e il tuo numero.",
        "None of you. Customers scan the sign at your counter, choose the date and save it in their own calendar. On that day their phone shows them your name and your number.",
      ),
    },
    NO_UPKEEP(t(
      "No. Scrivi solo quando cambia qualcosa davvero: un prezzo, un orario, le ferie. Le scadenze stanno nel telefono dei clienti, e i post li preparo io.",
      "No. You only write when something really changes: a price, your hours or your holidays. The due dates live on your customers’ phones, and I prepare the posts.",
    )),
    {
      question: t("Mi garantisci più lavoro?", "Do you guarantee more work?"),
      answer: t(
        "No, nessuno può farlo onestamente. Posso farti trovare con le informazioni giuste e rendere facile contattarti.",
        "No, nobody can do that honestly. I can help people find the right information and make it easy to reach you.",
      ),
    },
    WHY_MORE(t("una pagina per ogni lavoro e i preventivi con la foto", "a page for every job and quotes from a photo")),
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
    "Prove prenotate con un tocco, corsi e prezzi chiari e una tessera che si riempie a ogni ingresso. Per palestre e studi. Demo gratuita.",
    "Trials booked in one tap, clear classes and prices, and a card that fills up with every visit. For gyms and studios in Italy. Free demo.",
  ),
  hero: {
    title: [t("Gennaio riempie.", "January fills your gym."), t("Marzo svuota.", "March empties it.")],
    lede: t(
      "Prima smettono di venire, poi disdicono. Io faccio due cose: ti faccio trovare da chi vuole iniziare, e do a chi è già iscritto un motivo per tornare: ogni ingresso conta.",
      "First they stop coming, then they cancel. I do two things: help people who want to start find you, and give your members a reason to come back: every visit counts.",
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
          { icon: "sign", label: TODAY, value: t("orari non indicati", "no hours listed") },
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
    title: t("Un ingresso, un disco.\nBilanciere pieno, premio.", "One visit, one plate.\nFull bar, reward."),
    lede: t(
      "Inquadrano il cartello all’ingresso con il loro telefono e la tessera si riempie da sola. Provaci: a Giulia mancano tre ingressi.",
      "Members scan the sign at the door with their own phone, and the card fills itself. Try it: Giulia has three visits to go.",
    ),
  },
  play: {
    title: t("Fai il nuovo iscritto\nper un minuto.", "Be the new member\nfor a minute."),
    lede: t("La palestra è inventata, il sito funziona davvero. Toccalo.", "The gym is made up, the website really works. Tap it."),
    alt: t("Il sito d’esempio di una palestra, sul telefono", "An example gym website on a phone"),
    picks: [
      { icon: "calendar", name: t("Prova una lezione", "Try a class"), to: t("/esempi/palestra/", "/esempi/palestra/en/") },
      { icon: "dumbbell", name: t("Guarda la boxe", "Look at boxing"), to: t("/esempi/palestra/corsi/boxe/", "/esempi/palestra/en/classes/boxing/") },
      { icon: "euro", name: t("Guarda i prezzi", "See the prices"), to: t("/esempi/palestra/#prices", "/esempi/palestra/en/#prices") },
    ],
  },
  chat: {
    label: t("Martedì, 18:00", "Tuesday, 6 pm"),
    before: t("Nessun corso", "No class"),
    after: t("Pilates", "Pilates"),
    asks: [
      { say: t("Aggiungi pilates il martedì alle 18", "Add Pilates on Tuesdays at 6 pm"), confirm: t("Pilates, ogni martedì alle 18. Lo scrivo sul sito?", "Pilates, every Tuesday at 6 pm. Shall I put it on your website?") },
      { say: t("Togli pilates dal martedì", "Take Pilates off Tuesdays"), confirm: t("Il martedì niente più pilates. Lo scrivo sul sito?", "No more Pilates on Tuesdays. Shall I put it on your website?") },
    ],
  },
  week: {
    name: t("La tua palestra", "Your gym"),
    hours: t("Oggi aperta fino alle 22", "Open today until 10 pm"),
    services: [t("Funzionale", "Functional"), t("Yoga", "Yoga"), t("Spinning", "Spinning")],
    button: t("Prenota una prova", "Book a trial"),
  },
  packs: steps(
    [
      GOOGLE,
      { icon: "globe", name: t("Sito web", "Website"), detail: t("In italiano e in inglese, con prezzi, istruttori e foto vere", "In Italian and English, with prices, trainers and real photos") },
      { icon: "calendar", name: t("Una pagina per ogni corso", "A page for every class"), detail: t("E l’orario della settimana, sempre in vista", "And the week’s timetable, always in sight") },
      { icon: "ticket", name: t("Prova con un tocco", "Trial in one tap"), detail: t("Corso e giorno già scritti, su WhatsApp", "Class and day already filled in, on WhatsApp") },
      MESSAGE(t("Scrivi “pilates anche il martedì alle 18” e l’orario cambia", "Write “Pilates on Tuesdays at 6 too” and the timetable changes")),
      REVIEWS,
    ],
    t("Per dare a chi è iscritto un motivo per venire ancora.", "To give your members a reason to keep coming."),
    [
      { icon: "mobile", name: t("La tessera nel loro telefono", "The card on their phone"), detail: t("Ogni ingresso conta. Alla fine c’è un premio scelto da te, per esempio una settimana in più", "Every visit counts. At the end there’s a reward you choose, such as an extra week"), to: TRY("palestra", "tessera") },
      { icon: "scan", name: t("Si riempie da sola", "It fills itself"), detail: t("Inquadrano il cartello all’ingresso, senza scaricare app", "They scan the sign at the door, with no app to download") },
      COUNT("palestra"),
    ],
  ),
  packsNote: t("La tessera la riempiono loro, un ingresso alla volta. Il premio lo scegli tu.", "Members fill the card themselves, one visit at a time. You choose the reward."),
  first: t("La prima palestra puoi essere tu.", "You could be the first gym."),
  form: {
    subject: t("Fatto! | Demo per palestra", "Fatto! | Gym demo"),
    intro: t("Ciao Sina, vorrei una demo gratuita di Fatto! per la mia palestra.", "Hi Sina, I’d like a free Fatto! demo for my gym."),
    placeholder: t("Es. Studio Pilates Po, Torino", "E.g. Studio Pilates Po, Torino"),
  },
  faqs: [
    {
      question: t("Uso già un gestionale. Va bene lo stesso?", "I already use booking software. Does it still work?"),
      answer: t("Sì. Il pulsante del sito può aprire quello che usi già per prenotare i corsi.", "Yes. The button on the website can open whatever you already use for class bookings."),
    },
    {
      question: t("Chi segna gli ingressi?", "Who counts the visits?"),
      answer: t(
        "Il telefono di chi si allena. Inquadrano il cartello all’ingresso, e conta un ingresso al giorno. Quando la tessera è piena la mostrano in reception.",
        "Their own phone. Members scan the sign at the door, and one visit a day counts. When the card is full, they show it at the desk.",
      ),
    },
    NO_UPKEEP(t(
      "No. Scrivi solo quando cambia qualcosa davvero: un corso, un prezzo, le ferie. La tessera si riempie da sola, e i post li preparo io.",
      "No. You only write when something really changes: a class, a price or your holidays. The card fills itself, and I prepare the posts.",
    )),
    {
      question: t("Mi garantisci i corsi pieni?", "Do you guarantee full classes?"),
      answer: t(
        "No, nessuno può farlo onestamente. Posso farti trovare con le informazioni giuste e rendere facile prenotare una prova.",
        "No, nobody can do that honestly. I can help people find the right information and make it easy to book a trial.",
      ),
    },
    WHY_MORE(t("una pagina per ogni corso e l’orario della settimana", "a page for every class and the week’s timetable")),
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
    label: t("Marzo", "March"),
    before: t("Chiuso", "Closed"),
    after: t("Aperto", "Open"),
    asks: [
      { say: t("Riapriamo il 1° marzo", "We reopen on 1 March"), confirm: t("Dal 1° marzo: aperto. Lo scrivo sul sito?", "Open from 1 March. Shall I put it on your website?") },
      { say: t("Anzi, chiusi fino al 31 marzo", "Actually, closed until 31 March"), confirm: t("Fino al 31 marzo: chiuso. Lo scrivo sul sito?", "Closed until 31 March. Shall I put it on your website?") },
    ],
  },
  week: {
    name: t("Il tuo B&B", "Your B&B"),
    hours: t("Check-in dalle 15 alle 22", "Check-in 3 pm to 10 pm"),
    services: [t("Colazione", "Breakfast"), t("In centro", "Central"), t("Wi-Fi", "Wi-Fi")],
    button: t("Chiedi una camera", "Ask for a room"),
  },
  packs: steps(
    [
      GOOGLE,
      { icon: "globe", name: t("Sito in 4 lingue", "Website in 4 languages"), detail: t("Italiano, inglese, francese e tedesco", "Italian, English, French and German") },
      { icon: "bed", name: t("Una pagina per ogni camera", "A page for every room"), detail: t("Foto, servizi, prezzo di partenza e il tuo CIN", "Photos, services, starting price and your CIN code") },
      { icon: "calendar", name: t("Richieste di prenotazione", "Booking requests"), detail: t("Camera e date già scritte, su WhatsApp o via email. Senza commissioni", "Room and dates already filled in, on WhatsApp or by email. No commission") },
      MESSAGE(t("Scrivi “doppia 99” e il prezzo cambia sul sito", "Write “double 99” and the price changes on your website")),
      REVIEWS,
    ],
    t("Per far prenotare da te chi ha già dormito da te.", "To get past guests to book with you directly."),
    [
      { icon: "mobile", name: t("La tessera nel loro telefono", "The card on their phone"), detail: t("Un vantaggio scelto da te, per esempio €10 in meno a notte, per chi torna e prenota da te", "A perk you choose, such as €10 off a night, for guests who come back and book with you"), to: TRY("hotel", "tessera") },
      { icon: "scan", name: t("Si fa da sola", "It makes itself"), detail: t("L’ospite inquadra il cartello in reception, senza scaricare app", "Guests scan the sign at reception, with no app to download") },
      COUNT("hotel"),
    ],
  ),
  packsNote: t(
    "Le notti sono un calcolo con €120 a notte e il 15% di commissione, non una promessa.",
    "The nights are a sum based on €120 a night and a 15% commission, not a promise.",
  ),
  first: t("Il primo hotel puoi essere tu.", "You could be the first hotel."),
  form: {
    subject: t("Fatto! | Demo per hotel e B&B", "Fatto! | Hotel and B&B demo"),
    intro: t("Ciao Sina, vorrei una demo gratuita di Fatto! per la mia struttura.", "Hi Sina, I’d like a free Fatto! demo for my hotel or B&B."),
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
    NO_UPKEEP(t(
      "No. Scrivi solo quando cambia qualcosa davvero: un prezzo, una chiusura. Le notti libere le controlli tu quando rispondi a una richiesta, come fai oggi.",
      "No. You only write when something really changes: a price or a closure. You check which nights are free when you answer a request, as you do today.",
    )),
    {
      question: t("Mi garantisci più prenotazioni?", "Do you guarantee more bookings?"),
      answer: t(
        "No, nessuno può farlo onestamente. Posso farti trovare con le informazioni giuste e rendere facile scriverti.",
        "No, nobody can do that honestly. I can help people find the right information and make it easy to write to you.",
      ),
    },
    WHY_MORE(t("quattro lingue invece di due e una pagina per ogni camera", "four languages instead of two and a page for every room")),
  ],
};

export const trades: Record<TradeId, Trade> = { dentist, garage, gym, hotel };

/* The one graphic that only that trade has. */

/**
 * Dentists: on the way out the patient scans the sign at the desk and saves the next check-up in their own calendar.
 * Nothing reaches the practice, and nobody there writes anything. The names of the months come from the visitor's calendar.
 */
export const nextCheck = {
  today: t("Oggi", "Today"),
  now: t("Giulia ha finito.", "Giulia is done."),
  away: t("Giulia non ci pensa.", "Giulia isn’t thinking about it."),
  due: t("È il momento.", "It’s time."),
  back: t("Giulia è tornata.", "Giulia is back."),
  phone: t("Il telefono di Giulia", "Giulia’s phone"),
  ask: t("Quando torni?", "When will you be back?"),
  choices: [{ months: 6, name: t("Tra 6 mesi", "In 6 months") }, { months: 12, name: t("Tra un anno", "In a year") }],
  saved: t("Controllo", "Check-up"),
  place: t("Nel suo calendario", "In Giulia’s calendar"),
  bell: t("Calendario, adesso", "Calendar, now"),
  title: t("Prossimo controllo", "Next check-up"),
  from: t("Il tuo studio", "Your practice"),
  write: t("Scrivi allo studio", "Message the practice"),
  message: t("Ciao, vorrei prenotare il controllo.", "Hi, I’d like to book my check-up."),
  slot: t("Giovedì 15:00", "Thursday 3 pm"),
  done: t("Una poltrona piena. E tu non hai scritto niente.", "A full chair. And you didn’t write a thing."),
  again: t("Prova con l’altra data", "Try the other date"),
  note: t(
    "Esempio. La data la salva il paziente, nel suo telefono: allo studio non arriva nessun dato. Tornare dipende da lui.",
    "Example. Patients save the date themselves, on their own phone: no data reaches the practice. Coming back is up to them.",
  ),
};

/** What a direct night saves, in euros: the hotel packages say how many of them cover the price. */
export const nightSaved = 120 * 0.15;
export const nightCover = t("Si ripaga con {n} notti dirette al mese", "Pays for itself with {n} direct nights a month");

/* The tops of the four pages: the owner carries what the problem costs in a year (components/fatto/trade/Load.tsx). */

/** Written on the object itself, next to the number. */
export const aYear = t("L’ANNO", "A YEAR");

/**
 * Hotels: a year of commission, by name. Rates in percent, checked on Dec 31, 2026:
 * Booking.com 15 = its base rate in Italy (AGCM, case A558, par. 11: 18 for preferred partners and in Rome or Florence);
 * Expedia 18 = inside the 15 to 20 range TeamSystem gives for hotels in Italy; Airbnb 15.5 = its own help page, hotels;
 * Hostelworld 15 = its 2025 annual report. The nights are examples: Italian hotels sell 21% of their nights through
 * booking sites (HOTREC 2026), about 70% of those through Booking.com. The names are written, never shown as logos.
 */
export const yearBill = {
  kind: t("Che struttura hai?", "What do you run?"),
  toll: t("in commissioni ai portali", "in commission to booking sites"),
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
 * Gyms: 54.4% of 12.4 million memberships in 38 countries are still there after 12 months, so 46 out of 100 are gone
 * (Health & Fitness Association, 2026 Global Retention Report, in Health Club Management, Dec 2026).
 */
export const whoStays = {
  names: ["Marco", "Elena", "Luca", "Anna"],
  toll: t("in quote: 46 nuovi iscritti su 100 se ne vanno entro un anno.", "in fees: 46 out of 100 new members leave within a year."),
  knobs: { joined: t("Nuovi iscritti in un anno", "New members in a year"), fee: t("Quota al mese", "Monthly fee") },
  note: t(
    "Dati: Health & Fitness Association, 2026, 12,4 milioni di iscrizioni in 38 Paesi. La tua palestra può andare meglio o peggio: metti i tuoi numeri.",
    "Data: Health & Fitness Association, 2026, 12.4 million memberships in 38 countries. Your gym may do better or worse: put in your own numbers.",
  ),
};

/**
 * Dentists: ten people, and the four who had no check-up in the last year. "Il 60% degli italiani abbia fatto un
 * controllo nell'ultimo anno": OmniSalus, a survey by Key-Stone for DentalPro of 10,182 Italians over 20, from 2024 to
 * spring 2025. 200 is four in ten of a practice with 500 patients; €80 is an example.
 */
export const emptyChairs = {
  /** Made up. */
  names: ["Rossi", "Ferrero", "Greco", "Bruno", "Popescu", "Gallo", "Conti", "Hassan", "Costa", "Marino"],
  toll: t("in controlli saltati", "in skipped check-ups"),
  knobs: { missed: t("Pazienti che saltano il controllo", "Patients who skip their check-up"), worth: t("Valore di un controllo", "What a check-up is worth") },
  note: t(
    "Un esempio, non una promessa. In Italia quattro persone su dieci non hanno fatto un controllo nell’ultimo anno (OmniSalus, 2025, 10.182 intervistati): su 500 pazienti sono 200. Metti i tuoi numeri.",
    "An example, not a promise. In Italy four people in ten had no check-up in the last year (OmniSalus, 2025, 10,182 people asked): out of 500 patients, that’s 200. Put in your own numbers.",
  ),
};

/**
 * Garages: what leaves with the customers who don't come back, at €800 a year for each car.
 * 2025: €26.8 billion on servicing and repairs, €7.8 billion on tyres, 41.8 million cars (ACI yearbook 2026).
 * Rounded to hundreds: the totals also hold a small share for motorcycles.
 */
export const carYear = {
  names: ["Marco", "Elena", "Luca", "Sara"],
  more: t("e altri {n}", "and {n} more"),
  toll: t("in clienti che non tornano", "in customers who don’t come back"),
  knobs: { gone: t("Clienti che non tornano", "Customers who don’t come back"), each: t("Spesa di un’auto in un anno", "What a car spends in a year") },
  note: t(
    "Un esempio, non una promessa: muovi i numeri e metti i tuoi. €800 è la spesa media di un’auto in Italia, arrotondata (dati ACI, 2026).",
    "An example, not a promise: move the numbers and put in your own. €800 is what a car in Italy spends on average, rounded (ACI data, 2026).",
  ),
};

/**
 * Gyms: a card that fills up with every visit, as in the example gym (venue-kit, clients/esempio-palestra): 20 visits, then
 * an extra week. Why visits matter: two a week or more in the first 12 weeks, 21.9 months of membership (median); fewer
 * than 0.8, 11.4 (the same HFA report as above).
 */
export const visitCard = {
  of: t("di {n} ingressi", "of {n} visits"),
  phone: t("Il telefono di Giulia", "Giulia’s phone"),
  sign: t("Il cartello all’ingresso", "The sign at the door"),
  scan: t("Inquadra il cartello", "Scan the sign"),
  counted: t("Contato. Buon allenamento!", "Counted. Enjoy your workout!"),
  more: t("Ancora {n} ingressi e hai una settimana in più.", "{n} more visits and you get an extra week."),
  one: t("Ancora un ingresso e hai una settimana in più.", "One more visit and you get an extra week."),
  full: t("Ce l’hai fatta!", "You did it!"),
  gift: t("Una settimana in più di abbonamento.", "An extra week on your membership."),
  again: t("Ricomincia", "Start again"),
  note: t(
    "Chi all’inizio viene almeno due volte a settimana resta iscritto circa 22 mesi, chi viene meno di una volta 11 (Health & Fitness Association, 2026). La tessera è un esempio: il premio lo scegli tu.",
    "Members who start with two visits a week or more stay about 22 months, those who come less than once a week 11 (Health & Fitness Association, 2026). The card is an example: you choose the reward.",
  ),
};

/** Garages: two years on the road. The date is in the customer's own calendar, so when the inspection is due the phone says so. */
export const serviceRoad = {
  slider: t("Mesi dall’ultima revisione", "Months since the last inspection"),
  since: t("dall’ultima revisione", "since the last inspection"),
  one: t("mese", "month"),
  many: t("mesi", "months"),
  sign: t("Revisione", "Inspection"),
  go: t("Fai passare i mesi", "Let the months go by"),
  phone: t("Il telefono di Marco", "Marco’s phone"),
  saved: t("Revisione, tra due anni", "Inspection, in two years"),
  place: t("Nel suo calendario", "In Marco’s calendar"),
  wait: t("Marco non ci pensa più.", "Marco has stopped thinking about it."),
  bell: t("Calendario, adesso", "Calendar, now"),
  title: t("Revisione entro fine mese", "Inspection due this month"),
  from: t("La tua officina", "Your garage"),
  write: t("Scrivi all’officina", "Message the garage"),
  message: t("Ciao, vorrei prenotare la revisione della Panda.", "Hi, I’d like to book the inspection for my Panda."),
  booked: t("Giovedì 9:00", "Thursday 9 am"),
  who: t("Marco, Panda, revisione", "Marco, Panda, inspection"),
  done: t("Un lavoro che stavi per perdere.", "A job you were about to lose."),
  again: t("Ricomincia", "Start again"),
  note: t(
    "Esempio. In Italia la revisione si rifà ogni due anni. La data la salva il cliente, nel suo telefono: tu non scrivi e non paghi niente.",
    "Example. In Italy the inspection is due every two years. Customers save the date themselves, on their own phone: nothing for you to write or to pay.",
  ),
};

/* The first screen: the visitor picks their trade. Sina chose the street on Jan 1, 2027. */

export const hubPath = t("/it/fatto/per-chi", "/fatto/who-for");
export const hub = {
  title: t("Fatto! per la tua attività", "Fatto! for your kind of business"),
  description: t(
    "Bar, dentisti, officine, palestre e hotel: scegli la tua attività e guarda cosa faccio per te.",
    "Bars, dentists, garages, gyms and hotels: choose your trade and see what I do for you.",
  ),
  barPath: t("/it/fatto", "/fatto"),
  /** A street with five shops, and in each one an owner up to the neck in work. */
  street: {
    h1: t("Dove lavori?", "Where do you work?"),
    tap: t("Tocca la tua attività.", "Tap yours."),
    lede: t("Ti faccio il\u00a0sito, tu lo cambi con un messaggio.", "I make your website, you change it with a message."),
    enter: t("Entra", "Come in"),
    signs: {
      bar: [t("Bar", "Bar"), t("e ristoranti", "and restaurants")],
      dentist: [t("Dentista", "Dentist"), t("e cliniche", "and clinics")],
      garage: [t("Officina", "Garage"), t("e gommisti", "and tyre shops")],
      gym: [t("Palestra", "Gym"), t("e studi", "and studios")],
      hotel: [t("Hotel", "Hotel"), t("B&B e ostelli", "B&Bs and hostels")],
    },
  },
};
