import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { COURSES } from '../data/courses';
import CourseImage from './CourseImage';
import OfferPrice from './OfferPrice';

export default function FlagshipBanner() {
  const course = COURSES.find((item) => item.flagship);
  if (!course) return null;

  return (
    <section aria-label="Flagship program" className="bg-white px-3 sm:px-4 pb-12 sm:pb-16">
      <div className="max-w-7xl mx-auto overflow-hidden rounded-[1.75rem] sm:rounded-[2.5rem] bg-gradient-to-br from-ink via-ink-soft to-[#0A4CA8] grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 space-y-5">
          <p className="inline-flex items-center rounded-full bg-[#016FEA] px-4 py-1.5 text-xs sm:text-sm font-semibold text-white">
            New · Flagship Program
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">{course.title}</h2>
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed">{course.heroHeadline}</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5 text-sm text-slate-200">
            {['LLM apps, agents and MCP', 'Enterprise integration and security', 'Cloud deployment and monitoring', 'Client discovery and delivery'].map(
              (point) => (
                <li key={point} className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-brand-light shrink-0" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ),
            )}
          </ul>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-3">
            <div className="space-y-1">
              <OfferPrice course={course} dark size="lg" />
              <p className="text-sm text-slate-300">
                {course.duration} · {course.format}
              </p>
            </div>
            <Link
              to={`/courses/${course.slug}`}
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-ink bg-white hover:bg-brand-soft rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-light"
            >
              <span>View FDE Program</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
        <div className="lg:col-span-5 relative min-h-[240px]">
          <CourseImage
            src={course.image}
            alt={course.imageAlt}
            title={course.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
