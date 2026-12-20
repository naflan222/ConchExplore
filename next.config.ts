import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  experimental: { cpus: 3 },
  htmlLimitedBots: /.*/,
  async headers() {
    return [
      {
        source: "/photos/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};
export default config;
