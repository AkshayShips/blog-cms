// /robots.txt: allow crawling, keep the admin and login out, point to the sitemap.
import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/login", "/go/"] },
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
