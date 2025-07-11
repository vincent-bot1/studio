
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import Footer from '@/components/footer';
import { cn } from '@/lib/utils';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v13-appRouter';
import { Inter } from 'next/font/google';
import Header from '@/components/header';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:9002';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Kenya Classifieds - Buy & Sell New and Used Goods Locally',
    template: '%s | Kenya Classifieds',
  },
  description: 'The best online marketplace in Kenya to buy and sell second-hand goods. Find great deals on electronics, furniture, cars, fashion and more. Post your ad for free!',
  openGraph: {
    title: 'Kenya Classifieds - Buy & Sell New and Used Goods Locally',
    description: 'The best online marketplace in Kenya to buy and sell second-hand goods.',
    url: siteUrl,
    siteName: 'Kenya Classifieds',
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'A vibrant marketplace in Kenya, showing people shopping for various goods.',
      },
    ],
    locale: 'en_KE',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kenya Classifieds - Buy & Sell New and Used Goods Locally',
    description: 'The best online marketplace in Kenya to buy and sell second-hand goods.',
    images: [`${siteUrl}/twitter-image.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: '/',
    types: {
      'application/rss+xml': `${siteUrl}/sitemap.xml`,
    }
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable}`}>
      <body
        className={cn(
          'min-h-screen bg-background font-body antialiased flex flex-col'
        )}
      >
        <AppRouterCacheProvider>
          <Header />
          <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </main>
          <Footer />
          <Toaster />
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
