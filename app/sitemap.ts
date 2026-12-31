import type { MetadataRoute } from "next";
import { postsNow } from "@/data/posts";
import { TOWNS } from "@/data/towns";
import { business } from "@/lib/d-d-seamless-gutters";
import { pagesNow } from "@/lib/menus";
import { BLOG } from "@/lib/pages";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = [...TOWNS.flatMap(({ href }) => href ?? []), ...(await pagesNow()).map((p) => p.href), ...(await postsNow()).map((p) => `${BLOG}/${p.slug}`)];
  return pages.map((page) => ({ url: new URL(page, business.url).href }));
}
