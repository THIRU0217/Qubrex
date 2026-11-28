import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Course } from '../data/courses';
import CourseImage from './CourseImage';

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <Link
      to={`/courses/${course.slug}`}
      className="group flex flex-col bg-white rounded-2xl border border-slate-200/90 shadow-[0_2px_14px_rgba(15,23,42,0.04)] hover:shadow-[0_14px_34px_rgba(1,111,234,0.09)] hover:border-[#016FEA]/35 transition-all duration-200 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#016FEA]"
    >
      <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <CourseImage
          src={course.image}
          alt={course.imageAlt}
          title={course.title}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300 ease-out"
        />
      </div>

      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-2.5">
          <span className="text-[#016FEA] font-semibold">{course.category}</span>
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

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
          <div className="flex items-baseline gap-1.5">
            <span className="text-base font-bold text-slate-900 tabular-nums">{course.fee}</span>
            <span className="text-xs text-slate-500">all-inclusive</span>
          </div>

          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#016FEA] whitespace-nowrap shrink-0">
            <span>View Details</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-150" />
          </span>
        </div>
      </div>
    </Link>
  );
}
