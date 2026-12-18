import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { MDXRemote } from 'next-mdx-remote/rsc';

import { JsonLd, breadcrumbs } from '@/components/arvishinfotech/JsonLd';
import { getAllPosts, getPostBySlug } from '@/lib/blog';

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return {};

  const brand = post.tags.includes('arvish-infotech');
  const image = brand ? '/opengraph-image.png' : '/opengraph-image.png';
  return {
    title: brand ? { absolute: `${post.title} | Arvish Infotech` } : post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      images: [{ url: image, width: 1200, height: 630 }],
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const isArvishInfotech = post.tags.includes('arvish-infotech');
  return (
    <article className="w page article">
      <JsonLd
        data={{
          '@graph': [
            {
              '@type': 'BlogPosting',
              headline: post.title,
              description: post.excerpt,
              datePublished: post.date,
              dateModified: post.date,
              author: isArvishInfotech
                ? { '@type': 'Organization', name: 'Arvish Infotech', url: 'https://www.arvish.xyz/' }
                : { '@type': 'Person', name: post.author },
              publisher: { '@id': 'https://www.arvish.xyz/#organization' },
              mainEntityOfPage: `https://www.arvish.xyz/blog/${post.slug}`,
            },
            breadcrumbs([{ name: 'Blog', path: '/blog' }, { name: post.title, path: `/blog/${post.slug}` }]),
          ],
        }}
      />
      <Link href="/blog" className="textlink">
        Back to Blog
      </Link>
      <p className="meta">
        {new Date(post.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
        {' · '}By {post.author}
      </p>
      <h1>{post.title}</h1>
      <p className="lead">{post.excerpt}</p>
      <div className="post">
        <MDXRemote source={post.content} />
      </div>
      <div className="block">
        <h2>Need a website?</h2>
        <p>Tell us about your business and we will reply by WhatsApp or email.</p>
        <Link className="btn gold" href="/contact" style={{ marginTop: 16 }}>
          Send an enquiry
        </Link>
      </div>
    </article>
  );
}
