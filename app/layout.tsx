import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';
import { cn } from '@/lib/utils';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://jatipangestu.dev'),
  title: {
    default: 'Jati Pangestu | Full Stack Developer & AI Enthusiast',
    template: '%s | Jati Pangestu',
  },
  description:
    'Portofolio pribadi Jati Pangestu - Full Stack Developer, Machine Learning Engineer, dan AI Enthusiast. Spesialis di React, Next.js, Python, dan Laravel.',
  keywords: [
    'Jati Pangestu',
    'Full Stack Developer',
    'Machine Learning Engineer',
    'AI Enthusiast',
    'Portofolio',
    'React',
    'Next.js',
    'Python',
    'Laravel',
    'TypeScript',
  ],
  authors: [{ name: 'Jati Pangestu' }],
  creator: 'Jati Pangestu',
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://jatipangestu.dev',
    title: 'Jati Pangestu | Full Stack Developer & AI Enthusiast',
    description:
      'Portofolio pribadi Jati Pangestu - Full Stack Developer, Machine Learning Engineer, dan AI Enthusiast.',
    siteName: 'Jati Pangestu Portfolio',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Jati Pangestu Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jati Pangestu | Full Stack Developer & AI Enthusiast',
    description:
      'Portofolio pribadi Jati Pangestu - Full Stack Developer, Machine Learning Engineer, dan AI Enthusiast.',
    images: ['/og-image.jpg'],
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
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={cn(GeistSans.variable, GeistMono.variable)}>
      <body className="min-h-screen bg-background text-text font-geist antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}