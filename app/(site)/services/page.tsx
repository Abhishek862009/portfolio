import type { Metadata } from 'next';

import { withOg } from '@/lib/og';
import Link from 'next/link';

import { Faq } from '@/components/arvishinfotech/Faq';
import { JsonLd, breadcrumbs } from '@/components/arvishinfotech/JsonLd';
import { SERVICES_FAQ } from '@/data/faq';

export const metadata: Metadata = withOg({
  title: 'Website Design Services',
  description:
    'A new website, a care plan for an existing site, a custom multi-page website, or AI features for your site. See what each Arvish Infotech service includes and how a project runs.',
  alternates: { canonical: '/services' },
}, '/services');

export default function ServicesPage() {
  return (
    <div className="w page">
      <JsonLd data={breadcrumbs([{ name: 'Services', path: '/services' }])} />
      <h1>Services</h1>
      <p>Pick what fits where you are today. Not sure which one? Send an enquiry and we will suggest it.</p>
      <div data-pile style={{ marginTop: 36 }}>
        <div className="card">
          <h2 style={{ fontSize: '1.9rem' }}>New website</h2>
          <p>For a business that does not have a website yet.</p>
          <ul>
            <li>Pages for your services or products</li>
            <li>Company details and an enquiry option</li>
            <li>Your own domain, ready to share</li>
          </ul>
        </div>
        <div className="card">
          <h2 style={{ fontSize: '1.9rem' }}>Care plan</h2>
          <p>For a site that exists but looks old or needs regular updates.</p>
          <ul>
            <li>Text, image and product updates</li>
            <li>New pages added</li>
            <li>Priority email support, no long contract</li>
          </ul>
        </div>
        <div className="card">
          <h2 style={{ fontSize: '1.9rem' }}>Custom multi-page website</h2>
          <p>For larger catalogues or specific requirements.</p>
          <ul>
            <li>Several pages, or a page for each product with its specifications</li>
            <li>A design matched to a reference you like, if you have one</li>
            <li>Built around your exact requirements</li>
          </ul>
        </div>
        <div className="card">
          <h2 style={{ fontSize: '1.9rem' }}>AI integration</h2>
          <p>For a site where visitors keep asking the same questions.</p>
          <ul>
            <li>A chat helper that answers from your own content</li>
            <li>Sends visitors to the right page or to you</li>
            <li>Personal details kept out of the AI service</li>
          </ul>
          <Link className="go" href="/ai-integration-for-websites">
            More about AI integration
          </Link>
        </div>
      </div>
      <Link className="go" href="/process">
        See how a project runs
      </Link>
      <br />
      <Link className="btn gold" href="/contact" style={{ marginTop: 18 }}>
        Send an enquiry
      </Link>
      <div className="block" style={{ marginTop: 48 }}>
        <Faq items={[...SERVICES_FAQ]} heading="Questions about services" />
      </div>
    </div>
  );
}
