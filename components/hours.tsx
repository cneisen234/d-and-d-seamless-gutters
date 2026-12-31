import { business } from "@/lib/d-d-seamless-gutters";
import type { WeekHours } from "@/lib/hours";
import { OpenStatus } from "./open-status";

/** Open or closed right now, and the hours in their words. */
export function Hours({ hours }: { hours: WeekHours }) {
  return (
    <div>
      <OpenStatus hours={hours} />
      <p>{business.hoursSaid}</p>
    </div>
  );
}
