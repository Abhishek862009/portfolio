'use client';

import { useState } from 'react';

const OPTIONS = [
  { label: 'I have no website', text: 'A new website is the place to start. It gives your services and contact details a proper home.' },
  { label: 'My site looks old', text: 'A refresh fits. We keep what works and rebuild the rest, and the Care Plan can keep it up to date after that.' },
  { label: 'I want AI on my site', text: 'AI integration fits: a chat helper that answers common questions from your own content, with a way for visitors to reach you.' },
  { label: 'I need a larger site', text: 'A custom multi-page website fits: several pages, or a page for each product.' },
];

export function Picker() {
  const [i, setI] = useState<number | null>(null);
  return (
    <>
      <div className="picks">
        {OPTIONS.map((o, n) => (
          <button key={o.label} type="button" className="btn" aria-pressed={i === n} onClick={() => setI(n)}>
            {o.label}
          </button>
        ))}
      </div>
      <p id="pick-out" role="status">
        {i === null ? '' : OPTIONS[i].text}
      </p>
    </>
  );
}
