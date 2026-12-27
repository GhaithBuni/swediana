/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2592000, // 30 days for optimized images
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  async redirects() {
    return [
      // Canonical host: www (matches canonical/OG URLs in layout)
      {
        source: "/:path*",
        has: [{ type: "host", value: "swediana.se" }],
        destination: "https://www.swediana.se/:path*",
        permanent: true,
      },
      // Old flyttstädning URLs -> new landing page
      {
        source: "/flyttstadinfo",
        destination: "/flyttstadning-uppsala",
        permanent: true,
      },
      {
        source: "/flyttstad",
        destination: "/flyttstadning-uppsala",
        permanent: true,
      },
      {
        source: "/flyttstad/uppsala",
        destination: "/flyttstadning-uppsala",
        permanent: true,
      },
      {
        source: "/uppsalastad",
        destination: "/flyttstadning-uppsala",
        permanent: true,
      },
      // Thin form-only pages -> full info pages (forms moved to /boka-*)
      {
        source: "/flytthjalp",
        destination: "/flytthjalpinfo",
        permanent: true,
      },
      {
        source: "/byggstad",
        destination: "/byggstadinfo",
        permanent: true,
      },
      // Duplicate/placeholder pages
      {
        source: "/demo",
        destination: "/",
        permanent: true,
      },
      {
        source: "/thanks",
        destination: "/bokning-tack",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
