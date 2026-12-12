import type { Metadata, Viewport } from 'next';
import { Outfit, IBM_Plex_Sans_Arabic } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800', '900'],
});

const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  variable: '--font-ibm-plex-arabic',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: {
    default: 'فودي زون | نظام كاشير وإدارة مطاعم سحابي في السعودية',
    template: '%s | فودي زون',
  },
  description: 'نظام كاشير متكامل للمطاعم والمقاهي: فواتير ضريبية متوافقة مع الزكاة، شاشة مطبخ، مخزون ووصفات، طلبات أونلاين وواتساب، تقارير لحظية. جرب 14 يومًا مجانًا.',
  keywords: ['كاشير مطاعم', 'نظام إدارة مطاعم', 'فواتير ضريبية', 'شاشة مطبخ', 'مخزون مطاعم', 'طلب أونلاين', 'واتساب بيزنس', 'تقارير مطاعم', 'السعودية', 'الزكاة'],
  authors: [{ name: 'Foodizone' }],
  creator: 'Foodizone',
  publisher: 'Foodizone',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'ar_SA',
    url: 'https://foodizone.com',
    siteName: 'Foodizone',
    title: 'فودي زون | نظام كاشير وإدارة مطاعم سحابي في السعودية',
    description: 'نظام كاشير متكامل للمطاعم والمقاهي: فواتير ضريبية متوافقة مع الزكاة، شاشة مطبخ، مخزون ووصفات، طلبات أونلاين وواتساب، تقارير لحظية.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Foodizone - نظام إدارة مطاعم متكامل',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'فودي زون | نظام كاشير وإدارة مطاعم',
    description: 'نظام كاشير متكامل للمطاعم والمقاهي في السعودية',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/icon.png',
  },
  manifest: '/manifest.webmanifest',
  themeColor: '#48CB74',
};

export const viewport: Viewport = {
  themeColor: '#48CB74',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={`${outfit.variable} ${ibmPlexSansArabic.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-dvh bg-slate-50 text-ink antialiased">
        {children}
      </body>
    </html>
  );
}