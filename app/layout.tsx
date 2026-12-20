import type { Metadata } from 'next';

import { Inter } from 'next/font/google';

import { apps, STORE_PATH } from '@/data/apps';

import { LanguageProvider } from '@/components/i18n/LanguageProvider';
import { MetaPixel } from '@/components/MetaPixel';

import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.arvish.xyz'),
  title: {
    default: 'Arvish Infotech | Business Websites, Landing Pages, Redesigns',
    template: '%s | Arvish Infotech',
  },
  description:
    'Arvish Infotech is a web and SaaS company in India. We build fast, secure business websites, landing pages, redesigns and AI features that bring you enquiries.',
  openGraph: { type: 'website', siteName: 'Arvish Infotech', locale: 'en_IN' },
  twitter: { card: 'summary_large_image' },
};

// One Organization for the whole site, so every page agrees on who the business is.
const organizationSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://www.arvish.xyz/#organization',
      name: 'Arvish Infotech',
      description: 'A web and SaaS company in India: business websites, landing pages, redesigns and AI features for websites.',
      url: 'https://www.arvish.xyz/',
      logo: { '@type': 'ImageObject', url: 'https://www.arvish.xyz/logo.png', width: 512, height: 512 },
      email: 'info@arvish.xyz',
      telephone: '+917737680545',
      founder: { '@id': 'https://www.arvish.xyz/about/founder#person' },
      sameAs: ['https://www.instagram.com/arvishinfotech'],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.arvish.xyz/#website',
      name: 'Arvish Infotech',
      url: 'https://www.arvish.xyz/',
      publisher: { '@id': 'https://www.arvish.xyz/#organization' },
      inLanguage: 'en-IN',
    },
  ],
};

// Only the setup-guide pages (the Terminal apps) have an English/Hindi switch; every other
// page is always English.
const GUIDE_PATHS = apps.filter((a) => a.platform === 'Terminal').map((a) => `${STORE_PATH}/${a.slug}`);

const LANG_SCRIPT = `try{var p=location.pathname.replace(/\\/+$/,'');if(${JSON.stringify(GUIDE_PATHS)}.indexOf(p)>-1){var l=localStorage.getItem('ab-lang');if(l==='hi')document.documentElement.setAttribute('data-lang','hi')}}catch(e){}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // data-lang is set again by the script below before anything is painted, so the
    // server's value (English) and the browser's can differ on purpose.
    <html lang="en" data-lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        {/* On a setup-guide page, applies the saved English/Hindi choice before the first paint (no flash). */}
        <script dangerouslySetInnerHTML={{ __html: LANG_SCRIPT }} />
      </head>
      <body>
        <MetaPixel />
        <LanguageProvider guidePaths={GUIDE_PATHS}>
          {children}
        </LanguageProvider>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </body>
    </html>
  );
}