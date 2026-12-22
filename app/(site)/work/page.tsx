import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Our Work: Demo Websites',
  description: 'Demo websites by Arvish Infotech, clearly marked as demos. Real client projects will be added here with each owner’s permission.',
  alternates: { canonical: '/work' },
};

export default function WorkPage() {
  return (
    <div className="w page">
      <h1>Work</h1>
      <p>We only show real client projects with the owner’s permission. Until then, here are demos we built to show how a site can look. Demo content is sample content.</p>
      <div className="grid" style={{ marginTop: 36 }}>
        <a className="card" href="https://finalhint22.vercel.app" target="_blank" rel="noopener noreferrer">
          <b>Choudhary Digital Studio (demo)</b>
          <p>A wedding and event photography website with a gallery, about section and WhatsApp booking.</p>
        </a>
        <a className="card" href="https://demo-grishma.vercel.app" target="_blank" rel="noopener noreferrer">
          <b>Griishma Classes (demo)</b>
          <p>A multi-page website for an English and Spoken English institute: courses, faculty, results and contact.</p>
        </a>
        <a className="card" href="/demo-salon" target="_blank" rel="noopener noreferrer">
          <b>Luxe Demo Salon (demo)</b>
          <p>A unisex salon website with services, a blog and WhatsApp booking. All names, numbers and ratings are placeholders.</p>
        </a>
      </div>
      <div className="slot" style={{ marginTop: 36 }}>
        <p>Want to be the first real project here?</p>
        <Link className="go" href="/contact">
          Send an enquiry
        </Link>
      </div>
    </div>
  );
}
