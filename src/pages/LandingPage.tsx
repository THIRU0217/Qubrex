import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarClock, CheckCircle2, Clock, GraduationCap, MonitorSmartphone, PhoneCall } from 'lucide-react';
import CourseCard from '../components/CourseCard';
import CourseImage from '../components/CourseImage';
import EnquiryForm from '../components/EnquiryForm';
import { FaqList } from '../components/FaqSection';
import OfferPrice from '../components/OfferPrice';
import PageHeader from '../components/PageHeader';
import RichText from '../components/RichText';
import WorkshopPromo from '../components/WorkshopPromo';
import { getCourseBySlug, STARTING_FEE, type Course } from '../data/courses';
import type { LandingPage as LandingPageData } from '../data/landingPages';
import { WORKSHOP } from '../data/workshop';
import { applySeoMetadata, getLandingSeo } from '../utils/seo';

interface LandingPageProps {
  page: LandingPageData;
}

function GlanceRow({ icon: Icon, label, value }: { icon: typeof Clock; label: string; value: string }) {
  return (
    <div className="py-3 text-sm border-b border-slate-200/80 last:border-0">
      <dt className="flex items-center gap-3 text-slate-500">
        <Icon className="w-4 h-4 text-[#016FEA] shrink-0" aria-hidden="true" />
        {label}
      </dt>
      <dd className="pl-7 font-semibold text-slate-900">{value}</dd>
    </div>
  );
}

function AtAGlance({ page, course }: { page: LandingPageData; course?: Course }) {
  const isWorkshop = page.kind === 'workshop';
  return (
    <div className="rounded-3xl border border-slate-200/90 bg-slate-50/80 p-6 sm:p-7 shadow-[0_4px_18px_rgba(11,23,48,0.05)]">
      <h2 className="text-lg font-bold tracking-tight text-slate-900">At a glance</h2>
      <div className="mt-4">
        {isWorkshop ? (
          <p className="text-3xl font-bold tracking-tight text-slate-900 tabular-nums">{WORKSHOP.fee}</p>
        ) : course ? (
          <OfferPrice course={course} size="md" />
        ) : (
          <p className="text-sm text-slate-600">
            Offer fees from <span className="text-2xl font-bold text-slate-900 tabular-nums">{STARTING_FEE}</span>
          </p>
        )}
      </div>
      <dl className="mt-4">
        {isWorkshop ? (
          <>
            <GlanceRow icon={Clock} label="Duration" value={WORKSHOP.duration} />
            <GlanceRow icon={MonitorSmartphone} label="Format" value={WORKSHOP.format} />
            <GlanceRow icon={CalendarClock} label="Next date" value={WORKSHOP.startDate ? new Date(WORKSHOP.startDate).toDateString() : 'To be announced'} />
          </>
        ) : (
          <>
            {course && <GlanceRow icon={Clock} label="Duration" value={course.duration} />}
            {course && <GlanceRow icon={GraduationCap} label="Level" value={course.level} />}
            <GlanceRow icon={MonitorSmartphone} label="Class mode" value="Live online or in person in Puducherry" />
            <GlanceRow icon={CheckCircle2} label="Placement" value="Portfolio reviews and mock interviews" />
          </>
        )}
      </dl>
      <div className="mt-6 flex flex-col gap-3">
        <a
          href="#enquire"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#016FEA] hover:bg-[#0058C4] rounded-full shadow-[0_8px_24px_rgba(1,111,234,0.3)] transition-colors"
        >
          {isWorkshop ? 'Register your interest' : 'Enquire about fees and dates'}
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </a>
        <a
          href="tel:9150232601"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-ink bg-white hover:bg-slate-50 border border-slate-200 rounded-full transition-colors tabular-nums"
        >
          <PhoneCall className="w-4 h-4 text-[#016FEA]" aria-hidden="true" />
          Call 9150232601
        </a>
      </div>
    </div>
  );
}

export default function LandingPage({ page }: LandingPageProps) {
  const course = page.primaryCourse ? getCourseBySlug(page.primaryCourse) : undefined;
  const related = page.relatedCourses.map(getCourseBySlug).filter((c): c is Course => Boolean(c));
  const isWorkshop = page.kind === 'workshop';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    applySeoMetadata(getLandingSeo(page));
  }, [page]);

  return (
    <main>
      <PageHeader
        eyebrow={page.eyebrow}
        title={page.h1}
        intro={page.intro}
        badge={isWorkshop ? `${WORKSHOP.format} · ${WORKSHOP.duration} · ${WORKSHOP.fee}` : undefined}
      />

      <section className="bg-white py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14">
          <article className="lg:col-span-2 space-y-10">
            <figure className="aspect-[4/3] sm:aspect-[16/9] overflow-hidden rounded-3xl bg-slate-100">
              <CourseImage
                src={page.image}
                alt={page.imageAlt}
                title={page.keyword}
                priority
                className="w-full h-full object-cover"
              />
            </figure>

            {page.sections.map((section) => (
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

            {course && (
              <div className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                  {course.title} syllabus, module by module
                </h2>
                <ol className="divide-y divide-slate-200 rounded-3xl border border-slate-200">
                  {course.curriculum.map((module) => (
                    <li key={module.moduleNumber} className="flex items-start justify-between gap-4 px-5 py-4">
                      <span className="text-sm sm:text-base text-slate-800">
                        <span className="font-semibold text-[#016FEA] tabular-nums mr-2">{module.moduleNumber}</span>
                        {module.title}
                      </span>
                      <span className="text-xs sm:text-sm text-slate-500 whitespace-nowrap tabular-nums">{module.duration}</span>
                    </li>
                  ))}
                </ol>
                <Link
                  to={`/courses/${course.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#016FEA] hover:underline"
                >
                  See the full {course.title} syllabus, projects and tools
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            )}

            <FaqList faqs={page.faqs} />
          </article>

          <aside className="lg:sticky lg:top-24 self-start">
            <AtAGlance page={page} course={course} />
          </aside>
        </div>
      </section>

      {!isWorkshop && <WorkshopPromo />}

      {related.length > 0 && (
        <section className="py-16 sm:py-20 bg-slate-50/70 border-y border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                {isWorkshop ? 'Full programs to take after the workshop' : 'Related Qubrex programs'}
              </h2>
              <Link to="/programs" className="text-sm font-semibold text-[#016FEA] hover:underline whitespace-nowrap">
                Compare all programs and fees
              </Link>
            </div>
            <div className={`grid grid-cols-1 gap-7 ${related.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
              {related.map((rel) => (
                <CourseCard key={rel.slug} course={rel} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="enquire" className="py-16 sm:py-24 bg-white scroll-mt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm
            defaultCourse={isWorkshop ? WORKSHOP.title : course?.title}
            heading={isWorkshop ? 'Register your interest in the workshop' : 'Ask about fees, dates and class mode'}
            subheading={
              isWorkshop
                ? `Leave your details and an advisor will share the next date and joining link for the ${WORKSHOP.fee} workshop.`
                : 'An admissions advisor will call you back within 24 hours with cohort dates, syllabus details and installment options.'
            }
          />
        </div>
      </section>
    </main>
  );
}
