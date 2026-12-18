import fs from 'node:fs';
import path from 'node:path';

import type { Metadata } from 'next';

import { Hero } from '@/components/sections/Hero';
import { Timeline } from '@/components/sections/Timeline';
import { Skills } from '@/components/sections/Skills';
import { ProjectsPreview } from '@/components/sections/ProjectsPreview';
import { AppStorePreview } from '@/components/sections/AppStorePreview';
import { MyStartups } from '@/components/sections/MyStartups';
import { BlogPreview } from '@/components/sections/BlogPreview';
import Link from 'next/link';
import { JsonLd } from '@/components/arvishinfotech/JsonLd';
import { getAllPosts } from '@/lib/blog';

export const metadata: Metadata = {
  title: { absolute: 'Abhishek (Arvish): Founder of Arvish Infotech' },
  description:
    'Abhishek, also known as Arvish, is the founder of Arvish Infotech, a web and SaaS company in India. His story, skills, projects and apps.',
  alternates: { canonical: '/about/founder' },
};

const personSchema = {
  '@type': 'Person',
  '@id': 'https://www.arvish.xyz/about/founder#person',
  name: 'Abhishek',
  alternateName: ['Arvish', 'Abhishek Saini', 'Arvish Saini', 'Abhishek Mali', 'Arvish Mali'],
  url: 'https://www.arvish.xyz/about/founder',
  jobTitle: 'Founder, Arvish Infotech',
  worksFor: { '@id': 'https://www.arvish.xyz/#organization' },
  description: 'Founder of Arvish Infotech, a web and SaaS company in India.',
  knowsAbout: ['Web design', 'Software as a service', 'Business websites'],
  sameAs: ['https://github.com/Abhishek862009', 'https://www.linkedin.com/in/abhishek862009'],
};

// Navbar/main/Footer now live in app/layout.tsx so every route gets them —
// this page only supplies the homepage's section content. The Person
// structured data lives in app/layout.tsx too (one copy for the whole site).
export default function Home() {
  // Server-side check: the moment the real portrait lands at this exact
  // path, Hero switches from placeholder to photo automatically — no code
  // change needed when the asset is finally ready.
  const hasPhoto = fs.existsSync(
    path.join(process.cwd(), 'public', 'images', 'hero-photo.png')
  );

  // Latest three published posts for the Blog section (newest first). Only the fields the
  // section needs are passed on, not the full post text.
  const latestPosts = getAllPosts()
    .slice(0, 3)
    .map(({ slug, title, date, excerpt, tags }) => ({ slug, title, date, excerpt, tags }));

  return (
    <>
      <JsonLd data={personSchema} />
      <Hero hasPhoto={hasPhoto} />
      <Timeline />
      <Skills />
      <ProjectsPreview />
      <AppStorePreview />
      <MyStartups />
      <BlogPreview posts={latestPosts} />
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h2 className="text-2xl font-semibold text-frost">Need a website for your business?</h2>
        <p className="mt-3 text-slate">Arvish Infotech builds business websites that are made to bring enquiries.</p>
        <Link href="/contact" className="mt-6 inline-block rounded-full bg-glow px-6 py-3 font-semibold text-void">
          Send an enquiry
        </Link>
      </section>
    </>
  );
}
