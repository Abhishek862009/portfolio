'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';

// Meta (Facebook) Pixel for the "Arvishinfotech" dataset.
// It loads ONLY after the visitor taps "Accept" (DPDP: consent before tracking). The choice is
// kept in this browser under "ab-consent" and can be changed from the Privacy Notice page.
// The Lead event is sent from the contact form and does nothing if the pixel was not loaded.
export const META_PIXEL_ID = '1215756490782141';
export const CONSENT_KEY = 'ab-consent';

type Choice = 'yes' | 'no' | null;

export function MetaPixel() {
  const [choice, setChoice] = useState<Choice>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const v = localStorage.getItem(CONSENT_KEY);
      setChoice(v === 'yes' || v === 'no' ? v : null);
    } catch {
      /* storage blocked: treat as no choice yet */
    }
    setReady(true);
  }, []);

  function save(v: 'yes' | 'no') {
    try {
      localStorage.setItem(CONSENT_KEY, v);
    } catch {
      /* ignore */
    }
    setChoice(v);
  }

  return (
    <>
      {choice === 'yes' && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('set','autoConfig',false,'${META_PIXEL_ID}');fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`}
        </Script>
      )}

      {ready && choice === null && (
        <div
          role="dialog"
          aria-label="Cookie choice"
          style={{
            position: 'fixed',
            left: 12,
            right: 12,
            bottom: 12,
            zIndex: 2147483000,
            maxWidth: 560,
            margin: '0 auto',
            padding: '14px 16px',
            borderRadius: 14,
            background: '#16161a',
            color: '#ece6da',
            border: '1px solid rgba(200,161,90,.45)',
            boxShadow: '0 10px 40px rgba(0,0,0,.5)',
            fontSize: 14,
            lineHeight: 1.5,
          }}
        >
          <p style={{ margin: 0 }}>
            We use the Meta Pixel, which sets cookies, to measure our ads. It records the pages you visit and when an
            enquiry is sent, not what you type in the form.{' '}
            <a href="/privacy" style={{ color: '#c8a15a', textDecoration: 'underline' }}>
              Privacy Notice
            </a>
          </p>
          <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
            <button
              type="button"
              onClick={() => save('yes')}
              style={{ flex: 1, padding: '10px 14px', borderRadius: 10, border: 0, background: '#c8a15a', color: '#111', fontWeight: 600, cursor: 'pointer' }}
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => save('no')}
              style={{ flex: 1, padding: '10px 14px', borderRadius: 10, border: '1px solid rgba(236,230,218,.35)', background: 'transparent', color: '#ece6da', cursor: 'pointer' }}
            >
              Decline
            </button>
          </div>
        </div>
      )}
    </>
  );
}
