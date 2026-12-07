// FAQ text shown on the page. The FAQPage structured data is built from the same
// objects (src/utils/seo.ts), so the visible text and the JSON-LD always match.
import { COURSES, getCourseBySlug, getOffer, type Course } from './courses';
import { WORKSHOP } from './workshop';

export interface Faq {
  question: string;
  answer: string;
}

// Confirmed: Qubrex runs morning, evening and weekend batches. Exact times are not
// published yet, so the answer points to an advisor instead of quoting them.
export const BATCH_FAQ: Faq = {
  question: 'Are weekend and evening batches available?',
  answer:
    'Yes. Qubrex runs morning, evening and weekend batches, so you can fit live classes around college or work. An advisor confirms the exact timings and the start date of the next cohort when you enquire.',
};

export const LIVE_FAQ: Faq = {
  question: 'Are the classes live, and can I join online?',
  answer:
    'Yes. Every session is taught live by a mentor, not pre-recorded. You can attend in person at Qubrex Puducherry or join the same live classes online from anywhere in India.',
};

export const FEES_FAQ: Faq = {
  question: 'What are the course fees?',
  answer:
    'The offer fee is ₹36,000 (regular ₹46,000) for fifteen programs and ₹80,000 (regular ₹1,20,000) for the Forward Deployed Engineer program. Fees are the same online and in person, and installment plans are available on request.',
};

export const PLACEMENT_FAQ: Faq = {
  question: 'Do you provide placement support or job assistance?',
  answer:
    'Yes. Every program includes portfolio reviews of your capstone projects and mock technical interviews. This support prepares you for hiring rounds; Qubrex does not guarantee a job.',
};

// Confirmed: some programs include an internship. Which ones is not published yet.
export const INTERNSHIP_FAQ: Faq = {
  question: 'Do any Qubrex programs include an internship?',
  answer:
    'Yes, some programs include an internship. An advisor can tell you which programs include one and how it is arranged before you enrol.',
};

const lowerFirst = (text: string) =>
  /^[A-Z][a-z]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

/** "Weeks 21–24" on the last module gives the total number of weeks. */
function totalWeeks(course: Course): number {
  const last = course.curriculum[course.curriculum.length - 1];
  return Number(last.duration.match(/(\d+)\D*$/)?.[1] ?? 0);
}

/**
 * The five questions every course page answers: fee, duration, live classes,
 * batch timings and placement support. `name` is how the page refers to the course,
 * and `extra` adds one page-specific question (six in total).
 */
export function courseFaqs(course: Course, name = `${course.title} course`, extra?: Faq): Faq[] {
  const { regularFee, percentOff } = getOffer(course);
  const [firstRole, secondRole] = course.outcomes.roles;
  const faqs: Faq[] = [
    {
      question: `What is the ${name} fee in Puducherry?`,
      answer: `The offer fee is ${course.fee}, reduced from the regular ${regularFee} (${percentOff}% off). The fee is the same for online and in-person classes, and installment plans are available on request.`,
    },
    {
      question: `How long is the ${name}?`,
      answer: `${course.duration.replace('Months', 'months')} (${totalWeeks(course)} weeks of live classes), split into ${course.curriculum.length} modules. Each module ends with a hands-on deliverable that a mentor reviews.`,
    },
    LIVE_FAQ,
    BATCH_FAQ,
    {
      question: 'Do you provide placement support or job assistance?',
      answer: `Yes. Placement support includes portfolio reviews of your capstone projects and mock technical interviews for roles such as ${firstRole} and ${secondRole}. It prepares you for hiring rounds; Qubrex does not guarantee a job.`,
    },
  ];
  return extra ? [...faqs, extra] : faqs;
}

export function courseFaqsBySlug(slug: string, name?: string, extra?: Faq): Faq[] {
  const course = getCourseBySlug(slug);
  if (!course) throw new Error(`Unknown course: ${slug}`);
  return courseFaqs(course, name, extra);
}

/** Course detail pages (/courses/...) add who the course is for. */
export function courseDetailFaqs(course: Course): Faq[] {
  const groups = course.audience.map(lowerFirst);
  const list = `${groups.slice(0, -1).join('; ')}; and ${groups[groups.length - 1]}`;
  return courseFaqs(course, undefined, {
    question: 'Who is this course for?',
    answer: `The course level is ${course.level.toLowerCase()}. It is designed for ${list}.`,
  });
}

export function workshopFaqs(): Faq[] {
  return [
    {
      question: 'How much does the workshop cost, and how long is it?',
      answer: `The AI application development workshop costs ${WORKSHOP.fee} and lasts two hours.`,
    },
    {
      question: 'Is the workshop live and online?',
      answer:
        'Yes. It is held live online, so you can join from anywhere with a laptop or phone and a stable internet connection, and ask the mentor questions in real time.',
    },
    {
      question: 'When is the next workshop?',
      answer: WORKSHOP.startDate
        ? `The next workshop is on ${new Date(WORKSHOP.startDate).toDateString()}. Register with the form below and an advisor will share the joining link with you.`
        : 'The next date will be announced on this page. Register your interest with the form below, and an advisor will share the date and joining link with you.',
    },
    {
      question: 'Do I need AI or coding experience?',
      answer:
        'No prior AI experience is required. Some familiarity with any programming language helps you follow the code, but it is not essential to understand the ideas.',
    },
    {
      question: 'How do I register and pay?',
      answer: `Submit the form on this page. An advisor will contact you with the date, the joining link and how to pay the ${WORKSHOP.fee} fee.`,
    },
    {
      question: 'What will I leave with?',
      answer:
        'A clear picture of the parts that make up an AI application, the vocabulary to read job descriptions in this field and a suggestion of which full program, if any, fits your background.',
    },
  ];
}

/** Homepage FAQ: brand, spelling and long-tail questions. */
export const HOME_FAQS: Faq[] = [
  {
    question: 'Do you offer IT courses in Pondicherry?',
    answer: `Yes. Qubrex Puducherry, in the city many people still call Pondicherry, runs ${COURSES.length} IT and career courses covering AI, full stack development, data, cloud, cybersecurity, testing, design, digital marketing and embedded systems. Classes are live, in person or online.`,
  },
  {
    question: 'Is there AI training in Pondicherry for beginners and freshers?',
    answer:
      'Yes. AI + Python Fullstack Development and Data Science & Generative AI both start at beginner level, so freshers and graduates can join. Learners elsewhere in India can take the same live AI classes online.',
  },
  {
    question: 'What are the AI course fees in Puducherry?',
    answer:
      'The offer fee is ₹36,000 (regular ₹46,000) for AI + Python Fullstack, Data Science & Generative AI and Agentic AI & LLM Engineering, and ₹80,000 (regular ₹1,20,000) for the Forward Deployed Engineer program. Installment plans are available on request.',
  },
  BATCH_FAQ,
  PLACEMENT_FAQ,
  INTERNSHIP_FAQ,
];
