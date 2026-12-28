"use client";

import { useEffect, useState, type ReactNode } from "react";
import { WhatsAppLink } from "./DemoForm";
import type { FattoLang } from "@/lib/fatto";

const trialIds = {
  it: ["maps", "recensioni", "tessera", "social"],
  en: ["maps", "reviews", "loyalty", "social"],
};

const journeys = {
  it: [
    ["Farmi trovare", "«Siete aperti oggi?»", "Guarda la tua scheda con gli occhi di un cliente. Si capisce subito se sei aperto, quanto costa e come arrivare? Tengo aggiornati orari, foto e contatti e collego il menu o il listino.", "vorrei farmi trovare più facilmente su Google Maps."],
    ["Recensioni", "«Dove vi lascio una recensione?»", "Appoggia una card al banco. Con il telefono il cliente apre la pagina e sceglie se scrivere una recensione. L’invito è uguale per tutti, qualunque sia stata l’esperienza.", "vorrei rendere più facile lasciare una recensione."],
    ["Farli tornare", "«Quanti timbri mi mancano?»", "Il cliente salva la tessera sul telefono e vede quanto manca al premio. Prova a segnare una visita. Nell’esempio il primo timbro è di benvenuto. Scegli tu la regola e il premio.", "mi interessa la tessera fedeltà per far tornare i clienti."],
    ["Social", "«Cosa c’è di nuovo oggi?»", "Una novità del tuo locale può diventare una foto, un breve video o un invito. Guarda come racconterei lo stesso aperitivo sui tre canali. Con questo pacchetto mi occupo dei post ogni giorno.", "vorrei pubblicare ogni giorno sui social."],
  ],
  en: [
    ["Get found", "“Are you open today?”", "Check your listing as a customer. Can you see today’s hours, prices and directions? I keep your photos, hours and contact details current and link your menu or price list.", "I’d like nearby customers to find me on Google Maps."],
    ["Get reviews", "“Where can I leave a review?”", "Put a card on the counter. Customers tap with their phones and choose whether to write a review. Everyone gets the same invitation, whatever their experience.", "I’d like to make it easier for customers to leave reviews."],
    ["Bring them back", "“How many stamps to go?”", "Customers save the card on their phones and see how close they are to a reward. Try adding a visit. This example starts with a welcome stamp. You choose the rules and reward.", "I’m interested in a loyalty card to bring customers back."],
    ["Social posts", "“What’s new today?”", "One update from your business can become a photo, a short video or an invitation. Try the same aperitivo on three channels. This plan covers daily posting for you.", "I’d like help with daily social posts."],
  ],
} as const;

const mapChecks = {
  it: [
    ["Orari", "Controlla il prossimo festivo. Se l’orario cambia, inserisci l’orario speciale così chi organizza la visita sa quando venire.", "Vorrei sistemare gli orari su Google Maps."],
    ["Ingresso", "Prova il percorso a piedi. Se termina sul retro, correggi il segnaposto. Aggiungi una foto della porta vista dalla strada.", "Vorrei rendere più facile trovare l’ingresso su Google Maps."],
    ["Prezzi", "Apri il listino dal telefono. Se trovi solo una vecchia foto, collega una versione leggibile con i prezzi di oggi.", "Vorrei far trovare il listino aggiornato su Google Maps."],
    ["Prenotazioni", "Prova a prenotare dalla scheda. Controlla che il numero arrivi alla reception e che il link porti direttamente alla prenotazione.", "Vorrei rendere più chiare le modalità di prenotazione su Google Maps."],
  ],
  en: [
    ["Hours", "Check the next public holiday. If your hours change, set special hours so customers can plan their visit.", "I’d like to correct my hours on Google Maps."],
    ["Entrance", "Try walking directions. If they end at the back door, move the pin. Add a photo of the entrance from the street.", "I’d like to make my entrance easier to find on Google Maps."],
    ["Prices", "Open your price list on a phone. If you only see an old photo, link to a readable version with today’s prices.", "I’d like customers to find current prices on Google Maps."],
    ["Booking", "Try booking from the listing. Check that the number reaches reception and the link takes you straight to the booking page.", "I’d like to make booking instructions clearer on Google Maps."],
  ],
};

const captions = {
  it: [
    "Foto del tagliere appena preparato. «Il primo aperitivo della sera è pronto. Dalle 18 ti aspettiamo in cortile.»",
    "Video di 8 secondi. Ghiaccio nel bicchiere, fetta d’arancia, tagliere sul tavolo. Testo in chiusura «Aperitivo in cortile dalle 18».",
    "«Stasera apriamo il cortile per l’aperitivo dalle 18. Se venite in gruppo, scriveteci per riservare un tavolo.»",
  ],
  en: [
    "Photo of a freshly made sharing board. “First aperitivo of the evening, ready to go. See you in the courtyard from 6.”",
    "Eight-second video. Ice falls into a glass, an orange slice lands on the rim, a sharing board reaches the table. End with “Courtyard aperitivo from 6 pm”.",
    "“The courtyard opens for aperitivo tonight at 6. Bringing friends? Message us to set a table aside.”",
  ],
};

