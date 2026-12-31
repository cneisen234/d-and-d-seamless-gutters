// A town's own page: their words, as data in data/town-pages/. {license}, {street} and {zip} stand for the business's own.

import type { Photo } from "@/lib/photo";

/** Where a phrase leads: "call", "write", or a page of ours. "call" and "write" say the number or address themselves. */
type Leads = { to: string; words?: string };
/** A phrase about one of their blog posts. It's a link once that post is on the site. */
type AboutPost = { post: string; words: string };

/** Words, plain or leading somewhere. */
export type Phrase = string | ((Leads | AboutPost | { words: string }) & { bold?: boolean });

export type Block = { kind: "words"; words: Phrase[] } | { kind: "list" | "steps"; items: Phrase[][] } | { kind: "table"; heads: string[]; rows: Phrase[][][] };

export type Part = { title: string; blocks: Block[] };

export type TownPage = {
  title: string;
  metaTitle: string;
  description: string;
  /** Who wrote it. */
  byline: string;
  /** What stands under that, about the owner. */
  about: string[];
  lead: Phrase[][];
  services?: { title: string; items: { name: string; words: string; href: string }[] };
  parts: Part[];
  warranty: Block[];
  /** What this page adds to why people choose them. */
  more: { name: string; words: string }[];
  questions: { title: string; items: { asks: string; answer: Phrase[][] }[] };
};

export type TownShown = TownPage & {
  /** Its name in the list of towns. */
  town: string;
  /** Beside the parts with the most to read. */
  photos: Photo[];
};
