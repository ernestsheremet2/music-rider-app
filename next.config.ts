import type { NextConfig } from 'next';
import nextPWA from '@ducanh2912/next-pwa';

const withPWA = nextPWA({
  dest: 'public',
  register: true,
  // skipWaiting: true,
  disable: process.env.NODE_ENV === 'development',

  // reloadOnOnline: true, // Reloads the app when back online.
  cacheOnFrontEndNav: true,
  aggressiveFrontEndNavCaching: true,

  // Cache & update
  cacheStartUrl: true,

  // fallbacks: {
  //   document: "/offline",
  // },
  workboxOptions: {
    // disableDevLogs: true,
    skipWaiting: true, // Force immediate activation service worker
    clientsClaim: true, // Enable immediate updates
    cleanupOutdatedCaches: true,
    // ignoreURLParametersMatching: ignore same query params

    additionalManifestEntries: [
      // Custom service worker for update handling
      {
        url: '/manifest.webmanifest', // manifest.webmanifest // manifest.json
        revision: Date.now().toString(), // Force cache bust
      },
    ],
    // runtimeCaching: [
    //   {
    //     // Cache pages with network-first strategy for better updates
    //     urlPattern: ({ url }) =>
    //       url.origin === self.location.origin && url.pathname.startsWith('/'),
    //     handler: 'NetworkFirst',
    //     options: {
    //       cacheName: 'pages-cache-v3',
    //       expiration: {
    //         maxEntries: 50,
    //         maxAgeSeconds: 7 * 24 * 60 * 60,
    //       },
    //       networkTimeoutSeconds: 3,
    //     },
    //   },
    //   {
    //     // Cache static assets
    //     urlPattern: ({ request }) =>
    //       request.destination === 'style' ||
    //       request.destination === 'script' ||
    //       request.destination === 'worker',
    //     handler: 'StaleWhileRevalidate',
    //     options: {
    //       cacheName: 'static-assets-v3',
    //       expiration: {
    //         maxEntries: 100,
    //         maxAgeSeconds: 30 * 24 * 60 * 60, // 30 days
    //       },
    //     },
    //   },
    //   {
    //     // Cache images
    //     urlPattern: ({ request }) => request.destination === 'image',
    //     handler: 'CacheFirst',
    //     options: {
    //       cacheName: 'images-v3',
    //       expiration: {
    //         maxEntries: 100,
    //         maxAgeSeconds: 30 * 24 * 60 * 60, // 30 days
    //       },
    //     },
    //   },
    // ],
  },
});

const nextConfig: NextConfig = {
  output: 'export', // for SPA build

  trailingSlash: true, // for SEO and reload PWA
  reactStrictMode: false,

  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  transpilePackages: [],
  // compress: true,

  // Securing application
  env: {
    APP_VERSION: process.env.npm_package_version,
  },
  images: {
    unoptimized: true, // cuz output: 'export'
    // remotePatterns: [
    //   {
    //     protocol: 'https',
    //     hostname: 'sheremetrecords.com',
    //     port: '',
    //     pathname: '/**',
    //   },
    //   {
    //     protocol: 'http',
    //     hostname: 'sheremetrecords.com',
    //     port: '',
    //     pathname: '/**',
    //   },
    // ],
  },
  // async headers() {
  //   return [
  //     {
  //       source: '/(.*)',
  //       headers: [
  //         {
  //           key: 'X-Content-Type-Options',
  //           value: 'nosniff',
  //         },
  //         {
  //           key: 'X-Frame-Options',
  //           value: 'DENY',
  //         },
  //         {
  //           key: 'Referrer-Policy',
  //           value: 'strict-origin-when-cross-origin',
  //         },
  //       ],
  //     },
  //     {
  //       source: '/sw.js',
  //       headers: [
  //         {
  //           key: 'Content-Type',
  //           value: 'application/javascript; charset=utf-8',
  //         },
  //         {
  //           key: 'Cache-Control',
  //           value: 'no-cache, no-store, must-revalidate',
  //         },
  //         {
  //           key: 'Content-Security-Policy',
  //           value: "default-src 'self'; script-src 'self'",
  //         },
  //       ],
  //     },
  //   ];
  // },
};

export default withPWA(nextConfig);
