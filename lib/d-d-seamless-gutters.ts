// The facts about the business, each once, with where it came from.

import type { WeekHours } from "@/lib/hours";

type Business = {
  name: string;
  /** As their page titles have it. */
  titleName: string;
  isDemo: boolean;
  /** What Google shows. */
  description: string;
  slogan: string;
  license: string;
  licenseNumber: string;
  /** Every time on the site is this clock's. */
  timeZone: string;
  /** Like (989) 555-0123. */
  phone: string;
  email: string;
  /** Where the site lives, with nothing after it. */
  url: string;
  hours: WeekHours;
  /** The same hours in their words. */
  hoursSaid: string;
  address: { street: string; town: string; state: string; zip: string };
};

const LICENSE = "262100290"; // Their website

export const business: Business = {
  name: "D & D Seamless Gutters", // Google
  titleName: "D&D Seamless Gutters", // Their website
  isDemo: true,
  description: "Seamless gutter installation, repair, leaf guards and snow bars in Mio, Lewiston, Hubbard Lake, Alpena and across Northern Michigan. 25-year limited warranty.", // Their website, what Google shows of it
  slogan: "“Seamless from start to finish!”", // Their website
  license: `Licensed & Insured (MI License #${LICENSE})`, // Their website
  licenseNumber: LICENSE, // Their website
  timeZone: "America/Detroit",
  phone: "(989) 555-0123", // DEMO
  email: "hello@example.com", // DEMO
  url: "https://d-and-d-seamless-gutters.vercel.app", // DEMO
  hours: {
    0: null,
    1: { open: 8, close: 17 },
    2: { open: 8, close: 17 },
    3: { open: 8, close: 17 },
    4: { open: 8, close: 17 },
    5: { open: 8, close: 17 },
    6: { open: 8, close: 17 },
  }, // Their website
  hoursSaid: "Monday - Saturday / 8AM to 5PM", // Their website
  address: {
    street: "1490 N Perry Creek Rd", // Google
    town: "Mio", // Google
    state: "MI", // Google
    zip: "48647", // Google
  },
};
