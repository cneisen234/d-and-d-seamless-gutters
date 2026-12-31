import type { Photo } from "@/lib/photo";

export type Post = {
  /** The end of its page's address, so it never changes once it's out there. */
  slug: string;
  title: string;
  /** A sentence or two, for the list and for Google. */
  summary: string;
  /** What its writer wrote, as HTML. It's cleaned where it's shown. */
  html: string;
  photo?: Photo;
  /** Like "2026-01-31". */
  day: string;
};
