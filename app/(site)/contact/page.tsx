import type { Metadata } from 'next';

import { withOg } from '@/lib/og';

import { ContactForm } from '@/components/arvishinfotech/ContactForm';
import { JsonLd, breadcrumbs } from '@/components/arvishinfotech/JsonLd';
import { CONTACT_EMAIL, INSTAGRAM_URL } from '@/lib/arvish-infotech-contact';

export const metadata: Metadata = withOg({
  title: { absolute: 'Contact Arvish Infotech | Start a Website Project' },
  description:
    'Tell Arvish Infotech about your business. Share your details and we will reply on WhatsApp or email about a new website or a refresh for your existing one.',
  alternates: { canonical: '/contact' },
}, '/contact');

export default function ContactPage() {
  return (
    <div className="w page">
      <JsonLd data={breadcrumbs([{ name: 'Contact', path: '/contact' }])} />
      <h1>Contact</h1>
      <p>Tell us about your business. We will reply on WhatsApp or email. It is a conversation, with no obligation.</p>
      <div className="contact-grid">
        <ContactForm />
        <aside className="contact-side">
          <div className="card">
            <h3>Prefer to write directly?</h3>
            <p style={{ marginTop: 10 }}>
              <a className="textlink" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
              <br />
              <a className="textlink" href="tel:+917737680545">
                +91 77376 80545
              </a>
              <br />
              <a className="textlink" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
