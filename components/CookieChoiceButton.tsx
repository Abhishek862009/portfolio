'use client';

import { CONSENT_KEY } from '@/components/MetaPixel';

// Lets a visitor take back (or change) their Meta Pixel choice. Clearing it brings the banner back.
export function CookieChoiceButton() {
  return (
    <button
      type="button"
      className="textlink"
      style={{ textDecoration: 'underline', cursor: 'pointer', background: 'none', border: 0, padding: 0, color: 'inherit' }}
      onClick={() => {
        try {
          localStorage.removeItem(CONSENT_KEY);
        } catch {
          /* ignore */
        }
        window.location.reload();
      }}
    >
      Change my cookie choice
    </button>
  );
}
