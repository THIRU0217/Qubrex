import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { COURSES, COURSE_CATEGORIES, type CourseCategory } from '../data/courses';
import OfferPrice from './OfferPrice';
import { WORKSHOP } from '../data/workshop';
import { cleanPhone, getEmailError, getPhoneError } from '../utils/validation';

// Web app URL of the Google Apps Script in apps-script/Code.gs. It is public by design.
const ENQUIRY_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbzxHdF1nIaWPbBYI9hZIDHkcjr0vicuq8_eAasdLz8QYg647HsSWJbfZ-ubB2WuVvFqjA/exec';

interface EnquiryFormProps {
  defaultCourse?: string;
  heading?: string;
  subheading?: string;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  course: string;
  message: string;
}

interface SubmissionSuccess {
  id: string;
  message: string;
  course: string;
}

const DEFAULT_COURSE = (COURSES.find((c) => !c.flagship) ?? COURSES[0]).title;
const findCourse = (title: string) => COURSES.find((c) => c.title === title);
const feeFor = (title: string) => (title === WORKSHOP.title ? WORKSHOP.fee : findCourse(title)?.fee);

export default function EnquiryForm({
  defaultCourse = '',
  heading = 'Request a Program Consultation',
  subheading = 'Share your background and preferred track. An admissions advisor will walk you through cohort dates, syllabus depth, and program fees.',
}: EnquiryFormProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    course: defaultCourse || DEFAULT_COURSE,
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState<SubmissionSuccess | null>(null);

  useEffect(() => {
    if (defaultCourse) {
      setForm((prev) => ({ ...prev, course: defaultCourse }));
    }
  }, [defaultCourse]);

  const selectedCourse = findCourse(form.course);
  const categories = COURSE_CATEGORIES.filter((c): c is CourseCategory => c !== 'All');

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.name.trim().length < 2) {
      errors.name = 'Please enter your full name.';
    }
    const emailError = getEmailError(form.email);
    if (emailError) {
      errors.email = emailError;
    }
    const phoneError = getPhoneError(form.phone);
    if (phoneError) {
      errors.phone = phoneError;
    }
    if (!form.course.trim()) {
      errors.course = 'Please select a course.';
    }
    return errors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch(ENQUIRY_ENDPOINT, {
        method: 'POST',
        // Apps Script cannot answer a CORS preflight, so the JSON is sent as plain text.
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          ...form,
          email: form.email.trim(),
          phone: `+91 ${form.phone}`,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        if (data.errors && typeof data.errors === 'object') {
          setFieldErrors(data.errors);
        }
        setSubmitError(data.error || 'Unable to submit enquiry. Please verify your inputs.');
        return;
      }

      setSuccess({
        id: data.enquiry?.id || 'QBX-NEW',
        message: data.message,
        course: data.enquiry?.course || form.course,
      });
      setForm({
        name: '',
        email: '',
        phone: '',
        course: defaultCourse || DEFAULT_COURSE,
        message: '',
      });
    } catch {
      setSubmitError('Network error while connecting to admissions server. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-[0_8px_30px_rgba(15,23,42,0.05)]">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
          </div>
          <div className="space-y-3">
            <p className="text-xs font-mono font-medium text-emerald-700 tabular-nums">
              Enquiry Confirmed · Reference {success.id}
            </p>
            <h3 className="text-2xl font-bold tracking-tight text-slate-900">
              We have received your enquiry
            </h3>
            <p className="text-base text-slate-600 leading-relaxed">{success.message}</p>
            <div className="pt-2 text-sm text-slate-500">
              Selected program: <span className="font-semibold text-slate-800">{success.course}</span>{' '}
              ({feeFor(success.course)} {success.course === WORKSHOP.title ? 'fee' : 'offer fee'})
            </div>
            <div className="pt-4">
              <button
                type="button"
                onClick={() => setSuccess(null)}
                className="px-4 py-2.5 text-sm font-semibold text-[#016FEA] bg-[#EFF6FF] hover:bg-blue-100/80 rounded-lg transition-colors cursor-pointer"
              >
                Submit Another Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 lg:p-10 shadow-[0_8px_30px_rgba(15,23,42,0.05)] space-y-6"
    >
      <div className="space-y-2">
        <h3 className="text-2xl font-bold tracking-tight text-slate-900">{heading}</h3>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{subheading}</p>
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800"
        >
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor="enquiry-name" className="block text-sm font-medium text-slate-800">
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, name: e.target.value }));
              if (fieldErrors.name) setFieldErrors((prev) => ({ ...prev, name: '' }));
            }}
            placeholder="Aarav Mehta"
            className={`w-full px-4 py-3 text-sm rounded-xl border bg-slate-50 focus:bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#016FEA]/20 focus:border-[#016FEA] transition-colors ${
              fieldErrors.name ? 'border-red-400' : 'border-slate-300'
            }`}
          />
          {fieldErrors.name && <p className="text-xs text-red-600">{fieldErrors.name}</p>}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="enquiry-email" className="block text-sm font-medium text-slate-800">
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={160}
            value={form.email}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? 'enquiry-email-error' : undefined}
            onBlur={() => {
              if (form.email) setFieldErrors((prev) => ({ ...prev, email: getEmailError(form.email) }));
            }}
            onChange={(e) => {
              const email = e.target.value.replace(/\s/g, '');
              setForm((prev) => ({ ...prev, email }));
              if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: '' }));
            }}
            placeholder="name@gmail.com"
            className={`w-full px-4 py-3 text-sm rounded-xl border bg-slate-50 focus:bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#016FEA]/20 focus:border-[#016FEA] transition-colors ${
              fieldErrors.email ? 'border-red-400' : 'border-slate-300'
            }`}
          />
          {fieldErrors.email && (
            <p id="enquiry-email-error" className="text-xs text-red-600">
              {fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor="enquiry-phone" className="block text-sm font-medium text-slate-800">
            Phone Number <span className="text-red-600">*</span>
          </label>
          <div
            className={`flex overflow-hidden rounded-xl border bg-slate-50 focus-within:bg-white focus-within:ring-2 focus-within:ring-[#016FEA]/20 focus-within:border-[#016FEA] transition-colors ${
              fieldErrors.phone ? 'border-red-400' : 'border-slate-300'
            }`}
          >
            <span className="flex items-center px-3.5 text-sm font-semibold text-slate-700 border-r border-slate-300 select-none">
              +91
            </span>
            <input
              id="enquiry-phone"
              name="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              required
              value={form.phone}
              aria-invalid={Boolean(fieldErrors.phone)}
              aria-describedby={fieldErrors.phone ? 'enquiry-phone-error' : undefined}
              onBlur={() => {
                if (form.phone) setFieldErrors((prev) => ({ ...prev, phone: getPhoneError(form.phone) }));
              }}
              onChange={(e) => {
                const phone = cleanPhone(e.target.value);
                setForm((prev) => ({ ...prev, phone }));
                if (fieldErrors.phone) setFieldErrors((prev) => ({ ...prev, phone: '' }));
              }}
              placeholder="10-digit mobile number"
              className="w-full min-w-0 px-3.5 py-3 text-sm bg-transparent text-slate-900 placeholder:text-slate-400 focus:outline-none tabular-nums"
            />
          </div>
          {fieldErrors.phone && (
            <p id="enquiry-phone-error" className="text-xs text-red-600">
              {fieldErrors.phone}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="enquiry-course" className="block text-sm font-medium text-slate-800">
            Select Course <span className="text-red-600">*</span>
          </label>
          <select
            id="enquiry-course"
            name="course"
            required
            value={form.course}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, course: e.target.value }));
              if (fieldErrors.course) setFieldErrors((prev) => ({ ...prev, course: '' }));
            }}
            className={`w-full px-4 py-3 text-sm rounded-xl border bg-slate-50 focus:bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#016FEA]/20 focus:border-[#016FEA] transition-colors ${
              fieldErrors.course ? 'border-red-400' : 'border-slate-300'
            }`}
          >
            {categories.map((cat) => (
              <optgroup key={cat} label={cat}>
                {COURSES.filter((c) => c.category === cat).map((c) => (
                  <option key={c.slug} value={c.title}>
                    {c.title} ({c.duration})
                  </option>
                ))}
              </optgroup>
            ))}
            <optgroup label="Workshops">
              <option value={WORKSHOP.title}>
                {WORKSHOP.title} ({WORKSHOP.duration}, {WORKSHOP.fee})
              </option>
            </optgroup>
          </select>
          {fieldErrors.course && <p className="text-xs text-red-600">{fieldErrors.course}</p>}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="enquiry-message" className="block text-sm font-medium text-slate-800">
          Message & Career Goals
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={3}
          value={form.message}
          onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
          placeholder="Tell us about your current education or work experience, and when you plan to start..."
          className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 bg-slate-50 focus:bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#016FEA]/20 focus:border-[#016FEA] transition-colors resize-y"
        />
      </div>

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            {selectedCourse ? (
              <>
                <span>Offer fee:</span>
                <OfferPrice course={selectedCourse} />
              </>
            ) : form.course === WORKSHOP.title ? (
              <>
                <span>Workshop fee:</span>
                <span className="text-base font-bold tracking-tight text-slate-900 tabular-nums">{WORKSHOP.fee}</span>
              </>
            ) : null}
          </div>
          <p>EMI options available</p>
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-semibold text-white bg-[#016FEA] hover:bg-[#0058C4] disabled:opacity-60 rounded-full shadow-[0_2px_10px_rgba(1,111,234,0.24)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#016FEA] focus-visible:ring-offset-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Submitting...</span>
            </>
          ) : (
            <>
              <span>Submit Enquiry</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
