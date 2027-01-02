// What a customer reads on their card. {gift} is the reward in the business's
// own words ("card" in venue.config.json), written to sit inside a sentence:
// "an extra week on your membership".
//
// A list of two or three: one, more (or: none, one, more). Languages other
// than Italian and English must be read by a native speaker before a real
// site goes live.

export const LOCALE = { it: "it-IT", en: "en-GB", fr: "fr-FR", de: "de-DE", es: "es-ES" };

const COMMON = {
  it: {
    wait: "Un attimo…", noScript: "Per aprire questa pagina attiva JavaScript nel browser.", name: "Nome e cognome", privacy: "Privacy", retry: "Riprova",
    home: { h: "Mettila sullo schermo del telefono", ios: "iPhone: tocca Condividi (a volte è sotto •••), poi Aggiungi alla schermata Home.", android: "Android: tocca ⋮, poi Aggiungi alla schermata Home.", own: "Il link di questa pagina apre solo questa tessera: non darlo ad altri." },
    yes: "Sì, cancella", no: "No, resta",
    errors: { name: "Scrivi nome e cognome.", net: "La connessione non va. Riprova tra poco.", what: "Qualcosa non ha funzionato. Riprova.", full: "Per oggi non si possono fare altre tessere. Riprova domani." },
  },
  en: {
    wait: "One moment…", noScript: "Please switch JavaScript on in your browser to open this page.", name: "Full name", privacy: "Privacy", retry: "Try again",
    home: { h: "Keep it on your phone’s screen", ios: "iPhone: tap Share (it may be under •••), then Add to Home Screen.", android: "Android: tap ⋮, then Add to Home screen.", own: "This page’s link opens only this card: don’t give it to anyone." },
    yes: "Yes, delete", no: "No, keep it",
    errors: { name: "Please write your first and last name.", net: "The connection isn’t working. Try again in a moment.", what: "Something went wrong. Please try again.", full: "No more cards can be made today. Please try again tomorrow." },
  },
  fr: {
    wait: "Un instant…", noScript: "Pour ouvrir cette page, activez JavaScript dans votre navigateur.", name: "Prénom et nom", privacy: "Confidentialité", retry: "Réessayer",
    home: { h: "Gardez-la sur l’écran de votre téléphone", ios: "iPhone : touchez Partager (parfois sous •••), puis Sur l’écran d’accueil.", android: "Android : touchez ⋮, puis Ajouter à l’écran d’accueil.", own: "Le lien de cette page ouvre uniquement cette carte : ne le donnez à personne." },
    yes: "Oui, supprimer", no: "Non, garder",
    errors: { name: "Écrivez votre prénom et votre nom.", net: "La connexion ne marche pas. Réessayez dans un instant.", what: "Quelque chose n’a pas marché. Réessayez.", full: "Impossible de créer d’autres cartes aujourd’hui. Réessayez demain." },
  },
  de: {
    wait: "Einen Moment…", noScript: "Bitte schalten Sie JavaScript im Browser ein, um diese Seite zu öffnen.", name: "Vor- und Nachname", privacy: "Datenschutz", retry: "Noch einmal",
    home: { h: "Auf dem Startbildschirm behalten", ios: "iPhone: Teilen antippen (manchmal unter •••), dann Zum Home-Bildschirm.", android: "Android: ⋮ antippen, dann Zum Startbildschirm hinzufügen.", own: "Der Link dieser Seite öffnet nur diese Karte: Geben Sie ihn niemandem." },
    yes: "Ja, löschen", no: "Nein, behalten",
    errors: { name: "Bitte schreiben Sie Vor- und Nachnamen.", net: "Die Verbindung klappt nicht. Versuchen Sie es gleich noch einmal.", what: "Etwas hat nicht geklappt. Bitte noch einmal versuchen.", full: "Heute können keine weiteren Karten erstellt werden. Bitte morgen noch einmal." },
  },
  es: {
    wait: "Un momento…", noScript: "Para abrir esta página activa JavaScript en el navegador.", name: "Nombre y apellido", privacy: "Privacidad", retry: "Otra vez",
    home: { h: "Ponla en la pantalla del teléfono", ios: "iPhone: toca Compartir (a veces está en •••) y luego Añadir a pantalla de inicio.", android: "Android: toca ⋮ y luego Añadir a pantalla de inicio.", own: "El enlace de esta página abre solo esta tarjeta: no se lo des a nadie." },
    yes: "Sí, borrar", no: "No, se queda",
    errors: { name: "Escribe tu nombre y apellido.", net: "La conexión no funciona. Prueba dentro de un momento.", what: "Algo no ha funcionado. Prueba otra vez.", full: "Hoy no se pueden hacer más tarjetas. Prueba mañana." },
  },
};

