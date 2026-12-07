import { useEffect, type ReactNode } from 'react';
import AdvisorCta from '../components/AdvisorCta';
import CompaniesSection from '../components/CompaniesSection';
import FlagshipBanner from '../components/FlagshipBanner';
import PageHeader from '../components/PageHeader';
import ServiceAreas from '../components/ServiceAreas';
import TechStackStrip from '../components/TechStackStrip';
import ContactSection from '../components/sections/ContactSection';
import OutcomesSection from '../components/sections/OutcomesSection';
import ProgramsSection from '../components/sections/ProgramsSection';
import WhyQubrexSection from '../components/sections/WhyQubrexSection';
import WorkshopPromo from '../components/WorkshopPromo';
import { NewsCard, formatNewsDate, sortedNews } from '../components/NewsSection';
import { COURSES } from '../data/courses';
import { NEWS_UPDATED } from '../data/news';
import { GUIDES } from '../data/guides';
import CourseImage from '../components/CourseImage';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { applySeoMetadata, PAGE_SEO, type PageKey } from '../utils/seo';

interface SectionPageProps {
  page: PageKey;
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
}

function SectionPage({ page, eyebrow, title, intro, children }: SectionPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    applySeoMetadata(PAGE_SEO[page]);
  }, [page]);

  return (
    <main>
      <PageHeader eyebrow={eyebrow} title={title} intro={intro} />
      {children}
    </main>
  );
}

export function ProgramsPage() {
  return (
    <SectionPage
      page="programs"
      eyebrow="Programs"
      title="Qubrex courses: every Qubrex AI course and career program"
      intro={`Compare all ${COURSES.length} mentor-led programs across IT & Core, Design, Marketing and Embedded. Every course shows its duration, syllabus, projects and offer fee upfront.`}
    >
      <ProgramsSection listFirst />
      <FlagshipBanner />
      <TechStackStrip />
      <AdvisorCta />
    </SectionPage>
  );
}

export function WhyQubrexPage() {
  return (
    <SectionPage
      page="why-qubrex"
      eyebrow="Why Qubrex"
      title="Career training built around what employers look for"
      intro="Small mentor-led cohorts, production-grade projects, transparent fees and placement preparation, in Puducherry and online."
    >
      <WhyQubrexSection />
      <CompaniesSection />
      <AdvisorCta />
    </SectionPage>
  );
}

export function OutcomesPage() {
  return (
    <SectionPage
      page="outcomes"
      eyebrow="Outcomes"
      title="Student outcomes and reviews"
      intro="Hear from Qubrex learners about the projects they built, the reviews they received and the roles they moved into."
    >
      <OutcomesSection />
      <AdvisorCta />
    </SectionPage>
  );
}

export function ContactPage() {
  return (
    <SectionPage
      page="contact"
      eyebrow="Contact"
      title="Talk to a Qubrex admissions advisor"
      intro="Call 9150232601, email info@qubrex.in or send an enquiry below. We reply within 24 hours, Monday to Saturday."
    >
      <ContactSection />
      <ServiceAreas />
      <div className="h-14 sm:h-20 bg-white" />
    </SectionPage>
  );
}

export function BlogPage() {
  return (
    <SectionPage
      page="blog"
      eyebrow="Blog"
      title="AI and IT industry news for learners"
      intro="Short summaries of recent news from AI labs such as Anthropic and OpenAI and from Indian IT companies, each linked to its original source, with a note on what it means for your career."
    >
      <section className="pt-12 sm:pt-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-6">Career guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {GUIDES.map((guide) => (
              <Link
                key={guide.slug}
                to={`/${guide.slug}`}
                className="group flex flex-col bg-white rounded-3xl border border-slate-200/90 shadow-[0_4px_18px_rgba(11,23,48,0.05)] hover:shadow-[0_22px_48px_rgba(11,23,48,0.14)] hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >
                <div className="m-2.5 mb-0 aspect-[1200/630] overflow-hidden rounded-2xl bg-slate-100">
                  <CourseImage
                    src={guide.image}
                    alt={guide.imageAlt}
                    title={guide.h1}
                    width={1200}
                    height={630}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="flex flex-col flex-1 p-6">
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 leading-snug">{guide.h1}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{guide.intro}</p>
                  <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#016FEA]">
                    Read the guide
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">Industry news</h2>
          <p className="text-sm text-slate-500">
            Last updated <time dateTime={NEWS_UPDATED}>{formatNewsDate(NEWS_UPDATED)}</time>. Figures are as reported by
            each source.
          </p>
          {sortedNews().map((item) => (
            <NewsCard key={item.id} item={item} headingLevel="h3" layout="row" />
          ))}
        </div>
      </section>
      <WorkshopPromo />
      <AdvisorCta />
    </SectionPage>
  );
}
