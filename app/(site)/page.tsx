import type { Metadata } from 'next';

import { withOg } from '@/lib/og';
import Link from 'next/link';

import { Hero3D } from '@/components/arvishinfotech/Hero3D';
import { JsonLd } from '@/components/arvishinfotech/JsonLd';
import { Faq } from '@/components/arvishinfotech/Faq';
import { GENERAL_FAQ as FAQ } from '@/data/faq';
import { Picker } from '@/components/arvishinfotech/Picker';
import { CONTACT_EMAIL, INSTAGRAM_URL } from '@/lib/arvish-infotech-contact';

export const metadata: Metadata = withOg({
  title: { absolute: 'Arvish Infotech | Business Websites, Landing Pages, Redesigns' },
  alternates: { canonical: '/' },
  description:
    'Arvish Infotech is a web design studio in India. We build fast, secure business websites, landing pages and redesigns for gyms, clinics, exporters, shops and more.',
}, '/');

const SITE = 'https://www.arvish.xyz';

export default function ArvishInfotechHome() {
  return (
    <>
      <JsonLd
        data={{
          '@graph': [
            {
              '@type': 'ProfessionalService',
              '@id': `${SITE}/#business`,
              parentOrganization: { '@id': `${SITE}/#organization` },
              name: 'Arvish Infotech',
              url: `${SITE}/`,
              description: 'Arvish Infotech designs and builds business websites, landing pages and website redesigns.',
              email: CONTACT_EMAIL,
              telephone: '+917737680545',
              areaServed: 'IN',
              founder: { '@id': `${SITE}/about/founder#person` },
              sameAs: [INSTAGRAM_URL],
              makesOffer: ['New website', 'Website care plan', 'Custom multi-page website', 'AI integration for websites'].map((name) => ({
                '@type': 'Offer',
                itemOffered: { '@type': 'Service', name },
              })),
            },
                      ],
        }}
      />

      <div className="hero">
        <Hero3D />
        <h1>Websites that bring you customer enquiries</h1>
        <p>Arvish Infotech is a web design studio in India. We build fast, secure business websites that people can find on Google and enquire from on their phone.</p>
        <Link className="btn gold" href="/services">
          See what we build
        </Link>
        <Link className="go" href="/contact">
          Or send an enquiry
        </Link>
      </div>

      <section className="w">
        <h2>Who it’s for</h2>
        <div className="grid" data-turn>
          <Link className="card" href="/gym-website-design">
            <b>Gyms and fitness studios</b>
            <p>Plans, timings and trial bookings.</p>
          </Link>
          <Link className="card" href="/clinic-website-design">
            <b>Clinics and doctors</b>
            <p>Services, timings and appointment enquiries.</p>
          </Link>
          <Link className="card" href="/exporter-website-design">
            <b>Manufacturers and exporters</b>
            <p>Present products so buyers can ask for details.</p>
          </Link>
          <div className="card">
            <b>Shops, coaching and studios</b>
            <p>Show what you offer and how to reach you.</p>
          </div>
        </div>
      </section>

      <section className="w">
        <h2>Not sure what you need?</h2>
        <p>Pick what sounds like you.</p>
        <Picker />
        <Link className="go" href="/services">
          Compare all services
        </Link>
      </section>

      <section className="w">
        <h2>From talk to launch</h2>
        <div data-pile>
          <div className="card">
            <b>1. Talk</b>
            <p>Tell us about your business.</p>
          </div>
          <div className="card">
            <b>2. Build</b>
            <p>We build a new site or refresh your existing one.</p>
          </div>
          <div className="card">
            <b>3. Review</b>
            <p>You review it, and one round of changes is included.</p>
          </div>
          <div className="card">
            <b>4. Launch</b>
            <p>We check it and put it online.</p>
          </div>
        </div>
        <Link className="go" href="/process">
          See the full process
        </Link>
      </section>

      <section className="w">
        <Faq items={[...FAQ]} />
      </section>

      <section className="w">
        <h2>Keep exploring</h2>
        <div className="grid">
          <Link className="card" href="/work">
            <b>Work</b>
            <p>Sample sites and, in time, real projects.</p>
          </Link>
          <Link className="card" href="/about">
            <b>About</b>
            <p>Who runs Arvish Infotech, and how we build.</p>
          </Link>
          <Link className="card" href="/ai-integration-for-websites">
            <b>AI for your website</b>
            <p>A helper that answers common questions.</p>
          </Link>
          <Link className="card" href="/blog">
            <b>Blog</b>
            <p>Plain advice before you get a site made.</p>
          </Link>
        </div>
      </section>

      <div className="end">
        <div className="w">
          <h2 data-slide>Have a site in mind?</h2>
          <p>Tell us what you need and we will reply by WhatsApp or email at info@arvish.xyz.</p>
          <Link className="btn" href="/contact">
            Contact us
          </Link>
        </div>
      </div>
    </>
  );
}
