/** Four of their 50 finishes, each one from a photo of their work. Its color is in globals.css. */
export const FINISHES = [
  { id: "white", name: "White" },
  { id: "black", name: "Black" },
  { id: "copper", name: "Copper" },
  { id: "tan", name: "Tan" },
] as const;

export type Finish = (typeof FINISHES)[number]["id"];
