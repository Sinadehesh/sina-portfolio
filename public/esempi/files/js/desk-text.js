// The words of the staff's page (/clienti/), Italian and English. The try-out
// around it in the example pages has its words here too ("demo").

/** Languages by their own names, for the choice of message language. */
export const LANG_NAME = { it: "Italiano", en: "English", fr: "Français", de: "Deutsch", es: "Español", ro: "Română", ar: "العربية" };

const COMMON = {
  it: {
    loading: "Un attimo…", noScript: "Per usare questa pagina attiva JavaScript nel browser.", at: "{day} alle {time}", today: "oggi", tomorrow: "domani", soon: "tra poco",
    locked: { h: "Questa pagina è solo per chi lavora qui", p: "Scrivi CLIENTI al robot: ti manda il link e il codice per aprirla.", code: "Codice", go: "Apri la pagina" },
    leave: "Esci", other: "English", retry: "Riprova",
    trial: "Prova: i messaggi arrivano solo ai titolari. Per gli altri vedi qui che cosa partirebbe.", off: "WhatsApp non è ancora collegato: non parte nessun messaggio.",
    news: "Da fare", newsNone: "Niente da fare, tutto a posto.", done: "Fatto", call: "Chiama", next: "Prossimi messaggi", more: "e altri {n}", open: "Senza risposta",
    wrote: "{name} ha scritto un messaggio: chiama.",
    tag: { wait: "messaggio {when}", sent: "non ha risposto", yes: "viene", no: "non ora", call: "da chiamare", free: "vuole spostare", failed: "non arrivato", late: "senza messaggio", ask: "aspettiamo il sì", gone: "posto preso", seen: "messaggio mandato" },
    free: { h: "Posti da offrire", none: "Nessun posto in lista.", day: "Giorno", time: "Ora", hour: "per esempio 10:30", add: "Aggiungi un posto", remove: "Togli {when}" },
    add: { name: "Nome e cognome", how: "Come dice sì?", code: "Dal suo telefono", paper: "Ha firmato il foglio", said: "Me l’ha detto", phone: "Cellulare", lang: "Lingua dei messaggi", go: "Aggiungi", added: "{name} è in lista.", planned: "Aggiunto per {name}.", forWho: "Per {name}", other: "Un’altra persona", month: "Mese", year: "Anno" },
    qr: { h: "Fai inquadrare il codice a {name}", p: "Si apre WhatsApp con il messaggio già scritto. Basta inviarlo.", copy: "Copia il link da mandare", copied: "Link copiato", wait: "Aspettiamo il messaggio…", got: "{name} ha detto sì", close: "Chiudi" },
    people: { h: "Chi ha detto sì", n: "In lista: {n}", find: "Cerca un nome o un numero", none: "Nessuno con questo nome.", last: "Gli ultimi aggiunti", since: "Sì il {day}", how: { code: "dal suo telefono", paper: "firmando il foglio", said: "a voce" }, plus: "Aggiungi per {name}", remove: "Togli", sure: "Togliamo {name} dalla lista? Cancelliamo il numero e tutti i messaggi in programma.", yes: "Sì, togli", no: "No, resta", removed: "{name} non è più in lista." },
    drop: "Togli {name}, {when}", dropSure: "Togli?",
    paste: { go: "Leggi la lista", found: "Trovati: {n}.", unknown: "Non sono tra chi ha detto sì, quindi non ricevono niente: {names}.", more: "e altri {n}" },
    cost: "{month}: {n} messaggi, circa {x}. Li paghi direttamente a Meta.", costNone: "{month}: ancora nessun messaggio.",
    errors: {
      name: "Scrivi il nome.", how: "Scegli come ha detto sì.", phone: "Questo numero di cellulare non sembra giusto.", stopped: "Questa persona ha chiesto di non ricevere più messaggi. Può tornare solo dal suo telefono.",
      date: "Controlla la data e l’ora.", past: "Questo orario è già passato.", order: "La partenza deve venire dopo l’arrivo.", kind: "Scegli di che cosa si tratta.", car: "Scrivi quale auto.", twice: "Questo c’è già.",
      person: "Questa persona non è più in lista.", lesson: "Questa lezione non si può più offrire.", nobody: "Oggi non c’è nessuno a cui scrivere: massimo un invito a settimana per persona.",
      code: "Il codice non è giusto o è scaduto. Scrivi di nuovo CLIENTI al robot.", net: "La connessione non va. Riprova tra poco.", what: "Qualcosa non ha funzionato. Riprova.",
    },
  },
  en: {
    loading: "One moment…", noScript: "Please switch JavaScript on in your browser to use this page.", at: "{day} at {time}", today: "today", tomorrow: "tomorrow", soon: "shortly",
    locked: { h: "This page is only for people who work here", p: "Write CUSTOMERS to the robot: it sends you the link and the code to open it.", code: "Code", go: "Open the page" },
    leave: "Log out", other: "Italiano", retry: "Try again",
    trial: "Rehearsal: only the owners get real messages. For everyone else you see here what would go out.", off: "WhatsApp isn’t connected yet: no messages go out.",
    news: "To do", newsNone: "Nothing to do, all is well.", done: "Done", call: "Call", next: "Next messages", more: "and {n} more", open: "No answer yet",
    wrote: "{name} has written a message: give them a call.",
    tag: { wait: "message {when}", sent: "no answer yet", yes: "coming", no: "not now", call: "to call", free: "wants to move", failed: "not delivered", late: "no message", ask: "waiting for their yes", gone: "place taken", seen: "message sent" },
    free: { h: "Slots to offer", none: "No slots on the list.", day: "Day", time: "Time", hour: "for example 10:30", add: "Add a slot", remove: "Remove {when}" },
    add: { name: "Full name", how: "How do they say yes?", code: "On their phone", paper: "Signed the form", said: "They told me", phone: "Mobile number", lang: "Message language", go: "Add", added: "{name} is on the list.", planned: "Added for {name}.", forWho: "For {name}", other: "Someone else", month: "Month", year: "Year" },
    qr: { h: "Ask {name} to scan the code", p: "WhatsApp opens with the message already written. They just press send.", copy: "Copy the link to send", copied: "Link copied", wait: "Waiting for the message…", got: "{name} said yes", close: "Close" },
    people: { h: "Who said yes", n: "On the list: {n}", find: "Search a name or a number", none: "Nobody with this name.", last: "Added last", since: "Yes on {day}", how: { code: "on their phone", paper: "on a signed form", said: "in person" }, plus: "Add for {name}", remove: "Remove", sure: "Take {name} off the list? We delete the number and every planned message.", yes: "Yes, take off", no: "No, keep", removed: "{name} is off the list." },
    drop: "Remove {name}, {when}", dropSure: "Remove?",
    paste: { go: "Read the list", found: "Found: {n}.", unknown: "They haven’t said yes, so they get nothing: {names}.", more: "and {n} more" },
    cost: "{month}: {n} messages, about {x}. You pay Meta directly.", costNone: "{month}: no messages yet.",
    errors: {
      name: "Please write the name.", how: "Choose how they said yes.", phone: "This mobile number doesn’t look right.", stopped: "This person asked to get no more messages. Only they can come back, from their own phone.",
      date: "Please check the day and the time.", past: "This time has already passed.", order: "They must leave after they arrive.", kind: "Choose what it is about.", car: "Write which car.", twice: "This is already here.",
      person: "This person is no longer on the list.", lesson: "This class can no longer be offered.", nobody: "There is nobody to write to today: one invitation a week per person at most.",
      code: "The code is wrong or too old. Write CUSTOMERS to the robot again.", net: "The connection isn’t working. Try again in a moment.", what: "Something went wrong. Please try again.",
    },
  },
};

