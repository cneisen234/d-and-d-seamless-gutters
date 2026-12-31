import type { StaticImageData } from "next/image";
import { dayOf } from "@/lib/dates";
import type { Link } from "@/lib/pages";

const IN_ORDER = ["winter", "spring", "summer", "fall"] as const;

export type SeasonId = (typeof IN_ORDER)[number];

export type Season = {
  id: SeasonId;
  says: string;
  /** The service it calls for. */
  link: Link;
  photo: StaticImageData;
  alt: string;
};

const MONTHS = 12;
const MONTHS_EACH = MONTHS / IN_ORDER.length;

/** The season it is in Mio now. December starts winter, March spring, June summer and September fall. */
export function seasonNow(): SeasonId {
  const month = Number(dayOf(new Date()).slice(5, 7));
  return IN_ORDER[Math.floor((month % MONTHS) / MONTHS_EACH)];
}
