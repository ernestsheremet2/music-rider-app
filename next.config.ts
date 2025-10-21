import type { NextConfig } from 'next';
import nextPWA from '@ducanh2912/next-pwa';
import nextRoutes from "nextjs-routes/config";

const withRoutes = nextRoutes({
  outDir: "types",
});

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

const nextConfig: NextConfig = {
  output: 'export', // for SPA build
  trailingSlash: true, // for SEO and reload PWA

  reactStrictMode: true, // for typed NextRoutes

  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  transpilePackages: [],

  // Securing application
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
      {
        source: '/sw.js',
        headers: [
          {
            key: 'Content-Type',
            value: 'application/javascript; charset=utf-8',
          },
          {
            key: 'Cache-Control',
            value: 'no-cache, no-store, must-revalidate',
          },
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; script-src 'self'",
          },
        ],
      },
    ]
  },
};

export default withRoutes(withPWA(nextConfig));