const TRADE = {
  dentist: {
    it: {
      title: "Visite e promemoria", freeHint: "A chi non può venire proponiamo il primo di questi posti.", addH: "Aggiungi una visita", day: "Giorno della visita", time: "Ora",
      sum: { yes: ["viene", "vengono"], sent: ["non ha risposto", "non hanno risposto"], free: ["posto libero", "posti liberi"] }, freeRow: "Posto libero", empty: "Nessuna visita in lista.",
      line: { free: "{name} non può venire {was}.", moved: "{name} si sposta: era {was}, ora è {when}. Segnalo in agenda.", back: "{name} viene: {when} resta com’era.", call: "Chiama {name}: vuole un altro giorno.", failed: "Il messaggio a {name} non è arrivato ({when}). Chiama." },
      paste: { h: "Incolla l’agenda", p: "Una riga per visita, con nome, giorno e ora. Aggiungiamo solo chi ha detto sì." },
    },
    en: {
      title: "Visits and reminders", freeHint: "Anyone who can’t make it is offered the first of these.", addH: "Add a visit", day: "Day of the visit", time: "Time",
      sum: { yes: ["is coming", "are coming"], sent: ["hasn’t answered", "haven’t answered"], free: ["free slot", "free slots"] }, freeRow: "Free slot", empty: "No visits on the list.",
      line: { free: "{name} can’t come {was}.", moved: "{name} has moved: it was {was}, now it is {when}. Put it in the diary.", back: "{name} is coming after all, {when}.", call: "Call {name}: they want another day.", failed: "The message to {name} wasn’t delivered ({when}). Give them a call." },
      paste: { h: "Paste the diary", p: "One line per visit, with name, day and time. We only add people who said yes." },
    },
  },
  garage: {
    it: {
      title: "Scadenze e promemoria", freeHint: "In ogni messaggio proponiamo il primo di questi posti. Senza posti, promettiamo una chiamata.", addH: "Aggiungi una scadenza", yesH: "Vengono da te", yesNone: "Ancora nessuno: i sì compaiono qui.",
      kinds: { check: "Revisione", service: "Tagliando", winter: "Gomme invernali", summer: "Gomme estive" }, kind: "Che cosa scade?", car: "Quale auto?", carHint: "per esempio Fiat Panda bianca", due: "Quando scade?", day: "Giorno previsto",
      line: { yes: "{name} viene {when}: {kind}, {what}. Segnalo in agenda.", free: "{name} non viene più {was}. Il posto è di nuovo libero.", call: "Chiama {name}: {kind}, {what}.", failed: "Il messaggio a {name} non è arrivato: {kind}, {what}. Chiama." },
    },
    en: {
      title: "Due dates and reminders", freeHint: "Each message offers the first of these. With no slots we promise a call.", addH: "Add a due date", yesH: "Coming to you", yesNone: "Nobody yet: everyone who says yes shows here.",
      kinds: { check: "Inspection", service: "Service", winter: "Winter tyres", summer: "Summer tyres" }, kind: "What is due?", car: "Which car?", carHint: "for example white Fiat Panda", due: "When is it due?", day: "Expected day",
      line: { yes: "{name} is coming {when}: {kind}, {what}. Put it in the diary.", free: "{name} isn’t coming {was} any more. The slot is free again.", call: "Call {name}: {kind}, {what}.", failed: "The message to {name} wasn’t delivered: {kind}, {what}. Give them a call." },
    },
  },
  hotel: {
    it: {
      title: "Arrivi e partenze", addH: "Aggiungi un ospite", day: "Arrivo", until: "Partenza", arrive: "Arrivano", left: "Partono", empty: "Nessun ospite in lista.",
      line: { failed: "Il messaggio a {name} non è arrivato: arriva {when}. Chiama." },
    },
    en: {
      title: "Arrivals and departures", addH: "Add a guest", day: "Arrival", until: "Departure", arrive: "Arriving", left: "Leaving", empty: "No guests on the list.",
      line: { failed: "The message to {name} wasn’t delivered: they arrive {when}. Give them a call." },
    },
  },
  gym: {
    it: {
      title: "Chi torna in palestra", addH: "Aggiungi una persona", likes: "Quale corso le piace?", any: "Tutti", here: "È qui oggi", hereDone: "{name} è qui oggi: niente “ci manchi” per due settimane.", yesH: "Tornano", yesNone: "Ancora nessuno: i sì compaiono qui.", missH: "Prossimi “ci manchi”", missNone: "Nessuno manca da due settimane.", away: "manca dal {day}",
      offer: { h: "Riempi una lezione", lesson: "Lezione", n: "Posti liberi", less: "Un posto in meno", plus: "Un posto in più", ask: "A quante persone lo chiediamo?", cost: "Costa circa {x}. Prima a chi piace questo corso; il posto va a chi risponde per primo.", go: "Manda i messaggi", sent: "Messaggi in partenza: {n}.", none: "Oggi hai già scritto a tutti: massimo un invito a settimana per persona.", empty: "Nessuna lezione nei prossimi giorni." },
      line: { yes: "{name} viene a {what}, {when}. Tieni il posto.", free: "{name} non viene più a {what}, {was}." },
      paste: { h: "Chi è venuto?", p: "Incolla la lista degli ingressi dal tuo programma: nome e giorno. Chi è venuto non riceve il “ci manchi”." },
    },
    en: {
      title: "Who comes back", addH: "Add a person", likes: "Which class do they like?", any: "All", here: "Here today", hereDone: "{name} is here today: no “we miss you” for two weeks.", yesH: "Coming back", yesNone: "Nobody yet: everyone who says yes shows here.", missH: "Next “we miss you”", missNone: "Nobody has been away for two weeks.", away: "away since {day}",
      offer: { h: "Fill a class", lesson: "Class", n: "Free places", less: "One place fewer", plus: "One place more", ask: "How many people shall we ask?", cost: "Costs about {x}. People who like this class first; the place goes to whoever answers first.", go: "Send the messages", sent: "Messages going out: {n}.", none: "You have written to everyone already: one invitation a week per person at most.", empty: "No classes in the next days." },
      line: { yes: "{name} is coming to {what}, {when}. Keep the place.", free: "{name} isn’t coming to {what} any more, {was}." },
      paste: { h: "Who came?", p: "Paste the entrance list from your program: name and day. Whoever came gets no “we miss you”." },
    },
  },
};

