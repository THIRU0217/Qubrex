import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Phone, ShieldCheck } from 'lucide-react';
import BookingForm from '../components/booking/BookingForm';
import ManageBooking from '../components/booking/ManageBooking';
import { useDays } from '../components/booking/useDays';
import CompaniesSection from '../components/CompaniesSection';
import { FaqList } from '../components/FaqSection';
import TechStackStrip from '../components/TechStackStrip';
import {
  BOOKING_FAQS,
  BOOKING_PHONE_DISPLAY,
  BOOKING_PHONE_LINK,
  DISCUSSION_POINTS,
  WHO_FOR,
} from '../data/booking';
import { COURSES } from '../data/courses';
import { TESTIMONIALS } from '../data/testimonials';
import { isBookingConfigured } from '../utils/bookingApi';
import { applySeoMetadata, PAGE_SEO } from '../utils/seo';

function readManageParams(): { id: string; token: string } | null {
  if (typeof window === 'undefined') return null;
  const q = new URLSearchParams(window.location.search);
  const id = q.get('manage');
  const token = q.get('t');
  return id && token ? { id, token } : null;
}

export default function BookingPage() {
  const configured = isBookingConfigured();
  const [manage] = useState(readManageParams);
  const { days, error, loading, updatedAt, refresh, replace } = useDays(configured && !manage);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    applySeoMetadata(PAGE_SEO['book-consultation']);
  }, []);

  return (
    <main>
      {/* Hero: pitch on the left, the booking form right away on the right */}
      <section className="bg-white pt-3 pb-4 sm:pb-6">
        <div className="px-3 sm:px-4">
          <div className="relative isolate overflow-hidden rounded-[1.75rem] sm:rounded-[2.5rem] bg-gradient-to-br from-ink via-ink to-ink-soft">
            <div className="pointer-events-none absolute -left-24 -top-24 -z-10 h-80 w-80 rounded-full bg-[#016FEA]/40 blur-[110px]" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-32 right-0 -z-10 h-96 w-96 rounded-full bg-brand-light/25 blur-[120px]" aria-hidden="true" />
            <div
              className="pointer-events-none absolute inset-0 -z-10 opacity-60"
              aria-hidden="true"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px)',
                backgroundSize: '56px 56px',
                maskImage: 'radial-gradient(ellipse at 25% 35%, black 25%, transparent 72%)',
                WebkitMaskImage: 'radial-gradient(ellipse at 25% 35%, black 25%, transparent 72%)',
              }}
            />

            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 pb-8 pt-7 sm:px-6 sm:pb-12 sm:pt-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-12 lg:px-8">
              <div className="min-w-0 space-y-6 lg:sticky lg:top-24 lg:pt-6">
                <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-400 sm:text-sm">
                  <Link to="/" className="transition-colors hover:text-white">
                    Home
                  </Link>
                  <span aria-hidden="true">/</span>
                  <span className="font-medium text-white">Book a consultation</span>
                </nav>

                <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-light" aria-hidden="true" />
                  QUBREX Career Connect
                </p>

                <h1 className="text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                  <span className="block">Your Career.</span>
                  <span className="block">Your Questions.</span>
                  <span className="block bg-gradient-to-r from-brand-light via-white to-brand-light bg-clip-text text-transparent">
                    Our Guidance.
                  </span>
                </h1>

                <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  Book a personal 1-on-1 career consultation with the Qubrex founder and mentor team, and get honest
                  guidance on the right path for you.
                </p>

                <ul className="hidden space-y-2.5 sm:block">
                  {DISCUSSION_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-slate-200">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#016FEA] text-white">
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>

                <ul className="flex flex-wrap gap-2.5" aria-label="Who this is for">
                  {WHO_FOR.map((who) => (
                    <li key={who} className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-slate-200">
                      {who}
                    </li>
                  ))}
                </ul>

                <a
                  href={BOOKING_PHONE_LINK}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" /> Prefer to talk first? {BOOKING_PHONE_DISPLAY}
                </a>
              </div>

              <div id="book" className="min-w-0 scroll-mt-24">
                {manage ? (
                  <ManageBooking id={manage.id} token={manage.token} />
                ) : configured ? (
                  <BookingForm
                    days={days}
                    loading={loading}
                    error={error}
                    updatedAt={updatedAt}
                    onRefresh={refresh}
                    onDaysChanged={replace}
                  />
                ) : (
                  <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-7 shadow-[0_24px_70px_rgba(2,8,23,0.35)]">
                    <h2 className="text-2xl font-bold tracking-tight text-slate-900">Online booking is opening soon</h2>
                    <p className="text-base leading-relaxed text-slate-600">
                      You can still book a one-to-one career consultation today. Call us or send an enquiry and we
                      will arrange a time.
                    </p>
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <a
                        href={BOOKING_PHONE_LINK}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#016FEA] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0058C4]"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" /> Call {BOOKING_PHONE_DISPLAY}
                      </a>
                      <Link
                        to="/contact"
                        className="inline-flex items-center justify-center rounded-full bg-[#EFF6FF] px-6 py-3 text-sm font-semibold text-[#016FEA] transition-colors hover:bg-blue-100/80"
                      >
                        Send an enquiry
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proof: technologies, trainers, alumni, programs */}
      <TechStackStrip />
      <CompaniesSection />

      <section className="bg-white py-14 sm:py-16" aria-labelledby="alumni-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#016FEA]">Alumni outcomes</p>
              <h2 id="alumni-heading" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                What learners say about their Qubrex journey
              </h2>
            </div>
            <Link to="/outcomes" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#016FEA] hover:text-[#0058C4]">
              See all outcomes <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {TESTIMONIALS.slice(0, 3).map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between gap-5 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_14px_rgba(15,23,42,0.03)] transition-shadow duration-200 hover:shadow-[0_14px_40px_rgba(15,23,42,0.07)]"
              >
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-[#016FEA]">{item.outcome}</p>
                  <blockquote className="line-clamp-5 text-sm leading-relaxed text-slate-700">“{item.quote}”</blockquote>
                </div>
                <div className="border-t border-slate-100 pt-4">
                  <p className="text-sm font-bold text-slate-900">{item.name}</p>
                  <p className="text-xs text-slate-500">
                    {item.role} · {item.course}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-100 bg-slate-50/70 py-12 sm:py-14" aria-labelledby="programs-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 space-y-2">
            <p className="text-sm font-semibold text-[#016FEA]">{COURSES.length} programs</p>
            <h2 id="programs-heading" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Ask about any Qubrex program
            </h2>
          </div>
          <ul className="flex flex-wrap gap-2.5">
            {COURSES.map((course) => (
              <li key={course.slug}>
                <Link
                  to={`/courses/${course.slug}`}
                  className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-[#016FEA] hover:bg-[#EFF6FF] hover:text-[#016FEA]"
                >
                  {course.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-start gap-2.5 text-sm text-slate-600">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
            Honest guidance only. Qubrex does not guarantee a job, and there is no obligation to join a program after
            your consultation.
          </p>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqList faqs={BOOKING_FAQS} heading="Questions about booking" />
        </div>
      </section>
    </main>
  );
}
