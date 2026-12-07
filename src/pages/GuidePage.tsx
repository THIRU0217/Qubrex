import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';
import AdvisorCta from '../components/AdvisorCta';
import CourseCard from '../components/CourseCard';
import CourseImage from '../components/CourseImage';
import { formatNewsDate } from '../components/NewsSection';
import PageHeader from '../components/PageHeader';
import RichText from '../components/RichText';
import WorkshopPromo from '../components/WorkshopPromo';
import { getCourseBySlug, type Course } from '../data/courses';
import type { Guide } from '../data/guides';
import { WORKSHOP } from '../data/workshop';
import { applySeoMetadata, getGuideSeo } from '../utils/seo';

/** Words in a guide, links counted by their visible text. */
export function guideWordCount(guide: Guide): number {
  const text = [guide.intro, ...guide.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets ?? [])])]
    .join(' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  return text.split(/\s+/).filter(Boolean).length;
}

export default function GuidePage({ guide }: { guide: Guide }) {
  const related = guide.relatedCourses.map(getCourseBySlug).filter((c): c is Course => Boolean(c));
  const minutes = Math.max(1, Math.round(guideWordCount(guide) / 200));

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    applySeoMetadata(getGuideSeo(guide));
  }, [guide]);

  return (
    <main>
      <PageHeader
        eyebrow="Career guide"
        title={guide.h1}
        intro={guide.intro}
        badge={`Updated ${formatNewsDate(guide.dateModified)} · ${minutes} min read`}
      />

      <section className="bg-white py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14">
          <article className="lg:col-span-2 space-y-10">
            <figure className="aspect-[1200/630] overflow-hidden rounded-3xl bg-slate-100">
              <CourseImage
                src={guide.image}
                alt={guide.imageAlt}
                title={guide.h1}
                width={1200}
                height={630}
                priority
                className="w-full h-full object-cover"
              />
            </figure>
            {guide.sections.map((section) => (
              <div key={section.heading} className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">{section.heading}</h2>
                {section.paragraphs.map((text) => (
                  <p key={text.slice(0, 40)} className="text-base text-slate-700 leading-relaxed">
                    <RichText text={text} />
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2.5">
                    {section.bullets.map((bullet) => (
                      <li key={bullet.slice(0, 40)} className="flex items-start gap-3 text-base text-slate-700 leading-relaxed">
                        <CheckCircle2 className="w-5 h-5 mt-0.5 text-[#016FEA] shrink-0" aria-hidden="true" />
                        <span>
                          <RichText text={bullet} />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </article>

          <aside className="lg:sticky lg:top-24 self-start">
            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/80 p-6 sm:p-7 shadow-[0_4px_18px_rgba(11,23,48,0.05)]">
              <h2 className="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900">
                <BookOpen className="w-5 h-5 text-[#016FEA]" aria-hidden="true" />
                Programs in this guide
              </h2>
              <ul className="mt-4 space-y-3">
                {related.map((course) => (
                  <li key={course.slug}>
                    <Link to={`/courses/${course.slug}`} className="text-sm font-semibold text-[#016FEA] hover:underline">
                      {course.title}
                    </Link>
                    <p className="text-xs text-slate-500">
                      {course.duration} · offer fee {course.fee}
                    </p>
                  </li>
                ))}
              </ul>
              <Link
                to={`/${WORKSHOP.slug}`}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#016FEA] hover:bg-[#0058C4] rounded-full transition-colors"
              >
                Try the {WORKSHOP.fee} workshop
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <WorkshopPromo />

      <section className="py-16 sm:py-20 bg-slate-50/70 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">Programs mentioned in this guide</h2>
            <Link to="/programs" className="text-sm font-semibold text-[#016FEA] hover:underline whitespace-nowrap">
              Compare all programs and fees
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {related.map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
        </div>
      </section>

      <AdvisorCta />
    </main>
  );
}
