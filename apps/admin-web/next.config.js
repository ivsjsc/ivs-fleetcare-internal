/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@fleetcare/ui', '@fleetcare/types'],
};

module.exports = nextConfig;
