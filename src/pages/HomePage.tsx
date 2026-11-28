import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowRight, Check, Mail, MapPin, PhoneCall } from 'lucide-react';
import {
  COURSES,
  COURSE_CATEGORIES,
  HERO_IMAGE,
  type CourseCategory,
} from '../data/courses';
import { TESTIMONIALS, WHY_QUBREX_PILLARS } from '../data/testimonials';
import CourseCard from '../components/CourseCard';
import CourseImage from '../components/CourseImage';
import EnquiryForm from '../components/EnquiryForm';
import TechStackStrip from '../components/TechStackStrip';
import CompaniesSection from '../components/CompaniesSection';
import { applySeoMetadata } from '../utils/seo';

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | CourseCategory>('All');
  const location = useLocation();

  useEffect(() => {
    applySeoMetadata({
      title: 'Qubrex — Beyond Learning Into Careers | Tech, Design & Embedded Academy',
      description:
        'Master AI + Python/Java/MERN Full Stack, Data Engineering, Power BI, Oracle, Software Testing & QA, GenAI, Cloud & DevOps, UI/UX Design, Digital Marketing with AI, and Embedded IoT at Qubrex. All cohorts ₹36,000.',
      course: null,
    });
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

  const filteredCourses =
    selectedCategory === 'All'
      ? COURSES
      : COURSES.filter((course) => course.category === selectedCategory);

  const getCategoryCount = (cat: 'All' | CourseCategory) =>
    cat === 'All' ? COURSES.length : COURSES.filter((c) => c.category === cat).length;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="relative bg-white pt-12 pb-16 sm:pt-16 sm:pb-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-sm font-semibold tracking-tight text-[#016FEA]">
                Beyond Learning Into Careers
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-slate-900 leading-[1.09]">
                Industry-ready programs built for real engineering, design, and growth careers.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Master software engineering, Generative AI, UI/UX design, AI-powered digital
                marketing, or embedded IoT systems in mentor-led cohorts—building production
                portfolios at a flat{' '}
                <span className="font-semibold text-slate-900 tabular-nums">₹36,000</span> program
                fee.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('enquire')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#016FEA] hover:bg-[#0058C4] rounded-xl shadow-[0_4px_16px_rgba(1,111,234,0.25)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#016FEA] focus-visible:ring-offset-2"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('programs')}
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200/80 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                >
                  Explore 15 Programs
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-2xl overflow-hidden border border-slate-200/80 shadow-[0_18px_50px_rgba(15,23,42,0.08)] bg-slate-100 min-h-[280px] sm:min-h-[360px]">
                <CourseImage
                  src={HERO_IMAGE}
                  alt="Qubrex collaborative engineering and product design studio"
                  title="Qubrex Studio Cohort"
                  className="w-full h-full lg:h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Quantitative Proof Strip */}
          <div className="mt-14 pt-10 border-t border-slate-200/80 grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums tracking-tight">
                15 Programs
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Across IT & Core, Design, Marketing, and Embedded
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-[#016FEA] tabular-nums tracking-tight">
                ₹36,000
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Flat transparent fee for every cohort program
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums tracking-tight">
                3–6 Months
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Structured weekly labs, reviews, and capstones
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums tracking-tight">
                1-on-1 Reviews
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Code, design systems, ad audits, and hardware demos
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Moveable Tech Stacks Strip */}
      <TechStackStrip />

      {/* Filtered Courses Grid */}
      <section id="programs" className="py-20 sm:py-24 bg-slate-50/70 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-semibold text-[#016FEA]">Curriculum Catalog</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Specialized career programs across four core disciplines
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Select a track to explore modules, tools, capstone projects, and career outcomes.
                Every course is priced transparently at ₹36,000.
              </p>
            </div>

            {/* Interactive Segmented Filter Control */}
            <div
              role="tablist"
              aria-label="Filter courses by category"
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-slate-200 rounded-xl shadow-[0_2px_8px_rgba(15,23,42,0.03)] self-start lg:self-auto"
            >
              {COURSE_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#016FEA] text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    {category}{' '}
                    <span
                      className={`tabular-nums ml-1 ${
                        isActive ? 'text-blue-100' : 'text-slate-400'
                      }`}
                    >
                      {getCategoryCount(category)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredCourses.map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Qubrex */}
      <section id="why-qubrex" className="py-20 sm:py-24 bg-white border-t border-slate-100 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
              <p className="text-sm font-semibold text-[#016FEA]">Why Qubrex</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
                Structured around what hiring managers actually evaluate.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Recorded video libraries rarely translate into job offers. Qubrex combines live
                practitioner instruction, realistic engineering and design critiques, and deployed
                capstone proof so graduates stand out in technical interviews.
              </p>
              <div className="pt-2 space-y-2.5 text-sm text-slate-700">
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#016FEA] shrink-0" />
                  <span>Small cohort sizes for direct mentor feedback</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#016FEA] shrink-0" />
                  <span>Zero hidden charges or tiered upsell paywalls</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#016FEA] shrink-0" />
                  <span>Mock technical rounds & portfolio defense workshops</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-slate-200 border-y border-slate-200">
              {WHY_QUBREX_PILLARS.map((pillar) => (
                <div key={pillar.number} className="py-8 first:pt-2 last:pb-2 sm:flex gap-6">
                  <div className="text-sm font-mono font-semibold text-[#016FEA] tabular-nums shrink-0 mb-2 sm:mb-0 sm:pt-1">
                    {pillar.number}.
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold tracking-tight text-slate-900">
                      {pillar.title}
                    </h3>
                    <p className="text-base text-slate-600 leading-relaxed">{pillar.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tier 1 Trainers & Tier 1 / Tier 2 Alumni Companies */}
      <CompaniesSection />

      {/* Testimonials / Alumni Outcomes */}
      <section
        id="outcomes"
        className="py-20 sm:py-24 bg-slate-50/70 border-t border-slate-200/70 scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-sm font-semibold text-[#016FEA]">Alumni Outcomes</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              From structured cohorts into engineering, design, and growth teams
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Verified transitions across full-stack software, automotive firmware, SaaS product
              design, and performance marketing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200/90 p-7 sm:p-8 shadow-[0_2px_14px_rgba(15,23,42,0.03)] flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <p className="text-xs font-semibold text-[#016FEA]">{item.outcome}</p>
                  <blockquote className="text-base text-slate-700 leading-relaxed">
                    “{item.quote}”
                  </blockquote>
                </div>

                <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-slate-900">{item.name}</p>
                    <p className="text-xs text-slate-500">
                      {item.role} · {item.company}
                    </p>
                  </div>
                  <p className="text-xs font-medium text-slate-500">{item.course}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry Form Section */}
      <section
        id="enquire"
        className="py-20 sm:py-24 bg-white border-t border-slate-200/80 scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-sm font-semibold text-[#016FEA]">Admissions & Counseling</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Start your next career chapter with Qubrex
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Speak directly with a program advisor to review syllabus fit, upcoming cohort
                schedules, lab hardware/cloud prerequisites, and monthly installment options.
              </p>

              <div className="pt-2 space-y-4 border-t border-slate-200">
                <div className="flex items-start gap-3 pt-4">
                  <Mail className="w-5 h-5 text-[#016FEA] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Admissions & Contact</p>
                    <a
                      href="mailto:info@qubrex.in"
                      className="text-sm text-[#016FEA] hover:underline font-medium"
                    >
                      info@qubrex.in
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <PhoneCall className="w-5 h-5 text-[#016FEA] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Counseling Hours</p>
                    <p className="text-sm text-slate-600">Monday – Saturday, 9:30 AM – 8:00 PM IST</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#016FEA] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Location</p>
                    <p className="text-sm text-slate-600">Puducherry</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
