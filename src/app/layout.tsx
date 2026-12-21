import type { Metadata } from 'next';
import Script from 'next/script';
import { Inter } from 'next/font/google';
import './globals.css';
import { homeDescription, HOME_TITLE } from '@/data/editorial/home';
import { ogImage, pageTitle, SITE_NAME, SITE_URL } from '@/lib/site';
import { organizationJsonLd, websiteJsonLd } from '@/lib/json-ld';
import JsonLd from '@/components/JsonLd';
import CookieNotice from '@/components/CookieNotice';
import DeferredAdSense from '@/components/DeferredAdSense';

const GTM_ID = 'GTM-NWTX76KX';

/**
 * El footer (SiteShell) enlaza notas y categorías del blog.
 * Esas URLs dependen de publishAt: ISR horario para que el HTML de todas las páginas se regenere.
 */
export const revalidate = 3600;

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  adjustFontFallback: true,
  preload: true,
  variable: '--font-inter',
  fallback: ['Arial', 'sans-serif'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: pageTitle(HOME_TITLE),
    template: `%s | ${SITE_NAME}`,
  },
  description: homeDescription(),
  verification: {
    google: 'lbDenuhkDKb6-ShFhLocZ1qHqo-gP94tEZuM5Clgh-4',
  },
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    siteName: SITE_NAME,
    url: SITE_URL,
    images: ogImage(),
  },
  twitter: {
    card: 'summary_large_image',
  },
  icons: {
    icon: '/favicon.svg',
    apple: '/apple-touch-icon.svg',
  },
  other: {
    'theme-color': '#DC2626',
    // verificación de ChatGPT Business
    'business-profile-verification': 'jEV-3JV2NT0dzah5_cHz2Vx3i8BGSt8yPdHbTdvsO8M',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR" className={inter.variable}>
      <head>
        {/* verificación de ChatGPT Business */}
        <meta
          name="business-profile-verification"
          content="jEV-3JV2NT0dzah5_cHz2Vx3i8BGSt8yPdHbTdvsO8M"
        />
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
      </head>
      <body className={`${inter.className} font-sans antialiased`}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        {/* Google Tag Manager */}
        <Script id="google-tag-manager" strategy="lazyOnload">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        <DeferredAdSense />
        {/* End Google Tag Manager */}
        {children}
        <CookieNotice />
      </body>
    </html>
  );
}
