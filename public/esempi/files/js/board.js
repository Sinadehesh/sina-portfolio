// The gym's timetable: the server writes it, and the browser writes it again
// when the day changes or a class starts, so it is always today's.

import { toMinutes, weekOf } from "./when.js";
import { compose, whatsapp, dayName, timeName, fill } from "./message.js";

const GO = '<svg class="i flip" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/**
 * The link behind one "Prova" button: WhatsApp with class, day and time already
 * written, or the booking system the gym already uses.
 */
export function tryLink(cfg, name, nameIt, date, starts) {
  if (cfg.online) return fill(cfg.online, { date });
  const w = cfg.w;
  const hello = fill(w.hello, { class: name, day: dayName(date, cfg.locale), time: timeName(starts, cfg.lang) });
  const italian = cfg.lang === "it" ? null : [["", `vorrei provare ${nameIt}, ${dayName(date, "it-IT")} alle ${starts}`]];
  return whatsapp(cfg.wa, compose({ hello, lines: [], italian, tag: cfg.tag }));
}

/** "Oggi", "Domani", then "sab 3". */
export const dayLabel = (i, date, cfg) => (i === 0 ? cfg.w.today : i === 1 ? cfg.w.tomorrow : dayName(date, cfg.locale, "short"));

/** The day the timetable opens on: today, or, once today has nothing left to try, the next day that has. */
export function openingDay(week, cfg, now) {
  const i = week.findIndex((d, n) => d.lessons.some((l) => !l.off && !l.full && cfg.classes[l.page].open && (n > 0 || toMinutes(l.starts) > now.minutes)));
  return Math.max(0, i);
}

/** The classes of one day; today, only the ones not over yet. now is null for the days after today. */
export function lessonsHtml(day, cfg, now) {
  const w = cfg.w;
  const left = now ? day.lessons.filter((l) => now.minutes < toMinutes(l.starts) + l.minutes) : day.lessons;
  if (!left.length) return `<p class="b-none">${esc(day.closed ? w.closed : day.lessons.length ? w.over : now ? w.none : w.noneDay)}</p>`;
  const state = (l) => (l.off ? "off" : now && now.minutes >= toMinutes(l.starts) ? "now" : l.full ? "full" : "");
  const next = now ? left.find((l) => !l.off && !l.full && toMinutes(l.starts) > now.minutes) : null;
  const rows = left.map((l) => {
    const p = cfg.classes[l.page];
    const s = state(l);
    const wait = l === next ? toMinutes(l.starts) - now.minutes : 0;
    const flag = s === "off" ? w.off : s === "now" ? w.now : s === "full" ? w.full : l === next ? (wait < 90 ? fill(w.inMin, { n: wait }) : fill(w.inHours, { n: Math.round(wait / 60) })) : l.moved ? fill(w.moved, { t: timeName(l.starts, cfg.lang) }) : "";
    const can = p.open && !s;
    return `<li class="lesson ${s}${l === next ? " next" : ""}"><time>${esc(timeName(l.starts, cfg.lang))}</time><div><a class="l-name" href="${esc(p.href)}">${esc(p.name)}</a><span class="l-info">${esc([l.trainer && fill(w.with, { name: l.trainer }), fill(w.min, { n: l.minutes })].filter(Boolean).join(" · "))}</span></div>${flag ? `<em>${esc(flag)}</em>` : ""}${can ? `<a class="try" href="${esc(tryLink(cfg, p.name, p.nameIt, day.date, l.starts))}" target="_blank" rel="noopener" aria-label="${esc(`${w.try}: ${p.name}, ${timeName(l.starts, cfg.lang)}`)}">${esc(w.try)}</a>` : ""}</li>`;
  });
  return `<ol class="lessons">${rows.join("")}</ol>`;
}

/** The next lessons of one class (who.page) or one trainer (who.trainer), each with its own "Prova" button. */
export function nextHtml(cfg, who, now) {
  const w = cfg.w;
  return weekOf(cfg.slots, cfg.changes, now.date, cfg.special)
    .flatMap((d) => d.lessons.map((l) => ({ ...l, date: d.date })))
    // By the trainer of that day: someone who stands in for a colleague has the lesson on their own page.
    .filter((l) => (who.page ? l.page === Number(who.page) : l.trainer === who.trainer))
    .filter((l) => l.date > now.date || toMinutes(l.starts) > now.minutes)
    .slice(0, 7)
    .map((l) => {
      const p = cfg.classes[l.page];
      const time = timeName(l.starts, cfg.lang);
      const day = dayName(l.date, cfg.locale);
      const info = [time, who.page ? l.trainer && fill(w.with, { name: l.trainer }) : p.name].filter(Boolean).join(" · ");
      const end = l.off || l.full
        ? `<em>${esc(l.off ? w.off : w.full)}</em>`
        : p.open
          ? `<a class="try" href="${esc(tryLink(cfg, p.name, p.nameIt, l.date, l.starts))}" target="_blank" rel="noopener" aria-label="${esc(`${w.try}: ${p.name}, ${day}, ${time}`)}">${esc(w.try)}${GO}</a>`
          : "";
      return `<li${l.off ? ' class="off"' : ""}><span><b>${esc(day)}</b> <span>${esc(info)}</span></span>${end}</li>`;
    })
    .join("");
}