const TRADE = {
  gym: {
    it: {
      title: "La tua tessera", of: ["di {goal} ingressi"], left: ["Ogni {goal} ingressi hai {gift}.", "Ancora un ingresso e hai {gift}.", "Ancora {n} ingressi e hai {gift}."],
      won: { h: "Ce l’hai fatta!", show: "Fai vedere questa pagina alla reception.", more: "Ne hai {n}." },
      said: { new: "Contato: buon allenamento!", again: "L’ingresso di oggi c’è già.", won: "" }, here: "Oggi: contato", days: "Ultimi ingressi",
      form: { h: "Fai la tua tessera", p: "Ogni {goal} ingressi hai {gift}. Ti basta il nome.", go: "Fai la tessera", other: "Hai già una tessera su un altro telefono? Alla reception la spostano qui." },
      none: { h: "Qui non c’è ancora una tessera", p: "Inquadra il codice all’ingresso: si apre da sola." },
      door: "Questo codice non vale più. Inquadra quello all’ingresso.", link: "Questo link non vale più: la tessera è su un altro telefono, oppure è stata cancellata. Chiedi alla reception.",
      drop: { go: "Cancella la tessera", sure: "Cancelliamo il nome e gli ingressi. Non si torna indietro.", done: "Fatto: non c’è più niente." },
    },
    en: {
      title: "Your card", of: ["of {goal} visits"], left: ["Every {goal} visits you get {gift}.", "One more visit and you get {gift}.", "{n} more visits and you get {gift}."],
      won: { h: "You did it!", show: "Show this page at the desk.", more: "You have {n} of them." },
      said: { new: "Counted: have a good workout!", again: "Today’s visit is already counted.", won: "" }, here: "Today: counted", days: "Latest visits",
      form: { h: "Make your card", p: "Every {goal} visits you get {gift}. All we need is your name.", go: "Make the card", other: "Already have a card on another phone? The desk can move it here." },
      none: { h: "There is no card here yet", p: "Scan the code at the entrance: it opens by itself." },
      door: "This code no longer works. Scan the one at the entrance.", link: "This link no longer works: the card is on another phone, or it was deleted. Ask at the desk.",
      drop: { go: "Delete the card", sure: "We delete your name and your visits. This can’t be undone.", done: "Done: nothing is left." },
    },
  },
  hotel: {
    it: {
      title: "La tua tessera dell’ospite", of: ["soggiorno", "soggiorni"], tag: "Quando torni", now: "Per questo soggiorno", left: ["Scrivici da qui: prenoti con noi, senza nessuno in mezzo."],
      won: { h: "Che bello rivederti!", show: "Fai vedere questa pagina alla reception." }, ask: "Chiedi le date", hello: "Ciao! Ho la tessera dell’ospite {code} e vorrei tornare a {name}.",
      said: { new: "Ecco la tua tessera.", again: "Buon soggiorno!", stay: "Buon soggiorno!", won: "" },
      form: { h: "Fai la tua tessera dell’ospite", p: "Quando torni hai {gift}. Ti basta il nome.", go: "Fai la tessera", other: "Hai già una tessera su un altro telefono? Alla reception la spostano qui." },
      none: { h: "Qui non c’è ancora una tessera", p: "Inquadra il codice alla reception: si apre da sola." },
      door: "Questo codice non vale più. Inquadra quello alla reception.", link: "Questo link non vale più: la tessera è su un altro telefono, oppure è stata cancellata. Chiedi alla reception.",
      drop: { go: "Cancella la tessera", sure: "Cancelliamo il nome e i soggiorni. Non si torna indietro.", done: "Fatto: non c’è più niente." },
    },
    en: {
      title: "Your guest card", of: ["stay", "stays"], tag: "When you come back", now: "For this stay", left: ["Write to us from here: you book with us, with nobody in between."],
      won: { h: "Lovely to see you again!", show: "Show this page at reception." }, ask: "Ask for your dates", hello: "Hi! I have guest card {code} and I’d like to come back to {name}.",
      said: { new: "Here is your card.", again: "Enjoy your stay!", stay: "Enjoy your stay!", won: "" },
      form: { h: "Make your guest card", p: "When you come back you get {gift}. All we need is your name.", go: "Make the card", other: "Already have a card on another phone? Reception can move it here." },
      none: { h: "There is no card here yet", p: "Scan the code at reception: it opens by itself." },
      door: "This code no longer works. Scan the one at reception.", link: "This link no longer works: the card is on another phone, or it was deleted. Ask at reception.",
      drop: { go: "Delete the card", sure: "We delete your name and your stays. This can’t be undone.", done: "Done: nothing is left." },
    },
    fr: {
      title: "Votre carte d’hôte", of: ["séjour", "séjours"], tag: "Quand vous reviendrez", now: "Pour ce séjour", left: ["Écrivez-nous d’ici : vous réservez chez nous, sans intermédiaire."],
      won: { h: "Quel plaisir de vous revoir !", show: "Montrez cette page à la réception." }, ask: "Demander vos dates", hello: "Bonjour ! J’ai la carte d’hôte {code} et j’aimerais revenir à {name}.",
      said: { new: "Voici votre carte.", again: "Bon séjour !", stay: "Bon séjour !", won: "" },
      form: { h: "Créez votre carte d’hôte", p: "Quand vous reviendrez, vous aurez {gift}. Votre nom suffit.", go: "Créer la carte", other: "Vous avez déjà une carte sur un autre téléphone ? La réception la déplace ici." },
      none: { h: "Il n’y a pas encore de carte ici", p: "Scannez le code à la réception : elle s’ouvre toute seule." },
      door: "Ce code ne marche plus. Scannez celui de la réception.", link: "Ce lien ne marche plus : la carte est sur un autre téléphone, ou elle a été supprimée. Demandez à la réception.",
      drop: { go: "Supprimer la carte", sure: "Nous effaçons votre nom et vos séjours. C’est définitif.", done: "C’est fait : il ne reste rien." },
    },
    de: {
      title: "Ihre Gästekarte", of: ["Aufenthalt", "Aufenthalte"], tag: "Wenn Sie wiederkommen", now: "Für diesen Aufenthalt", left: ["Schreiben Sie uns von hier: Sie buchen direkt bei uns, ohne Umwege."],
      won: { h: "Schön, dass Sie wieder da sind!", show: "Zeigen Sie diese Seite an der Rezeption." }, ask: "Termin anfragen", hello: "Guten Tag! Ich habe die Gästekarte {code} und möchte wieder ins {name} kommen.",
      said: { new: "Das ist Ihre Karte.", again: "Schönen Aufenthalt!", stay: "Schönen Aufenthalt!", won: "" },
      form: { h: "Ihre Gästekarte anlegen", p: "Wenn Sie wiederkommen, bekommen Sie {gift}. Ihr Name genügt.", go: "Karte anlegen", other: "Haben Sie schon eine Karte auf einem anderen Telefon? Die Rezeption holt sie hierher." },
      none: { h: "Hier gibt es noch keine Karte", p: "Scannen Sie den Code an der Rezeption: Sie öffnet sich von selbst." },
      door: "Dieser Code gilt nicht mehr. Scannen Sie den an der Rezeption.", link: "Dieser Link gilt nicht mehr: Die Karte ist auf einem anderen Telefon oder wurde gelöscht. Fragen Sie an der Rezeption.",
      drop: { go: "Karte löschen", sure: "Wir löschen Ihren Namen und Ihre Aufenthalte. Das lässt sich nicht rückgängig machen.", done: "Erledigt: Es ist nichts mehr da." },
    },
    es: {
      title: "Tu tarjeta de huésped", of: ["estancia", "estancias"], tag: "Cuando vuelvas", now: "Para esta estancia", left: ["Escríbenos desde aquí: reservas con nosotros, sin nadie en medio."],
      won: { h: "¡Qué bien verte otra vez!", show: "Enseña esta página en recepción." }, ask: "Pregunta por tus fechas", hello: "¡Hola! Tengo la tarjeta de huésped {code} y me gustaría volver a {name}.",
      said: { new: "Aquí está tu tarjeta.", again: "¡Feliz estancia!", stay: "¡Feliz estancia!", won: "" },
      form: { h: "Haz tu tarjeta de huésped", p: "Cuando vuelvas tienes {gift}. Solo hace falta tu nombre.", go: "Hacer la tarjeta", other: "¿Ya tienes una tarjeta en otro teléfono? En recepción la pasan aquí." },
      none: { h: "Aquí todavía no hay ninguna tarjeta", p: "Escanea el código de recepción: se abre sola." },
      door: "Este código ya no vale. Escanea el de recepción.", link: "Este enlace ya no vale: la tarjeta está en otro teléfono o se ha borrado. Pregunta en recepción.",
      drop: { go: "Borrar la tarjeta", sure: "Borramos tu nombre y tus estancias. No se puede deshacer.", done: "Hecho: no queda nada." },
    },
  },
  garage: {
    it: {
      title: "Il tuo libretto", kinds: { check: "Revisione", service: "Tagliando", tyres: "Gomme", brakes: "Freni", battery: "Batteria", other: "Altro lavoro" },
      the: { check: "la revisione", service: "il tagliando", tyres: "le gomme", brakes: "i freni", battery: "la batteria" }, next: "Prossimo lavoro", soon: "È il momento", calm: "Per ora non c’è niente in programma.", empty: "Il libretto è ancora vuoto.",
      done: "Lavori fatti", ask: "Chiedi un posto", hello: "Ciao! Vorrei un posto per {what}: {car}. Libretto {code}.",
      home: { h: "Mettilo sullo schermo del telefono", own: "Il link di questa pagina apre solo questo libretto: non darlo ad altri." },
      none: { h: "Qui non c’è ancora un libretto", p: "Te lo dà l’officina dopo il primo lavoro: inquadri un codice e si apre." },
      link: "Questo link non vale più: il libretto è su un altro telefono, oppure è stato cancellato. Chiedi in officina.",
      drop: { go: "Cancella il libretto", sure: "Cancelliamo il nome e tutti i lavori. Non si torna indietro.", done: "Fatto: non c’è più niente." },
    },
    en: {
      title: "Your service book", kinds: { check: "Inspection", service: "Service", tyres: "Tyres", brakes: "Brakes", battery: "Battery", other: "Other work" },
      the: { check: "the inspection", service: "a service", tyres: "the tyres", brakes: "the brakes", battery: "the battery" }, next: "Next job", soon: "It’s time", calm: "Nothing is planned for now.", empty: "The book is still empty.",
      done: "Work done", ask: "Ask for a slot", hello: "Hi! I’d like a slot for {what}: {car}. Service book {code}.",
      home: { h: "Keep it on your phone’s screen", own: "This page’s link opens only this book: don’t give it to anyone." },
      none: { h: "There is no book here yet", p: "The garage gives you one after the first job: scan a code and it opens." },
      link: "This link no longer works: the book is on another phone, or it was deleted. Ask at the garage.",
      drop: { go: "Delete the book", sure: "We delete your name and all the jobs. This can’t be undone.", done: "Done: nothing is left." },
    },
  },
};

/** The languages a card can speak, for one trade. Dentists have none: there is no card. */
export const cardLanguages = (trade) => Object.keys(TRADE[trade] || {});

export function cardWords(trade, lang) {
  const l = TRADE[trade][lang] ? lang : TRADE[trade].en ? "en" : "it";
  const [common, own] = [COMMON[l], TRADE[trade][l]];
  return { ...common, ...own, home: { ...common.home, ...own.home }, lang: l, locale: LOCALE[l] };
}
