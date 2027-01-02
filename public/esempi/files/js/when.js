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

/** "2027-01" and 12 -> "2028-01" */
export function plusMonths(month, n) {
  const [y, m] = month.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1 + n, 1)).toISOString().slice(0, 7);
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

/**
 * Nothing left to book on this date: the business is closed, or it said so.
 * page:  0 = anything they have, otherwise one room of a hotel
 * full:  [["2026-12-31", 0], ["2027-01-02", 3], ...], where 0 = the whole business
 * rooms: the rooms on offer: once each of them is taken, the hotel is full too
 */
export function isFull(date, page, { full = [], special = {}, rooms = [] }) {
  if (special[date] && !special[date].length) return true;
  const taken = (p) => full.some(([d, x]) => d === date && x === p);
  return taken(0) || (page ? taken(page) : rooms.length > 0 && rooms.every(taken));
}

/** The first night of a stay that can't be booked, or null when all of them can. */
export function takenNight(from, to, page, cfg) {
  for (let date = from; date < to; date = plusDays(date, 1)) if (isFull(date, page, cfg)) return date;
  return null;
}

/** The next dates with at least one time to ask for and a place left. */
export function askDays(hours, special, now, count, full = []) {
  const out = [];
  for (let i = 0; i < 60 && out.length < count; i++) {
    const date = plusDays(now.date, i);
    if (!isFull(date, 0, { full }) && askTimes(date, hours, special, now).length) out.push(date);
  }
  return out;
}

/** The first day with a place left, only when the days before it are full: else null. */
export function firstFree(hours, special, now, full) {
  const [free] = askDays(hours, special, now, 1, full);
  return free && free !== askDays(hours, special, now, 1)[0] ? free : null;
}

/**
 * The gym's next seven days, today first.
 * slots:   [{ id, page, day, starts, minutes, trainer }]
 * changes: [{ slot, date, state, starts, trainer }]   one lesson on one date:
 *          "off" = cancelled, "full" = no places left, "on" = it takes place;
 *          starts and trainer only when they are not the usual ones
 * special: days with other hours: closed days have no classes, and on a
 *          shorter day a class outside the hours is cancelled, unless it was
 *          given a time of its own for that day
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
        const off = change?.state === "off" || (!change?.starts && !inside(starts));
        return { ...s, starts, trainer: change?.trainer || s.trainer, off, full: !off && change?.state === "full", moved: starts !== s.starts };
      })
      .sort((a, b) => a.starts.localeCompare(b.starts));
    return { date, lessons };
  });
}
