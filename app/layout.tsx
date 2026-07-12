import type { Metadata } from 'next';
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
  themeColor: '#7B1113',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="hi">
      <body>{children}</body>
    </html>
  );
}
