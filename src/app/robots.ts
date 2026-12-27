import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/boka-flyttstadning", "/bokning-tack", "/thanks", "/demo"],
    },
    sitemap: "https://www.swediana.se/sitemap.xml",
  };
}
