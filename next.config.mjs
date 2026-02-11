/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    HELIUS_API_KEY: process.env.HELIUS_API_KEY || '',
  },
};

export default nextConfig;
