// The services as their Home page lists them.

import { PHOTOS } from "@/data/photos";
import { INSTALLATION, LEAF_GUARDS, REPAIR, SNOW_BARS } from "@/lib/pages";
import type { Photo } from "@/lib/photo";

export type Service = { name: string; words: string; href: string; photo: Photo };

export const SERVICES: Service[] = [
  {
    name: "Gutter Installation",
    words: "expertly fitted gutters to protect your home",
    href: INSTALLATION,
    photo: PHOTOS.cedarPorch,
  },
  {
    name: "Leaf Guards",
    words: "protection from debris and preventing clogs",
    href: LEAF_GUARDS,
    photo: PHOTOS.meshGuard,
  },
  {
    name: "Snow Bars",
    words: "hold snow on a metal roof so it cannot tear your gutters off",
    href: SNOW_BARS,
    photo: PHOTOS.snowBars,
  },
  {
    name: "Gutter Maintenance",
    words: "leaks, sagging and damage caused by storms",
    href: REPAIR,
    photo: PHOTOS.lift,
  },
  {
    name: "Downspout Installation",
    words: "proper drainage to avoid water damage",
    href: INSTALLATION,
    photo: PHOTOS.copper,
  },
];
