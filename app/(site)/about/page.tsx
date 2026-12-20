import type { Metadata } from 'next';

import { withOg } from '@/lib/og';
import Link from 'next/link';

import { JsonLd, breadcrumbs } from '@/components/arvishinfotech/JsonLd';
import { CONTACT_EMAIL, INSTAGRAM_URL } from '@/lib/arvish-infotech-contact';

export const metadata: Metadata = withOg({
  title: { absolute: 'About Arvish Infotech: A Web and SaaS Company in India' },
  description:
    'Arvish Infotech is a web and SaaS company in India, founded by Abhishek (Arvish). It builds business websites and AI features with privacy planned from the start and only real proof on the page.',
  alternates: { canonical: '/about' },
}, '/about');

export default function AboutPage() {
  return (
    <div className="w page">
      <JsonLd data={breadcrumbs([{ name: 'About', path: '/about' }])} />
      <h1 style={{ fontSize: 'clamp(2.4rem, 8vw, 4.4rem)' }}>About Arvish Infotech</h1>
      <p style={{ maxWidth: '58ch', color: 'var(--d-ink)', fontSize: '1.15rem' }}>
        Arvish Infotech is a web and SaaS company in India. We build business websites, landing pages and AI features for
        small and growing businesses, so that people can find them and get in touch.
      </p>

      <div className="block">
        <h2>Who runs it</h2>
        <p>
          Arvish Infotech was founded by{' '}
          <Link className="textlink" href="/about/founder">
            Abhishek
          </Link>
          , also known as Arvish. He runs the company and builds its products.
        </p>
      </div>

      <div className="block">
        <h2>What we do</h2>
        <div className="grid">
          <Link className="card" href="/services">
            <b>Websites</b>
            <p>New sites, redesigns and a Care Plan to keep them current.</p>
          </Link>
          <Link className="card" href="/ai-integration-for-websites">
            <b>AI features</b>
            <p>A chat helper that answers common questions from your own content.</p>
          </Link>
          <Link className="card" href="/work">
            <b>Work</b>
            <p>Demo sites that show how a finished site can look.</p>
          </Link>
        </div>
      </div>

      <div className="block">
        <h2>How we build</h2>
        <div className="grid">
          <div className="card">
            <b>Simple first</b>
            <p>No database unless the site needs one.</p>
          </div>
          <div className="card">
            <b>Privacy from the start</b>
            <p>Planned with India’s DPDP Act in mind.</p>
          </div>
          <div className="card">
            <b>Only real proof</b>
            <p>No made-up reviews, client logos or numbers.</p>
          </div>
        </div>
      </div>

      <div className="block">
        <h2>Reach us</h2>
        <p>
          Email{' '}
          <a className="textlink" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          <br />
          Phone{' '}
          <a className="textlink" href="tel:+917737680545">
            +91 77376 80545
          </a>
          <br />
          <a className="textlink" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
        </p>
        <Link className="btn gold" href="/contact" style={{ marginTop: 22 }}>
          Talk to us
        </Link>
      </div>
    </div>
  );
}
