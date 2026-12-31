// The hero through the year. These lines are ours to write, and say only what's true on D & D's own pages.

import garden from "@/public/photos/garden.webp";
import blueHome from "@/public/photos/blue-home-fall.webp";
import trailer from "@/public/photos/trailer.webp";
import winterCabin from "@/public/photos/winter-cabin.webp";
import { INSTALLATION, LEAF_GUARDS, REPAIR, SNOW_BARS } from "@/lib/pages";
import type { Season } from "@/lib/seasons";

export const SEASONS: Season[] = [
  {
    id: "winter",
    says: "Snow slides off a metal roof all at once, and it can take the gutter with it. Snow bars hold it in place.",
    link: { href: SNOW_BARS, label: "Snow Bars" },
    photo: winterCabin,
    alt: "Northern Michigan cabin covered in snow",
  },
  {
    id: "spring",
    says: "Everything that piled up all winter starts to melt. If your gutters sag or leak, this is when you’ll see it.",
    link: { href: REPAIR, label: "Gutter Repair" },
    photo: trailer,
    alt: "The D & D Seamless Gutters trailer at a home with new gutters",
  },
  {
    id: "summer",
    says: "Most gutters leak where the pieces meet. Ours are made in one piece, right at your house.",
    link: { href: INSTALLATION, label: "Gutter Installation" },
    photo: garden,
    alt: "Seamless gutters on a brick home in Mio, Michigan, above a flower garden",
  },
  {
    id: "fall",
    says: "The maple, oak and pine drop everything into open gutters. Leaf guards keep it out.",
    link: { href: LEAF_GUARDS, label: "Leaf Guards" },
    photo: blueHome,
    alt: "White seamless gutters on a blue home in West Branch, Michigan, under fall leaves",
  },
];
