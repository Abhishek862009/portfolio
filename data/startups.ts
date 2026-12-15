export interface Startup {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  link: string;
  /** Hindi version of tagline and description. */
  hi?: { tagline: string; description: string };
}

export const startups: Startup[] = [
  {
    slug: 'arvish-infotech',
    name: 'Arvish Infotech',
    tagline: 'Business websites, built or refreshed for you.',
    description:
      'A web-design service for businesses of any kind: a new website for those without one, a care plan for sites that look outdated, or a custom multi-page site. Built with no database unless the site needs one, and privacy planned from the start.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    link: '/',
    hi: {
      tagline: 'हर तरह के कारोबार के लिए वेबसाइट, आपके लिए नई बनाई या ताज़ा की हुई।',
      description:
        'हर तरह के कारोबार के लिए वेब-डिज़ाइन सर्विस: जिनके पास वेबसाइट नहीं है उनके लिए नई साइट, पुरानी दिखने वाली साइट के लिए केयर प्लान, या कस्टम मल्टी-पेज साइट। जब तक ज़रूरत न हो, डेटाबेस नहीं, और गोपनीयता शुरू से ध्यान में।',
    },
  },
];
