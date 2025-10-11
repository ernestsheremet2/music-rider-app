import { withGluestackUI } from '@gluestack/ui-next-adapter';
import nextPWA from '@ducanh2912/next-pwa';

const withPWA = nextPWA({
  dest: "public",
  disable: process.env.NODE_ENV === 'development',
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
