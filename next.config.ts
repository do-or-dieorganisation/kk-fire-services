
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "kk-fire-services.vercel.app",
          },
        ],
        destination: "https://www.kkfireservices.in/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
