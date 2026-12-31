import type { MetadataRoute } from "next";
import { business } from "@/lib/d-d-seamless-gutters";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: new URL("/sitemap.xml", business.url).href };
}
