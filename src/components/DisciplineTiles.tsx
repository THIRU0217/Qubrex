import { ArrowUpRight } from 'lucide-react';
import { COURSES, type CourseCategory } from '../data/courses';
import CourseImage from './CourseImage';

const TILES: { category: CourseCategory; image: string }[] = [
  { category: 'IT & Core', image: '/images/courses/track_it_core_1795167967167.jpg' },
  { category: 'Design', image: '/images/courses/track_design_1795167967273.jpg' },
  { category: 'Marketing', image: '/images/courses/track_marketing_1795167969884.jpg' },
  { category: 'Embedded', image: '/images/courses/track_embedded_1795167968890.jpg' },
];

interface DisciplineTilesProps {
  onSelect: (category: CourseCategory) => void;
}

export default function DisciplineTiles({ onSelect }: DisciplineTilesProps) {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-8">
          Explore by discipline
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {TILES.map(({ category, image }) => {
            const count = COURSES.filter((course) => course.category === category).length;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelect(category)}
                className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-ink text-left cursor-pointer shadow-[0_10px_30px_rgba(11,23,48,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#016FEA] focus-visible:ring-offset-2"
              >
                <CourseImage
                  src={image}
                  alt=""
                  title={category}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent" />
                <span className="absolute top-3 right-3 sm:top-4 sm:right-4 inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/90 text-ink group-hover:bg-[#016FEA] group-hover:text-white transition-colors">
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <span className="block text-lg sm:text-xl font-bold tracking-tight text-white">
                    {category}
                  </span>
                  <span className="block mt-0.5 text-sm text-slate-200 tabular-nums">
                    {count} {count === 1 ? 'program' : 'programs'}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
