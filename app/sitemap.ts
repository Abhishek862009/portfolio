import type { MetadataRoute } from 'next';

import { getAllPosts } from '@/lib/blog';
import { publicApps } from '@/data/apps';
import { projects } from '@/data/projects';
import { niches } from '@/data/niches';

const SITE = 'https://www.arvish.xyz';

// lastModified only changes when a page really changes. Update the date next to a page when you edit it.
// (/work is left out on purpose: it is set to noindex until there are real projects.)
const SITE_UPDATED = new Date('2026-12-15');
const LEGAL_UPDATED = new Date('2026-12-20');

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const page = (
    path: string,
    priority: number,
    changeFrequency: 'weekly' | 'monthly' | 'yearly',
    lastModified: Date = SITE_UPDATED
  ) => ({ url: `${SITE}${path}`, lastModified, changeFrequency, priority });

  return [
    page('', 1, 'weekly'),
    page('/services', 0.9, 'monthly'),
    ...niches.map((n) => page(n.path, 0.8, 'monthly')),
    page('/process', 0.7, 'monthly'),
    page('/work', 0.6, 'monthly'),
    page('/about', 0.6, 'monthly'),
    page('/about/founder', 0.6, 'monthly'),
    page('/contact', 0.7, 'monthly'),
    page('/blog', 0.7, 'weekly'),
    page('/apps', 0.5, 'weekly'),
    ...publicApps.map((app) => page(`/apps/${app.slug}`, 0.4, 'monthly')),
    ...projects.map((p) => page(`/projects/${p.slug}`, 0.3, 'monthly')),
    ...posts.map((post) => ({
      url: `${SITE}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    })),
    page('/privacy', 0.2, 'yearly', LEGAL_UPDATED),
    page('/terms', 0.2, 'yearly', LEGAL_UPDATED),
  ];
}
