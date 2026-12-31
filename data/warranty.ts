// Their 25 year warranty, in the words of their own Warranty page.

import type { ReactNode } from "react";

export type PartId = "coil" | "hangers" | "caps" | "corners" | "downspouts" | "elbows";

/** The parts their page names. */
export const PARTS: { id: PartId; name: string }[] = [
  { id: "coil", name: "Gutter coil" },
  { id: "hangers", name: "Hangers" },
  { id: "caps", name: "End caps" },
  { id: "corners", name: "Corners" },
  { id: "downspouts", name: "Downspouts" },
  { id: "elbows", name: "Elbows" },
];

const EVERY = PARTS.map(({ id }) => id);

/** `on`: the parts it speaks for. */
export type Guarantee = { words: ReactNode; on: PartId[] };

/** The last one of the workmanship ones holds links, so the page writes it. */
export const MATERIALS: Guarantee[] = [
  {
    words:
      "Guarantee against defects in the materials used in the gutter system. This includes the gutter coil, hangers, end caps, downspouts, elbows and other seamless gutter system materials installed by D & D Seamless Gutters.",
    on: EVERY,
  },
  { words: "Guarantee against premature rusting, corrosion, or deterioration of the gutter materials.", on: EVERY },
];

export const WORKMANSHIP: Guarantee[] = [
  { words: "Guarantee against leaks from the corners or endcaps of the gutter system.", on: ["corners", "caps"] },
  { words: "Guarantee against workmanship in the manner that downspouts are constructed and attached to the building.", on: ["downspouts", "elbows"] },
];

/** The makers' own warranties, as PDFs. */
export const PDFS = {
  gutterRx: "/warranties/gutter-rx.pdf",
  tRex: "/warranties/t-rex.pdf",
  hydroFlow: "/warranties/hydro-flo.pdf",
};
