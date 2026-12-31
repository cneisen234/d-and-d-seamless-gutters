// Every page of the site, once. The header, the footer and the sitemap all read this list. The addresses are the ones
// on their own site, so what they've earned in Google carries over.

export type Link = { href: string; label: string };

type SitePage = Link & {
  /** What it goes under once the menu has more than six links. */
  category?: string;
};

export const BLOG = "/blog-seamless-gutter-tips";
export const CONTACT = "/contact-seamless-gutter-experts";
export const INSTALLATION = "/gutter-installation";
export const REPAIR = "/gutter-repair";
export const LEAF_GUARDS = "/leaf-guards";
export const SNOW_BARS = "/snow-bars";
export const ABOUT = "/about-licensed-rain-gutter-company";
export const WARRANTY = "/warranty";

export const PAGES: SitePage[] = [
  { href: "/", label: "Home" },
  { href: INSTALLATION, label: "Gutter Installation", category: "Services" },
  { href: REPAIR, label: "Gutter Repair", category: "Services" },
  { href: LEAF_GUARDS, label: "Leaf Guards", category: "Services" },
  { href: SNOW_BARS, label: "Snow Bars", category: "Services" },
  { href: ABOUT, label: "About Us", category: "About Us" },
  { href: WARRANTY, label: "Warranty", category: "About Us" },
  { href: BLOG, label: "Blog" },
  { href: CONTACT, label: "Contact Us" },
];

/** The one main button beside the menu. */
export const MAIN_BUTTON: Link | null = { href: CONTACT, label: "Free Estimate" };

export type MenuItem = { kind: "link"; link: Link } | { kind: "category"; label: string; links: Link[] };
export type Column = { title: string; links: Link[] };
