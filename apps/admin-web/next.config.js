/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/admin',
  trailingSlash: true,
  reactStrictMode: true,
  transpilePackages: ['@fleetcare/ui', '@fleetcare/types'],
};

module.exports = nextConfig;