/** What the example pages say around it. */
const DEMO = {
  it: {
    strip: "Esempio di Fatto!: nomi e messaggi sono inventati e non parte niente.", back: "Torna a Fatto!",
    h: { dentist: "Il giorno prima, un messaggio", garage: "La revisione scade: scriviamo noi", hotel: "Prima dell’arrivo e dopo la partenza", gym: "“Ci manchi”: un posto pronto per tornare" },
    p: { dentist: "Rispondi dal telefono del paziente e guarda la pagina dello studio.", garage: "Rispondi dal telefono del cliente e guarda la pagina dell’officina.", hotel: "Ecco che cosa riceve l’ospite, nella sua lingua. E la pagina della reception.", gym: "Rispondi dal telefono di chi manca e guarda la pagina della palestra." },
    phone: "Il telefono di {name}", desk: { dentist: "La pagina dello studio", garage: "La pagina dell’officina", hotel: "La pagina della reception", gym: "La pagina della palestra" },
    write: "Scrivi un messaggio", send: "Invia", next: "Vai a {day}", now: "Nell’esempio oggi è {day}.", again: "Ricomincia", empty: "Ancora nessun messaggio.", fresh: "nuovo messaggio", look: "Guarda che cosa è cambiato", who: "Di chi è il telefono?", scan: "Fai finta che {name} lo inquadri", call: "Esempio: qui parte la telefonata.",
    links: "Esempio: qui si aprono le tue recensioni o il tuo sito.", stopped: "Tolto dalla lista.", qr: "Esempio di Fatto!: qui si apre WhatsApp con il messaggio già scritto.", cost: "Nell’esempio non parte niente. Nella realtà costerebbero circa {x}: li paghi direttamente a Meta.",
  },
  en: {
    strip: "Example by Fatto!: names and messages are made up and nothing is sent.", back: "Back to Fatto!",
    h: { dentist: "The day before, one message", garage: "The inspection is due: we write first", hotel: "Before they arrive and after they leave", gym: "“We miss you”: a place ready to come back to" },
    p: { dentist: "Answer on the patient’s phone and watch the practice’s page.", garage: "Answer on the customer’s phone and watch the garage’s page.", hotel: "This is what the guest gets, in their own language. And the reception’s page.", gym: "Answer on the phone of someone who stopped coming and watch the gym’s page." },
    phone: "{name}’s phone", desk: { dentist: "The practice’s page", garage: "The garage’s page", hotel: "The reception’s page", gym: "The gym’s page" },
    write: "Write a message", send: "Send", next: "Go to {day}", now: "In the example today is {day}.", again: "Start again", empty: "No messages yet.", fresh: "new message", look: "See what changed", who: "Whose phone is it?", scan: "Pretend {name} scans it", call: "Example: here the call starts.",
    links: "Example: here your reviews or your website open.", stopped: "Taken off the list.", qr: "Example by Fatto!: here WhatsApp opens with the message already written.", cost: "Nothing is sent in the example. For real they would cost about {x}: you pay Meta directly.",
  },
};

export const deskWords = (lang, trade) => {
  const l = lang === "en" ? "en" : "it";
  const own = TRADE[trade][l];
  return { ...COMMON[l], ...own, paste: { ...COMMON[l].paste, ...own.paste }, demo: DEMO[l], locale: l === "en" ? "en-GB" : "it-IT", lang: l };
};
