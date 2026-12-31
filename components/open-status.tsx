"use client";

import { useSyncExternalStore } from "react";
import { SECOND, minuteOfWeek } from "@/lib/dates";
import { openNow, type WeekHours } from "@/lib/hours";

const LOOK_AGAIN = 10 * SECOND;

const watchClock = (tell: () => void) => {
  const timer = setInterval(tell, LOOK_AGAIN);
  return () => clearInterval(timer);
};

/** Whether they're open right now. The browser looks at the clock, because the page may have been made hours ago. */
export function OpenStatus({ hours }: { hours: WeekHours }) {
  const now = useSyncExternalStore(
    watchClock,
    () => minuteOfWeek(new Date()),
    () => null,
  );
  const status = now === null ? null : openNow(hours, now);
  return (
    <p data-open-status data-open={status?.isOpen}>
      {status?.words}
    </p>
  );
}
