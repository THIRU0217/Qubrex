import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Briefcase,
  FolderGit2,
  Wrench,
} from 'lucide-react';
import { getCourseBySlug, getRelatedCourses } from '../data/courses';
import CourseCard from '../components/CourseCard';
import CourseImage from '../components/CourseImage';
import EnquiryForm from '../components/EnquiryForm';
import { applySeoMetadata } from '../utils/seo';

export default function CourseDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const course = slug ? getCourseBySlug(slug) : undefined;

  const [openModules, setOpenModules] = useState<Record<string, boolean>>({});

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });

    if (course) {
      applySeoMetadata({
        title: course.seoTitle,
        description: course.seoDescription,
        course,
      });

      const initialOpen: Record<string, boolean> = {};
      course.curriculum.forEach((mod) => {
        initialOpen[mod.moduleNumber] = true;
      });
      setOpenModules(initialOpen);
    } else {
      applySeoMetadata({
        title: 'Program Not Found | Qubrex',
        description: 'Explore all 15 career-focused programs at Qubrex.',
        course: null,
      });
    }
  }, [course]);

  if (!course) {
    return (
      <main className="py-24 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto text-center space-y-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Program not found</h1>
        <p className="text-base text-slate-600">
          The course you requested does not exist or may have moved. Browse all 15 Qubrex programs
          below.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#016FEA] hover:bg-[#0058C4] rounded-xl transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Programs</span>
        </Link>
      </main>
    );
  }

  const relatedCourses = getRelatedCourses(course, 3);

  const toggleModule = (num: string) => {
    setOpenModules((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main>
      {/* Course Hero */}
      <section className="bg-white pt-8 pb-16 sm:pt-12 sm:pb-20 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-8">
            <Link to="/" className="hover:text-[#016FEA] transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/" state={{ scrollTo: 'programs' }} className="hover:text-[#016FEA] transition-colors">
              {course.category}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-900 font-medium truncate">{course.shortTitle}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <div className="flex flex-wrap items-center gap-2.5 text-sm font-medium text-slate-600">
                <span className="font-semibold text-[#016FEA]">{course.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{course.duration}</span>
                <span aria-hidden="true">·</span>
                <span>{course.format}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-tight text-slate-900 leading-[1.12]">
                {course.title}
              </h1>

              <p className="text-lg text-slate-700 font-medium leading-relaxed">
                {course.heroHeadline}
              </p>

              <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                {course.summary}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('course-enquire')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#016FEA] hover:bg-[#0058C4] rounded-xl shadow-[0_4px_16px_rgba(1,111,234,0.25)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Enquire for This Program</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('curriculum')}
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200/80 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore Curriculum
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex">
              <div className="w-full rounded-2xl overflow-hidden border border-slate-200 shadow-[0_14px_40px_rgba(15,23,42,0.07)] bg-slate-100 min-h-[240px]">
                <CourseImage
                  src={course.image}
                  alt={course.imageAlt}
                  title={course.title}
                  className="w-full h-full lg:h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Key Program Specs Strip */}
          <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-xs font-medium text-slate-500">Program Duration</p>
              <p className="mt-1 text-xl font-bold text-slate-900 tabular-nums">{course.duration}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Total Program Fee</p>
              <p className="mt-1 text-xl font-bold text-[#016FEA] tabular-nums">{course.fee}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Delivery Format</p>
              <p className="mt-1 text-xl font-bold text-slate-900">{course.format}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Track Level</p>
              <p className="mt-1 text-xl font-bold text-slate-900">{course.level}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Audience */}
      <section className="py-16 sm:py-20 bg-slate-50/70 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-sm font-semibold text-[#016FEA]">Program Overview</p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              How this cohort prepares you for the job market
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">{course.overview}</p>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-[0_2px_12px_rgba(15,23,42,0.03)] space-y-4">
            <h3 className="text-lg font-bold tracking-tight text-slate-900">
              Who this program is built for
            </h3>
            <ul className="space-y-3">
              {course.audience.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-600 leading-relaxed">
                  <Check className="w-4 h-4 text-[#016FEA] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section id="curriculum" className="py-16 sm:py-20 bg-white scroll-mt-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-10">
            <p className="text-sm font-semibold text-[#016FEA]">Structured Syllabus</p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Module-by-module curriculum
            </h2>
            <p className="text-base text-slate-600">
              Every module pairs live conceptual instruction with a verified hands-on deliverable.
            </p>
          </div>

          <div className="space-y-4">
            {course.curriculum.map((mod) => {
              const isOpen = openModules[mod.moduleNumber] ?? true;
              return (
                <div
                  key={mod.moduleNumber}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-[0_2px_10px_rgba(15,23,42,0.02)]"
                >
                  <button
                    type="button"
                    onClick={() => toggleModule(mod.moduleNumber)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-slate-50/80 transition-colors cursor-pointer"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
                      <span className="text-sm font-mono font-semibold text-[#016FEA] tabular-nums">
                        Module {mod.moduleNumber}
                      </span>
                      <h3 className="text-lg font-bold tracking-tight text-slate-900">
                        {mod.title}
                      </h3>
                      <span className="text-xs font-medium text-slate-500 tabular-nums">
                        {mod.duration}
                      </span>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-slate-500 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-2 border-t border-slate-100 grid grid-cols-1 lg:grid-cols-12 gap-6">
                      <ul className="lg:col-span-8 space-y-2.5">
                        {mod.topics.map((topic) => (
                          <li
                            key={topic}
                            className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed"
                          >
                            <span className="text-[#016FEA] font-bold mt-0.5" aria-hidden="true">
                              ·
                            </span>
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="lg:col-span-4 bg-slate-50 rounded-xl p-4 border border-slate-200/70 self-start">
                        <p className="text-xs font-semibold text-slate-500 mb-1">
                          Module Deliverable
                        </p>
                        <p className="text-sm font-medium text-slate-900 leading-snug">
                          {mod.deliverable}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tools & Projects */}
      <section className="py-16 sm:py-20 bg-slate-50/70 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Tools Stack */}
          <div>
            <div className="flex items-center gap-2.5 mb-6">
              <Wrench className="w-5 h-5 text-[#016FEA]" />
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                Tools, Technologies & Platforms Covered
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {course.tools.map((tool) => (
                <div
                  key={tool}
                  className="bg-white border border-slate-200/90 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 shadow-[0_1px_4px_rgba(15,23,42,0.03)]"
                >
                  {tool}
                </div>
              ))}
            </div>
          </div>

          {/* Capstone Projects */}
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <FolderGit2 className="w-5 h-5 text-[#016FEA]" />
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                Real-World Capstone Projects
              </h2>
            </div>
            <p className="text-base text-slate-600 mb-8">
              Build and present verifiable portfolio artifacts reviewed directly by industry mentors.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {course.projects.map((project, idx) => (
                <div
                  key={project.title}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)] flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2.5">
                    <p className="text-xs font-mono font-semibold text-[#016FEA] tabular-nums">
                      Project 0{idx + 1} · {project.scope}
                    </p>
                    <h3 className="text-lg font-bold tracking-tight text-slate-900">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{project.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Career Outcomes & Transparent Fee */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 bg-slate-50/80 rounded-2xl border border-slate-200 p-8 space-y-6">
            <div className="flex items-center gap-2.5">
              <Briefcase className="w-5 h-5 text-[#016FEA]" />
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">Career Outcomes</h2>
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-700 mb-3">Target Job Roles</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {course.outcomes.roles.map((role) => (
                  <div
                    key={role}
                    className="bg-white border border-slate-200/80 rounded-xl px-4 py-3 text-sm font-semibold text-slate-900"
                  >
                    {role}
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 space-y-3">
              <p className="text-sm font-semibold text-slate-700">What Sets Graduates Apart</p>
              <ul className="space-y-2.5">
                {course.outcomes.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <Check className="w-4 h-4 text-[#016FEA] shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#016FEA]/25 shadow-[0_12px_36px_rgba(1,111,234,0.08)] p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <p className="text-sm font-semibold text-[#016FEA]">Transparent Program Fee</p>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold tracking-tight text-slate-900 tabular-nums">
                  {course.fee}
                </span>
                <span className="text-sm text-slate-500">complete cohort fee</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                One flat fee across every Qubrex track—no upsell tiers, no hidden exam fees.
              </p>

              <ul className="pt-4 space-y-2.5 border-t border-slate-100 text-sm text-slate-700">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#016FEA] shrink-0" />
                  <span>Full {course.duration} live mentor-led instruction</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#016FEA] shrink-0" />
                  <span>3 capstone project reviews & portfolio audit</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#016FEA] shrink-0" />
                  <span>Mock technical interviews & placement support</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#016FEA] shrink-0" />
                  <span>Flexible installment plans available on request</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection('course-enquire')}
              className="w-full py-3.5 px-6 text-sm font-semibold text-white bg-[#016FEA] hover:bg-[#0058C4] rounded-xl shadow-[0_4px_14px_rgba(1,111,234,0.24)] transition-colors cursor-pointer"
            >
              Reserve Seat / Enquire Now
            </button>
          </div>
        </div>
      </section>

      {/* Related Courses */}
      <section className="py-16 sm:py-20 bg-slate-50/70 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#016FEA]">Continue Exploring</p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Related Qubrex Programs
              </h2>
            </div>
            <Link
              to="/"
              state={{ scrollTo: 'programs' }}
              className="text-sm font-semibold text-[#016FEA] hover:underline whitespace-nowrap shrink-0"
            >
              View All 15 Programs
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {relatedCourses.map((rel) => (
              <CourseCard key={rel.slug} course={rel} />
            ))}
          </div>
        </div>
      </section>

      {/* Course-Specific Enquiry Form */}
      <section id="course-enquire" className="py-16 sm:py-24 bg-white scroll-mt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm
            defaultCourse={course.title}
            heading={`Enquire about ${course.shortTitle}`}
            subheading={`Ask about the next ${course.duration} cohort for ${course.title}, schedule a free syllabus walkthrough, or discuss installment options for the ₹36,000 fee.`}
          />
        </div>
      </section>
    </main>
  );
}
