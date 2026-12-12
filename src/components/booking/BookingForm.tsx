import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CalendarPlus,
  CheckCircle2,
  Loader2,
  MapPin,
  MailCheck,
  ShieldCheck,
  Video,
} from 'lucide-react';
import { COURSES, COURSE_CATEGORIES, type CourseCategory } from '../../data/courses';
import {
  CONSULTATION_MODES,
  CURRENT_STATUS_OPTIONS,
  NOT_SURE_TECHNOLOGY,
  QUALIFICATION_OPTIONS,
  type ConsultationMode,
} from '../../data/booking';
import { cleanPhone, getEmailError, getPhoneError } from '../../utils/validation';
import {
  calendarLink,
  createBooking,
  formatLongDate,
  readSource,
  type BookingSummary,
  type DayInfo,
} from '../../utils/bookingApi';
import SlotPicker, { type SelectedSlot } from './SlotPicker';
import { FIELD_CLASS, Field, StepBadge } from './ui';

interface BookingFormProps {
  days: DayInfo[] | null;
  loading: boolean;
  error: string;
  updatedAt: Date | null;
  onRefresh: () => void;
  onDaysChanged: (days: DayInfo[]) => void;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  currentStatus: string;
  qualification: string;
  technology: string;
  goals: string;
  mode: ConsultationMode;
  consent: boolean;
  website: string;
}

const EMPTY: FormState = {
  name: '',
  phone: '',
  email: '',
  currentStatus: '',
  qualification: '',
  technology: '',
  goals: '',
  mode: 'Online',
  consent: false,
  website: '',
};

const FIELD_ORDER = ['slot', 'name', 'phone', 'email', 'currentStatus', 'qualification', 'technology', 'consent'];
const categories = COURSE_CATEGORIES.filter((c): c is CourseCategory => c !== 'All');

function trackBooking() {
  // Fires only when an ad pixel is installed on the site; harmless otherwise.
  const w = window as unknown as { fbq?: (...a: unknown[]) => void; gtag?: (...a: unknown[]) => void };
  try {
    w.fbq?.('track', 'Schedule');
    w.gtag?.('event', 'generate_lead', { event_category: 'consultation_booking' });
  } catch {
    // Tracking must never break a booking.
  }
}

