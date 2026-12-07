import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const LOGO_SRC = '/assets/qubrex-logo.png';

export const NAV_ITEMS = [
  { to: '/programs', label: 'Programs' },
  { to: '/why-qubrex', label: 'Why Qubrex' },
  { to: '/outcomes', label: 'Outcomes' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  // Scrolls to the enquiry form on this page if there is one, otherwise opens the contact page.
  const handleEnquireClick = () => {
    setMobileOpen(false);
    const localEnquire = document.getElementById('enquire') ?? document.getElementById('course-enquire');
    if (localEnquire) {
      localEnquire.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    navigate('/contact');
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md shadow-[0_4px_24px_rgba(11,23,48,0.07)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        <Link
          to="/"
          onClick={() => {
            setMobileOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#016FEA] rounded-md"
          aria-label="Qubrex Home"
        >
          <img
            src={LOGO_SRC}
            alt="Qubrex — Beyond Learning Into Careers"
            width={506}
            height={120}
            className="h-9 sm:h-10 w-auto object-contain"
          />
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-5 lg:gap-8 text-sm font-semibold text-slate-700"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `hover:text-[#016FEA] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 ${
                  isActive ? 'text-[#016FEA] border-[#016FEA]' : 'border-transparent'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleEnquireClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#016FEA] hover:bg-[#0058C4] rounded-full shadow-[0_4px_14px_rgba(1,111,234,0.3)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#016FEA] focus-visible:ring-offset-2"
          >
            Enquire Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2 shadow-lg">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-50 hover:text-[#016FEA] ${
                  isActive ? 'bg-brand-soft text-[#016FEA]' : 'text-slate-700'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="pt-2">
            <button
              type="button"
              onClick={handleEnquireClick}
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#016FEA] hover:bg-[#0058C4] rounded-lg transition-colors"
            >
              Enquire Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
