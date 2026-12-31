// The words about cards on the staff's page (desk-cards.js), Italian and
// English, and around the example ("demo", card-try.js). What the customer
// reads is in card-text.js. {gift} is the reward in the business's own words.

const COMMON = {
  it: {
    find: "Cerca un nome", none: "Nessuno con questo nome.", latest: "Gli ultimi", yes: "Sì, cancella", no: "No, resta", wait: "Aspettiamo il telefono…", remove: "Cancella",
    door: { p: "Stampalo e mettilo dove si vede bene. Conta una volta al giorno per persona.", print: "Stampa il foglio", fresh: "Cambia codice", sure: "Il foglio appeso adesso non varrà più. Cambiamo?", yes: "Sì, cambia", no: "No, resta", done: "Codice nuovo: stampa il foglio." },
    errors: { gone: "Questa tessera non c’è più.", none: "Il premio è già stato dato.", late: "Si può togliere solo quello di oggi.", given: "Il premio è già stato dato: togli prima quello.", name: "Scrivi nome e cognome.", car: "Scrivi quale auto.", kind: "Scegli il lavoro.", note: "Scrivi che cosa hai fatto.", date: "Controlla il giorno.", km: "Controlla i chilometri.", next: "Il prossimo lavoro deve venire dopo questo." },
    demo: { strip: "Esempio di Fatto!: nomi e numeri sono inventati e i tuoi tocchi restano in questo browser.", again: "Ricomincia", look: "Guarda che cosa vede chi lavora qui", qr: "Esempio di Fatto!: qui si apre la tessera." },
  },
  en: {
    find: "Find a name", none: "Nobody by that name.", latest: "The latest", yes: "Yes, delete", no: "No, keep it", wait: "Waiting for the phone…", remove: "Delete",
    door: { p: "Print it and put it where everyone sees it. It counts once a day per person.", print: "Print the sign", fresh: "Change the code", sure: "The sign on the wall will stop working. Change it?", yes: "Yes, change it", no: "No, keep it", done: "New code: print the sign." },
    errors: { gone: "This card no longer exists.", none: "The reward was already given.", late: "Only today’s can be taken back.", given: "The reward was already given: take that back first.", name: "Please write the full name.", car: "Write which car.", kind: "Choose the job.", note: "Write what you did.", date: "Please check the day.", km: "Please check the kilometres.", next: "The next job must come after this one." },
    demo: { strip: "Example by Fatto!: names and numbers are made up and your taps stay in this browser.", again: "Start again", look: "See what the staff see", qr: "Example by Fatto!: here the card opens." },
  },
};

