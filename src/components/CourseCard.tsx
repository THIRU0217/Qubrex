import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { Course } from '../data/courses';
import CourseImage from './CourseImage';
import OfferPrice from './OfferPrice';

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <Link
      to={`/courses/${course.slug}`}
      className="group flex flex-col bg-white rounded-3xl border border-slate-200/90 shadow-[0_4px_18px_rgba(11,23,48,0.05)] hover:shadow-[0_22px_48px_rgba(11,23,48,0.14)] hover:-translate-y-1 hover:border-[#016FEA]/35 transition-all duration-300 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#016FEA]"
    >
      <div className="relative m-2.5 mb-0 aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100">
        <CourseImage
          src={course.image}
          alt={course.imageAlt}
          title={course.title}
          className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
        />
        {course.flagship && (
          <span className="absolute top-3 left-3 rounded-full bg-[#016FEA] px-3 py-1.5 text-xs font-semibold text-white shadow-sm">
            New · Flagship
          </span>
        )}
        <span className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/90 text-ink shadow-sm group-hover:bg-[#016FEA] group-hover:text-white transition-colors">
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </span>
      </div>

      <div className="flex flex-col flex-1 p-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 mb-3">
          <span className="rounded-full bg-brand-soft px-2.5 py-1 text-[#016FEA] font-semibold">{course.category}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{course.duration}</span>
          <span aria-hidden="true">·</span>
          <span>{course.format}</span>
        </div>

        <h3 className="text-lg font-bold tracking-tight text-slate-900 group-hover:text-[#016FEA] transition-colors duration-150 mb-2 leading-snug">
          {course.title}
        </h3>

        <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 mb-6 flex-1">
          {course.summary}
        </p>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <OfferPrice course={course} />
            <span className="block text-xs text-slate-500">all-inclusive</span>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-ink group-hover:bg-[#016FEA] px-4 py-2 text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0">
            <span>View Details</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-150" />
          </span>
        </div>
      </div>
    </Link>
  );
}
