# What changed (15 December 2026): Arvish Infotech is now the main site

## New structure
- `/` is Arvish Infotech. Pages: /services, /process, /work, /about, /contact, /blog, plus industry pages
  /gym-website-design, /clinic-website-design, /exporter-website-design (text in data/niches.ts).
- The old portfolio home moved to /about/founder (founder story, skills, projects, apps). /apps and /projects stay.
- Route groups: app/(site) = Arvish Infotech look, app/(portfolio) = founder look.
- Old addresses (/arvishinfotech/..., /arvish-infotech/..., /bidevlink/...) redirect to the new ones in one hop (next.config.js).

## Contact
- Email everywhere is info@arvish.xyz (lib/arvish-infotech-contact.ts, lib/privacy.ts, chat helper, privacy notice).
- Instagram link still points to instagram.com/bidevlink until you rename the account; then change INSTAGRAM_URL in
  lib/arvish-infotech-contact.ts and `sameAs` in app/layout.tsx.

## SEO, GEO, AEO
- One Organization + WebSite schema on every page; Person schema only on /about/founder; Service, FAQPage and
  BreadcrumbList on pages; BlogPosting on posts.
- Answer-first opening paragraphs and question-style FAQs on the home and industry pages.
- Sitemap and llms.txt rewritten for the new URLs. 5 new blog posts (cost, gym, clinic, Instagram vs website, Google checklist).
- /work now lists the Golden Harvest sample (clearly marked as a demo) and is indexable.

## Before going live
1. Make sure the mailbox info@arvish.xyz exists, and change the delivery address in Formspree to it.
2. Add GEMINI_API_KEY in the hosting dashboard.
3. Search Console: add the domain, submit https://www.arvish.xyz/sitemap.xml, request indexing for /, /services and the 3 industry pages.
4. Have the Privacy Notice and Terms read by a lawyer. Check the clinic page wording against your medical council's rules if you work with doctors.
5. Not tested with `next build` here (the build machine could not download Google Fonts); TypeScript check passes. Run `npm run build` once before deploying.

## Update (15 December, later)
- Instagram is now instagram.com/arvishinfotech (lib/arvish-infotech-contact.ts, app/layout.tsx, founder blog post).
- /work lists 3 demos: Choudhary Digital Studio, Griishma Classes, Golden Harvest Exports.

## Update (15 December, evening)
- Removed the "who is Arvish" blog (redirects to /about). Founder wording is now "founder of Arvish Infotech, a web and SaaS company" everywhere.
- /about rewritten; the founder's name in it links to /about/founder.
- New page /ai-integration-for-websites and an AI integration card on /services and in the home picker.
- FAQs moved to data/faq.ts (13 general, 5 on Services); FAQ schema is generated from the same list.
- 6 new blog posts (how to get a website made, pages a small business needs, how to choose a builder,
  domain/hosting/SSL, website vs landing page, AI integration).
