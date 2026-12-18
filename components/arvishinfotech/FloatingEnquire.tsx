'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { WHATSAPP_URL } from '@/lib/arvish-infotech-contact';

// A reachable, always-visible way to start an enquiry (Fitts's law). Hidden on the contact page itself.
export function FloatingEnquire() {
  const pathname = usePathname();
  return (
    <>
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn fab whatsapp">
        WhatsApp
      </a>
      {!pathname.startsWith('/contact') && (
        <Link href="/contact" className="btn gold fab enquire">
          Enquire
        </Link>
      )}
    </>
  );
}
