import type { Metadata } from 'next';

import { CookieChoiceButton } from '@/components/CookieChoiceButton';
import { withOg } from '@/lib/og';
import type { ReactNode } from 'react';

import { NOTICE_VERSION, PRIVACY_EMAIL, PRIVACY_PATH } from '@/lib/privacy';

export const metadata: Metadata = withOg({
  title: 'Privacy Notice',
  description:
    'What personal data arvish.xyz and Arvish Infotech collect through the contact forms and the Arvish Infotech AI helper, why, who handles it, and how to withdraw consent, correct, erase or complain.',
  alternates: { canonical: PRIVACY_PATH },
}, '/privacy');

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold text-frost">{title}</h2>
      <div className="mt-3 space-y-3 text-base leading-relaxed text-slate">{children}</div>
    </section>
  );
}

function Mail() {
  return (
    <a className="text-glow underline underline-offset-4" href={`mailto:${PRIVACY_EMAIL}`}>
      {PRIVACY_EMAIL}
    </a>
  );
}

export default function PrivacyPage() {
  const updated = new Date(NOTICE_VERSION).toLocaleDateString('en-IN', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="w legal" style={{ maxWidth: 760, paddingTop: 60, paddingBottom: 60 }}>
      <h1 className="text-4xl font-semibold text-frost">Privacy Notice</h1>
      <p className="mt-3 text-sm text-slate">
        Applies to arvish.xyz and the Arvish Infotech pages on it. Last updated {updated}.
      </p>

      <Section title="Who is responsible for your data">
        <p>
          Abhishek (also known as Arvish), who runs this website and Arvish Infotech, decides why and how
          the personal data described below is used. For anything in this notice, write to <Mail />.
        </p>
      </Section>

      <Section title="What I collect, and why">
        <p>
          I collect personal data in two places: the “Contact me” form on the home page, and the enquiry form on the
          Arvish Infotech Contact Us page (arvish.xyz/contact).
        </p>
        <ul className="list-disc space-y-1 pl-6">
          <li>
            <strong className="text-frost">Your name:</strong> so I know who I am replying to.
          </li>
          <li>
            <strong className="text-frost">Your email address:</strong> to send you my written reply.
          </li>
          <li>
            <strong className="text-frost">Your mobile number:</strong> so I can call or message you (including on
            WhatsApp) to discuss your enquiry, which is often quicker than email for a website or project.
            It is asked for only for this reason.
          </li>
          <li>
            <strong className="text-frost">The message you write:</strong> to understand what you need.
          </li>
        </ul>
        <p>
          The Arvish Infotech enquiry form asks for the same details, with a WhatsApp number or an email (at least
          one), and optionally your business name and which service you need. I use the WhatsApp number to
          message you about your enquiry, and for nothing else.
        </p>
        <p>
          <strong className="text-frost">Purpose:</strong> to read your message and contact you about it by email or
          phone. Nothing else. I do not use it for marketing lists and I do not sell it. I do not give the details
          you type in the form to advertisers. The only thing that goes to Meta is a signal that an enquiry was sent,
          and only if you accepted the Meta Pixel (see “Tracking, cookies and browser storage” below).
        </p>
        <p>
          The forms ask for your consent before they send anything. If you email me directly instead
          (for example from the Arvish Infotech pages), I get your email address and whatever you write, and
          I use it for the same purpose only.
        </p>
      </Section>

      <Section title="Who else handles it">
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong className="text-frost">Formspree</strong> (formspree.io) is the external service that receives
            what you type in the form and forwards it to my email inbox. It may process data on servers
            outside India.
          </li>
          <li>
            <strong className="text-frost">Supabase</strong> (supabase.com) is the database service where Arvish Infotech
            enquiries are stored, so I can find and reply to them. It may process data on servers outside
            India.
          </li>
          <li>
            <strong className="text-frost">Google (Gemini API)</strong> receives what you type in the Arvish Infotech AI helper
            (see the next section) and returns a reply. It may process data on servers outside India.
          </li>
          <li>
            <strong className="text-frost">My email provider</strong> stores the message once it reaches my inbox.
          </li>
          <li>
            <strong className="text-frost">Vercel</strong>, which hosts this website, may keep standard server logs
            (such as the IP address of a visit) as part of running the site. I do not use them to identify
            visitors.
          </li>
          <li>
            <strong className="text-frost">Meta Platforms</strong> receives visit and enquiry-sent signals through the
            Meta Pixel, only if you accept it on the banner. It does not receive what you type in the forms.
          </li>
        </ul>
        <p>I do not pass your details to anyone else.</p>
      </Section>

      <Section title="WhatsApp">
        <p>
          The WhatsApp button opens a chat with me in WhatsApp, with a message you can edit before sending. Nothing is
          sent until you press send. WhatsApp (Meta) then handles the chat under its own privacy policy, and I see your
          number and your messages.
        </p>
      </Section>

      <Section title="The Arvish Infotech AI helper">
        <p>
          The Arvish Infotech pages have an AI chat helper that answers questions about Arvish Infotech. It is an AI, not a person,
          and it can be wrong. It cannot promise prices, delivery times or anything else on my behalf; those are agreed
          in writing after an enquiry.
        </p>
        <ul className="list-disc space-y-1 pl-6">
          <li>
            You must confirm that you are 18 or older before you can use it.
          </li>
          <li>
            Your messages are sent from this website&apos;s server to Google&apos;s Gemini service to produce a reply. I do
            not save the conversation, and it is not kept in your browser after you leave or reload the page. Google
            handles what it receives under its own terms for the service I use, which may allow people at Google to read
            inputs and outputs and may use them to improve its products. Please do not type personal details.
          </li>
          <li>
            The helper tells you not to share personal details, and the website tries to stop messages that look like an
            email address or phone number from being sent to Google. This check is not perfect, so please do not rely on
            it. Use the enquiry form for your contact details.
          </li>
          <li>
            To limit abuse, the server counts messages per visitor for a short time using the IP address, in temporary
            memory. It is not saved or linked to your name.
          </li>
        </ul>
      </Section>

      <Section title="Tracking, cookies and browser storage">
        <p>
          The Meta Pixel (Meta Platforms) is loaded only if you tap “Accept” on the banner. It measures
          our own ads: it records which pages you visit and when an enquiry is sent, and Meta sets cookies
          and may receive your IP address and browser details, which Meta handles under its own privacy
          policy and which may be processed outside India. It does not send the details you type in the
          form. If you tap “Decline”, it is not loaded. You can change your choice any time:{' '}
          <CookieChoiceButton />. Apart from the Meta Pixel there is no other analytics or advertising
          script. The website uses your browser&apos;s own storage for four small things, none of
          which contains personal data or leaves your device:
        </p>
        <ul className="list-disc space-y-1 pl-6">
          <li>
            <code className="text-frost">ab-lang</code>: your English/Hindi choice on a setup-guide page.
          </li>
          <li>
            <code className="text-frost">ab-portfolio-loaded</code>: remembers, for the current browser session,
            that the opening animation has already played.
          </li>
          <li>
            <code className="text-frost">bv-seen</code>: the same, for the opening animation on the Arvish Infotech pages.
          </li>
          <li>
            <code className="text-frost">ab-consent</code>: your Accept or Decline choice for the Meta Pixel.
          </li>
        </ul>
        <p>
          The Hisaab web app (arvish.xyz/hisaab) keeps its entries only in your own browser
          (<code className="text-frost">hisaab_v1</code>). They are not sent to me or to any server. Clearing your
          browser data deletes them.
        </p>
        <p>
          This notice covers the website. The apps listed in the App Store section are downloaded
          from GitHub and are separate programs.
        </p>
      </Section>

      <Section title="How long I keep it">
        <p>
          Only as long as needed to handle your enquiry and any work that follows from it. You can ask
          me to delete it earlier at any time.
        </p>
      </Section>

      <Section title="Children">
        <p>
          The contact forms are for people aged 18 or over, and ask you to confirm that. If you are under
          18, please ask a parent or guardian to contact me instead. If I learn that I hold a
          child&apos;s details without a parent&apos;s consent, I will delete them.
        </p>
      </Section>

      <Section title="Your rights, and how to use them">
        <p>You can, at any time:</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>withdraw your consent (this is as easy as giving it: send an email to the address below);</li>
          <li>ask for a summary of the personal data I hold about you and who I have shared it with;</li>
          <li>ask me to correct or update it;</li>
          <li>ask me to erase it;</li>
          <li>nominate another person to exercise these rights for you if you cannot.</li>
        </ul>
        <p>
          Email <Mail /> with the subject “Privacy request”, from the address you used on the form so I
          can match it. I will reply within a reasonable time and in any case within 90 days. Withdrawing
          consent does not undo what I did before you withdrew it, and I will stop using your data for
          the purpose above.
        </p>
      </Section>

      <Section title="Complaints">
        <p>
          <strong className="text-frost">Contact for grievances:</strong> Abhishek (Arvish), <Mail />. If you have a
          grievance about how your data is handled, write to that address first. If you are
          not satisfied with the outcome, you can complain to the Data Protection Board of India.
        </p>
      </Section>

      <Section title="The law behind this notice">
        <p>
          This notice is written to follow India&apos;s Digital Personal Data Protection Act, 2023 and the
          Digital Personal Data Protection Rules, 2025. If I change what I collect or why, I will update
          this page and the date at the top.
        </p>
      </Section>
    </div>
  );
}
