import { useState } from 'react';
import { COURSES, COURSE_CATEGORIES, STARTING_FEE, type CourseCategory } from '../../data/courses';
import CourseCard from '../CourseCard';
import DisciplineTiles from '../DisciplineTiles';

interface ProgramsSectionProps {
  /** On the Programs page the course list comes first and the discipline tiles follow it. */
  listFirst?: boolean;
}

export default function ProgramsSection({ listFirst = false }: ProgramsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | CourseCategory>('All');

  const filteredCourses =
    selectedCategory === 'All'
      ? COURSES
      : COURSES.filter((course) => course.category === selectedCategory);

  const getCategoryCount = (cat: 'All' | CourseCategory) =>
    cat === 'All' ? COURSES.length : COURSES.filter((c) => c.category === cat).length;

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const tiles = (
    <DisciplineTiles
      onSelect={(category) => {
        setSelectedCategory(category);
        scrollToSection('programs');
      }}
    />
  );

  return (
    <>
      {!listFirst && tiles}

      {/* Filtered Courses Grid */}
      <section
        id="programs"
        className={`${listFirst ? 'pt-12 sm:pt-14 pb-20 sm:pb-24' : 'py-20 sm:py-24'} bg-slate-100/70 rounded-t-[2.5rem] sm:rounded-t-[4rem] scroll-mt-16`}
      >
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

      {listFirst && tiles}
    </>
  );
}
