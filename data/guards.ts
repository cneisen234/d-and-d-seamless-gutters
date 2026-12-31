import type { Photo } from "@/lib/photo";
import { PHOTOS } from "./photos";

// The guards they carry, in the words of their own Leaf Guards page.

export type GuardId = "gutterRx" | "tRex" | "microMesh";

export type Guard = {
  id: GuardId;
  name: string;
  photo: Photo;
  /** One sentence a line. */
  facts: string[];
  bestFor: string;
  guarantee: string;
};

export const GUARDS: Guard[] = [
  {
    id: "gutterRx",
    name: "GutterRX",
    photo: PHOTOS.gutterRx,
    facts: [
      "American made, perforated aluminum panel.",
      "Works against moderate pine needles and “helicopters”, especially when paired with oversized downspouts.",
      "Screws into the fascia and top lip of the gutter, does not slide under the shingles.",
      "Strengthens the gutter and deflects snow and ice from sliding into the gutter, a great asset for metal roofs.",
      "Rated for 14 gallons per hour.",
      "May require the tops to be brushed off occasionally with heavy pine needles.",
      "Can be installed on new and existing gutters.",
    ],
    bestFor: "Large leaves, minimal pine needles, metal roofs, existing gutters.",
    guarantee: "25-year prorated performance guarantee!",
  },
  {
    // Their page gives this one both 25 and 20 years, so its years are left off until they've said which.
    id: "tRex",
    name: "Alu-Rex T-Rex Continuous Hanger Leaf Guard",
    photo: PHOTOS.tRex,
    facts: [
      "Perforated aluminum panel with a unique attachment system.",
      "The entire leaf guard acts as a continuous hidden hanger, providing excellent strength and ease of install.",
      "Prorated warranty against clogging, except against pine needles.",
      "To work effectively against pine needles the tops will need to be brushed off.",
      "Can only be installed with new gutter installations.",
    ],
    bestFor: "All types of leaves except heavy pine needles, metal roofs without snow bars, new gutter installations.",
    guarantee: "Performance guarantee!",
  },
  {
    id: "microMesh",
    name: "Micro Mesh Gutter Guard",
    photo: PHOTOS.microMesh,
    facts: [
      "Stainless steel micro mesh in an aluminum body panel.",
      "Very low maintenance option.",
      "Keeps out pine needles, “helicopters” and even shingle grit from entering your gutter.",
      "Can handle record amounts of rainfall.",
      "Made in the USA.",
      "Fits shingle and steel roofs.",
      "May require the tops to be brushed off occasionally for aesthetic purposes.",
    ],
    bestFor: "Max Protection, heavy rainfall, shingle grit",
    guarantee: "50-year performance guarantee!",
  },
];

export type Fit = "yes" | "partly" | "no";

export type SituationId = "needles" | "metal" | "existing";

type Situation = {
  id: SituationId;
  name: string;
  /** How each guard does there, with their own sentence for why. */
  fits: Record<GuardId, { fit: Fit; why: string }>;
};

export const SITUATIONS: Situation[] = [
  {
    id: "needles",
    name: "Heavy pine needles",
    fits: {
      gutterRx: { fit: "partly", why: "May require the tops to be brushed off occasionally with heavy pine needles." },
      tRex: { fit: "partly", why: "To work effectively against pine needles the tops will need to be brushed off." },
      microMesh: { fit: "yes", why: "Keeps out pine needles, “helicopters” and even shingle grit from entering your gutter." },
    },
  },
  {
    id: "metal",
    name: "Metal roof",
    fits: {
      gutterRx: { fit: "yes", why: "Strengthens the gutter and deflects snow and ice from sliding into the gutter, a great asset for metal roofs." },
      tRex: { fit: "partly", why: "Best For: metal roofs without snow bars" },
      microMesh: { fit: "yes", why: "Fits shingle and steel roofs." },
    },
  },
  {
    id: "existing",
    name: "Existing gutters",
    fits: {
      gutterRx: { fit: "yes", why: "Can be installed on new and existing gutters." },
      tRex: { fit: "no", why: "Can only be installed with new gutter installations." },
      microMesh: { fit: "yes", why: "We install leaf guards on both new gutter systems and gutters you already have." },
    },
  },
];
