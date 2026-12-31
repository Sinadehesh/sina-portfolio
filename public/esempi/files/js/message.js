// The text WhatsApp (or the email) opens with. The customer always sees it
// and sends it themselves: this site never sends or stores a request.

/**
 * hello:   the first line, in the visitor's language
 * lines:   [["Arrivo", "venerdì 9 gennaio"], ...]
 * italian: the same lines in Italian when the visitor reads another
 *          language, so the staff understand it at a glance; else null
 * tag:     only for example sites: "(Esempio Fatto!)"
 */
export function compose({ hello, lines, italian = null, tag = "" }) {
  const clean = (list) => list.filter(([, v]) => v).map(([k, v]) => (k ? `${k}: ${v}` : v));
  const out = [tag ? `${tag} ${hello}` : hello];
  const mine = clean(lines);
  if (mine.length) out.push("", ...mine);
  if (italian) {
    const [first = "", ...rest] = italian.filter(([, v]) => v).map(([k, v]) => (k ? `${k} ${v}` : v));
    // The first part is often a sentence of its own ("Ciao! Vorrei ... ."): the details then follow it.
    const own = /[.!?]$/.test(first);
    const details = rest.join(", ");
    const line = own ? [first, details && `${details[0].toUpperCase()}${details.slice(1)}.`].filter(Boolean).join(" ") : `${[first, ...rest].join(", ")}.`;
    if (first) out.push("", `In italiano: ${line}`);
  }
  return out.join("\n");
}

export const whatsapp = (number, text) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
export const email = (address, subject, text) => `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;

export const fill = (text, vars) => text.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));

/** "giovedì 8 gennaio", shorter ("gio 8"), or only the date ("8 gennaio"). */
export function dayName(date, locale, style = "long") {
  const how = { long: { weekday: "long", day: "numeric", month: "long" }, short: { weekday: "short", day: "numeric" }, date: { day: "numeric", month: "long" } }[style];
  const name = new Intl.DateTimeFormat(locale, { ...how, timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
  if (style === "short") return name.replace(/[.,،]/g, "");
  return locale.startsWith("fr") ? name.replace(/(^| )1 /, "$11er ") : name; // "vendredi 1er janvier"
}

/** "18:30" stays as it is, except in English: "6:30pm". */
export function timeName(hhmm, lang) {
  if (lang !== "en") return hhmm;
  const h = Number(hhmm.slice(0, 2)) % 24;
  const m = hhmm.slice(3);
  return `${h % 12 || 12}${m === "00" ? "" : `:${m}`}${h < 12 ? "am" : "pm"}`;
}
