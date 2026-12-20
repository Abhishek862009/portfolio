import type { Metadata } from 'next';

import { withOg } from '@/lib/og';
import Link from 'next/link';

import { JsonLd, breadcrumbs } from '@/components/arvishinfotech/JsonLd';
import { getAllPosts } from '@/lib/blog';

export const metadata: Metadata = withOg({
  title: 'Blog: Website Advice for Business Owners',
  description: 'Plain advice for businesses getting a website made, from what to prepare before you start to what to agree before work begins.',
  alternates: { canonical: '/blog' },
}, '/blog');

export default function ArvishInfotechBlog() {
  const posts = getAllPosts().filter((p) => p.tags.includes('arvish-infotech'));
  return (
    <div className="w page">
      <JsonLd data={breadcrumbs([{ name: 'Blog', path: '/blog' }])} />
      <h1>Blog</h1>
      <p>Plain advice before you get a website made.</p>
      <div className="grid" style={{ marginTop: 36 }}>
        {posts.map((p) => (
          <Link key={p.slug} className="card" href={`/blog/${p.slug}`}>
            <b>{p.title}</b>
            <p>{p.excerpt}</p>
          </Link>
        ))}
      </div>
      <p style={{ marginTop: 36 }}>
        More from the founder: <Link className="textlink" href="/about/founder">apps and projects</Link>.
      </p>
    </div>
  );
}
