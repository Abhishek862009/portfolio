import { JsonLd } from '@/components/arvishinfotech/JsonLd';
import type { QA } from '@/data/faq';

// Visible questions plus the same questions as FAQPage data for search and answer engines.
export function Faq({ items, heading = 'Common questions' }: { items: QA[]; heading?: string }) {
  return (
    <>
      <JsonLd
        data={{
          '@type': 'FAQPage',
          mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
        }}
      />
      <h2>{heading}</h2>
      {items.map(([q, a]) => (
        <details key={q} name="faq">
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </>
  );
}
