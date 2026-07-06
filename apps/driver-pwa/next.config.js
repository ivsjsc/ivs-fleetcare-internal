const withPWA = require('next-pwa')({
  dest: 'public',
  register: true,
  skipWaiting: true,
  scope: '/driver',
  disable: process.env.NODE_ENV === 'development',
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/driver',
  trailingSlash: true,
  reactStrictMode: true,
  transpilePackages: ['@fleetcare/ui', '@fleetcare/types'],
};

module.exports = withPWA(nextConfig);
