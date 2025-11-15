import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import '../global/styles/index.scss';
import { ReactNode } from 'react';
import { HeaderWithLocale } from '@/components/elements/header/header-with-locale';
import Providers from '@/components/providers/providers';
import AppMainFunctions from '@/components/app-main-functions/app-main-functions';
import { PWAUpdateProvider } from '@/components/providers/pwa-update-provider';
import { Toaster } from '@/components/ui/sonner';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Artist Rider',
  description: 'Music Tech Translator',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/svg+xml" href="/branding/icon.svg" />
        <link rel="icon" type="image/svg+xml" sizes="192x192" href="/branding/icon.svg" />
        <link rel="apple-touch-icon" href="/branding/icon.svg" />
        {/*<meta name="theme-color" content="#07689f" />*/}
      </head>

      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        style={{ flex: 1 }}
      >
        <Providers>
          <PWAUpdateProvider>
            <AppMainFunctions />
            {/*header - 69px temporary */}
            <div className="h-screen w-screen flex flex-col overflow-hidden overflow-y-scroll pt-[69px]">
              {/*<Header />*/}
              <HeaderWithLocale />
              {children}
            </div>
          </PWAUpdateProvider>
        </Providers>
        <Toaster position={'top-center'} richColors />
      </body>
    </html>
  );
}
