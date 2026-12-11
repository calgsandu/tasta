import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { globalNotFound: true },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Link", value: '</llms.txt>; rel="alternate"; type="text/plain"; title="LLM summary", </llms-full.txt>; rel="alternate"; type="text/plain"; title="Full LLM context"' },
        ],
      },
      {
        source: "/api/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
  async redirects() {
    // tasta.md → tasta.dev, orice cale; serviciile scoase (ai, ads) → pagina de servicii.
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(www\\.)?tasta\\.md" }],
        destination: "https://tasta.dev/:path*",
        permanent: true,
      },
      { source: "/servicii/ai", destination: "/servicii", permanent: true },
      { source: "/servicii/ads", destination: "/servicii", permanent: true },
      { source: "/en/services/ai", destination: "/en/services", permanent: true },
      { source: "/en/services/ads", destination: "/en/services", permanent: true },
    ];
  },
};

export default nextConfig;
