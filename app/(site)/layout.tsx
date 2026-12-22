import Link from 'next/link';
import { Familjen_Grotesk } from 'next/font/google';

import { ArvishInfotechHeader } from '@/components/arvishinfotech/ArvishInfotechHeader';
import { ArvishInfotechLoader } from '@/components/arvishinfotech/ArvishInfotechLoader';
import { ChatWidget } from '@/components/arvishinfotech/ChatWidget';
import { Scene3D } from '@/components/arvishinfotech/Scene3D';
import { FloatingEnquire } from '@/components/arvishinfotech/FloatingEnquire';
import { ScrollFX } from '@/components/arvishinfotech/ScrollFX';
import { CONTACT_EMAIL, INSTAGRAM_URL } from '@/lib/arvish-infotech-contact';

import './arvish-infotech.css';

const font = Familjen_Grotesk({ subsets: ['latin'], weight: ['400', '600'], variable: '--font-bv', display: 'swap' });

// Brand site for Arvish Infotech. The portfolio's own navbar, footer and opening animation are switched off on
// these routes (see components/layout/SiteChrome.tsx and components/ui/AppShell.tsx).
export default function ArvishInfotechLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`arvish-infotech-page ${font.variable}`}>
      <Scene3D />
      <ArvishInfotechLoader />
      <ArvishInfotechHeader />
      <main>{children}</main>
      <footer className="foot w">
        <span>© {new Date().getFullYear()} Arvish Infotech</span>
        <nav aria-label="Footer">
          <Link href="/website-design-surat">Surat</Link>
          <Link href="/low-cost-website-design-surat">Low cost websites</Link>
          <Link href="/services">Services</Link>
          <Link href="/process">How it works</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <Link href="/about/founder">Founder</Link>
        </nav>
      </footer>
      <FloatingEnquire />
      <ChatWidget />
      <ScrollFX />
    </div>
  );
}
