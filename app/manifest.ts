import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  const name = 'Rider';
  const description = 'Music Tech Translator, ver 1.23';

  return {
    name,
    short_name: 'Rider',
    description,
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    dir: 'ltr',
    orientation: 'portrait',
    // categories: ['music'],
    // theme_color: '#07689f',
    // launch_handler: {
    //   client_mode: 'auto',
    // },
    icons: [
      {
        src: '/branding/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/branding/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/branding/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/branding/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/branding/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'monochrome',
      },
    ],
    // screenshots: [
    //   {
    //     src: 'https:\/\/www.kolbasa78.ru\/wp-content\/uploads\/2025\/02\/472x1024.png',
    //     sizes: '1024x472',
    //     type: 'image\/png',
    //     label: 'Homescreen of Superpwa App',
    //   },
    // ],
    shortcuts: [
      {
        name,
        url: '/',
        description,
        icons: [
          {
            src: '/branding/icon-192x192.png',
            sizes: '192x192',
          },
        ],
      },
    ],
  };
}
