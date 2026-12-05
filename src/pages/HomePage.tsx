import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  ArrowRight,
  BadgeIndianRupee,
  CalendarDays,
  Check,
  Clock3,
  FolderGit2,
  GraduationCap,
  IndianRupee,
  Layers,
  Mail,
  MapPin,
  MessagesSquare,
  MonitorSmartphone,
  PhoneCall,
  Users,
} from 'lucide-react';
import {
  COURSES,
  COURSE_CATEGORIES,
  HERO_IMAGE,
  STARTING_FEE,
  MAX_PERCENT_OFF,
  type CourseCategory,
} from '../data/courses';
import { TESTIMONIALS, WHY_QUBREX_PILLARS } from '../data/testimonials';
import CourseCard from '../components/CourseCard';
import CourseImage from '../components/CourseImage';
import EnquiryForm from '../components/EnquiryForm';
import TechStackStrip from '../components/TechStackStrip';
import ServiceAreas from '../components/ServiceAreas';
import CourseFinder from '../components/CourseFinder';
import FlagshipBanner from '../components/FlagshipBanner';
import DisciplineTiles from '../components/DisciplineTiles';
import CompaniesSection from '../components/CompaniesSection';
import { applySeoMetadata, HOME_SEO } from '../utils/seo';

// One icon per entry in WHY_QUBREX_PILLARS, in order.
const PILLAR_ICONS = [Layers, Users, IndianRupee, FolderGit2];

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | CourseCategory>('All');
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
      <section className="bg-white pt-3 pb-12 sm:pb-16">
        <div className="px-3 sm:px-4">
          <div className="relative isolate overflow-hidden rounded-[1.75rem] sm:rounded-[2.5rem] bg-ink">
            <CourseImage
              src={HERO_IMAGE}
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
                  Industry-ready tech, design and embedded career programs in Puducherry.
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

      <DisciplineTiles
        onSelect={(category) => {
          setSelectedCategory(category);
          scrollToSection('programs');
        }}
      />

      {/* Filtered Courses Grid */}
      <section id="programs" className="py-20 sm:py-24 bg-slate-100/70 rounded-t-[2.5rem] sm:rounded-t-[4rem] scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-semibold text-[#016FEA]">Curriculum Catalog</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Specialized career programs across four core disciplines
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Select a track to explore modules, tools, capstone projects, and career outcomes.
                Every course shows its regular and offer fee upfront, starting at {STARTING_FEE}.
              </p>
            </div>

            {/* Interactive Segmented Filter Control */}
            <div
              role="tablist"
              aria-label="Filter courses by category"
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-slate-200 rounded-3xl shadow-[0_2px_8px_rgba(15,23,42,0.03)] self-start lg:self-auto lg:flex-nowrap lg:shrink-0"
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
                    className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-ink text-white shadow-sm'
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

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_QUBREX_PILLARS.map((pillar, index) => {
                const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
                const dark = index === 0 || index === 3;
                return (
                  <div
                    key={pillar.number}
                    className={`rounded-3xl p-7 space-y-4 ${
                      dark ? 'bg-ink' : 'bg-slate-100/80 border border-slate-200/70'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl ${
                          dark ? 'bg-white/10 text-brand-light' : 'bg-white text-[#016FEA] shadow-sm'
                        }`}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <span
                        className={`text-sm font-mono font-semibold tabular-nums ${
                          dark ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        {pillar.number}.
                      </span>
                    </div>
                    <h3
                      className={`text-xl font-bold tracking-tight ${
                        dark ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {pillar.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}
                    >
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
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
                className="bg-white rounded-3xl border border-slate-200/90 p-7 sm:p-8 shadow-[0_2px_14px_rgba(15,23,42,0.03)] flex flex-col justify-between space-y-6"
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
      <section id="enquire" className="py-12 sm:py-20 bg-white scroll-mt-16">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start rounded-[2rem] sm:rounded-[2.5rem] bg-ink p-3 sm:p-8 lg:p-12">
            <div className="lg:col-span-5 space-y-6 px-3 pt-5 sm:px-0 sm:pt-0">
              <p className="text-sm font-semibold text-brand-light">Admissions & Counseling</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Start your next career chapter with Qubrex
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                Speak directly with a program advisor to review syllabus fit, upcoming cohort
                schedules, lab hardware/cloud prerequisites, and monthly installment options.
              </p>

              <ul className="space-y-3 pt-2">
                {[
                  {
                    icon: PhoneCall,
                    label: 'Call Us',
                    value: (
                      <a href="tel:9150232601" className="text-brand-light hover:underline font-medium tabular-nums">
                        9150232601
                      </a>
                    ),
                  },
                  {
                    icon: Mail,
                    label: 'Admissions & Contact',
                    value: (
                      <a href="mailto:info@qubrex.in" className="text-brand-light hover:underline font-medium">
                        info@qubrex.in
                      </a>
                    ),
                  },
                  { icon: Clock3, label: 'Counseling Hours', value: 'Monday – Saturday, 9:30 AM – 8:00 PM IST' },
                  { icon: MapPin, label: 'Location', value: 'Puducherry' },
                ].map(({ icon: Icon, label, value }) => (
                  <li key={label} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 text-brand-light shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white">{label}</p>
                      <p className="text-sm text-slate-300">{value}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <p className="flex items-center gap-2 text-sm text-slate-300">
                <Check className="w-4 h-4 text-brand-light shrink-0" aria-hidden="true" />
                <span>Learn online or in person in Puducherry</span>
              </p>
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
