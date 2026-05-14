import type { NextConfig } from "next";

/**
 * `turbopack: {}` — Next 16 defaults `next build` to Turbopack; an empty object
 * silences the error when a `webpack()` hook is also defined (the hook is used
 * by `next dev --webpack` for reliable watch options).
 */
const nextConfig: NextConfig = {
  turbopack: {},
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.medline.com",
        pathname: "/wp-content/**",
      },
    ],
  },
  webpack(config, { dev }) {
    if (dev) {
      config.watchOptions = {
        ...(config.watchOptions ?? {}),
        poll: 3000,
        aggregateTimeout: 500,
        ignored: ["**/node_modules/**", "**/.git/**"],
      };
    }
    return config;
  },
};

export default nextConfig;
