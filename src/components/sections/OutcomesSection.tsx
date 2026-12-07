import { TESTIMONIALS } from '../../data/testimonials';

export default function OutcomesSection() {
  return (
    <>
      {/* Testimonials / Alumni Outcomes */}
      <section
        id="outcomes"
        className="py-20 sm:py-24 bg-slate-50/70 border-t border-slate-200/70 scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-sm font-semibold text-[#016FEA]">Alumni Outcomes</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              From structured cohorts into engineering, design, and growth teams
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Verified transitions across full-stack software, automotive firmware, SaaS product
              design, and performance marketing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-3xl border border-slate-200/90 p-7 sm:p-8 shadow-[0_2px_14px_rgba(15,23,42,0.03)] flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <p className="text-xs font-semibold text-[#016FEA]">{item.outcome}</p>
                  <blockquote className="text-base text-slate-700 leading-relaxed">
                    “{item.quote}”
                  </blockquote>
                </div>

                <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-slate-900">{item.name}</p>
                    <p className="text-xs text-slate-500">
                      {item.role} · {item.company}
                    </p>
                  </div>
                  <p className="text-xs font-medium text-slate-500">{item.course}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
