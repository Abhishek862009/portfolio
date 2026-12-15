// The industry pages (/gym-website-design and so on). One object per page; the page text comes from here.
// Only plain, true statements: no prices, no client names, no results promised.
export interface Niche {
  slug: string;
  path: string;
  name: string; // "gyms"
  title: string;
  description: string;
  h1: string;
  answer: string; // a short, direct answer that search and AI answer engines can quote
  needsTitle?: string;
  needs: [string, string][];
  faq: [string, string][];
  post?: { slug: string; title: string };
  sample?: { href: string; label: string };
}

export const niches: Niche[] = [
  {
    slug: 'gym',
    path: '/gym-website-design',
    name: 'gyms and fitness studios',
    title: 'Website Design for Gyms and Fitness Studios in India',
    description:
      'A gym website that shows your plans, timings and trainers and turns visitors into trial and membership enquiries. Built by Arvish Infotech.',
    h1: 'Website design for gyms and fitness studios',
    answer:
      'A good gym website answers four questions fast: what plans you offer, when you are open, where you are, and how to book a trial. Arvish Infotech builds gym websites around those four things, with a WhatsApp button and an enquiry form on every page.',
    needs: [
      ['Plans and timings', 'Plain membership options, opening hours and batch timings, so nobody has to call to ask.'],
      ['Trainers and facilities', 'Real photos of your space and your team, with your permission and theirs.'],
      ['Trial booking', 'One clear button for a free trial or a visit, going to WhatsApp or a short form.'],
      ['Location', 'Address, map link and landmarks, so people can reach you from their phone.'],
      ['Fast on mobile', 'Most visitors arrive on a phone, so the pages are light and easy to tap.'],
    ],
    faq: [
      ['What should a gym website include?', 'Plans, timings, photos of the gym, trainers, location, and a clear way to book a trial.'],
      ['Can members enquire on WhatsApp?', 'Yes. Every page can carry a WhatsApp button that opens a chat with your number.'],
      ['Do I need a booking system?', 'Often not at the start. An enquiry form or WhatsApp is enough, and a booking system can be added later if you need it.'],
    ],
    post: { slug: 'website-for-a-gym-what-to-include', title: 'Website for a gym: what to include' },
  },
  {
    slug: 'clinic',
    path: '/clinic-website-design',
    name: 'clinics and doctors',
    title: 'Website Design for Clinics and Doctors in India',
    description:
      'A clear clinic website with services, timings, location and an appointment enquiry, built with patient privacy in mind. By Arvish Infotech.',
    h1: 'Website design for clinics and doctors',
    answer:
      'A clinic website should tell a patient who you are, what you treat, when you are available and how to book, without making claims you cannot prove. Arvish Infotech builds clinic sites with clear information, a simple appointment enquiry and privacy planned for the DPDP Act.',
    needs: [
      ['Services and timings', 'What the clinic offers, clinic hours and the days you are available.'],
      ['Doctor profile', 'Qualifications and registration details as you want them shown.'],
      ['Appointment enquiry', 'A short form or WhatsApp button that asks only what is needed.'],
      ['Location', 'Address, map link and parking or landmark notes.'],
      ['Privacy', 'No medical details collected through a form unless there is a clear need and consent.'],
    ],
    faq: [
      ['Can a clinic website show treatment results?', 'Doctors in India face rules on advertising. Check your medical council’s guidelines before publishing claims or results.'],
      ['Should the form collect health details?', 'Usually not. Ask for a name, a phone number and a preferred time, and discuss health details directly.'],
      ['Can patients book on WhatsApp?', 'Yes, a WhatsApp button can open a chat with the clinic number.'],
    ],
    post: { slug: 'website-for-a-clinic-what-to-include', title: 'Website for a clinic: what to include' },
  },
  {
    slug: 'exporter',
    path: '/exporter-website-design',
    name: 'manufacturers and exporters',
    title: 'Website Design for Exporters and Manufacturers in India',
    description:
      'An exporter website that presents your products, certificates and contact details so overseas buyers can trust you and send an enquiry. By Arvish Infotech.',
    h1: 'Website design for exporters and manufacturers',
    answer:
      'An exporter website helps a buyer who has never met you decide to write to you. It shows your products, certificates, capacity and contact details clearly, in plain English, with an enquiry form built for business buyers. Arvish Infotech builds these sites.',
    needs: [
      ['Product pages', 'A page per product with specifications, packaging and minimum order details.'],
      ['Certificates and compliance', 'Only the certificates you really hold, with numbers where you can share them.'],
      ['Company details', 'Registered name, address, contact person and how long you have been operating.'],
      ['Enquiry form for buyers', 'Quantity, destination country and product in one short form.'],
      ['Clear English', 'Short, direct text that a buyer in another country reads without effort.'],
    ],
    faq: [
      ['Do exporters need their own website?', 'It helps. Buyers often look up a supplier before replying, and a clear site makes you easier to trust than a listing alone.'],
      ['Can you show a sample?', 'Yes, there is a sample exporter site below. It is a demonstration, not a real company.'],
      ['Can the site list products without prices?', 'Yes. Many exporters ask buyers to send an enquiry for a quote.'],
    ],
    post: { slug: 'arvish-infotech-5-things-every-exporter-website-needs', title: '5 things every exporter website needs' },
    sample: { href: '/golden-harvest.html', label: 'Open the sample exporter site (a demo)' },
  },
];

niches.push({
  slug: 'ai',
  path: '/ai-integration-for-websites',
  name: 'AI features for websites',
  title: 'AI Integration for Business Websites in India',
  description:
    'Add an AI chat helper to your business website that answers common questions from your own content, with privacy built in. By Arvish Infotech.',
  h1: 'AI integration for business websites',
  answer:
    'AI integration means adding a helper to your website that answers common visitor questions in plain language, using information you provide. Arvish Infotech builds these helpers so that personal details such as phone numbers and emails are not sent to the AI service, and so that visitors can always reach a person.',
  needsTitle: 'What an AI helper on your website can do',
  needs: [
    ['Answer common questions', 'Timings, services, how a project works, what to prepare: answers taken from your own content.'],
    ['Point visitors to the right place', 'Send people to the right page, the enquiry form or WhatsApp.'],
    ['Work alongside you', 'It helps with first questions. A person still handles the real conversation.'],
    ['Keep personal data out', 'Visitors are asked not to share personal details in the chat, and messages that look like phone numbers or emails are not sent to the AI service.'],
    ['Stay in its lane', 'It is limited to your business, and it should say it does not know rather than guess.'],
  ],
  faq: [
    ['Will an AI helper replace my staff?', 'No. It answers first questions so people reach the right page or contact you faster.'],
    ['Can an AI helper give a wrong answer?', 'Yes, AI can be wrong. That is why we keep it to your own content and always show a way to contact you.'],
    ['Does it cost extra?', 'The price depends on what you want and is agreed in writing before work starts. AI services can also charge by usage, and we explain that up front.'],
    ['Is it safe for my customers’ data?', 'We design it to collect as little as possible, and we plan it around India’s DPDP Act. Tell us what you need and we will explain what is stored.'],
    ['Does every business need one?', 'No. Many small sites do well with clear pages and a WhatsApp button. Add AI when visitors keep asking the same questions.'],
  ],
  post: { slug: 'ai-integration-for-business-websites', title: 'AI integration for business websites: what it is and when it helps' },
});

export const getNiche = (slug: string) => niches.find((n) => n.slug === slug)!;
