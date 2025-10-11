import { withGluestackUI } from '@gluestack/ui-next-adapter';
import nextPWA from '@ducanh2912/next-pwa';

const withPWA = nextPWA({
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === 'development',

  // reloadOnOnline: true,
  cacheOnFrontEndNav: true,
  aggressiveFrontEndNavCaching: true,

  // runtimeCaching: [
  //   {
  //     urlPattern: /^https:\/\/api\.example\.com\/data.*/i,
  //     handler: 'NetworkFirst',
  //     options: {
  //       cacheName: 'example-api-cache',
  //       expiration: {
  //         maxEntries: 100,
  //         maxAgeSeconds: 60 * 60 * 24 * 7, // Cache for 1 week
  //       },
  //       cacheableResponse: {
  //         statuses: [0, 200],
  //       },
  //     },
  //   },
  //   {
  //     urlPattern: /.*/i,
  //     handler: 'NetworkOnly',
  //     options: {
  //       cacheableResponse: {
  //         statuses: [0, 200],
  //       },
  //     },
  //   },
  // ],
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // for SPA build
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  transpilePackages: [],
};

export default withPWA(withGluestackUI(nextConfig));
