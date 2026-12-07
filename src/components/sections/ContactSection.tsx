import { Check, Clock3, Mail, MapPin, PhoneCall } from 'lucide-react';
import EnquiryForm from '../EnquiryForm';

export default function ContactSection() {
  return (
    <>
      {/* Enquiry Form Section */}
      <section id="enquire" className="py-12 sm:py-20 bg-white scroll-mt-16">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start rounded-[2rem] sm:rounded-[2.5rem] bg-ink p-3 sm:p-8 lg:p-12">
            <div className="lg:col-span-5 space-y-6 px-3 pt-5 sm:px-0 sm:pt-0">
              <p className="text-sm font-semibold text-brand-light">Admissions & Counseling</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Start your next career chapter with Qubrex
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                Speak directly with a program advisor to review syllabus fit, upcoming cohort
                schedules, lab hardware/cloud prerequisites, and monthly installment options.
              </p>

              <ul className="space-y-3 pt-2">
                {[
                  {
                    icon: PhoneCall,
                    label: 'Call Us',
                    value: (
                      <a href="tel:9150232601" className="text-brand-light hover:underline font-medium tabular-nums">
                        9150232601
                      </a>
                    ),
                  },
                  {
                    icon: Mail,
                    label: 'Admissions & Contact',
                    value: (
                      <a href="mailto:info@qubrex.in" className="text-brand-light hover:underline font-medium">
                        info@qubrex.in
                      </a>
                    ),
                  },
                  { icon: Clock3, label: 'Counseling Hours', value: 'Monday – Saturday, 9:30 AM – 8:00 PM IST' },
                  { icon: MapPin, label: 'Location', value: 'Puducherry' },
                ].map(({ icon: Icon, label, value }) => (
                  <li key={label} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 text-brand-light shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white">{label}</p>
                      <p className="text-sm text-slate-300">{value}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <p className="flex items-center gap-2 text-sm text-slate-300">
                <Check className="w-4 h-4 text-brand-light shrink-0" aria-hidden="true" />
                <span>Learn online or in person in Puducherry</span>
              </p>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
