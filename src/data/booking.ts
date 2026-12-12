// Settings and text for the 1-on-1 consultation booking page (/book-consultation).
// The backend is apps-script/booking/Code.gs; its lists below must match that file.
import type { Faq } from './faqs';

// Web app URL of the booking Apps Script after it is deployed (see apps-script/booking/README.md).
// It is public by design: it only offers open slots and accepts bookings. Leave it empty
// until the script is deployed and the page shows a call-us message instead of the form.
export const BOOKING_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbxq5wBO1OYFevOyhbLpA00KJYTTjQ-Gy1ODeP0awo6jdmMgpg98FOWUXXXmp8uZLz33/exec';

export const BOOKING_PATH = '/book-consultation';
export const BOOKING_LABEL = 'Book a 1-on-1 consultation';
export const BOOKING_PHONE_DISPLAY = '91502 32601';
export const BOOKING_PHONE_LINK = 'tel:+919150232601';

export const CURRENT_STATUS_OPTIONS = [
  'School student',
  'College student',
  'Recent graduate',
  'Working professional',
  'Switching careers',
  'Other',
] as const;

export const QUALIFICATION_OPTIONS = [
  'Class 12 / HSC',
  'Diploma',
  'B.E / B.Tech',
  'B.Sc / BCA',
  'B.Com / BBA / BA',
  'M.E / M.Tech / MCA / M.Sc',
  'MBA / Other postgraduate',
  'Other',
] as const;

export const NOT_SURE_TECHNOLOGY = 'Not sure yet, I need guidance';

export const CONSULTATION_MODES = ['Online', 'In-person'] as const;
export type ConsultationMode = (typeof CONSULTATION_MODES)[number];

export const WHO_FOR = ['Students', 'Graduates', 'Job seekers', 'Career switchers'];

export const DISCUSSION_POINTS = [
  'Where you are today and where you want to be in the next few years',
  'Which technology and program fit your background and interests',
  'A realistic learning path, with the projects that matter to employers',
  'Fees, batch timings, and online or in-person classes',
];

// Shown on the page and used for the FAQPage structured data, so keep answers as plain text.
export const BOOKING_FAQS: Faq[] = [
  {
    question: 'How do I book a career consultation with Qubrex?',
    answer:
      'Choose a date and time slot on this page, fill in your details and confirm. You receive a confirmation email straight away, and a second email when the Qubrex team approves your slot.',
  },
  {
    question: 'Can I take the consultation online?',
    answer:
      'Yes. You can choose an online session from anywhere in India, or an in-person session at Qubrex Puducherry. Select your preferred mode in the form.',
  },
  {
    question: 'Can I change or cancel my booking?',
    answer:
      'Yes. Every email includes a reschedule or cancel link. You can move the session to another open slot or cancel it yourself, without calling anyone.',
  },
  {
    question: 'What happens to the details I share?',
    answer:
      'Your details are used only to arrange and run this consultation and to contact you about it. They are visible to the Qubrex team, not published, and not shared on this page.',
  },
  {
    question: 'Does the consultation guarantee a job?',
    answer:
      'No. The session gives you honest guidance on courses, skills and career paths. Qubrex does not guarantee a job, and attending carries no obligation to join a program.',
  },
];
