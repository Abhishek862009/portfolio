import type { Metadata } from 'next';
import Link from 'next/link';

import { JsonLd, breadcrumbs } from '@/components/arvishinfotech/JsonLd';
import { getNiche } from '@/data/niches';
import { withOg } from '@/lib/og';

const SITE = 'https://www.arvish.xyz';

export function nicheMetadata(slug: string): Metadata {
  const n = getNiche(slug);
  return withOg({ title: { absolute: `${n.title} | Arvish Infotech` }, description: n.description, alternates: { canonical: n.path } }, n.path);
}

export function NichePage({ slug }: { slug: string }) {
  const n = getNiche(slug);
  return (
    <div className="w page">
      <JsonLd
        data={{
          '@graph': [
            breadcrumbs([{ name: n.h1, path: n.path }]),
            {
              '@type': 'Service',
              name: n.h1,
              serviceType: 'Website design',
              provider: { '@id': `${SITE}/#organization` },
              areaServed: n.slug.startsWith('surat') ? { '@type': 'City', name: 'Surat' } : 'IN',
              url: SITE + n.path,
              description: n.description,
            },
            {
              '@type': 'FAQPage',
              mainEntity: n.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
            },
          ],
        }}
      />
      <h1 style={{ fontSize: 'clamp(2.4rem, 8vw, 4.6rem)' }}>{n.h1}</h1>
      <p style={{ marginTop: 24, maxWidth: '60ch' }}>{n.answer}</p>
      <div className="block">
        <h2>{n.needsTitle ?? `What a site for ${n.name} needs`}</h2>
        <div className="grid">
          {n.needs.map(([t, d]) => (
            <div className="card" key={t}>
              <b>{t}</b>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </div>
      {n.extra?.map(([h, body]) => (
        <div className="block" key={h}>
          <h2>{h}</h2>
          <p style={{ maxWidth: '60ch' }}>{body}</p>
        </div>
      ))}
      {n.sample && (
        <p style={{ marginTop: 28 }}>
          <a className="textlink" href={n.sample.href}>{n.sample.label}</a>
        </p>
      )}
      <div className="block">
        <h2>Common questions</h2>
        {n.faq.map(([q, a]) => (
          <details key={q} name="faq">
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
      {n.related && (
        <div className="block">
          <h2>Related</h2>
          {n.related.map(([href, label]) => (
            <p key={href}>
              <Link className="textlink" href={href}>{label}</Link>
            </p>
          ))}
        </div>
      )}
      {n.post && (
        <p>
          Read more: <Link className="textlink" href={`/blog/${n.post.slug}`}>{n.post.title}</Link>
        </p>
      )}
      <Link className="btn gold" href="/contact" style={{ marginTop: 24 }}>
        Send an enquiry
      </Link>
      <p style={{ marginTop: 18 }}>
        Not your industry? See <Link className="textlink" href="/services">all services</Link>.
      </p>
    </div>
  );
}
