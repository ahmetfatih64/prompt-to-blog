// Next.js config - minimal setup for the pages router
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  typescript: {
    // Allow production builds even if type errors exist (for prototype simplicity)
    ignoreBuildErrors: true,
  },
};

module.exports = nextConfig;



