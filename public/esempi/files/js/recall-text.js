// The words of the page where a customer saves their next visit in their own
// calendar (recall.js), and of the sign that leads there. Italian and English:
// on a site in other languages those visitors read the English.
//
// A dentist's words never say what a visit is for, and never promise or offer
// anything (L. 145/2018, art. 1, c. 525). The customer decides; the phone reminds.

const WORDS = {
  it: {
    lang: "it",
    after: { 6: "Tra 6 mesi", 12: "Tra un anno", 24: "Fatta oggi" },
    next: "la prossima: {m}",
    from: "dal {d}",
    today: "oggi",
    pick: "Mese",
    save: "Salva la data",
    add: "Ora premi Aggiungi nel calendario.",
    addGoogle: "Ora premi Salva nel calendario.",
    that: "Quel giorno, alle {t}",
    ready: "Con il numero e il messaggio già pronti.",
    again: "Non si è aperto? Tocca qui.",
    other: "Usi un altro calendario?",
    by: "Va fatta entro il {d}.",
    chat: "Scrivici su WhatsApp",
    call: "Oppure chiama",
    computer: "Sei al computer? Inquadra con il telefono: la data va salvata lì.",
    print: "Stampa il cartello",
    sign: "Il cartello da mettere al banco",
    dentist: {
      link: "Salva il prossimo controllo",
      title: "Quando torni?",
      lede: "Scegli quando, come ti ha detto il dentista. La data va nel calendario del tuo telefono.",
      note: "La data resta nel tuo telefono: allo studio non arriva niente.",
      month: "Un altro mese",
      back: "Scegli un’altra data",
      poster: "Inquadra e salva il prossimo controllo nel tuo telefono.",
      what: {
        check: { name: "Prossimo controllo", event: "Prenota il controllo: {name}", ask: "Ciao, vorrei prenotare il controllo." },
      },
    },
    garage: {
      link: "Salva la prossima scadenza",
      title: "Salva la prossima scadenza",
      lede: "Tocca quella che ti serve. La data va nel calendario del tuo telefono.",
      note: "La data resta nel tuo telefono: all’officina non arriva niente.",
      month: "Scade in un altro mese",
      back: "Salva un’altra scadenza",
      poster: "Inquadra: revisione, tagliando e gomme vanno nel calendario del tuo telefono.",
      tyres: "Gomme",
      what: {
        inspection: { name: "Revisione", event: "Revisione auto: prenota da {name}", ask: "Ciao, vorrei prenotare la revisione." },
        service: { name: "Tagliando", event: "Tagliando: prenota da {name}", ask: "Ciao, vorrei prenotare il tagliando." },
        summer: { name: "Gomme estive", short: "Estive", event: "Gomme estive: prenota da {name}", ask: "Ciao, vorrei prenotare il cambio gomme." },
        winter: { name: "Gomme invernali", short: "Invernali", event: "Gomme invernali: prenota da {name}", ask: "Ciao, vorrei prenotare il cambio gomme." },
      },
    },
  },
  en: {
    lang: "en",
    after: { 6: "In 6 months", 12: "In a year", 24: "Done today" },
    next: "the next one: {m}",
    from: "from {d}",
    today: "today",
    pick: "Month",
    save: "Save the date",
    add: "Now tap Add in your calendar.",
    addGoogle: "Now tap Save in your calendar.",
    that: "On that day, at {t}",
    ready: "With the number and the message ready.",
    again: "Didn’t open? Tap here.",
    other: "Use another calendar?",
    by: "To be done by {d}.",
    chat: "Message us on WhatsApp",
    call: "Or call",
    computer: "On a computer? Scan this with your phone: that’s where the date belongs.",
    print: "Print the sign",
    sign: "The sign for your counter",
    dentist: {
      link: "Save your next check-up",
      title: "When will you be back?",
      lede: "Choose when, as your dentist told you. The date goes into your own phone’s calendar.",
      note: "The date stays on your phone: nothing reaches the practice.",
      month: "Another month",
      back: "Choose another date",
      poster: "Scan it and save your next check-up on your phone.",
      what: {
        check: { name: "Next check-up", event: "Book your check-up: {name}", ask: "Hi, I’d like to book my check-up." },
      },
    },
    garage: {
      link: "Save your next due date",
      title: "Save your next due date",
      lede: "Tap the one you need. The date goes into your own phone’s calendar.",
      note: "The date stays on your phone: nothing reaches the garage.",
      month: "Due in another month",
      back: "Save another date",
      poster: "Scan it: inspection, service and tyres go into your phone’s calendar.",
      tyres: "Tyres",
      what: {
        inspection: { name: "Inspection", event: "Car inspection: book at {name}", ask: "Hi, I’d like to book the inspection." },
        service: { name: "Service", event: "Car service: book at {name}", ask: "Hi, I’d like to book a service." },
        summer: { name: "Summer tyres", short: "Summer", event: "Summer tyres: book at {name}", ask: "Hi, I’d like to book the tyre change." },
        winter: { name: "Winter tyres", short: "Winter", event: "Winter tyres: book at {name}", ask: "Hi, I’d like to book the tyre change." },
      },
    },
  },
};

export const RECALL_LANGUAGES = Object.keys(WORDS);

/** All words for one language and trade; other languages read the English. */
export function recallWords(lang, trade) {
  const { dentist, garage, ...common } = WORDS[lang] || WORDS.en;
  return { ...common, ...{ dentist, garage }[trade] };
}
