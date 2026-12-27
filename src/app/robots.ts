import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Booking and thank-you pages carry meta noindex; they must stay
      // crawlable or Google never sees the noindex. Do not disallow them.
    },
    sitemap: "https://www.swediana.se/sitemap.xml",
  };
}
