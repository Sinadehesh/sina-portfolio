// The words of every message to customers who said yes, one block per trade
// and language. The same texts are used by the real sender, by the example
// page and by tools/templates.mjs (the texts Meta must approve once).
//
//   {name} {on} {day} {time} {what} {month} {ago}   change with each person
//   [venue] [phone] [before]                         the same for everybody
//   {on}  = "tomorrow", "on Thursday 14 January";  {day} = without the "on"
//
// House rules: plain words, "tu" in Italian, no long dashes, buttons of 20
// characters at most, and a dentist's message never says what the visit is for.
//
// Meta refuses a first message with too many changing parts for its length: it
// needs twice as many other words as {parts}, plus one. A part can't stand at
// the start or the end, or right beside another one (tests/remind.test.mjs).
//
// Italian and English are ours; the other languages must be read by a native
// speaker before a real business uses them.

/** What every trade says in a conversation. French and German are for hotels only, which never offer times. */
const BASE = {
  it: {
    sorry: "Nessun problema.", offer: "Ti va bene {day} alle {time}?", offerYes: "Sì, va bene", offerOther: "Un altro giorno",
    yes: "Fatto! Ti aspettiamo {day} alle {time}.", call: "Va bene, ti chiamiamo noi.", taken: "Quel posto è appena stato preso.",
    late: "Questo appuntamento è già passato. Per uno nuovo chiamaci.", bye: "Va bene, grazie!",
    stop: "Fatto: non ti scriviamo più e abbiamo tolto il tuo numero dalla lista.", read: "Qui non possiamo leggere i messaggi: ti chiamiamo noi. Se è urgente chiama il numero [phone].",
    foot: "Per smettere scrivi STOP.", code: "Codice", today: "oggi", tomorrow: "domani", on: "{d}",
  },
  en: {
    sorry: "No problem.", offer: "Would {day} at {time} suit you?", offerYes: "Yes, that’s fine", offerOther: "Another day",
    yes: "Done! See you {on} at {time}.", call: "All right, we’ll call you.", taken: "Someone has just taken that slot.",
    late: "This appointment has already passed. Please call us for a new one.", bye: "All right, thank you!",
    stop: "Done: we won’t write to you again and your number is off our list.", read: "We can’t read messages here, so we’ll call you. If it’s urgent, please call [phone].",
    foot: "To stop, reply STOP.", code: "Code", today: "today", tomorrow: "tomorrow", on: "on {d}",
  },
  fr: {
    bye: "D’accord, merci !", stop: "C’est fait : nous ne vous écrirons plus et votre numéro est retiré de notre liste.",
    read: "Ici nous ne pouvons pas lire les messages : nous vous appelons. En cas d’urgence, appelez le [phone].",
    foot: "Pour arrêter, répondez STOP.", code: "Code", today: "aujourd’hui", tomorrow: "demain", on: "{d}",
  },
  de: {
    bye: "In Ordnung, danke!", stop: "Erledigt: Wir schreiben Ihnen nicht mehr und haben Ihre Nummer gelöscht.",
    read: "Hier können wir Nachrichten nicht lesen: Wir rufen Sie an. Wenn es dringend ist, rufen Sie bitte [phone] an.",
    foot: "Zum Beenden STOP schreiben.", code: "Code", today: "heute", tomorrow: "morgen", on: "am {d}",
  },
  ro: {
    sorry: "Nicio problemă.", offer: "Îți convine {day} la {time}?", offerYes: "Da, e bine", offerOther: "Altă zi",
    yes: "Gata! Te așteptăm {day} la {time}.", call: "Bine, te sunăm noi.", taken: "Locul tocmai a fost luat.",
    late: "Această programare a trecut deja. Sună-ne pentru una nouă.", bye: "Bine, mulțumim!",
    stop: "Gata: nu îți mai scriem și ți-am șters numărul din listă.", read: "Aici nu putem citi mesajele: te sunăm noi. Dacă este urgent, sună la [phone].",
    foot: "Pentru a opri mesajele, scrie STOP.", code: "Cod", today: "azi", tomorrow: "mâine", on: "{d}",
  },
  ar: {
    sorry: "لا مشكلة.", offer: "هل يناسبك {day} الساعة {time}؟", offerYes: "نعم، مناسب", offerOther: "يوم آخر",
    yes: "تم! ننتظرك {day} الساعة {time}.", call: "حسنًا، سنتصل بك.", taken: "تم حجز هذا الموعد قبل قليل.",
    late: "لقد مر هذا الموعد. اتصل بنا لحجز موعد جديد.", bye: "حسنًا، شكرًا!",
    stop: "تم: لن نكتب لك مرة أخرى وحذفنا رقمك من القائمة.", read: "لا يمكننا قراءة الرسائل هنا، لذلك سنتصل بك. إذا كان الأمر عاجلًا فاتصل بالرقم [phone].",
    foot: "للإيقاف أرسل STOP.", code: "الرمز", today: "اليوم", tomorrow: "غدًا", on: "{d}",
  },
};

