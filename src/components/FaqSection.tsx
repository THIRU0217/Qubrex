import type { Faq } from '../data/faqs';

interface FaqListProps {
  faqs: Faq[];
  heading?: string;
  intro?: string;
}

/**
 * Visible FAQ. The FAQPage JSON-LD is generated from the same `faqs` array
 * (src/utils/seo.ts), so keep answers as plain text.
 */
export function FaqList({ faqs, heading = 'Frequently asked questions', intro }: FaqListProps) {
  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">{heading}</h2>
        {intro && <p className="text-base text-slate-600 leading-relaxed">{intro}</p>}
      </div>
      <div className="divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-white">
        {faqs.map((faq) => (
          <div key={faq.question} className="px-5 sm:px-6 py-5">
            <h3 className="text-base sm:text-lg font-semibold text-slate-900">{faq.question}</h3>
            <p className="mt-2 text-sm sm:text-base text-slate-700 leading-relaxed">{faq.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Full-width FAQ section for the homepage and course pages. */
export default function FaqSection(props: FaqListProps) {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <FaqList {...props} />
      </div>
    </section>
  );
}
