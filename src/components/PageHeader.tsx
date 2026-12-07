import { Link } from 'react-router-dom';
import { MonitorSmartphone } from 'lucide-react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  intro: string;
  badge?: string;
}

export default function PageHeader({
  eyebrow,
  title,
  intro,
  badge = 'Online & Offline Classes Available',
}: PageHeaderProps) {
  return (
    <section className="bg-white pt-3 pb-4 sm:pb-6">
      <div className="px-3 sm:px-4">
        <div className="rounded-[1.75rem] sm:rounded-[2.5rem] bg-gradient-to-br from-ink via-ink to-ink-soft">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-8 pb-14 sm:pt-12 sm:pb-16">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-slate-400 mb-8">
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-white font-medium">{eyebrow}</span>
            </nav>
            <div className="max-w-3xl space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <p className="text-sm font-semibold text-brand-light">{eyebrow}</p>
                <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold text-white">
                  <MonitorSmartphone className="w-3.5 h-3.5" aria-hidden="true" />
                  {badge}
                </p>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.1]">
                {title}
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">{intro}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
