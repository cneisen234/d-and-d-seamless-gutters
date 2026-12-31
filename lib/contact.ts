import { TOWNS } from "@/data/towns";
import { choice, email, longText, optional, phone, text } from "@/lib/checks";

/** What's saved, and what people read. */
export const TOWN_CHOICES: Record<string, string> = Object.fromEntries([...TOWNS.map(({ name }) => [name, name]), ["other", "Somewhere else"]]);

const heard = {
  search: "Web Search (Google, Bing, Yahoo)",
  ai: "Ai Search (ChatGPT, Gemini, Claude)",
  social: "Social Media (Facebook, Instagram)",
  friend: "Friend or Family Referral",
  billboards: "Billboards",
  signs: "Yard Signs",
  vehicle: "Vehicle Wrap",
};

export const HEARD: Record<string, string> = heard;

export const contact = {
  name: "contact",
  checks: {
    name: text("your full name"),
    email: email("your email address"),
    phone: phone("your phone number"),
    town: optional(choice("your town", TOWN_CHOICES)),
    heard: optional(choice("how you heard about us", heard)),
    message: longText("your comments"),
  },
};
