import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    // Imagens das publicações do Instagram (links assinados, com query string). Ver IMAGE_HOST_SUFFIXES em src/lib/instagram-media.ts.
    remotePatterns: [
      { protocol: "https", hostname: "**.cdninstagram.com", port: "", pathname: "/**" },
      { protocol: "https", hostname: "**.fbcdn.net", port: "", pathname: "/**" },
    ],
  },
  // Saída standalone apenas no build Docker (no Windows ela pode exigir symlinks/Developer Mode).
  output: process.env.NEXT_OUTPUT === "standalone" ? "standalone" : undefined,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
