import type { NextConfig } from 'next';

// The page is entirely static, so export deploy-ready HTML for hosts such as
// Netlify instead of requiring the Cloudflare server bundle at runtime.
const nextConfig: NextConfig = {
  output: 'export',
};

export default nextConfig;
