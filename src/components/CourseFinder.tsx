import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { COURSES, COURSE_CATEGORIES } from '../data/courses';

export default function CourseFinder() {
  const [slug, setSlug] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (slug) {
      navigate(`/courses/${slug}`);
      return;
    }
    document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Find a program"
      className="flex flex-col sm:flex-row gap-2 p-2 bg-white rounded-3xl sm:rounded-full shadow-[0_18px_50px_rgba(2,10,30,0.35)] max-w-2xl"
    >
      <label className="flex flex-1 items-center gap-3 px-4 min-w-0">
        <Search className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
        <span className="sr-only">Choose a program</span>
        <select
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          className="w-full min-w-0 py-3 text-sm font-medium text-slate-800 bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-[#016FEA] rounded-md cursor-pointer"
        >
          <option value="">Which program are you looking for?</option>
          {COURSE_CATEGORIES.filter((category) => category !== 'All').map((category) => (
            <optgroup key={category} label={category}>
              {COURSES.filter((course) => course.category === category).map((course) => (
                <option key={course.slug} value={course.slug}>
                  {course.title}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold text-white bg-ink hover:bg-ink-soft rounded-full transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#016FEA] focus-visible:ring-offset-2"
      >
        <span>View Program</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}
