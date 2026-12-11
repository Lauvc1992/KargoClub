import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The waitlist API reads/writes data/smoke-test-leads.json at runtime.
  outputFileTracingExcludes: { "*": ["./data/**"] },
};

export default nextConfig;