function Loyalty({ it }: { it: boolean }) {
  const [stamps, setStamps] = useState(1);
  const left = 5 - stamps;
  return (
    <div className="ft-loyalty">
      <strong>{it ? "Tessera di prova" : "Sample loyalty card"}</strong>
      <div className="ft-stamps" aria-hidden="true">
        {[1,2,3,4,5].map(i => <span key={i}>{stamps >= i ? <b>★</b> : i}</span>)}
      </div>
      <p aria-live="polite">
        {left === 0 ? (it ? "Premio sbloccato nella demo!" : "Demo reward unlocked!") :
          it ? (left === 1 ? "Ancora una visita per il premio." : `Ancora ${left} visite per il premio.`)
            : `${left} more ${left === 1 ? "visit" : "visits"} until your reward.`}
      </p>
      <button type="button" className="ft-trial-action" onClick={() => setStamps(left ? stamps + 1 : 1)}>
        {left ? (it ? "Simula una visita" : "Simulate a visit") : (it ? "Riprova" : "Try again")}
      </button>
    </div>
  );
}

function Review({ it, clinic }: { it: boolean; clinic: boolean }) {
  const [step, setStep] = useState(0);
  return (
    <div aria-live="polite">
      {step === 0 ? (
        <button type="button" className="ft-nfc" onClick={() => setStep(1)}>
          <svg width="37" height="37" aria-hidden="true" viewBox="0 0 42 42" stroke="currentColor" fill="none" strokeWidth="3.5" strokeLinecap="round">
            <path d="M7 16Q10 21 7 26M15 12Q20 21 15 30M23 8Q31 21 23 34M31 4Q42 21 31 38" />
          </svg>
          <strong>{it ? "Tocca la card" : "Tap the card"}</strong>
          <small>{it ? "Simulazione al banco" : "Counter demo"}</small>
        </button>
      ) : (
        <>
          <strong>{it ? "Grazie della visita!" : "Thanks for visiting!"}</strong>
          {step === 1 && <div className="ft-review-options">
            <button type="button" onClick={() => setStep(2)}>{it ? "Lascia una recensione" : "Leave a review"}</button>
            <button type="button" onClick={() => setStep(3)}>{clinic ? (it ? "Orari dello studio" : "Practice hours") : (it ? "Vedi il menu" : "View the menu")}</button>
          </div>}
          {step === 2 && <p>{it ? "Qui si aprirebbe Google. Questa è una prova, nessuna recensione viene pubblicata." : "This would open Google. This is a demo and no review will be posted."}</p>}
          {step === 3 && (clinic ? <p>{it ? "Orari di esempio" : "Sample opening hours"}<br />{it ? "Lun – Ven · 9 – 17" : "Mon – Fri · 9 am to 5 pm"}</p> : <p>{it ? "Menu di esempio" : "Sample menu"}<br />Caffè €1,20 · Cappuccino €1,50</p>)}
          <button type="button" className="fp-link" onClick={() => setStep(step === 1 ? 0 : 1)}>{it ? "Indietro" : "Back"}</button>
        </>
      )}
    </div>
  );
}

function Social({ lang }: { lang: FattoLang }) {
  const [channel, setChannel] = useState(0);
  return (
    <div>
      <strong>{lang === "it" ? "Esempio · Aperitivo in cortile" : "Example · Courtyard aperitivo"}</strong>
      <div className="ft-channels">
        {["Instagram", "TikTok", "Facebook"].map((item, i) => <button key={item} type="button" aria-pressed={i === channel} onClick={() => setChannel(i)}>{item}</button>)}
      </div>
      <p aria-live="polite">{captions[lang][channel]}</p>
    </div>
  );
}

