import { MAIN_BUTTON, PAGES, type Column, type Link, type MenuItem } from "@/lib/pages";

const MOST_LINKS = 6;
const PLAIN_COLUMN = "Navigation";

/** Past six links, a category stands where its first page would, and only holds more than one. */
function grouped(): MenuItem[] {
  return PAGES.flatMap((page): MenuItem[] => {
    const links = page.category && PAGES.length > MOST_LINKS ? PAGES.filter((p) => p.category === page.category) : [];
    if (!page.category || links.length < 2) return [{ kind: "link", link: page }];
    return links[0] === page ? [{ kind: "category", label: page.category, links }] : [];
  });
}

/** The header's menu and main button, and the footer's columns: the plain links first, then one for each category. */
export async function menus(): Promise<{ menu: MenuItem[]; button: Link | null; columns: Column[] }> {
  const menu = grouped();
  const plain = menu.flatMap((item) => (item.kind === "link" ? [item.link] : []));
  const categories = menu.flatMap((item) => (item.kind === "category" ? [{ title: item.label, links: item.links }] : []));
  return { menu, button: MAIN_BUTTON, columns: [{ title: PLAIN_COLUMN, links: plain }, ...categories] };
}

/** Every page people can open right now, for the sitemap. */
export const pagesNow = async (): Promise<Link[]> => PAGES;
