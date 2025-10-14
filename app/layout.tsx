import { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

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
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/svg+xml" href="/branding/icon.svg" />
        <link rel="icon" type="image/svg+xml" sizes="192x192" href="/branding/icon.svg" />
        <link rel="apple-touch-icon" href="/branding/icon.svg" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        style={{ flex: 1 }}
      >
        {/*<StyledJsxRegistry>*/}
          <div className="h-screen w-screen overflow-hidden overflow-y-scroll">{children}</div>
        {/*</StyledJsxRegistry>*/}
      </body>
    </html>
  );
}
