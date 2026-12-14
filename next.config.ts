import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Stop `next dev` and `next build` writing agent instruction files into the repo.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
