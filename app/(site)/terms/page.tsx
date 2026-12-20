import type { Metadata } from 'next';

import { withOg } from '@/lib/og';
import Link from 'next/link';
import type { ReactNode } from 'react';

import { PRIVACY_EMAIL, PRIVACY_PATH } from '@/lib/privacy';

// Plain-language terms for the website and Arvish Infotech enquiries. This is a working draft written to match how
// the site and the business actually run; have a lawyer review it before relying on it for client contracts.
const UPDATED = '12 December 2026';

export const metadata: Metadata = withOg({
  title: 'Terms of Use',
  description:
    'Terms for using arvish.xyz and the Arvish Infotech website, including how enquiries, the AI helper, project scope, price, timeline and ownership are handled.',
  alternates: { canonical: '/terms' },
}, '/terms');

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold text-frost">{title}</h2>
      <div className="mt-3 space-y-3 text-base leading-relaxed text-slate">{children}</div>
    </section>
  );
}

export default function TermsPage() {
  return (
    <div className="w legal" style={{ maxWidth: 760, paddingTop: 60, paddingBottom: 60 }}>
      <h1 className="text-4xl font-semibold text-frost">Terms of Use</h1>
      <p className="mt-3 text-sm text-slate">Applies to arvish.xyz and the Arvish Infotech pages on it. Last updated {UPDATED}.</p>

      <Section title="Who runs this website">
        <p>
          This website is run by Abhishek (also known as Arvish), who also runs Arvish Infotech. You can write to{' '}
          <a className="text-glow underline underline-offset-4" href={`mailto:${PRIVACY_EMAIL}`}>
            {PRIVACY_EMAIL}
          </a>
          . By using the website you agree to these terms. If you do not agree, please do not use it.
        </p>
      </Section>

      <Section title="Using the website">
        <p>
          You may read the website and use the forms for their intended purpose. Please do not misuse it: do not try to
          break or overload it, do not send spam or unlawful content through the forms or the AI helper, and do not copy
          the website&apos;s design, text or code to present as your own without permission.
        </p>
        <p>
          The apps and tools listed on this website are provided as they are. See each app&apos;s own page for its
          details and limits.
        </p>
      </Section>

      <Section title="Enquiries are not contracts">
        <p>
          Sending an enquiry, or chatting with the AI helper, does not create a contract. A website project starts only
          after the scope of work, price, timeline and who owns what are agreed in writing between you and Arvish Infotech. Until
          then, nothing on this website, and nothing the AI helper says, is a promise or a quote.
        </p>
      </Section>

      <Section title="Arvish Infotech projects">
        <p>
          Unless the written agreement says otherwise: you are responsible for the text, images, logos and other material
          you give for your website, and you confirm that you have the right to use them. Your domain name should be
          registered in your own name. One round of changes is included before a new website goes live; anything beyond
          that is agreed separately.
        </p>
      </Section>

      <Section title="The AI helper">
        <p>
          The AI helper is an automated tool. Its replies may be incomplete or wrong. Please check anything important with
          Arvish Infotech directly. It is for people aged 18 or over, and you should not type personal details into it. See the{' '}
          <Link className="text-glow underline underline-offset-4" href={PRIVACY_PATH}>
            Privacy Notice
          </Link>{' '}
          for how it works.
        </p>
      </Section>

      <Section title="Third-party services and links">
        <p>
          The website uses outside services (for example for forms, data storage, hosting and the AI helper) and links to
          other websites and downloads. I do not control them and am not responsible for their content or practices.
        </p>
      </Section>

      <Section title="Limits on responsibility">
        <p>
          I work to keep the website accurate and available, but it is provided as it is, without a promise that it will
          always be error-free or uninterrupted. To the extent the law allows, I am not liable for losses that result from
          using the website or relying on its content. Nothing in these terms limits any right you have that cannot be
          limited under Indian law.
        </p>
      </Section>

      <Section title="Changes and governing law">
        <p>
          I may update these terms; the date at the top shows the latest version. These terms are governed by the laws of
          India.
        </p>
      </Section>
    </div>
  );
}
