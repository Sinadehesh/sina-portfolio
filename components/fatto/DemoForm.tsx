"use client";

import { useEffect, useState } from "react";

export interface DemoFormCopy {
  subject: string;
  intro: string;
  venue: string;
  placeholder: string;
  optional: string;
  package: string;
  clear: string;
  button: string;
  /** The WhatsApp button, where it says more than "WhatsApp". */
  chat?: string;
  note: string;
  noteWhatsApp: string;
  fallback: string;
  copy: string;
  copied: string;
  manual: string;
}

function usePitchTag() {
  const [tag, setTag] = useState("");
  useEffect(() => {
    const pitch = new URLSearchParams(location.search).get("pitch");
    if (pitch === "photo" || pitch === "maps") setTag(pitch === "photo" ? " [Foto]" : " [Maps]");
  }, []);
  return tag;
}

function ChatIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="23" height="23">
      <path d="M3.3 17.1A10 10 0 1 1 7 20.7L2 22z" strokeLinejoin="round" />
      <path fill="currentColor" stroke="none" d="M8.2 6.5c.5 0 .7.1.9.6l1 2.3c.2.5.1.7-.2 1l-.8 1c.8 1.6 2 2.7 3.7 3.4l1-1.2c.2-.3.5-.3.9-.1l2.4 1.1c.3.2.4.3.4.6-.1 1.6-1.4 2.6-3 2.5-3.5-.5-7.5-4-8.3-7.4-.5-1.6.1-3.2 1.4-3.8Z" />
    </svg>
  );
}

export function WhatsAppLink({ number, intro, label }: { number: string; intro: string; label: string }) {
  const tag = usePitchTag();
  return (
    <a className="fp-btn fp-btn-ink ft-primary" href={"https://wa.me/" + number + "?text=" + encodeURIComponent(intro + tag)}
      data-contact="whatsapp" referrerPolicy="no-referrer" target="_blank" rel="noopener noreferrer">
      <ChatIcon />{label}
    </a>
  );
}

/** Compose on the visitor's device. No form submission, storage or analytics containing their details. */
export default function DemoForm({ copy, email, whatsapp }: {
  copy: DemoFormCopy;
  email: string;
  whatsapp: string;
}) {
  const [preferMail, setPreferMail] = useState(!whatsapp);
  const [chosen, setChosen] = useState("");
  const [trial, setTrial] = useState<{ intro: string; interest: string } | null>(null);
  const [venue, setVenue] = useState("");
  const [status, setStatus] = useState<"copied" | "manual" | "">("");
  const tag = usePitchTag();

  useEffect(() => {
    const value = new URLSearchParams(location.search).get("pitch");
    if (value === "photo" || value === "maps") {
      document.querySelector<HTMLElement>(".fp")?.setAttribute("data-pitch", value);
      // Keep explicitly assigned outreach groups across language switches.
      document.querySelectorAll<HTMLAnchorElement>(".fp a[hreflang]").forEach((a) => {
        const url = new URL(a.href);
        url.searchParams.set("pitch", value);
        a.href = url.href;
      });
    }
    const pick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('.fp a[href="#demo"]');
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      setPreferMail(!whatsapp || link.dataset.channel === "mail");
      setChosen(link.dataset.package || "");
      const { intro, interest, venue } = link.dataset;
      setTrial(intro && interest ? { intro, interest } : null);
      if (venue !== undefined) setVenue(venue);
      setStatus("");
    };
    document.addEventListener("click", pick);
    return () => document.removeEventListener("click", pick);
  }, [whatsapp]);

  const subject = copy.subject + tag;
  const message = [trial?.intro || copy.intro, venue.trim(), chosen && copy.package + " “" + chosen + "”."].filter(Boolean).join("\n");
  const mailto = "mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(message);
  const gmail = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(email) +
    "&su=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(message);
  const chat = "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(message + tag);

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(message + tag);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  return (
    <div className="ft-compose">
      <label className="fp-field">
        <span>{copy.venue} <em>({copy.optional})</em></span>
        <input autoComplete="organization" maxLength={128} placeholder={copy.placeholder}
          value={venue} onChange={(e) => { setVenue(e.target.value); setStatus(""); }} />
      </label>
      {(chosen || trial) && (
        <p className="ft-choice">{!trial && copy.package} <strong>{trial?.interest || chosen}</strong>{" "}
          <button type="button" className="fp-link" onClick={() => { setChosen(""); setTrial(null); setStatus(""); }}>{copy.clear}</button>
        </p>
      )}
      <a className="fp-btn fp-btn-ink ft-primary" data-contact={preferMail ? "mail" : "whatsapp"}
        href={preferMail ? mailto : chat} target={preferMail ? undefined : "_blank"} rel="noopener noreferrer" referrerPolicy="no-referrer">
        {preferMail ? copy.button : <><ChatIcon /> {copy.chat ?? "WhatsApp"}</>}
      </a>
      <div className="ft-options">
        {whatsapp && (preferMail
          ? <a className="fp-link" data-contact="whatsapp" href={chat} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          : <a className="fp-link" data-contact="mail" href={mailto}>{copy.button}</a>)}
        <a className="fp-link" data-contact="gmail" href={gmail} target="_blank" rel="noopener noreferrer">Gmail</a>
        <button type="button" className="fp-link ft-js" onClick={copyDraft}>{copy.copy}</button>
      </div>
      <p className="ft-note">{preferMail ? copy.note : copy.noteWhatsApp}</p>
      <div role="status" className="ft-note">{status && copy[status]}</div>
      {status === "manual" && <textarea aria-label={copy.copy} readOnly rows={4} value={message + tag} onFocus={(e) => e.target.select()} />}
      <p className="ft-address">{copy.fallback} <strong>{email}</strong></p>
    </div>
  );
}
