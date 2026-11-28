import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { COURSES, COURSE_CATEGORIES, type CourseCategory } from '../data/courses';

// The site is hosted statically, so the visitor sends the enquiry from their own
// WhatsApp or email app. These two values are public by design.
const WHATSAPP_NUMBER = '919150232601';
const ENQUIRY_EMAIL = 'qubrexedu@gmail.com';

type Channel = 'whatsapp' | 'email';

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

interface PreparedEnquiry {
  channel: Channel;
  url: string;
  course: string;
}

function buildEnquiryUrl(channel: Channel, form: FormState): string {
  const lines = [
    'New Qubrex Course Enquiry',
    '',
    `Full Name: ${form.name.trim()}`,
    `Email: ${form.email.trim()}`,
    `Phone: ${form.phone.trim()}`,
    `Course: ${form.course}`,
    'Program Fee: ₹36,000',
    `Message: ${form.message.trim() || 'No message provided'}`,
  ];

  if (channel === 'whatsapp') {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  const subject = `Qubrex Enquiry: ${form.course} (${form.name.trim()})`;
  return `mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n').replace(/\r?\n/g, '\r\n'))}`;
}

export default function EnquiryForm({
  defaultCourse = '',
  heading = 'Request a Program Consultation',
  subheading = 'Share your background and preferred track. An admissions advisor will walk you through cohort dates, syllabus depth, and the ₹36,000 flat fee.',
}: EnquiryFormProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    course: defaultCourse || COURSES[0].title,
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [prepared, setPrepared] = useState<PreparedEnquiry | null>(null);

  useEffect(() => {
    if (defaultCourse) {
      setForm((prev) => ({ ...prev, course: defaultCourse }));
    }
  }, [defaultCourse]);

  const categories = COURSE_CATEGORIES.filter((c): c is CourseCategory => c !== 'All');

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.name.trim().length < 2) {
      errors.name = 'Please enter your full name.';
    } else if (form.name.trim().length > 120) {
      errors.name = 'Please enter your full name (up to 120 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) || form.email.trim().length > 160) {
      errors.email = 'Please enter a valid email address.';
    }
    const digits = form.phone.replace(/[^\d]/g, '');
    if (digits.length < 10 || digits.length > 15) {
      errors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!form.course.trim()) {
      errors.course = 'Please select a course.';
    }
    if (form.message.trim().length > 2000) {
      errors.message = 'Message must be under 2,000 characters.';
    }
    return errors;
  };

  const sendEnquiry = (channel: Channel) => {
    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setFieldErrors({});
    const url = buildEnquiryUrl(channel, form);
    // Called directly from the click so that browsers do not block the new tab.
    if (channel === 'whatsapp') {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = url;
    }
    setPrepared({ channel, url, course: form.course });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendEnquiry('whatsapp');
  };

  const resetForm = () => {
    setPrepared(null);
    setForm({
      name: '',
      email: '',
      phone: '',
      course: defaultCourse || COURSES[0].title,
      message: '',
    });
  };

  if (prepared) {
    const appName = prepared.channel === 'whatsapp' ? 'WhatsApp' : 'your email app';
    return (
      <div
        role="status"
        className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 shadow-[0_8px_30px_rgba(15,23,42,0.05)]"
      >
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
          </div>
          <div className="space-y-3">
            <p className="text-xs font-mono font-medium text-emerald-700">
              Enquiry Ready · Not Sent Yet
            </p>
            <h3 className="text-2xl font-bold tracking-tight text-slate-900">
              One more step: press Send
            </h3>
            <p className="text-base text-slate-600 leading-relaxed">
              Your enquiry is filled in for {appName}. It reaches our admissions team only after
              you press Send there. If nothing opened, use the button below or call{' '}
              <a href="tel:9150232601" className="font-medium text-[#016FEA] hover:underline">
                9150232601
              </a>
              .
            </p>
            <div className="pt-2 text-sm text-slate-500">
              Selected program: <span className="font-semibold text-slate-800">{prepared.course}</span>{' '}
              (₹36,000 flat fee)
            </div>
            <div className="pt-4 flex flex-wrap gap-3">
              <a
                href={prepared.url}
                {...(prepared.channel === 'whatsapp'
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                className="px-4 py-2.5 text-sm font-semibold text-white bg-[#016FEA] hover:bg-[#0058C4] rounded-lg transition-colors"
              >
                {prepared.channel === 'whatsapp' ? 'Open WhatsApp Again' : 'Open Email Again'}
              </a>
              <button
                type="button"
                onClick={() => setPrepared(null)}
                className="px-4 py-2.5 text-sm font-semibold text-[#016FEA] bg-[#EFF6FF] hover:bg-blue-100/80 rounded-lg transition-colors cursor-pointer"
              >
                Back to Form
              </button>
              <button
                type="button"
                onClick={resetForm}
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
      className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 lg:p-10 shadow-[0_8px_30px_rgba(15,23,42,0.05)] space-y-6"
    >
      <div className="space-y-2">
        <h3 className="text-2xl font-bold tracking-tight text-slate-900">{heading}</h3>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{subheading}</p>
      </div>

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
            className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#016FEA]/20 focus:border-[#016FEA] transition-colors ${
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
            value={form.email}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, email: e.target.value }));
              if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: '' }));
            }}
            placeholder="aarav@example.com"
            className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#016FEA]/20 focus:border-[#016FEA] transition-colors ${
              fieldErrors.email ? 'border-red-400' : 'border-slate-300'
            }`}
          />
          {fieldErrors.email && <p className="text-xs text-red-600">{fieldErrors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor="enquiry-phone" className="block text-sm font-medium text-slate-800">
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, phone: e.target.value }));
              if (fieldErrors.phone) setFieldErrors((prev) => ({ ...prev, phone: '' }));
            }}
            placeholder="+91 98765 43210"
            className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#016FEA]/20 focus:border-[#016FEA] transition-colors tabular-nums ${
              fieldErrors.phone ? 'border-red-400' : 'border-slate-300'
            }`}
          />
          {fieldErrors.phone && <p className="text-xs text-red-600">{fieldErrors.phone}</p>}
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
            className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#016FEA]/20 focus:border-[#016FEA] transition-colors ${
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
          onChange={(e) => {
            setForm((prev) => ({ ...prev, message: e.target.value }));
            if (fieldErrors.message) setFieldErrors((prev) => ({ ...prev, message: '' }));
          }}
          placeholder="Tell us about your current education or work experience, and when you plan to start..."
          className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#016FEA]/20 focus:border-[#016FEA] transition-colors resize-y ${
            fieldErrors.message ? 'border-red-400' : 'border-slate-300'
          }`}
        />
        {fieldErrors.message && <p className="text-xs text-red-600">{fieldErrors.message}</p>}
      </div>

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-slate-500">
          Flat program fee: <span className="font-semibold text-slate-800 tabular-nums">₹36,000</span> ·
          EMI options available
        </p>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#016FEA] hover:bg-[#0058C4] rounded-lg shadow-[0_2px_10px_rgba(1,111,234,0.24)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#016FEA] focus-visible:ring-offset-2"
          >
            <span>Send via WhatsApp</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => sendEnquiry('email')}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#016FEA] bg-[#EFF6FF] hover:bg-blue-100/80 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#016FEA] focus-visible:ring-offset-2"
          >
            <Mail className="w-4 h-4" />
            <span>Send via Email</span>
          </button>
        </div>
      </div>
    </form>
  );
}
