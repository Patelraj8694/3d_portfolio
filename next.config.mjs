/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  eslint: {
    ignoreDuringBuilds: true
  },
  webpack: (config, { dev }) => {
    if (dev) {
      // Filesystem cache has been flaky on Windows when `.next` gets cleaned
      // while a dev server is still active, so prefer in-memory cache in dev.
      config.cache = {
        type: "memory",
      };
    }

    return config;
  },
};

export default nextConfig;
