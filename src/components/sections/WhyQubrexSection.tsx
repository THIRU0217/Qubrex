import { Check, FolderGit2, IndianRupee, Layers, Users } from 'lucide-react';
import { WHY_QUBREX_PILLARS } from '../../data/testimonials';

// One icon per entry in WHY_QUBREX_PILLARS, in order.
const PILLAR_ICONS = [Layers, Users, IndianRupee, FolderGit2];

export default function WhyQubrexSection() {
  return (
    <>
      {/* Why Qubrex */}
      <section id="why-qubrex" className="py-20 sm:py-24 bg-white border-t border-slate-100 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
              <p className="text-sm font-semibold text-[#016FEA]">Why Qubrex</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
                Structured around what hiring managers actually evaluate.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Recorded video libraries rarely translate into job offers. Qubrex combines live
                practitioner instruction, realistic engineering and design critiques, and deployed
                capstone proof so graduates stand out in technical interviews.
              </p>
              <div className="pt-2 space-y-2.5 text-sm text-slate-700">
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#016FEA] shrink-0" />
                  <span>Small cohort sizes for direct mentor feedback</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#016FEA] shrink-0" />
                  <span>Zero hidden charges or tiered upsell paywalls</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#016FEA] shrink-0" />
                  <span>Mock technical rounds & portfolio defense workshops</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_QUBREX_PILLARS.map((pillar, index) => {
                const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
                const dark = index === 0 || index === 3;
                return (
                  <div
                    key={pillar.number}
                    className={`rounded-3xl p-7 space-y-4 ${
                      dark ? 'bg-ink' : 'bg-slate-100/80 border border-slate-200/70'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl ${
                          dark ? 'bg-white/10 text-brand-light' : 'bg-white text-[#016FEA] shadow-sm'
                        }`}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <span
                        className={`text-sm font-mono font-semibold tabular-nums ${
                          dark ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        {pillar.number}.
                      </span>
                    </div>
                    <h3
                      className={`text-xl font-bold tracking-tight ${
                        dark ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {pillar.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}
                    >
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
