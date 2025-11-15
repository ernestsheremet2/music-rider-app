import type { NextConfig } from 'next';
import nextPWA from '@ducanh2912/next-pwa';

const withPWA = nextPWA({
  dest: 'public',
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === 'development',

  // reloadOnOnline: true,
  cacheOnFrontEndNav: true,
  aggressiveFrontEndNavCaching: true,

  // Cache & update
  cacheStartUrl: true,
  workboxOptions: {
    // Enable immediate updates
    clientsClaim: true,
    
    // Custom service worker for update handling
    additionalManifestEntries: [
      {
        url: '/manifest.json',
        revision: Date.now().toString(), // Force cache bust
      },
    ],

    runtimeCaching: [
      {
        // Cache pages with network-first strategy for better updates
        urlPattern: ({ url }) => url.origin === self.location.origin && url.pathname.startsWith('/'),
        handler: 'NetworkFirst',
        options: {
          cacheName: 'pages-cache-v3', // Increment version for cache updates
          expiration: {
            maxEntries: 50,
            maxAgeSeconds: 7 * 24 * 60 * 60, // 7 days
          },
          networkTimeoutSeconds: 3,
        },
      },
      {
        // Cache static assets
        urlPattern: ({ request }) => 
          request.destination === 'style' ||
          request.destination === 'script' ||
          request.destination === 'worker',
        handler: 'StaleWhileRevalidate',
        options: {
          cacheName: 'static-assets-v3',
          expiration: {
            maxEntries: 100,
            maxAgeSeconds: 30 * 24 * 60 * 60, // 30 days
          },
        },
      },
      {
        // Cache images
        urlPattern: ({ request }) => request.destination === 'image',
        handler: 'CacheFirst',
        options: {
          cacheName: 'images-v3',
          expiration: {
            maxEntries: 100,
            maxAgeSeconds: 30 * 24 * 60 * 60, // 30 days
          },
        },
      },
    ],
  },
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
  images: { unoptimized: true }, // cuz output: 'export'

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
    ];
  },
};

export default withPWA(nextConfig);
