import type { WeekHours } from "@/lib/hours";
import { OpenStatus } from "./open-status";

/** The sign they leave in people's yards: whether somebody answers the phone right now. */
export function YardSign({ hours }: { hours: WeekHours }) {
  return (
    <div data-yard-sign>
      <div>
        <OpenStatus hours={hours} />
        <p>Real People on the Phone, Monday to Saturday, 8am to 5pm</p>
      </div>
    </div>
  );
}
