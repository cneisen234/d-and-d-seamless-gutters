// Opening hours: how they're written, and whether they're open at a given minute.

import { timeText } from "@/lib/dates";

/**
 * By day, Sunday is 0, in hours after midnight: 9.5 is 9:30 AM, 24 is midnight at the end of the day. Null is closed.
 * Pilot Light keeps them the same way.
 */
export type WeekHours = Record<string, { open: number; close: number } | null>;

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const HOUR = 60;
const DAY = 24 * HOUR;
const WEEK = DAYS.length * DAY;

const clock = (minutes: number) => timeText(`${Math.floor((minutes % DAY) / HOUR)}:${String(minutes % HOUR).padStart(2, "0")}`);

/** From and to, in minutes since Sunday began. */
type Stretch = { from: number; to: number };

function stretchOn(hours: WeekHours, day: number): Stretch | null {
  const h = hours[day];
  return h && { from: day * DAY + Math.round(h.open * HOUR), to: day * DAY + Math.round(h.close * HOUR) };
}

/** Every time they're open in a week. One that runs through midnight is one stretch. */
function stretches(hours: WeekHours): Stretch[] {
  const all: Stretch[] = [];
  for (let day = 0; day < DAYS.length; day++) {
    const today = stretchOn(hours, day);
    const before = all.at(-1);
    if (today && before?.to === today.from) before.to = today.to;
    else if (today) all.push(today);
  }
  const first = all[0];
  const last = all.at(-1);
  if (first && last && first !== last && first.from === 0 && last.to === WEEK) {
    last.to += first.to;
    all.shift();
  }
  return all;
}

/** "Open until 5 PM", or "Closed. Opens Tuesday at 9 AM". `now` is in minutes since Sunday began. */
export function openNow(hours: WeekHours, now: number): { isOpen: boolean; words: string } {
  const all = stretches(hours);
  const current = all.find(({ from, to }) => (now >= from && now < to) || now + WEEK < to);
  if (current) return { isOpen: true, words: current.to - current.from >= WEEK ? "Open 24 hours" : `Open until ${clock(current.to)}` };
  if (!all.length) return { isOpen: false, words: "Closed" };

  const opens = now + Math.min(...all.map(({ from }) => (from - now + WEEK) % WEEK));
  const daysAway = Math.floor(opens / DAY) - Math.floor(now / DAY);
  const when = daysAway === 0 ? "" : daysAway === 1 ? "tomorrow " : `${DAYS[Math.floor(opens / DAY) % DAYS.length]} `;
  return { isOpen: false, words: `Closed. Opens ${when}at ${clock(opens)}` };
}
