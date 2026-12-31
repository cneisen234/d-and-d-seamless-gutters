import { business } from "@/lib/d-d-seamless-gutters";
import type { WeekHours } from "@/lib/hours";

/**
 * Where the hours come in. Null when they can't be read: they stand on every page, and the rest of the page must still
 * open.
 */
export const hoursNow = async (): Promise<WeekHours | null> => business.hours;
