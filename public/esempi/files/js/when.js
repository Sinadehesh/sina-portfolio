// Dates and opening hours, the same on the server and in the visitor's
// browser. Dates are "YYYY-MM-DD", times are "HH:MM", always Italian time.
// hours:   [[day, opens, closes], ...] with day 0 = Monday
// special: { "2027-01-06": [] (closed) or [["10:00", "14:00"], ...] }

/** Date and minutes past midnight in Italy right now. */
export function romeNow(now = new Date()) {
  const o = {};
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Rome", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(now);
  for (const p of parts) o[p.type] = p.value;
  return { date: `${o.year}-${o.month}-${o.day}`, minutes: Number(o.hour) * 60 + Number(o.minute) };
}

export const toMinutes = (hhmm) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5));
export const toTime = (minutes) => `${String(Math.floor(minutes / 60) % 24).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

export function plusDays(date, n) {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}

/** 0 = Monday ... 6 = Sunday. */
export const weekday = (date) => (new Date(`${date}T12:00:00Z`).getUTCDay() + 6) % 7;

/** Whole nights between two dates. */
export const nights = (from, to) => Math.round((Date.parse(`${to}T12:00:00Z`) - Date.parse(`${from}T12:00:00Z`)) / 86400000);

/** The opening times on one date: a special day wins over the normal week. */
export const rowsOn = (date, hours, special) => special[date] || hours.filter((h) => h[0] === weekday(date)).map((h) => [h[1], h[2]]);

/**
 * Open or closed now?
 * Returns { closes: "20:00" } when open, { opens: "09:00", inDays: 1 } when
 * closed, or {} if there is no opening in the next week.
 */
export function openState(hours, special, now) {
  // Yesterday counts too: a bar that closes at 2am is still open after midnight.
  for (const back of [0, -1]) {
    for (const [a, b] of rowsOn(plusDays(now.date, back), hours, special)) {
      const start = toMinutes(a);
      const end = toMinutes(b) <= start ? toMinutes(b) + 1440 : toMinutes(b);
      const at = now.minutes - back * 1440;
      if (at >= start && at < end) return { closes: b };
    }
  }
  for (let i = 0; i < 8; i++) {
    const next = rowsOn(plusDays(now.date, i), hours, special)
      .map((r) => r[0])
      .filter((t) => i > 0 || toMinutes(t) > now.minutes)
      .sort()[0];
    if (next) return { opens: next, inDays: i };
  }
  return {};
}

/** The full hours a customer can ask for on a date: 9:00, 10:00 ... never one that has passed. */
export function askTimes(date, hours, special, now) {
  const out = [];
  for (const [a, b] of rowsOn(date, hours, special)) {
    const end = toMinutes(b) <= toMinutes(a) ? 1440 : toMinutes(b);
    for (let m = Math.ceil(toMinutes(a) / 60) * 60; m + 60 <= end; m += 60) {
      if (date > now.date || m > now.minutes + 30) out.push(toTime(m));
    }
  }
  return out;
}

/** The next dates with at least one time to ask for. */
export function askDays(hours, special, now, count) {
  const out = [];
  for (let i = 0; i < 30 && out.length < count; i++) {
    const date = plusDays(now.date, i);
    if (askTimes(date, hours, special, now).length) out.push(date);
  }
  return out;
}

/**
 * The gym's next seven days, today first.
 * slots:   [{ id, page, day, starts, minutes, trainer }]
 * changes: [{ slot, date, starts }]   starts null = cancelled that day
 * special: days with other hours: closed days have no classes, and on a
 *          shorter day a class outside the hours is cancelled
 */
export function weekOf(slots, changes, today, special = {}) {
  return Array.from({ length: 7 }, (_, i) => {
    const date = plusDays(today, i);
    const open = special[date];
    if (open && !open.length) return { date, lessons: [], closed: true };
    const inside = (t) => !open || open.some(([a, b]) => t >= a && (t < b || b <= a));
    const lessons = slots
      .filter((s) => s.day === weekday(date))
      .map((s) => {
        const change = changes.find((c) => c.slot === s.id && c.date === date);
        const starts = change?.starts || s.starts;
        return { ...s, starts, off: change ? change.starts === null : !inside(starts), moved: Boolean(change?.starts) && change.starts !== s.starts };
      })
      .sort((a, b) => a.starts.localeCompare(b.starts));
    return { date, lessons };
  });
}
