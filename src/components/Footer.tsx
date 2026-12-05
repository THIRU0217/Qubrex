import { Link } from 'react-router-dom';
import { COURSES, STARTING_FEE, type CourseCategory } from '../data/courses';

const LOGO_SRC = '/assets/aistudio/qubrex_logo_transparent_4k_3de58349.png';

const TRACKS: CourseCategory[] = ['IT & Core', 'Design', 'Marketing', 'Embedded'];

export default function Footer() {
  return (
    <footer className="bg-slate-100 rounded-t-[2.5rem] sm:rounded-t-[4rem] text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 pb-12 border-b border-slate-200">
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block">
              <img
                src={LOGO_SRC}
                alt="Qubrex — Beyond Learning Into Careers"
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-600 max-w-sm">
              Beyond Learning Into Careers. Industry-aligned engineering, design, growth marketing,
              and embedded hardware cohorts designed for measurable career transitions.
            </p>
            <div className="text-sm text-slate-700 space-y-1 pt-1">
              <p className="font-semibold text-slate-900">Contact</p>
              <p>
                E-mail :{' '}
                <a
                  href="mailto:info@qubrex.in"
                  className="font-medium text-[#016FEA] hover:underline"
                >
                  info@qubrex.in
                </a>
              </p>
              <p>
                Mobile No :{' '}
                <a
                  href="tel:9150232601"
                  className="font-medium text-[#016FEA] hover:underline"
                >
                  9150232601
                </a>
              </p>
              <p className="text-slate-500">Puducherry · Mon–Sat, 9:30 AM – 8:00 PM IST</p>
              <p className="text-slate-500">
                Serving Puducherry, Cuddalore, Villupuram, Chidambaram and nearby towns.
              </p>
            </div>
          </div>

          {TRACKS.map((track) => {
            const trackCourses = COURSES.filter((c) => c.category === track);
            return (
              <div key={track} className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-900">{track}</h3>
                <ul className="space-y-2.5">
                  {trackCourses.map((course) => (
                    <li key={course.slug}>
                      <Link
                        to={`/courses/${course.slug}`}
                        className="text-sm text-slate-600 hover:text-[#016FEA] transition-colors duration-150 leading-snug block"
                      >
                        {course.shortTitle}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Qubrex Academy. Beyond Learning Into Careers.</p>
          <p className="tabular-nums">
            All {COURSES.length} Programs · Fees from {STARTING_FEE}
          </p>
        </div>
      </div>
    </footer>
  );
}
