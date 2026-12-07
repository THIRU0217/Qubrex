import { Link } from 'react-router-dom';
import { ArrowRight, Clock, IndianRupee, MonitorPlay } from 'lucide-react';
import { WORKSHOP } from '../data/workshop';

/** Cross-link to the ₹49 workshop, shown on course and keyword pages. */
export default function WorkshopPromo() {
  return (
    <section className="bg-white px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto rounded-[2rem] bg-gradient-to-br from-ink via-ink to-ink-soft p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-7">
        <div className="space-y-3 max-w-2xl">
          <p className="text-sm font-semibold text-brand-light">Try it first</p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">{WORKSHOP.title}</h2>
          <p className="text-base text-slate-300 leading-relaxed">
            Not ready for a full program? Join a two-hour live online session with a Qubrex mentor and see how an
            AI application is put together, from the prompt to a working feature.
          </p>
          <ul className="flex flex-wrap gap-2 pt-1 text-xs font-semibold text-white">
            <li className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1">
              <IndianRupee className="w-3.5 h-3.5" aria-hidden="true" />
              {WORKSHOP.fee.replace('₹', '')} fee
            </li>
            <li className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {WORKSHOP.duration}
            </li>
            <li className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1">
              <MonitorPlay className="w-3.5 h-3.5" aria-hidden="true" />
              {WORKSHOP.format}
            </li>
          </ul>
        </div>
        <Link
          to={`/${WORKSHOP.slug}`}
          className="inline-flex items-center gap-2 self-start lg:self-center px-7 py-3.5 text-sm font-semibold text-ink bg-white hover:bg-slate-100 rounded-full transition-colors lg:whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
        >
          <span>See the {WORKSHOP.fee} workshop details</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
