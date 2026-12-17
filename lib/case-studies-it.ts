/**
 * Italian versions of case studies, for owners in Torino who read Lo Zio del Marketing in Italian.
 * Each one says the same as its English original in lib/content.ts, with no new claims: when the English
 * text changes, change the Italian one too. The page is app/it/lo-zio-del-marketing/turkish-bar-torino.
 */
import type { CaseStudy } from "./content";
import { loZioCasePaths } from "./lozio";

/** English slug → path of its Italian version, for hreflang links and the language switch. */
export const italianCaseStudyPaths: Record<string, string> = {
  "turkish-bar-torino": loZioCasePaths.it,
};

/** Labels the Italian case page shows in place of `category · status`. */
export const turkishBarItEyebrow = "Marketing locale · Online";

export const turkishBarIt: CaseStudy = {
  slug: "turkish-bar-torino",
  image: "/images/work/turkish-bar-torino.webp",
  cover: { metric: "300.000+", caption: "volte che Google Maps ha mostrato il bar dopo la correzione del nome" },
  name: "Turkish Bar Torino",
  tagline: "Un sito, una scheda su Google Maps e card per le recensioni sui tavoli, per un piccolo bar in un parco",
  published: true,
  category: "Growth consulting",
  status: "Live",
  schemaType: "CreativeWork",
  url: "https://turkishbartorino.it/",
  role: "Titolare di Lo Zio del Marketing: strategia, sito web, Google Maps, SEO locale e card NFC per le recensioni",
  organization: "Lo Zio del Marketing, per Turkish Bar (Parco Braccini, Torino)",
  summary:
    "Per Turkish Bar, un bar a chiosco all'aperto nel Parco Braccini di Torino, Lo Zio del Marketing ha corretto e collegato la scheda su Google Maps, ha costruito un sito veloce in italiano e in inglese e ha messo card NFC sui tavoli. Un tocco apre una pagina con due pulsanti: lasciare una recensione su Google o guardare il menu.",
  impact: {
    problem:
      "Un piccolo bar a chiosco in un parco: molto amato, ma su Google Maps con il nome sbagliato, senza sito, senza menu online e con dieci recensioni su Google, mentre i bar nelle liste di Torino ne hanno centinaia. Chi si trovava bene non aveva un modo rapido per dirlo.",
    mechanism:
      "Meno fatica a ogni passaggio: un tocco dal tavolo al modulo delle recensioni di Google. Prima della richiesta, un grazie e la promessa del locale di rispondere a tutti (reciprocità), e la stessa richiesta per tutti, senza filtri per i clienti scontenti. Pulsanti che dicono esattamente cosa succede, un solo pulsante principale ben visibile per schermata, e le informazioni su cui Google ordina i locali vicini, scritte ovunque allo stesso modo.",
    stack: [
      "Sito web (italiano e inglese)",
      "Google Business Profile",
      "SEO locale e dati strutturati",
      "Card NFC per i tavoli",
      "Google Search Console",
      "Call to action e testi",
    ],
    outcome:
      "Online su turkishbartorino.it. Un controllo SEO indipendente (The HOTH) ha dato al sito il voto A, con A+ per SEO on-page, ricerca con l'IA, link e usabilità. Google PageSpeed gli dà 99 su telefono e 100 su computer. Search Console conta le impressioni del sito su Google dal 12 dicembre 2026.",
  },
  metrics: [
    { value: "99 / 100", label: "Punteggio Google PageSpeed su telefono / computer" },
    { value: "A", label: "Voto di un controllo SEO indipendente, A+ per SEO on-page e ricerca con l'IA" },
    { value: "1 tocco", label: "Dalla card sul tavolo a una recensione su Google o al menu" },
  ],
  tradeoffs: [
    "Nessuna domanda “com'è andata?” prima del pulsante per la recensione. Mandare su Google solo i clienti contenti viola le regole di Google, quindi tutti ricevono la stessa richiesta, e la pagina dice che anche una critica aiuta.",
    "Le recensioni mostrate sul sito sono copiate parola per parola e non vengono mai segnalate a Google come valutazioni a stelle, perché Google non permette a un'attività di farlo con le recensioni su sé stessa.",
    "Una voce del menu compare solo con il prezzo e gli allergeni (i 14 allergeni UE), così chi legge non trova mai un'informazione tirata a indovinare.",
    "Le visite sono contate senza cookie, così nessun banner dei cookie si mette tra il cliente e il menu. Search Console mostra cosa ha cercato la gente per trovare il bar.",
    "La pagina delle recensioni è tenuta fuori da Google (noindex): è per chi è seduto al bar, non per la ricerca.",
    "Ogni pagina diventa semplice HTML prima di andare online, così Google legge ogni prezzo e la pagina si vede prima che si carichi qualsiasi script.",
  ],
  decisionLog: [
    {
      challenge: "È Google Maps a decidere dove va a bere chi è nei dintorni, e mostrava il bar con il nome sbagliato.",
      hypothesis: "Una scheda Google corretta e completa è la leva più forte per una piccola attività locale, più del sito.",
      method:
        "Nome corretto su Google Maps, ruolo di gestore del Business Profile e sito collegato, con nome, indirizzo e telefono scritti allo stesso modo sul sito, nella scheda e nei dati strutturati.",
      outcome:
        "Google ha contato più di 300.000 visualizzazioni della scheda con il nome corretto. Il controllo SEO ha trovato il profilo completo e collegato al sito.",
    },
    {
      challenge:
        "Ai clienti il bar piaceva, ma lasciavano di rado una recensione: su Google Maps il modulo è a diversi tocchi di distanza.",
      hypothesis: "Ridurre il percorso a un solo tocco al tavolo, finché la visita è ancora fresca, porta più clienti a lasciarne una.",
      method:
        "Card NFC sui tavoli. Un telefono avvicinato alla card apre turkishbartorino.it/recensione/: un breve grazie, poi “Scrivi una recensione su Google”, che apre direttamente il modulo delle recensioni di Google.",
      outcome: "Entrambi i pulsanti stanno nella prima schermata di ogni telefono provato, fino a un vecchio iPhone SE, senza scorrere.",
    },
    {
      challenge: "Una card che chiede soltanto qualcosa non dà al cliente un motivo per toccarla.",
      hypothesis: "Unire la richiesta a ciò che il cliente vuole in quel momento, il menu, rende la card utile da toccare.",
      method:
        "Un secondo pulsante, più discreto: “Guarda il menu e i prezzi”. Apre un menu fatto per il telefono sotto il sole: testo grande e scuro su fondo chiaro, prezzi e allergeni, e niente JavaScript, così si apre subito anche con poco segnale.",
      outcome: "Una card fa due lavori: il menu mentre si ordina, la recensione all'uscita.",
    },
    {
      challenge:
        "La gente cerca in italiano e in inglese “bar all'aperto Torino” o “where to study in Turin”, e gli assistenti IA rispondono con quello che riescono a leggere e di cui si fidano.",
      hypothesis:
        "Una pagina che scrive ogni informazione in testo semplice, in entrambe le lingue, con dati strutturati, viene abbinata a quelle ricerche.",
      method:
        "Pagine in italiano e in inglese collegate con hreflang, dati strutturati per il bar e il suo menu, risposte scritte con le stesse parole che la gente usa per cercare, una scheda informativa per gli assistenti IA (llms.txt), una sitemap, Google Search Console e un avviso a Bing dopo ogni modifica.",
      outcome: "Voto del controllo SEO: A, con A+ per SEO on-page e A+ per la ricerca con l'IA (GEO), e 1.263 parole di contenuto vero.",
    },
    {
      challenge: "Chi visita da telefono vuole tre cose: il menu, come arrivare e se il bar è aperto adesso.",
      hypothesis:
        "Pulsanti che dicono esattamente cosa succede, con un solo pulsante principale ben visibile per schermata, trasformano una visita alla pagina in una visita al bar.",
      method:
        "“Guarda menu e prezzi” e “Come arrivare” nella prima schermata, l'indicazione “Aperto ora · chiude alle 22:00” sull'ora di Torino, “Vieni a trovarci” nella barra in alto, e le richieste per i gruppi già scritte in un messaggio WhatsApp per il cliente.",
      outcome: "La prima schermata dice cos'è, dov'è, se è aperto, il menu e come arrivare, e ognuna di queste cose è a un tocco di distanza.",
    },
    {
      challenge: "Un piccolo bar non ha nessuno che si occupi del sito, così la maggior parte dei siti dei bar invecchia o si rompe piano piano.",
      hypothesis: "Un sito che si pubblica e si controlla da solo resta corretto senza che il locale debba occuparsene.",
      method:
        "Progettato e costruito con agenti di programmazione IA: React, TypeScript e Tailwind, trasformato in semplice HTML prima di andare online, ospitato su Vercel, con le foto in piccoli file AVIF e i font serviti dal sito stesso. Controlli automatici bloccano la pubblicazione se una pagina danneggerebbe la ricerca o violerebbe una regola del sito, per esempio due titoli principali, un collegamento tra le lingue mancante o una voce del menu senza allergeni. Un editor via WhatsApp per prezzi e orari è costruito e testato.",
      outcome: "Ogni modifica va online da sola, e niente che danneggi la ricerca o mostri un prezzo sbagliato riesce a passare.",
    },
  ],
  featureList: [
    "Sito in italiano e in inglese su turkishbartorino.it",
    "Menu completo con prezzi e i 14 allergeni UE",
    "Una pagina del menu fatta per il telefono, per i tavoli",
    "Card NFC sui tavoli che aprono una pagina per recensioni e menu",
    "Indicazione “aperto ora” sull'ora di Torino",
    "Indicazioni, chiamata e WhatsApp con un tocco",
    "Richieste per i gruppi scritte come messaggio WhatsApp",
    "Scheda Google Business Profile corretta e collegata al sito",
    "Dati strutturati per Google e una scheda informativa per gli assistenti IA",
    "Google Search Console e Bing IndexNow",
    "Conteggio delle visite senza cookie",
    "Tre grandezze del testo, meno animazioni e alto contrasto",
  ],
  keywords: [
    "SEO locale",
    "Google Business Profile",
    "Card NFC per le recensioni",
    "Call to action",
    "Marketing per bar e ristoranti",
    "Google Search Console",
    "Generative Engine Optimization",
    "Architettura delle scelte",
  ],
  vision: {
    title: "Come un tocco sul tavolo diventa una recensione",
    paragraphs: [
      "La maggior parte dei clienti contenti non scrive mai una recensione. Non perché non voglia, ma perché servono troppi passaggi: aprire Google Maps, cercare il bar, scorrere, trovare il pulsante, accedere. Nel frattempo se ne sono già andati.",
      "Così la richiesta arriva al tavolo. Su ogni tavolo c'è una piccola card NFC, lo stesso chip che si usa per pagare con il telefono. Il cliente avvicina il telefono e si apre una pagina. Nessuna app, niente da installare. Chi ha un telefono senza NFC può inquadrare un codice QR.",
    ],
    points: [
      {
        title: "Prima un grazie",
        body: "La pagina si apre con “Grazie della visita!” e la promessa del locale: leggiamo ogni recensione e rispondiamo a tutte.",
      },
      {
        title: "Due pulsanti, nient'altro",
        body: "Quello luminoso apre il modulo delle recensioni di Google. Quello discreto apre menu e prezzi. Tutti e due sono nella prima schermata di qualsiasi telefono.",
      },
      {
        title: "La stessa richiesta per tutti",
        body: "Nessuna stella da scegliere prima, nessun filtro per i clienti scontenti. Google lo vieta, e le recensioni oneste sono quelle di cui la gente si fida.",
      },
      {
        title: "Le recensioni aiutano sulla mappa",
        body: "Google ordina i locali vicini anche in base alle recensioni: quante sono e quanto sono buone. Più recensioni oneste aiutano il bar a comparire quando qualcuno qui vicino cerca, e le risposte del locale mostrano ai nuovi clienti che qualcuno ascolta.",
      },
      {
        title: "Veloce anche con il Wi-Fi del bar",
        body: "La pagina non ha JavaScript e pesa circa 9 KB, così si apre subito anche con poco segnale.",
      },
      {
        title: "Fuori dalla ricerca, apposta",
        body: "La pagina delle recensioni è per i clienti al bar, quindi resta fuori da Google. Quello che la gente trova cercando è il sito principale.",
      },
    ],
  },
};
