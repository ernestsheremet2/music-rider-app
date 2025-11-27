import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import '../global/styles/index.scss';
import { ReactNode } from 'react';
import { HeaderWithLocale } from '@/components/elements/header/header-with-locale';
import Providers from '@/components/providers/providers';
import AppMainFunctions from '@/components/app-main-functions/app-main-functions';
import { Toaster } from '@/components/ui/sonner';
import ModalController from '@/components/modals/entity/modal-controller';
import { ErrorBoundary } from '@/components/error-boundary';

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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-muted `}
        style={{ flex: 1 }}
      >
        <ErrorBoundary>
          <Providers>
            <AppMainFunctions />
            {/*header - 69px temporary */}
            <main
              className="h-screen w-screen flex flex-col overflow-hidden overflow-y-scroll pt-[69px]"
              id={'main-content'}
            >
              {/*<Header />*/}
              <HeaderWithLocale />
              {children}
            </main>
            <ModalController />
          </Providers>
        </ErrorBoundary>
        <Toaster position={'top-center'} richColors />
      </body>
    </html>
  );
}
