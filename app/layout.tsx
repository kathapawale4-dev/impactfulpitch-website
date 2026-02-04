import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

import Navbar from '@/src/components/Navbar';
import Footer from '@/src/components/Footer';
import ScrollToTop from '@/src/components/ScrollToTop';
import SplashCursor from '@/src/components/SplashCursor';

import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/next';

import Script from 'next/script';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Impactful Pitch: Helping Startups in their Fundraising Journey!',
    template: '%s | Impactful Pitch',
  },
  description:
    'Impactful Pitch provides guidance & resources like pitch decks, financials & business valuation to ace your fundraising!',
  keywords:
    'impactful pitch, pitch deck, entrepreneur, startup, fundraising, startup funding, startup, vc, venture capital, india, funding, entrepreneurship, business, investment banking, pitch coaching, startup success',
  authors: [{ name: 'Impactful Pitch' }],
  icons: {
    icon: '/assets/ImpactfulPitchIcon.webp',
  },
  openGraph: {
    title: 'Impactful Pitch',
    description:
      'Get Investment Ready with Impactful Pitch. Your End to End Fundraising Partner',
    type: 'website',
    images: [
      {
        url: 'https://www.impactfulpitch.com/assets/ImpactfulPitchIcon.webp',
        width: 1200,
        height: 630,
        alt: 'Impactful Pitch Icon',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Tag Manager */}
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-M9TXXV5');
          `}
        </Script>

        {/* Google Analytics library */}
        <Script
          id="google-analytics-library"
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-ZFH52L06M1"
        />

        {/* Google Analytics config */}
        <Script id="google-analytics-config" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-ZFH52L06M1');
          `}
        </Script>
      </head>

      <body className={inter.className}>
        {/* Google Tag Manager noscript */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-M9TXXV5"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>

        <SplashCursor />
        <ScrollToTop />

        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1 bg-white">{children}</main>
          <Footer />
        </div>

        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
