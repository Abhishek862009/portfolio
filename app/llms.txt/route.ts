import { niches } from '@/data/niches';
import { publicApps, SITE_URL, STORE_ALT_NAME, STORE_NAME, STORE_PATH } from '@/data/apps';

// /llms.txt: a short, plain-text map of the site, in the format proposed at https://llmstxt.org.
// Honest note: it is a proposal, and no AI company has confirmed that its crawler reads it. It costs
// nothing and does no harm, but the page itself (both languages in the HTML) and the plain-Markdown
// guide files are what actually make the site easy for an AI to read.
// Apps marked `private` in data/apps.ts are left out, the same as in the sitemap.
export const dynamic = 'force-static';

export function GET() {
  const lines: string[] = [
    '# Arvish Infotech',
    '',
    `> Arvish Infotech is a web and SaaS company in India. It designs and builds business websites, landing pages, redesigns and AI features for gyms, clinics, exporters, shops and other businesses, and works with clients anywhere in India online. Founded by Abhishek (Arvish). Contact: info@arvish.xyz.`,
    '',
    '## Main pages',
    '',
    `- [Home](${SITE_URL}/): what Arvish Infotech builds and common questions`,
    `- [Services](${SITE_URL}/services): new website, care plan, custom multi-page website`,
    ...niches.map((n) => `- [${n.h1}](${SITE_URL}${n.path})`),
    `- [How a project works](${SITE_URL}/process)`,
    `- [Work](${SITE_URL}/work): demo sites, clearly marked as demos`,
    `- [About](${SITE_URL}/about) and [the founder](${SITE_URL}/about/founder)`,
    `- [Blog](${SITE_URL}/blog): plain advice for business owners getting a website made`,
    `- [Contact](${SITE_URL}/contact)`,
    '',
    '## Founder\'s apps',
    '',
    `- [${STORE_NAME} (${STORE_ALT_NAME})](${SITE_URL}${STORE_PATH}): apps built by the founder`,
    ...publicApps.map((app) => `- [${app.name}](${SITE_URL}${STORE_PATH}/${app.slug}): ${app.tagline}`),
  ];

  const guided = publicApps.filter((a) => a.platform === 'Terminal');
  if (guided.length) {
    lines.push('', '## Setup guides (plain Markdown, every device in one file)', '');
    for (const app of guided) {
      lines.push(
        `- [${app.name} setup guide, English](${SITE_URL}/guides/${app.slug}/en)`,
        `- [${app.name} setup guide, Hindi](${SITE_URL}/guides/${app.slug}/hi)`
      );
    }
  }

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