/** What each trade writes first (ask = the sentence the customer says yes to, hi = our first answer). */
const TRADE = {
  dentist: {
    it: {
      ask: "Sì, mandami i promemoria delle visite su WhatsApp.", hi: "Fatto, {name}! Ti scriviamo solo per ricordarti gli appuntamenti.",
      visit: "Ciao {name}, ti aspettiamo {day} alle {time}. Vieni? Rispondi con un tocco.", visitYes: "Sì, vengo", visitNo: "Non posso",
    },
    en: {
      ask: "Yes, send me reminders for my visits on WhatsApp.", hi: "Done, {name}! We only write to remind you of your appointments.",
      visit: "Hi {name}, we’re expecting you {on} at {time}. Are you coming? Just tap to answer.", visitYes: "Yes, I’m coming", visitNo: "I can’t make it",
    },
    ro: {
      ask: "Da, trimiteți-mi pe WhatsApp mesaje despre programările mele.", hi: "Gata, {name}! Îți scriem doar ca să îți amintim de programări.",
      visit: "Bună, {name}! Te așteptăm {day} la {time}. Vii? Răspunde cu o singură atingere.", visitYes: "Da, vin", visitNo: "Nu pot",
    },
    ar: {
      ask: "نعم، أرسلوا لي تذكيرًا بمواعيدي عبر واتساب.", hi: "تم يا {name}! نكتب لك فقط لتذكيرك بمواعيدك.",
      visit: "مرحبًا {name}، ننتظرك {day} الساعة {time}. هل ستأتي؟ أجب بلمسة واحدة.", visitYes: "نعم، سآتي", visitNo: "لا أستطيع",
    },
  },
  garage: {
    it: {
      ask: "Sì, avvisami su WhatsApp quando scadono revisione, tagliando e gomme.", hi: "Fatto, {name}! Ti scriviamo solo quando scadono revisione, tagliando o gomme.",
      check: "Ciao {name}, la revisione della tua auto ({what}) scade a fine {month}.", service: "Ciao {name}, è quasi ora del tagliando per la tua auto ({what}).",
      winter: "Ciao {name}, è tempo di gomme invernali per la tua auto ({what}).", summer: "Ciao {name}, è tempo di gomme estive per la tua auto ({what}).",
      slot: "Ti teniamo un posto {day} alle {time}? Rispondi con un tocco.", noSlot: "Ti chiamiamo per trovare un posto?", callYes: "Sì, chiamatemi", dueNo: "Non mi serve",
    },
    en: {
      ask: "Yes, tell me on WhatsApp when my inspection, service and tyres are due.", hi: "Done, {name}! We only write when your inspection, service or tyres are due.",
      check: "Hi {name}, the inspection for your car ({what}) runs out at the end of {month}.", service: "Hi {name}, your car ({what}) is nearly due for its service.",
      winter: "Hi {name}, it’s time for winter tyres on your car ({what}).", summer: "Hi {name}, it’s time for summer tyres on your car ({what}).",
      slot: "Shall we keep a slot for you {on} at {time}? Just tap to answer.", noSlot: "Shall we call you to find a slot?", callYes: "Yes, call me", dueNo: "I don’t need it",
    },
  },
  hotel: {
    it: {
      ask: "Sì, scrivimi su WhatsApp prima dell’arrivo e dopo la partenza.", hi: "Fatto, {name}! Ti scriviamo prima dell’arrivo e dopo la partenza, e basta.",
      before: "Ciao {name}, ti aspettiamo {day}!\n\n[before]\n\nA presto, [venue]",
      after: "Ciao {name}, grazie per il tuo soggiorno! Com’è andata? Se ti va, raccontalo su Google: aiuta chi non ci conosce. E la prossima volta scrivici qui o dal nostro sito: parli direttamente con noi.",
      review: "Racconta su Google", site: "Il nostro sito",
    },
    en: {
      ask: "Yes, write to me on WhatsApp before I arrive and after I leave.", hi: "Done, {name}! We’ll write before you arrive and after you leave, and that’s all.",
      before: "Hi {name}, we’re expecting you {on}!\n\n[before]\n\nSee you soon, [venue]",
      after: "Hi {name}, thank you for staying with us! How was it? If you like, tell people on Google: it helps those who don’t know us. And next time write to us here or on our website: you’ll talk to us directly.",
      review: "Tell Google", site: "Our website",
    },
    fr: {
      ask: "Oui, écrivez-moi sur WhatsApp avant mon arrivée et après mon départ.", hi: "C’est noté, {name} ! Nous vous écrirons avant votre arrivée et après votre départ, rien de plus.",
      before: "Bonjour {name}, nous vous attendons {day} !\n\n[before]\n\nÀ bientôt, [venue]",
      after: "Bonjour {name}, merci pour votre séjour ! Comment cela s’est-il passé ? Si vous voulez, racontez-le sur Google : cela aide ceux qui ne nous connaissent pas. Et la prochaine fois, écrivez-nous ici ou sur notre site : vous parlez directement avec nous.",
      review: "Raconter sur Google", site: "Notre site",
    },
    de: {
      ask: "Ja, schreiben Sie mir vor der Anreise und nach der Abreise auf WhatsApp.", hi: "Erledigt, {name}! Wir schreiben Ihnen vor der Anreise und nach der Abreise, sonst nicht.",
      before: "Guten Tag {name}, wir erwarten Sie {on}!\n\n[before]\n\nBis bald, [venue]",
      after: "Guten Tag {name}, danke für Ihren Aufenthalt! Wie war es? Wenn Sie mögen, erzählen Sie es auf Google: Das hilft allen, die uns noch nicht kennen. Und beim nächsten Mal schreiben Sie uns hier oder über unsere Website: So sprechen Sie direkt mit uns.",
      review: "Auf Google erzählen", site: "Unsere Website",
    },
  },
  gym: {
    it: {
      ask: "Sì, scrivimi su WhatsApp per i posti liberi e se manco da un po’.", hi: "Fatto, {name}! Ti scriviamo al massimo una volta a settimana.",
      miss: "Ciao {name}, non ti vediamo da {ago}. Ti teniamo un posto a {what} per {day} alle {time}? Rispondi con un tocco.", missYes: "Sì, ci sono", missNo: "Non ora",
      place: "Ciao {name}, si è liberato un posto a {what} per {day} alle {time}. Lo vuoi?", placeYes: "Sì, lo prendo", placeNo: "No, grazie",
      offer: "Ti va bene {what}, {day} alle {time}?", yes: "Fatto! Ti aspettiamo a {what}, {day} alle {time}.", gone: "Il posto è già stato preso. Alla prossima!", bye: "Va bene. Ci trovi quando vuoi.",
      late: "Questa lezione è già passata. Ci vediamo alla prossima!", ago: ["due settimane", "tre settimane", "quattro settimane", "più di un mese"],
    },
    en: {
      ask: "Yes, write to me on WhatsApp about free places and when I haven’t been for a while.", hi: "Done, {name}! We write once a week at most.",
      miss: "Hi {name}, we haven’t seen you for {ago}. Shall we keep you a place in {what} for {day} at {time}? Just tap to answer.", missYes: "Yes, I’m in", missNo: "Not now",
      place: "Hi {name}, a place has come up in {what} for {day} at {time}. Would you like it?", placeYes: "Yes, I’ll take it", placeNo: "No, thanks",
      offer: "Would {what} suit you, {on} at {time}?", yes: "Done! See you in {what}, {on} at {time}.", gone: "Someone has already taken the place. Next time!", bye: "All right. We’re here whenever you like.",
      late: "This class is already over. See you at the next one!", ago: ["two weeks", "three weeks", "four weeks", "more than a month"],
    },
  },
};

/** The languages this trade's messages exist in. */
export const languagesOf = (trade) => Object.keys(TRADE[trade] || {});

/** All the words of one trade in one language; English when that language isn't ready. */
export const sayings = (trade, lang) => {
  const l = TRADE[trade][lang] ? lang : "en";
  return { ...BASE[l], ...TRADE[trade][l], lang: l };
};

/** The locale for dates. Arabic keeps the digits used in Italy. */
export const LOCALE = { it: "it-IT", en: "en-GB", fr: "fr-FR", de: "de-DE", ro: "ro-RO", ar: "ar-u-nu-latn" };
