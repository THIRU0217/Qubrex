import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { NEWS, type NewsItem } from '../data/news';
import CourseImage from './CourseImage';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2026-12-04" → "4 Dec 2026", without time-zone shifts. */
export function formatNewsDate(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

const sortedNews = () => [...NEWS].sort((a, b) => b.date.localeCompare(a.date));

interface NewsCardProps {
  item: NewsItem;
  /** h3 inside a section, h2 when the card is a top-level block on the blog page. */
  headingLevel: 'h2' | 'h3';
  /** Image beside the text on wide screens (blog page) or above it (home teaser). */
  layout?: 'stacked' | 'row';
}

export function NewsCard({ item, headingLevel: Heading, layout = 'stacked' }: NewsCardProps) {
  const row = layout === 'row';
  return (
    <article
      className={`flex flex-col bg-white rounded-3xl border border-slate-200/90 shadow-[0_4px_18px_rgba(11,23,48,0.05)] overflow-hidden ${
        row ? 'md:flex-row' : ''
      }`}
    >
      <div className={`m-2.5 mb-0 overflow-hidden rounded-2xl bg-slate-100 aspect-[1200/630] ${row ? 'md:mb-2.5 md:mr-0 md:w-2/5 md:shrink-0 md:aspect-auto' : ''}`}>
        <CourseImage
          src={item.image}
          alt={item.imageAlt}
          title={item.title}
          width={1200}
          height={630}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex flex-col flex-1 p-6 sm:p-7">
      <p className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 mb-3">
        <span className="rounded-full bg-brand-soft px-2.5 py-1 text-[#016FEA] font-semibold">{item.source}</span>
        <time dateTime={item.date} className="tabular-nums">
          {formatNewsDate(item.date)}
        </time>
      </p>
      <Heading className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 leading-snug">{item.title}</Heading>
      <p className="mt-3 text-sm text-slate-600 leading-relaxed">{item.summary}</p>
      <p className="mt-3 text-sm text-slate-700 leading-relaxed">
        <span className="font-semibold text-slate-900">Why it matters for learners: </span>
        {item.takeaway}
      </p>
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#016FEA] hover:underline"
      >
        Read the original report on {item.source}
        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
      </div>
    </article>
  );
}

/** Home page teaser: the latest three items. */
export default function NewsSection() {
  return (
    <section className="py-16 sm:py-20 bg-slate-50/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-semibold text-[#016FEA]">Industry news</p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              What is happening in AI and IT
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Short, sourced summaries of recent news from AI labs and IT companies, and what each one means for
              people building a tech career.
            </p>
          </div>
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#016FEA] hover:underline whitespace-nowrap shrink-0"
          >
            Read all industry news on the blog
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {sortedNews()
            .slice(0, 3)
            .map((item) => (
              <NewsCard key={item.id} item={item} headingLevel="h3" />
            ))}
        </div>
      </div>
    </section>
  );
}

export { sortedNews };
