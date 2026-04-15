import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "20mb",
    },
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.supabase.co" },
      { protocol: "https", hostname: "**.amazonaws.com" },
    ],
  },
  webpack(config) {
    // pdfjs-dist v5: disable strict ESM fullySpecified so Webpack
    // doesn't try to redefine frozen module namespace objects.
    config.module.rules.unshift({
      test: /\.m?js$/,
      resolve: { fullySpecified: false },
    });
    // Treat pdfjs .mjs as plain JS (not strict ES module)
    config.module.rules.push({
      test: /node_modules[/\\]pdfjs-dist[/\\].*\.mjs$/,
      type: "javascript/auto",
    });
    // Prevent canvas from being bundled server-side
    config.resolve.alias = {
      ...config.resolve.alias,
      canvas: false,
    };
    return config;
  },
  // Security headers
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
