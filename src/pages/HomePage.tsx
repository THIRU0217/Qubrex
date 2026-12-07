import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  ArrowRight,
  BadgeIndianRupee,
  CalendarDays,
  GraduationCap,
  MessagesSquare,
  MonitorSmartphone,
} from 'lucide-react';
import { COURSES, HERO_IMAGE, MAX_PERCENT_OFF, STARTING_FEE } from '../data/courses';
import CourseImage from '../components/CourseImage';
import TechStackStrip from '../components/TechStackStrip';
import ServiceAreas from '../components/ServiceAreas';
import CourseFinder from '../components/CourseFinder';
import FlagshipBanner from '../components/FlagshipBanner';
import CompaniesSection from '../components/CompaniesSection';
import ProgramsSection from '../components/sections/ProgramsSection';
import WhyQubrexSection from '../components/sections/WhyQubrexSection';
import OutcomesSection from '../components/sections/OutcomesSection';
import ContactSection from '../components/sections/ContactSection';
import NewsSection from '../components/NewsSection';
import FaqSection from '../components/FaqSection';
import { HOME_FAQS } from '../data/faqs';
import { applySeoMetadata, HOME_SEO } from '../utils/seo';

export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    applySeoMetadata(HOME_SEO);
  }, []);

  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    if (state?.scrollTo) {
      const target = document.getElementById(state.scrollTo);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 50);
      }
    }
  }, [location.state]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="bg-white pt-3 pb-12 sm:pb-16">
        <div className="px-3 sm:px-4">
          <div className="relative isolate overflow-hidden rounded-[1.75rem] sm:rounded-[2.5rem] bg-ink">
            <CourseImage
              src={HERO_IMAGE}
              width={1376}
              height={768}
              priority
              alt="Qubrex collaborative engineering and product design studio"
              title="Qubrex Studio Cohort"
              className="absolute inset-0 -z-20 w-full h-full object-cover"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />

            <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-14 pb-24 sm:pt-20 sm:pb-32">
              <div className="max-w-3xl space-y-6">
                <div className="flex flex-wrap gap-2.5">
                  <p className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur">
                    Beyond Learning Into Careers
                  </p>
                  <p className="inline-flex items-center gap-2 rounded-full bg-[#016FEA] px-4 py-1.5 text-sm font-semibold text-white">
                    <MonitorSmartphone className="w-4 h-4" aria-hidden="true" />
                    Online & Offline Classes Available
                  </p>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-bold tracking-tight text-white leading-[1.08]">
                  Qubrex: industry-ready tech, design and embedded career programs in Puducherry.
                </h1>

                <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                  Master software engineering, Generative AI, UI/UX design, AI-powered digital
                  marketing, or embedded IoT systems in mentor-led cohorts—building production
                  portfolios, with offer fees from{' '}
                  <span className="font-semibold text-white tabular-nums">{STARTING_FEE}</span>.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => scrollToSection('enquire')}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#016FEA] hover:bg-[#0058C4] rounded-full shadow-[0_8px_24px_rgba(1,111,234,0.4)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('programs')}
                    className="inline-flex items-center justify-center px-7 py-3.5 text-sm sm:text-base font-semibold text-white border border-white/30 bg-white/10 hover:bg-white/20 backdrop-blur rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    Explore {COURSES.length} Programs
                  </button>
                </div>

                <div className="pt-4">
                  <CourseFinder />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quantitative Proof Strip */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative -mt-12 sm:-mt-16 grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-7 rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-[0_24px_60px_rgba(11,23,48,0.12)]">
            {[
              { icon: GraduationCap, value: `${COURSES.length} Programs`, note: 'Across IT & Core, Design, Marketing, and Embedded' },
              { icon: BadgeIndianRupee, value: STARTING_FEE, note: `Starting offer fee. Save up to ${MAX_PERCENT_OFF}% on program fees` },
              { icon: CalendarDays, value: '3–6 Months', note: 'Structured weekly labs, reviews, and capstones' },
              { icon: MessagesSquare, value: '1-on-1 Reviews', note: 'Code, design systems, ad audits, and hardware demos' },
            ].map(({ icon: Icon, value, note }) => (
              <div key={value} className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-brand-soft text-[#016FEA] shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-slate-900 tabular-nums tracking-tight">
                    {value}
                  </p>
                  <p className="mt-1 text-sm text-slate-600 leading-snug">{note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FlagshipBanner />

      {/* Compact Moveable Tech Stacks Strip */}
      <TechStackStrip />

      {/* Service areas for local SEO */}
      <ServiceAreas />

      <ProgramsSection />


      <WhyQubrexSection />


      {/* Tier 1 Trainers & Tier 1 / Tier 2 Alumni Companies */}
      <CompaniesSection />

      <OutcomesSection />


      <NewsSection />

      <FaqSection
        faqs={HOME_FAQS}
        heading="Questions about Qubrex Puducherry"
        intro="Answers to what learners ask most about IT courses in Pondicherry, AI training in Pondicherry, fees, batches and placement support at Qubrex Puducherry."
      />

      <ContactSection />
    </main>
  );
}