export default function CustomerTrial({ lang, packages, whatsapp, hands }: {
  lang: FattoLang;
  packages: { title: string; price: string }[];
  whatsapp: string;
  hands: ReactNode[];
}) {
  const it = lang === "it";
  const [goal, setGoal] = useState(0);
  const [venue, setVenue] = useState("");
  const [clinic, setClinic] = useState(false);
  const [check, setCheck] = useState<number | null>(null);
  const ids = trialIds[lang];
  // An owner can open one specific example straight from a shared message.
  useEffect(() => {
    let frame = 0;
    const showExample = () => {
      const index = ids.indexOf(location.hash.slice(1));
      if (index < 0) return;
      setGoal(index);
      if (index > 1) setClinic(false);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => document.getElementById(ids[index])?.scrollIntoView({ block: "start" }));
    };
    showExample();
    window.addEventListener("hashchange", showExample);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", showExample);
    };
  }, [ids]);
  function chooseGoal(index: number) {
    setGoal(index);
    history.replaceState(history.state, "", "#" + ids[index]);
  }
  const finding = goal === 0 && check !== null ? mapChecks[lang][check] : null;
  const options = journeys[lang];
  const [label, headline, detail, request] = options[goal];
  const plan = packages[[0,0,1,2][goal]];
  const greeting = it ? "Ciao Sina, " : "Hi Sina, ";
  const ask = it ? " Mi fai vedere una demo gratuita per la mia attività?" : " Could I see a free demo for my business?";
  const clinicLine = clinic ? (it ? " Per uno studio medico o dentistico." : " For a medical or dental practice.") : "";
  const intro = greeting + (finding?.[2] || request) + clinicLine + ask;
  const fullMessage = intro + (venue.trim() ? "\n" + venue.trim() : "");
  const maps = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(venue.trim() || "Turkish Bar Torino Via Osasco 21A");
  return (
    <div className="ft-trial" data-animate="">
      <label className="ft-clinic ft-js">
        <input type="checkbox" checked={clinic} onChange={(e) => { setClinic(e.target.checked); setCheck(null); if (goal > 1) chooseGoal(0); }} />
        {it ? "Gestisco uno studio medico o dentistico" : "I run a medical or dental practice"}
      </label>
      <div className="ft-goals ft-js" role="group" aria-label={it ? "Il tuo obiettivo" : "Your goal"}>
        {options.map(([name],i) => (clinic && i > 1) ? null : (
          <button key={i} id={ids[i]} aria-pressed={goal === i} aria-controls="ft-experience" type="button" onClick={() => chooseGoal(i)}>
            <span className={"ft-art ft-art-" + i}>{hands[i]}</span>
            <span className="fp-title">{name}</span>
          </button>
        ))}
      </div>
      <div id="ft-experience" className="ft-experience">
        <div className="ft-play" key={goal}>
          {goal === 0 && <div>
            <label htmlFor="ft-lookup"><strong>{it ? "Come appari su Maps?" : "How do you look on Maps?"}</strong></label>
            <input id="ft-lookup" className="ft-js" value={venue} maxLength={100} onChange={e => setVenue(e.target.value)}
              placeholder={it ? "Nome attività e città" : "Business name and town"} />
            <a className="ft-trial-action" href={maps} target="_blank" rel="noopener noreferrer">
              {venue.trim() ? (it ? "Cerca su Google Maps" : "Search Google Maps") : (it ? "Guarda Turkish Bar su Maps" : "See Turkish Bar on Maps")}{" "}
              <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" className="inline-block align-middle" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2"><path d="M3 13 13 3M4 3h9v9" /></svg>
            </a>
            <small>{it ? "Si apre Google Maps in una nuova scheda." : "Opens Google Maps in a new tab."}</small>
          </div>}
          {goal === 1 && <Review it={it} clinic={clinic} />}
          {goal === 2 && <Loyalty it={it} />}
          {goal === 3 && <Social lang={lang} />}
        </div>
        <div className="ft-recommend">
          <div aria-live="polite">
            <h3 className="fp-title">{headline}</h3>
            <p>{clinic && goal === 0
              ? (it ? "Chi cerca lo studio trova subito orari, ingresso e indicazioni per prenotare? Controlla la scheda dal telefono." : "Can patients find your hours, entrance and booking details? Open your listing on a phone.")
              : detail}</p>
            {goal === 0 && <div className="ft-check ft-js">
              <p>{it ? "Cosa vuoi controllare?" : "What would you like to check?"}</p>
              <div role="group" aria-label={it ? "Controlla la scheda" : "Check your listing"}>
                {[0, 1, clinic ? 3 : 2].map((id) => (
                  <button key={id} type="button" aria-pressed={check === id} onClick={() => setCheck(check === id ? null : id)}>{mapChecks[lang][id][0]}</button>
                ))}
              </div>
              {finding && <p className="ft-tip">{finding[1]}</p>}
            </div>}
            {clinic ? <p className="ft-match">{it ? "Solo informazioni approvate dal direttore sanitario. Nessuna promozione o tessera. Concordiamo il preventivo insieme." : "Only information approved by the medical director. No promotions or loyalty schemes. We agree on a custom quote."}</p>
              : <p className="ft-match"><a href="#price"><strong>{plan.title}</strong> · {plan.price}</a></p>}
          </div>
          {venue.trim() && goal !== 0 && <p className="ft-business">{venue.trim()}{" "}<button type="button" className="fp-link" onClick={() => setVenue("")}>{it ? "Rimuovi" : "Remove"}</button></p>}
          <div className="ft-actions">
            {whatsapp && <WhatsAppLink number={whatsapp} intro={fullMessage} label={it ? "Per la mia attività" : "Try it for my business"} />}
            <a className="fp-link" data-channel="mail" data-intro={intro} data-interest={finding ? label + " · " + finding[0] : label}
               data-venue={venue.trim()} href="#demo">{it ? "Via email" : "By email"}</a>
          </div>
        </div>
      </div>
    </div>
  );
}