export default function BookingForm({ days, loading, error, updatedAt, onRefresh, onDaysChanged }: BookingFormProps) {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [slot, setSlot] = useState<SelectedSlot | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [notice, setNotice] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState<BookingSummary | null>(null);
  const [source, setSource] = useState('');

  useEffect(() => {
    setSource(readSource(window.location.search));
  }, []);

  // If the slot someone picked is taken while they fill in the form, ask them to choose again.
  useEffect(() => {
    if (!slot || !days) return;
    const stillOpen = days.find((d) => d.date === slot.date)?.slots.find((s) => s.time === slot.time)?.available;
    if (!stillOpen) {
      setSlot(null);
      setNotice('That slot was just booked by someone else. Please choose another time.');
    }
  }, [days, slot]);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) setFieldErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const validate = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (!slot) errors.slot = 'Please choose a date and a time slot.';
    if (form.name.trim().length < 2) errors.name = 'Please enter your full name.';
    const phoneError = getPhoneError(form.phone);
    if (phoneError) errors.phone = phoneError;
    const emailError = getEmailError(form.email);
    if (emailError) errors.email = emailError;
    if (!form.currentStatus) errors.currentStatus = 'Please choose your current status.';
    if (!form.qualification) errors.qualification = 'Please choose your qualification.';
    if (!form.technology) errors.technology = 'Please choose a technology.';
    if (!form.consent) errors.consent = 'Please tick the box so we can contact you about this booking.';
    return errors;
  };

  const focusFirst = (errors: Record<string, string>) => {
    const key = FIELD_ORDER.find((k) => errors[k]);
    if (!key) return;
    const el = document.getElementById(key === 'slot' ? 'bk-slot' : `bk-${key}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (el && key !== 'slot') (el as HTMLElement).focus({ preventScroll: true });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    setNotice('');
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      focusFirst(errors);
      return;
    }
    if (!slot) return;

    setFieldErrors({});
    setSubmitting(true);
    const result = await createBooking({
      name: form.name.trim(),
      phone: `+91 ${form.phone}`,
      email: form.email.trim(),
      currentStatus: form.currentStatus,
      qualification: form.qualification,
      technology: form.technology,
      goals: form.goals.trim(),
      date: slot.date,
      slot: slot.time,
      mode: form.mode,
      consent: form.consent,
      source,
      website: form.website,
    });
    setSubmitting(false);

    if (result.ok && result.booking) {
      setDone(result.booking);
      trackBooking();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (result.days) onDaysChanged(result.days);
    if (result.code === 'slot_unavailable') {
      setSlot(null);
      setNotice(result.error ?? 'That slot is no longer open. Please choose another time.');
      document.getElementById('bk-slot')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    if (result.errors) setFieldErrors(result.errors);
    setSubmitError(result.error ?? 'We could not complete your booking. Please try again.');
  };

  if (done) {
    return (
      <div className="relative overflow-hidden rounded-3xl border border-emerald-200 bg-gradient-to-b from-emerald-50/70 to-white p-6 sm:p-10 shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
        <div className="flex flex-col items-start gap-5">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 ring-8 ring-emerald-50">
            <CheckCircle2 className="h-8 w-8 text-emerald-600" aria-hidden="true" />
          </div>
          <div className="space-y-2" role="status">
            <p className="text-xs font-mono font-medium text-emerald-700 tabular-nums">
              Booking request received · Reference {done.id}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              You are in, {done.name.split(' ')[0]}. Your slot is reserved.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              We have emailed your details. The Qubrex team will confirm the session, and you will get another email
              with the meeting link or address.
            </p>
          </div>

          <dl className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              ['Date', formatLongDate(done.date)],
              ['Time', `${done.slot} IST`],
              ['Mode', done.mode === 'Online' ? 'Online' : 'In person, Puducherry'],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-slate-200 bg-white p-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</dt>
                <dd className="mt-1 text-sm font-bold text-slate-900">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="flex w-full flex-col gap-3 sm:flex-row">
            <a
              href={calendarLink(done.date, done.slot, done.mode)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#016FEA] px-6 py-3 text-sm font-semibold text-white shadow-[0_2px_10px_rgba(1,111,234,0.24)] transition-colors hover:bg-[#0058C4]"
            >
              <CalendarPlus className="h-4 w-4" aria-hidden="true" /> Add to Google Calendar
            </a>
            <button
              type="button"
              onClick={() => {
                setDone(null);
                setForm(EMPTY);
                setSlot(null);
                onRefresh();
              }}
              className="inline-flex items-center justify-center rounded-full bg-[#EFF6FF] px-6 py-3 text-sm font-semibold text-[#016FEA] transition-colors hover:bg-blue-100/80 cursor-pointer"
            >
              Book another session
            </button>
          </div>
          <p className="flex items-start gap-2 text-xs text-slate-500">
            <MailCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            Cannot find the email? Check your spam folder. It includes a link to reschedule or cancel.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_24px_70px_rgba(2,8,23,0.35)] sm:p-7 space-y-7"
    >
      <div
        className="pointer-events-none absolute inset-x-8 -top-px h-px bg-gradient-to-r from-transparent via-[#016FEA]/60 to-transparent"
        aria-hidden="true"
      />

      {submitError && (
        <div role="alert" className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      {/* Step 1 */}
      <section className="space-y-4" id="bk-slot" tabIndex={-1} aria-labelledby="bk-step1">
        <div className="flex items-center gap-3">
          <StepBadge n={1} />
          <div>
            <h2 id="bk-step1" className="text-lg font-bold tracking-tight text-slate-900">
              Pick your date and time
            </h2>
            <p className="text-xs text-slate-500">India time (IST) · live availability</p>
          </div>
        </div>
        {notice && (
          <div role="alert" className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-900">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{notice}</span>
          </div>
        )}
        <SlotPicker
          days={days}
          loading={loading}
          error={error}
          updatedAt={updatedAt}
          selected={slot}
          invalid={Boolean(fieldErrors.slot)}
          onSelect={(s) => {
            setSlot(s);
            setNotice('');
            if (fieldErrors.slot) setFieldErrors((prev) => ({ ...prev, slot: '' }));
          }}
          onRefresh={onRefresh}
        />
        {slot && (
          <p className="rounded-xl bg-[#EFF6FF] px-4 py-3 text-sm font-semibold text-[#0058C4]">
            Selected: {formatLongDate(slot.date)} at {slot.time}
          </p>
        )}
      </section>

      {/* Meeting mode */}
      <section className="space-y-2.5" aria-labelledby="bk-mode">
        <h2 id="bk-mode" className="text-sm font-semibold text-slate-800">
          Meeting mode
        </h2>
        <div className="grid grid-cols-2 gap-2.5" role="radiogroup" aria-label="Consultation mode">
          {CONSULTATION_MODES.map((mode) => {
            const active = form.mode === mode;
            const Icon = mode === 'Online' ? Video : MapPin;
            return (
              <label
                key={mode}
                className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition-all duration-150 focus-within:ring-2 focus-within:ring-[#016FEA] focus-within:ring-offset-2 ${
                  active
                    ? 'border-[#016FEA] bg-[#016FEA] text-white shadow-[0_6px_18px_rgba(1,111,234,0.28)]'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-[#016FEA]/50'
                }`}
              >
                <input
                  type="radio"
                  name="mode"
                  value={mode}
                  checked={active}
                  onChange={() => set('mode', mode)}
                  className="sr-only"
                />
                <Icon className="h-4 w-4" aria-hidden="true" />
                {mode === 'Online' ? 'Online' : 'In person (Puducherry)'}
              </label>
            );
          })}
        </div>
      </section>

      {/* Step 3 */}
      <section className="space-y-4" aria-labelledby="bk-step3">
        <div className="flex items-center gap-3">
          <StepBadge n={2} />
          <h2 id="bk-step3" className="text-lg font-bold tracking-tight text-slate-900">
            Your details
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field id="bk-name" label="Full name" required error={fieldErrors.name}>
            <input
              id="bk-name"
              name="name"
              type="text"
              autoComplete="name"
              maxLength={120}
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
              placeholder="Aarav Mehta"
              aria-invalid={Boolean(fieldErrors.name)}
              className={FIELD_CLASS(fieldErrors.name)}
            />
          </Field>

          <Field id="bk-phone" label="Mobile number" required error={fieldErrors.phone}>
            <div
              className={`flex overflow-hidden rounded-xl border bg-slate-50 transition-colors focus-within:border-[#016FEA] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#016FEA]/20 ${
                fieldErrors.phone ? 'border-red-400' : 'border-slate-300'
              }`}
            >
              <span className="flex select-none items-center border-r border-slate-300 px-3.5 text-sm font-semibold text-slate-700">+91</span>
              <input
                id="bk-phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                value={form.phone}
                onChange={(e) => set('phone', cleanPhone(e.target.value))}
                onBlur={() => form.phone && setFieldErrors((p) => ({ ...p, phone: getPhoneError(form.phone) }))}
                placeholder="10-digit mobile number"
                aria-invalid={Boolean(fieldErrors.phone)}
                className="w-full min-w-0 bg-transparent px-3.5 py-3 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:outline-none"
              />
            </div>
          </Field>

          <div className="sm:col-span-2">
            <Field id="bk-email" label="Email address" required error={fieldErrors.email} hint="Your confirmation and the reschedule link are sent here.">
              <input
                id="bk-email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={160}
                value={form.email}
                onChange={(e) => set('email', e.target.value.replace(/\s/g, ''))}
                onBlur={() => form.email && setFieldErrors((p) => ({ ...p, email: getEmailError(form.email) }))}
                placeholder="name@gmail.com"
                aria-invalid={Boolean(fieldErrors.email)}
                className={FIELD_CLASS(fieldErrors.email)}
              />
            </Field>
          </div>

          <Field id="bk-currentStatus" label="Current status" required error={fieldErrors.currentStatus}>
            <select
              id="bk-currentStatus"
              name="currentStatus"
              value={form.currentStatus}
              onChange={(e) => set('currentStatus', e.target.value)}
              aria-invalid={Boolean(fieldErrors.currentStatus)}
              className={FIELD_CLASS(fieldErrors.currentStatus)}
            >
              <option value="">Select one</option>
              {CURRENT_STATUS_OPTIONS.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </Field>

          <Field id="bk-qualification" label="Qualification" required error={fieldErrors.qualification}>
            <select
              id="bk-qualification"
              name="qualification"
              value={form.qualification}
              onChange={(e) => set('qualification', e.target.value)}
              aria-invalid={Boolean(fieldErrors.qualification)}
              className={FIELD_CLASS(fieldErrors.qualification)}
            >
              <option value="">Select one</option>
              {QUALIFICATION_OPTIONS.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </Field>

          <div className="sm:col-span-2">
            <Field id="bk-technology" label="Interested technology" required error={fieldErrors.technology}>
              <select
                id="bk-technology"
                name="technology"
                value={form.technology}
                onChange={(e) => set('technology', e.target.value)}
                aria-invalid={Boolean(fieldErrors.technology)}
                className={FIELD_CLASS(fieldErrors.technology)}
              >
                <option value="">Select a technology or program</option>
                <option value={NOT_SURE_TECHNOLOGY}>{NOT_SURE_TECHNOLOGY}</option>
                {categories.map((cat) => (
                  <optgroup key={cat} label={cat}>
                    {COURSES.filter((c) => c.category === cat).map((c) => (
                      <option key={c.slug} value={c.title}>
                        {c.title}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </Field>
          </div>

          <div className="sm:col-span-2">
            <Field id="bk-goals" label="Career goals" hint="Optional. A line or two helps us prepare for your session.">
              <textarea
                id="bk-goals"
                name="goals"
                rows={2}
                maxLength={1500}
                value={form.goals}
                onChange={(e) => set('goals', e.target.value)}
                placeholder="For example: final-year B.Tech, want to start a career in AI."
                className={`${FIELD_CLASS('')} resize-y`}
              />
            </Field>
          </div>
        </div>

        {/* Honeypot: hidden from people, tempting to bots. */}
        <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
          <label htmlFor="bk-website">Website</label>
          <input
            id="bk-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => set('website', e.target.value)}
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="bk-consent"
            className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 text-sm leading-relaxed text-slate-700 ${
              fieldErrors.consent ? 'border-red-300 bg-red-50/50' : 'border-slate-200 bg-slate-50'
            }`}
          >
            <input
              id="bk-consent"
              name="consent"
              type="checkbox"
              checked={form.consent}
              onChange={(e) => set('consent', e.target.checked)}
              aria-invalid={Boolean(fieldErrors.consent)}
              className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#016FEA]"
            />
            <span>
              I agree that Qubrex may contact me by phone, WhatsApp or email about this consultation. My details are
              used only to arrange it.
            </span>
          </label>
          {fieldErrors.consent && <p className="text-xs text-red-600">{fieldErrors.consent}</p>}
        </div>
      </section>

      <div className="space-y-4 border-t border-slate-100 pt-6">
        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#016FEA] px-8 py-4 text-base font-semibold text-white shadow-[0_8px_24px_rgba(1,111,234,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0058C4] disabled:translate-y-0 disabled:opacity-60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#016FEA] focus-visible:ring-offset-2"
        >
          {submitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              <span>Reserving your slot…</span>
            </>
          ) : (
            <>
              <span>Confirm my booking</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </>
          )}
        </button>
        <p className="flex items-start justify-center gap-2 text-center text-xs text-slate-500">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
          <span>Your details stay private. They go only to the Qubrex team and are not shown or shared.</span>
        </p>
      </div>
    </form>
  );
}

