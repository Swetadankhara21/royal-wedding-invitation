import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { weddingData } from '@/data/wedding';

export const metadata: Metadata = {
  title: weddingData.brand.seoTitle,
  description: weddingData.brand.seoDescription,
  metadataBase: new URL('https://example.com'),
  openGraph: {
    title: weddingData.brand.seoTitle,
    description: weddingData.brand.seoDescription,
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#2C5945',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="gu">
      <body>{children}</body>
    </html>
  );
}
