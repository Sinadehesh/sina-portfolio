"use client";

import { useEffect, useState, type FormEvent } from "react";

export interface DemoFormCopy {
  subject: string;
  intro: string;
  venue: string;
  city: string;
  phone: string;
  optional: string;
  package: string;
  packageUnsure: string;
  button: string;
  note: string;
  noteWhatsApp: string;
  photo: string;
  fallback: string;
}

/**
 * The page's one ask. Nothing is stored or sent by the site: the button opens the visitor's own email
 * (or WhatsApp, once there is a business number) with the message already written.
 */
export default function DemoForm({
  copy,
  packages,
  email,
  whatsapp,
}: {
  copy: DemoFormCopy;
  /** Package names. A link with `data-package="<name>"` anywhere on the page picks one here. */
  packages: string[];
  email: string;
  whatsapp: string;
}) {
  const [chosen, setChosen] = useState("");

  useEffect(() => {
    const pick = (e: MouseEvent) => {
      const name = (e.target as Element | null)?.closest<HTMLElement>("[data-package]")?.dataset.package;
      if (name) setChosen(name);
    };
    document.addEventListener("click", pick);
    return () => document.removeEventListener("click", pick);
  }, []);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const line = (label: string, key: string) => {
      const value = String(data.get(key) ?? "").trim();
      return value ? `${label}: ${value}` : "";
    };
    const details = [line(copy.venue, "venue"), line(copy.city, "city"), line(copy.phone, "phone"), line(copy.package, "package")].filter(Boolean);
    const text = [copy.intro, details.join("\n"), copy.photo].join("\n\n");
    window.location.href = whatsapp
      ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`
      : `mailto:${email}?subject=${encodeURIComponent(copy.subject)}&body=${encodeURIComponent(text)}`;
  };

  return (
    <form onSubmit={submit} className="fp-card bg-white p-6 text-[#202020] sm:p-8">
      <div className="grid gap-4">
        <label className="fp-field">
          <span>{copy.venue}</span>
          <input name="venue" required maxLength={80} autoComplete="organization" />
        </label>
        <label className="fp-field">
          <span>{copy.city}</span>
          <input name="city" required maxLength={60} autoComplete="address-level2" />
        </label>
        <label className="fp-field">
          <span>
            {copy.phone} <em>{copy.optional}</em>
          </span>
          <input name="phone" type="tel" maxLength={30} autoComplete="tel" />
        </label>
        <label className="fp-field">
          <span>{copy.package}</span>
          <select name="package" value={chosen || copy.packageUnsure} onChange={(e) => setChosen(e.target.value)}>
            {[copy.packageUnsure, ...packages].map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <button type="submit" className="fp-btn mt-2 w-full">
          {copy.button}
        </button>
      </div>
      <p className="mt-4 text-[0.95rem] leading-relaxed">{whatsapp ? copy.noteWhatsApp : copy.note}</p>
      <p className="mt-2 text-[0.95rem] leading-relaxed">
        {copy.fallback}{" "}
        <a href={`mailto:${email}`} className="inline-block font-semibold break-words underline underline-offset-4">
          {email}
        </a>
      </p>
    </form>
  );
}
