import { Link } from 'react-router-dom';
import { Instagram, Linkedin } from 'lucide-react';
import { COURSES, STARTING_FEE, type CourseCategory } from '../data/courses';
import { GUIDES } from '../data/guides';
import { LANDING_PAGES } from '../data/landingPages';
import { INSTAGRAM_URL, LINKEDIN_URL } from '../data/social';
import { NAV_ITEMS } from './Navbar';

const LOGO_SRC = '/assets/qubrex-logo.png';

const TRACKS: CourseCategory[] = ['IT & Core', 'Design', 'Marketing', 'Embedded'];

// Draft pages have no group, so they never appear here.
const SEARCH_GROUPS = [
  { label: 'Courses in Puducherry', links: LANDING_PAGES.filter((p) => p.group === 'course') },
  { label: 'Locations', links: LANDING_PAGES.filter((p) => p.group === 'location') },
  {
    label: 'Workshop and guides',
    links: [
      ...LANDING_PAGES.filter((p) => p.group === 'workshop'),
      ...GUIDES.map((g) => ({ slug: g.slug, footerLabel: g.h1 })),
      { slug: 'book-consultation', footerLabel: 'Book a 1-on-1 career consultation' },
    ],
  },
].map((group) => ({ ...group, links: group.links.map((p) => ({ slug: p.slug, footerLabel: p.footerLabel })) }));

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
                width={506}
                height={120}
                loading="lazy"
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
              <p className="text-slate-500">Qubrex Puducherry · Mon–Sat, 9:30 AM – 8:00 PM IST</p>
              <p className="text-slate-500">
                Serving Puducherry, Cuddalore, Villupuram, Chidambaram and nearby towns.
              </p>
              <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
                {[
                  { href: LINKEDIN_URL, label: 'Qubrex on LinkedIn', Icon: Linkedin },
                  { href: INSTAGRAM_URL, label: 'Qubrex on Instagram', Icon: Instagram },
                ].map(({ href, label, Icon }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[#016FEA] hover:underline"
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                    {label}
                  </a>
                ))}
              </p>
            </div>
          </div>

          {TRACKS.map((track) => {
            const trackCourses = COURSES.filter((c) => c.category === track);
            return (
              <div key={track} className="space-y-3">
                <h2 className="text-sm font-semibold text-slate-900">{track}</h2>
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

        <div className="py-8 border-b border-slate-200">
          <h2 className="text-sm font-semibold text-slate-900 mb-5">Popular searches</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SEARCH_GROUPS.map((group) => (
              <div key={group.label}>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-3">{group.label}</h3>
                <ul className="space-y-2">
                  {group.links.map((page) => (
                    <li key={page.slug}>
                      <Link
                        to={`/${page.slug}`}
                        className="text-sm text-slate-600 hover:text-[#016FEA] transition-colors duration-150"
                      >
                        {page.footerLabel}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Qubrex Academy. Beyond Learning Into Careers.</p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-slate-600">
            {NAV_ITEMS.map((item) => (
              <Link key={item.to} to={item.to} className="hover:text-[#016FEA] transition-colors">
                {item.label}
              </Link>
            ))}
          </nav>
          <p className="tabular-nums">
            All {COURSES.length} Programs · Fees from {STARTING_FEE}
          </p>
        </div>
      </div>
    </footer>
  );
}
