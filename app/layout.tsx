import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import { Navbar }        from '@/components/layout/Navbar';
import { Footer }        from '@/components/layout/Footer';
import { SITE_NAME, SITE_URL } from '@/config/site';

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' });
const mono = JetBrains_Mono({ subsets: ['latin'], display: 'swap', variable: '--font-mono' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} — Calculators`, template: `%s | ${SITE_NAME}` },
  description: 'Free online calculators for health and wealth. BMI, compound interest, loan EMI, retirement, weight loss, SIP and 30+ more. Instant results. No signup.',
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image' },
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
  robots: { index: true, follow: true },
  alternates: { canonical: SITE_URL },
  verification: { google: '' }, // Add Google Search Console verification code here
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${mono.variable} font-sans`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <Navbar/>
          <main className="min-h-screen">{children}</main>
          <Footer/>
        </ThemeProvider>
      </body>
      {/* Google AdSense — replace ca-pub-XXXXXXXX with your publisher ID */}
        {process.env.NEXT_PUBLIC_ADSENSE_PUB_ID && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_PUB_ID}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
      </html>
  );
}
