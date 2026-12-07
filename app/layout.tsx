import type { Metadata } from 'next';
import './fonts.css';
import './globals.css';

const siteUrl = 'https://ahmed-assist.netlify.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Website Design & Remote Digital Support | Ahmed Assist',
    template: '%s | Ahmed Assist',
  },
  description:
    'Website design and maintenance, remote admin, Google Workspace support, and workflow automation for nonprofits and small businesses.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Ahmed Assist',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Ahmed Assist website and digital support',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.jpg'],
  },
  icons: { icon: '/media/v1/brand-logo-dark.webp' },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/media/v1/fonts/cormorant-latin-v24.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/media/v1/fonts/nova-round-latin-v23.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/media/v1/fonts/trykker-latin-v22.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
