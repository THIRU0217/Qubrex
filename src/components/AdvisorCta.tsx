import { Link } from 'react-router-dom';
import { ArrowRight, PhoneCall } from 'lucide-react';

export default function AdvisorCta() {
  return (
    <section className="bg-white px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div className="max-w-7xl mx-auto rounded-[2rem] bg-brand-soft border border-[#016FEA]/15 p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Not sure which program fits you?
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Talk to a Qubrex advisor about syllabus fit, cohort dates, class mode and installment options.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#016FEA] hover:bg-[#0058C4] rounded-full shadow-[0_8px_24px_rgba(1,111,234,0.3)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#016FEA] focus-visible:ring-offset-2"
          >
            <span>Enquire Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="tel:9150232601"
            className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-ink bg-white hover:bg-slate-50 border border-slate-200 rounded-full transition-colors tabular-nums"
          >
            <PhoneCall className="w-4 h-4 text-[#016FEA]" aria-hidden="true" />
            <span>9150232601</span>
          </a>
        </div>
      </div>
    </section>
  );
}
