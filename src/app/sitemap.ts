import type { MetadataRoute } from "next";

const base = "https://www.swediana.se";

// Only canonical, indexable pages. Old URLs that 301-redirect
// (/flyttstad, /flyttstadinfo, /uppsalastad, /demo, /thanks)
// and booking/thank-you pages are intentionally excluded.
const routes = [
  "",
  "/flyttstadning-uppsala",
  "/flyttstadning-stockholm",
  "/flyttstadning-knivsta",
  "/uppsalaflytt",
  "/flytthjalpinfo",
  "/byggstadinfo",
  "/foretagstad",
  "/fonsterputs",
  "/omOss",
  "/faq",
  "/kontakt",
  "/offert",
  "/integritetspolicy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${base}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/flyttstadning-") ? 0.9 : 0.7,
  }));
}