const TRADE = {
  gym: {
    it: {
      title: "Tessere", h: "Chi è venuto oggi", empty: "Ancora nessuno. Chi inquadra il codice all’ingresso compare qui.", n: ["{n} di {goal} ingressi", "{n} di {goal} ingressi", "{n} di {goal} ingressi"],
      ready: "{name} ha il premio: {gift}.", give: "Dato", gave: "Premio dato a {name}.", won: "Premio", given: "Premio dato", undone: "Tolto a {name}.", undo: "Togli quello di oggi a {name}",
      cards: "Le tessere", total: "{n} in tutto", last: "ultimo ingresso {day}", here: "È qui oggi", isHere: "Oggi c’è", hereDone: "{name}: ingresso contato.",
      phone: "Nuovo telefono", qr: { h: "Fai inquadrare il codice a {name}", p: "La tessera passa su questo telefono. Su quello vecchio non funziona più.", got: "Fatto: la tessera di {name} è sul telefono." },
      sure: "Cancelliamo la tessera di {name} con tutti gli ingressi? Non si torna indietro.", removed: "La tessera di {name} non c’è più.",
      door: { h: "Il codice all’ingresso" }, sign: { h: "La tua tessera", p: "Ogni {goal} ingressi hai {gift}.", how: "Inquadra il codice ogni volta che vieni." },
      demo: { h: "La tessera nel telefono di chi si allena", p: "Ogni ingresso aggiunge un disco al bilanciere. Quando è pieno c’è il premio che hai scelto tu, e la reception lo vede subito.", desk: "Quello che vede la reception", scan: ["Inquadra il codice all’ingresso", "Il giorno dopo: inquadra di nuovo"], now: "Oggi è {day}." },
    },
    en: {
      title: "Cards", h: "Here today", empty: "Nobody yet. Whoever scans the code at the entrance shows up here.", n: ["{n} of {goal} visits", "{n} of {goal} visits", "{n} of {goal} visits"],
      ready: "{name} has earned the reward: {gift}.", give: "Given", gave: "Reward given to {name}.", won: "Reward", given: "Reward given", undone: "Taken back for {name}.", undo: "Take back today’s for {name}",
      cards: "The cards", total: "{n} in all", last: "last visit {day}", here: "Here today", isHere: "Is here today", hereDone: "{name}: visit counted.",
      phone: "New phone", qr: { h: "Let {name} scan this code", p: "The card moves to this phone. It stops working on the old one.", got: "Done: {name}’s card is on the phone." },
      sure: "Delete {name}’s card and all the visits? This can’t be undone.", removed: "{name}’s card is gone.",
      door: { h: "The code at the entrance" }, sign: { h: "Your card", p: "Every {goal} visits you get {gift}.", how: "Scan the code every time you come." },
      demo: { h: "The card on your members’ phones", p: "Every visit puts a plate on the bar. When it’s full they get the reward you chose, and the front desk sees it at once.", desk: "What the front desk sees", scan: ["Scan the code at the entrance", "The next day: scan again"], now: "Today is {day}." },
    },
  },
  hotel: {
    it: {
      title: "Tessere degli ospiti", h: "Oggi alla reception", empty: "Ancora nessuno. Chi inquadra il codice alla reception compare qui.", n: ["ancora nessun soggiorno", "1 soggiorno", "{n} soggiorni"],
      ready: "{name} è di nuovo qui: {gift}.", give: "Dato", gave: "Vantaggio dato a {name}.", won: "Di nuovo qui", given: "Vantaggio dato", undone: "Tolto a {name}.", undo: "Togli quello di oggi a {name}",
      cards: "Le tessere", total: "{n} in tutto", last: "ultimo soggiorno {day}", here: "È qui oggi", isHere: "Oggi c’è", hereDone: "{name}: soggiorno contato.",
      phone: "Nuovo telefono", qr: { h: "Fai inquadrare il codice a {name}", p: "La tessera passa su questo telefono. Su quello vecchio non funziona più.", got: "Fatto: la tessera di {name} è sul telefono." },
      sure: "Cancelliamo la tessera di {name} con tutti i soggiorni? Non si torna indietro.", removed: "La tessera di {name} non c’è più.",
      door: { h: "Il codice alla reception" }, sign: { h: "La tua tessera dell’ospite", p: "Quando torni hai {gift}.", how: "Inquadra il codice con il telefono." },
      demo: { h: "La tessera nel telefono dei tuoi ospiti", p: "Dopo il primo soggiorno il tuo hotel resta nel loro telefono, con il vantaggio che hai scelto tu per chi torna. E scrivono a te, non a un sito di prenotazioni.", desk: "Quello che vede la reception", scan: ["Inquadra il codice alla reception", "Sei mesi dopo: di nuovo qui", "Un anno dopo: di nuovo qui"], now: "Oggi è {day}." },
    },
    en: {
      title: "Guest cards", h: "At reception today", empty: "Nobody yet. Whoever scans the code at reception shows up here.", n: ["no stays yet", "1 stay", "{n} stays"],
      ready: "{name} is back: {gift}.", give: "Given", gave: "Perk given to {name}.", won: "Is back", given: "Perk given", undone: "Taken back for {name}.", undo: "Take back today’s for {name}",
      cards: "The cards", total: "{n} in all", last: "last stay {day}", here: "Here today", isHere: "Is here today", hereDone: "{name}: stay counted.",
      phone: "New phone", qr: { h: "Let {name} scan this code", p: "The card moves to this phone. It stops working on the old one.", got: "Done: {name}’s card is on the phone." },
      sure: "Delete {name}’s card and all the stays? This can’t be undone.", removed: "{name}’s card is gone.",
      door: { h: "The code at reception" }, sign: { h: "Your guest card", p: "When you come back you get {gift}.", how: "Scan the code with your phone." },
      demo: { h: "The card on your guests’ phones", p: "After the first stay your hotel stays on their phone, with the perk you chose for people who come back. And they write to you, not to a booking website.", desk: "What reception sees", scan: ["Scan the code at reception", "Six months later: back again", "A year later: back again"], now: "Today is {day}." },
    },
  },
  garage: {
    it: {
      title: "Libretti dei clienti", h: "Un lavoro fatto", customer: "Cliente", other: "Un altro cliente", forWho: "Per {name}", newJob: "Nuovo lavoro", known: "Ha già il libretto", car: "Auto", carHint: "per esempio Fiat Panda bianca", kind: "Che lavoro?", date: "Quando", km: "Chilometri (se vuoi)", note: "Nota per il cliente (se vuoi)", what: "Che cosa hai fatto?", next: "La prossima volta", never: "Nessuna data",
      go: "Scrivi nel libretto", wrote: "Scritto nel libretto di {name}.", cards: "I libretti", total: "{n} in tutto", more: "Tutti i lavori", nextIn: "Prossimo: {kind}, {month}", line: "Togli {kind} del {day}", undone: "Tolto dal libretto di {name}.",
      closed: "Non ancora aperto sul telefono", phone: "Codice per il telefono", qr: { h: "Fai inquadrare il codice a {name}", p: "Il libretto si apre sul telefono e da oggi si aggiorna da solo. Puoi anche mandare il link.", got: "Fatto: il libretto di {name} è sul telefono." },
      sure: "Cancelliamo il libretto di {name} con tutti i lavori? Non si torna indietro.", removed: "Il libretto di {name} non c’è più.",
      errors: { gone: "Questo libretto non c’è più.", late: "Questa riga non c’è più." },
      demo: { h: "Il libretto dell’auto nel telefono del cliente", p: "Scrivi un lavoro nel libretto: sul telefono l’auto riparte verso il prossimo. Quando arriva, il cliente ti scrive.", desk: "Quello che vede l’officina", scan: ["Passano sei mesi"], now: "Oggi è {day}.", note: "Olio e filtri cambiati" },
    },
    en: {
      title: "Service books", h: "Work done", customer: "Customer", other: "Another customer", forWho: "For {name}", newJob: "New job", known: "Already has a book", car: "Car", carHint: "for example white Fiat Panda", kind: "What job?", date: "When", km: "Kilometres (optional)", note: "Note for the customer (optional)", what: "What did you do?", next: "Next time", never: "No date",
      go: "Write it in the book", wrote: "Written in {name}’s book.", cards: "The books", total: "{n} in all", more: "All the work", nextIn: "Next: {kind}, {month}", line: "Take out {kind} of {day}", undone: "Taken out of {name}’s book.",
      closed: "Not opened on a phone yet", phone: "Code for the phone", qr: { h: "Let {name} scan this code", p: "The book opens on the phone and keeps itself up to date from today. You can also send the link.", got: "Done: {name}’s book is on the phone." },
      sure: "Delete {name}’s book and all the work in it? This can’t be undone.", removed: "{name}’s book is gone.",
      errors: { gone: "This book no longer exists.", late: "This line is no longer there." },
      demo: { h: "The car’s service book on the customer’s phone", p: "Write a job in the book: on the phone the car sets off towards the next one. When it gets there, the customer writes to you.", desk: "What the garage sees", scan: ["Six months go by"], now: "Today is {day}.", note: "Oil and filters changed" },
    },
  },
};

/** The staff's words for one trade; "it" or "en". */
export function cardDesk(lang, trade) {
  const l = lang === "en" ? "en" : "it";
  const [common, own] = [COMMON[l], TRADE[trade][l]];
  const both = (k) => ({ [k]: { ...common[k], ...own[k] } });
  return { ...common, ...own, ...both("door"), ...both("errors"), ...both("demo") };
}
