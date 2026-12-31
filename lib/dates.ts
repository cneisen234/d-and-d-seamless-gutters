import { business } from "@/lib/d-d-seamless-gutters";

export const SECOND = 1000;

const written = (options: Intl.DateTimeFormatOptions, timeZone: string) => new Intl.DateTimeFormat("en-US", { ...options, timeZone });

/** A moment where the business is, piece by piece. */
const partsOf = (options: Intl.DateTimeFormatOptions, at: Date) =>
  Object.fromEntries(
    written(options, business.timeZone)
      .formatToParts(at)
      .map((p) => [p.type, p.value]),
  );

/** The day it is where the business is, as "2026-01-31". */
export function dayOf(at: Date): string {
  const { year, month, day } = partsOf({ year: "numeric", month: "2-digit", day: "2-digit" }, at);
  return `${year}-${month}-${day}`;
}

export const thisYear = () => Number(dayOf(new Date()).slice(0, 4));

/** A day has no time zone of its own, so it's written as it stands. */
const noon = (day: string) => new Date(`${day}T12:00:00Z`);

/** "Saturday, January 31", with the year when it isn't this one. */
export function dayText(day: string): string {
  const year = Number(day.slice(0, 4)) === thisYear() ? undefined : "numeric";
  return written({ weekday: "long", month: "long", day: "numeric", year }, "UTC").format(noon(day));
}

/** "9 AM" or "2:30 PM", from "14:30". */
export function timeText(time: string): string {
  const [hour, minute] = time.split(":").map(Number);
  return `${hour % 12 || 12}${minute ? `:${String(minute).padStart(2, "0")}` : ""} ${hour < 12 ? "AM" : "PM"}`;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** Minutes since Sunday began, where the business is. */
export function minuteOfWeek(at: Date): number {
  const { weekday, hour, minute } = partsOf({ weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }, at);
  return (WEEKDAYS.indexOf(weekday) * 24 + Number(hour)) * 60 + Number(minute);
}
