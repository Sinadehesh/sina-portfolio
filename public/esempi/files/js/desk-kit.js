// The small pieces every part of the staff's page is made of: putting things
// on the screen, titles, buttons and fields, and days in words.

import { plusDays } from "./when.js";
import { dayName, timeName, timeInWords, fill } from "./message.js";
import { deskWords } from "./desk-text.js";

export const $ = (s, el = document) => el.querySelector(s);
export const $$ = (s, el = document) => [...el.querySelectorAll(s)];
export const esc = (x) => String(x ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
export const cfg = JSON.parse($("#cfg").textContent);
export const { trade } = cfg;
export const t = deskWords(cfg.lang, trade);

const svg = (d) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
export const ICON = {
  phone: svg("M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A18 18 0 0 1 3 5a2 2 0 0 1 2-2z"),
  tick: svg("M4 12.5l5 5L20 6.5"), close: svg("M6 6l12 12M18 6L6 18"), plus: svg("M12 5v14M5 12h14"), less: svg("M5 12h14"),
  moved: svg("M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4"), free: svg("M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"), chat: svg("M4 20l1.4-4.2A8 8 0 1 1 9 19z"), alert: svg("M12 4v10M12 19v.5"),
  gift: svg("M3 8h18v4H3zM5 12v8h14v-8M12 8v12M12 8c-1-4-6-5-6-2 0 2 3 2 6 2zM12 8c1-4 6-5 6-2 0 2-3 2-6 2z"),
};

// ---------- days, numbers and people in words ----------

/** What day and time it is in Italy, as the server said last (or the example's own day). */
export const clock = { date: "", minutes: 0 };
export const today = () => clock.date;
export const nowAt = () => `${clock.date}T${String(Math.floor(clock.minutes / 60)).padStart(2, "0")}:${String(clock.minutes % 60).padStart(2, "0")}`;
export const near = (date) => (date === today() ? t.today : date === plusDays(today(), 1) ? t.tomorrow : "");
/** "domani", "giovedì 14 gennaio"; inside an English sentence "on Thursday 14 January". */
export const dayIn = (date) => near(date) || `${cfg.lang === "en" ? "on " : ""}${dayName(date, t.locale)}`;
/** A day, or a day and a time: "2027-01-14T10:00" -> "domani alle 10:00". */
export const moment = (slot) => (!slot ? "" : slot.length > 10 ? fill(t.at, { day: dayIn(slot.slice(0, 10)), time: timeInWords(slot.slice(11, 16), cfg.lang) }) : dayIn(slot));
/** Short, for lists: "domani, 10:00", "gio 14, 10:00"; weeks away "6 nov", a year away "6 nov 2028". */
export function brief(slot) {
  const date = slot.slice(0, 10);
  const away = (n) => date > plusDays(today(), n) || date < plusDays(today(), -n);
  const month = (year) => new Intl.DateTimeFormat(t.locale, { day: "numeric", month: "short", ...year, timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
  const day = near(date) || (away(300) ? month({ year: "numeric" }) : away(20) ? month() : dayName(date, t.locale, "short"));
  return slot.length > 10 ? `${day}, ${timeName(slot.slice(11, 16), cfg.lang)}` : day;
}
export const money = (x) => new Intl.NumberFormat(t.locale, { style: "currency", currency: "EUR" }).format(x);
export const number = (phone) => (/^39\d{10}$/.test(phone) ? `+39 ${phone.slice(2, 5)} ${phone.slice(5, 8)} ${phone.slice(8)}` : `+${phone}`);
export const by = (f) => (a, b) => String(f(a)).localeCompare(String(f(b)));

// ---------- on the screen ----------

/** Puts new contents in place, only when something changed, and leaves the keyboard where it was. */
export function put(id, html) {
  const el = $(`#${id}`);
  if (!el || el.shown === html) return false;
  const at = el.contains(document.activeElement) && document.activeElement.dataset.k;
  el.innerHTML = el.shown = html;
  if (at) $(`[data-k="${CSS.escape(at)}"]`, el)?.focus();
  return true;
}
/** A title. On the example pages the staff's page is a part of a bigger one, so each title is one level lower. */
export const head = (text, id = "", n = 2) => `<h${n + (cfg.demo ? 1 : 0)} class="${["", "d-title", "d-h", "d-h3"][n]}"${id ? ` id="${id}" tabindex="-1"` : ""}>${esc(text)}</h${n + (cfg.demo ? 1 : 0)}>`;
export const button = (what, text, data = {}, cls = "btn small", more = "") => `<button type="button" class="${cls}"${more} data-do="${what}" data-k="${what}-${Object.values(data).join("-")}"${Object.entries(data).map(([k, x]) => ` data-${k}="${esc(x)}"`).join("")}>${text}</button>`;
/** A button with only a picture: its name is read out and shown when the mouse rests on it. */
export const small = (what, icon, name, data) => button(what, icon, data, "d-ic", ` title="${esc(name)}" aria-label="${esc(name)}"`);
export const callLink = (p, full = true) => (p?.phone ? `<a class="${full ? "btn small line" : "d-ic"}" href="tel:+${esc(p.phone)}" title="${esc(`${t.call} ${p.name}`)}"${full ? "" : ` aria-label="${esc(`${t.call} ${p.name}`)}"`}>${ICON.phone}${full ? esc(t.call) : ""}</a>` : "");
export const field = (id, label, input, hint = "") => `<div class="f"><label for="${id}">${esc(label)}</label>${input}${hint ? `<p class="hint" id="${id}-h">${esc(hint)}</p>` : ""}</div>`;
export const input = (id, attrs = "") => `<input id="${id}" name="${id}" autocomplete="off" ${attrs}>`;
export const chips = (name, label, options, now, what = "set") => `<div class="f" role="group" aria-label="${esc(label)}"><span class="lab">${esc(label)}</span><div class="chips">${options.map(([x, text]) => `<button type="button" class="chip" data-do="${what}" data-k="${name}-${esc(x)}" data-name="${name}" data-value="${esc(x)}" aria-pressed="${String(x) === String(now)}">${esc(text)}</button>`).join("")}</div></div>`;
export const dayInput = (id, value = "") => input(id, `type="date" min="${today()}" max="${plusDays(today(), 800)}" value="${value}"`);
export const timeInput = (id) => input(id, `maxlength="8" aria-describedby="${id}-h"`);
export const value = (id) => ($(`#${id}`)?.value || "").trim();

export const rows = (list) => `<ul class="d-rows">${list.join("")}</ul>`;
export const none = (text) => `<p class="d-none">${esc(text)}</p>`;
/** The first ones of a long list; the rest after a tap. */
export const some = (list, max = 8) => (list.length > max + 2 ? `${rows(list.slice(0, max))}<details class="d-more"><summary>${esc(fill(t.more, { n: list.length - max }))}</summary>${rows(list.slice(max))}</details>` : rows(list));

/** A code to scan, as the server drew it (club/src/index.js). */
export const qrPicture = ({ size, path }) => `<svg class="d-qr" viewBox="-4 -4 ${size + 8} ${size + 8}" role="img" aria-label="QR"><path d="${esc(path)}"/></svg>`;
/** Copies a link. Where copying is not allowed the button turns into the link itself, already selected. */
export async function copyLink(b, link) {
  try {
    await navigator.clipboard.writeText(link);
    b.textContent = t.qr.copied;
  } catch {
    const box = Object.assign(document.createElement("input"), { value: link, readOnly: true, className: "d-copy" });
    b.replaceWith(box);
    box.select();
  }
}
/** For the small crosses: the first tap asks, a second one within four seconds does it. */
export function twice(b, work) {
  if (b.classList.contains("sure")) return work();
  b.classList.add("sure");
  b.textContent = t.dropSure;
  setTimeout(() => {
    b.classList.remove("sure");
    b.innerHTML = ICON.close;
  }, 4000);
}

let timer;
/** A line at the bottom of the screen that goes away by itself. */
export function say(text) {
  const note = $("#said");
  if (!note) return;
  note.textContent = text;
  note.hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => (note.hidden = true), 5000);
}
