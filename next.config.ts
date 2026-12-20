import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the existing A5 preview environment untouched.
  env: {
    NEXT_PUBLIC_HTTP_SERVER: process.env.NEXT_PUBLIC_CH6_SERVER ??
      (process.env.VERCEL ? "https://liuminjing-webdev-server-ch6.onrender.com" : "http://localhost:4000"),
  },
};

export default nextConfig;
