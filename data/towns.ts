/** Degrees north, and degrees west. */
export type Place = [north: number, west: number];

/** Each town they serve, and its page. The addresses are the ones on their own site. Mio, their own town, has none. */
type Town = {
  name: string;
  href?: string;
  /** Where it lies. */
  at: Place;
  /** Where its name stands on the map, so no two meet. */
  side: "left" | "right" | "below";
};

const pageOf = (end: string) => `/locations/seamless-gutters-in-${end}`;

export const TOWNS: Town[] = [
  { name: "Mio", at: [44.652, 84.13], side: "below" },
  { name: "Alpena", href: pageOf("alpena-mi"), at: [45.062, 83.433], side: "left" },
  { name: "Gaylord", href: pageOf("gaylord-mi"), at: [45.025, 84.677], side: "right" },
  { name: "Grayling", href: pageOf("grayling-mi"), at: [44.663, 84.711], side: "below" },
  { name: "Harrisville", href: pageOf("harrisville-mi"), at: [44.658, 83.295], side: "left" },
  { name: "Hubbard Lake", href: pageOf("hubbard-lake-mi"), at: [44.874, 83.587], side: "left" },
  { name: "Lewiston", href: pageOf("lewiston-mi"), at: [44.884, 84.306], side: "left" },
  { name: "Oscoda", href: pageOf("oscoda-mi"), at: [44.42, 83.331], side: "right" },
  { name: "Tawas City", href: pageOf("tawas-city-east-tawas"), at: [44.27, 83.521], side: "left" },
  { name: "West Branch", href: pageOf("west-branch-mi"), at: [44.276, 84.235], side: "left" },
];
