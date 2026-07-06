/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: '/driver',
  trailingSlash: true,
  reactStrictMode: true,
  transpilePackages: ['@fleetcare/ui', '@fleetcare/types'],
};

module.exports = nextConfig;
