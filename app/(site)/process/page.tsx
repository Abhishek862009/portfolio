import type { Metadata } from 'next';

import { withOg } from '@/lib/og';
import Link from 'next/link';

import { JsonLd, breadcrumbs } from '@/components/arvishinfotech/JsonLd';

export const metadata: Metadata = withOg({
  title: 'How a Website Project Works',
  description:
    'From your first message to a live website in three steps, with one round of changes included before launch, and what to keep ready before you start.',
  alternates: { canonical: '/process' },
}, '/process');

export default function ProcessPage() {
  return (
    <div className="w page">
      <JsonLd data={breadcrumbs([{ name: 'How it works', path: '/process' }])} />
      <h1>How it works</h1>
      <p>A simple process, with no technical work needed from your side.</p>
      <ol className="steps" data-steps style={{ marginTop: 40 }}>
        <li>
          <b>Tell us about your business</b>
          <p>What you sell or do, and any content you already have. A short conversation is enough.</p>
        </li>
        <li>
          <b>We build or refresh it</b>
          <p>We build the new site, or refresh your existing one, and share it with you to review.</p>
        </li>
        <li>
          <b>You review and go live</b>
          <p>One round of changes is included before it goes live. After that, the Care Plan covers updates.</p>
        </li>
      </ol>
      <div className="block">
        <h2>What to keep ready</h2>
        <p>
          Your logo, photos you have the right to use, a list of your services or products and your contact details.
          More in our blog post{' '}
          <Link className="textlink" href="/blog/what-to-prepare-before-getting-a-website-made">
            what to prepare before getting a website made
          </Link>
          .
        </p>
      </div>
      <Link className="btn gold" href="/contact">
        Start with step one
      </Link>
    </div>
  );
}
