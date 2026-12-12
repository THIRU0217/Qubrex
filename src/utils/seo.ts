import { getCourseBySlug, type Course } from '../data/courses';
import { courseDetailFaqs, HOME_FAQS, type Faq } from '../data/faqs';
import type { Guide } from '../data/guides';
import type { LandingPage } from '../data/landingPages';
import { BOOKING_FAQS } from '../data/booking';
import { WORKSHOP } from '../data/workshop';

export const SITE_URL = 'https://qubrex.in';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/aistudio/qubrex_logo_transparent_4k_3de58349.png`;

type JsonLd = Record<string, unknown>;
/** One schema object, or several written into the same script as a JSON array. */
type PageJsonLd = JsonLd | JsonLd[];

export interface SeoOptions {
  title: string;
  description: string;
  imageUrl?: string;
  robots?: 'index' | 'noindex';
  /** Page-specific structured data, written as one JSON-LD script. */
  jsonLd?: PageJsonLd | null;
}

/** FAQPage data built from the same objects the page renders, so the text matches exactly. */
export function getFaqJsonLd(faqs: Faq[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
}

// The page settings live here so that the browser and the build-time prerender
// (src/entry-server.tsx) always write the same tags.
export const HOME_SEO: SeoOptions = {
  title: 'Qubrex | AI and IT Courses in Puducherry (Pondicherry)',
  description:
    'Qubrex Puducherry (Pondicherry) runs AI, full stack, data, cloud, design, marketing and embedded courses, live online or in person. Fees from ₹36,000. Enquire.',
  jsonLd: getFaqJsonLd(HOME_FAQS),
};

export const NOT_FOUND_SEO: SeoOptions = {
  title: 'Page Not Found | Qubrex',
  description: 'This page does not exist. Browse Qubrex career courses in Puducherry and nearby towns.',
  robots: 'noindex',
};

export type PageKey = 'programs' | 'why-qubrex' | 'outcomes' | 'contact' | 'blog' | 'book-consultation';

export const PAGES: PageKey[] = ['programs', 'why-qubrex', 'outcomes', 'contact', 'blog', 'book-consultation'];

export const PAGE_SEO: Record<PageKey, SeoOptions> = {
  programs: {
    title: 'Qubrex Courses in Puducherry | Qubrex AI Course & Fees',
    description:
      'Compare all 16 Qubrex courses, from each Qubrex AI course to full stack, data, design and embedded IoT, online or in Puducherry. Fees from ₹36,000. Enquire.',
  },
  'why-qubrex': {
    title: 'Why Choose Qubrex | Mentor-Led Courses in Puducherry',
    description:
      'See how Qubrex teaches: small mentor-led cohorts, production-grade projects, transparent fees and placement preparation, online or in Puducherry. Talk to us.',
  },
  outcomes: {
    title: 'Student Outcomes & Reviews | Qubrex',
    description:
      'Read Qubrex student reviews and career outcomes across full stack, embedded IoT, UI/UX design and digital marketing programs. Enquire about your next step.',
  },
  contact: {
    title: 'Contact Qubrex | Course Enquiry in Puducherry',
    description:
      'Contact Qubrex in Puducherry: call 9150232601 or email info@qubrex.in, Mon–Sat 9:30 AM–8 PM. Ask about courses, fees, cohort dates and class modes.',
  },
  blog: {
    title: 'AI & IT Industry News for Learners | Qubrex Blog',
    description:
      'Short, sourced summaries of AI and IT industry news, from Claude and OpenAI to Indian IT companies, and what each means for learners. Read the latest.',
  },
  'book-consultation': {
    title: 'QUBREX Career Connect – Book Your 1-on-1 Career Consultation',
    description:
      'Book a personal 1-on-1 career consultation with the Qubrex founder and mentor team. Pick a live open slot, online or in Puducherry. Students, graduates and job seekers.',
    jsonLd: getFaqJsonLd(BOOKING_FAQS),
  },
};

const ORGANIZATION_REF = {
  '@type': 'EducationalOrganization',
  '@id': `${SITE_URL}/#organization`,
  name: 'Qubrex',
  url: `${SITE_URL}/`,
};

const PUDUCHERRY_PLACE = {
  '@type': 'Place',
  name: 'Qubrex, Puducherry',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Puducherry',
    addressRegion: 'Puducherry',
    addressCountry: 'IN',
  },
};

/** Course structured data. The price is published because course fees are confirmed. */
export function getCourseJsonLd(course: Course, url = `${SITE_URL}/courses/${course.slug}`): JsonLd {
  // Durations are whole months ("6 Months"); ISO 8601 needs "P6M".
  const workload = `P${parseInt(course.duration, 10)}M`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.seoDescription,
    url,
    image: `${SITE_URL}${course.image}`,
    inLanguage: 'en',
    provider: ORGANIZATION_REF,
    offers: {
      '@type': 'Offer',
      category: 'Paid',
      price: String(course.feeNumeric),
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      url,
    },
    hasCourseInstance: [
      { '@type': 'CourseInstance', courseMode: 'Online', courseWorkload: workload },
      { '@type': 'CourseInstance', courseMode: 'Onsite', courseWorkload: workload, location: PUDUCHERRY_PLACE },
    ],
  };
}

/** Event data is only published once the workshop date is set in src/data/workshop.ts. */
export function getWorkshopEventJsonLd(url: string): JsonLd | null {
  if (!WORKSHOP.startDate) return null;
  const end = new Date(new Date(WORKSHOP.startDate).getTime() + 2 * 60 * 60 * 1000);
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: WORKSHOP.title,
    description: 'Two-hour live online introduction to building AI applications, taught by a Qubrex mentor.',
    startDate: WORKSHOP.startDate,
    endDate: end.toISOString(),
    eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    location: { '@type': 'VirtualLocation', url },
    image: `${SITE_URL}/images/courses/course_agentic_ai_1795172782391.jpg`,
    organizer: ORGANIZATION_REF,
    offers: {
      '@type': 'Offer',
      price: String(WORKSHOP.feeNumeric),
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      url,
    },
  };
}

export function getCourseSeo(course: Course): SeoOptions {
  return {
    title: course.seoTitle,
    description: course.seoDescription,
    imageUrl: `${SITE_URL}${course.image}`,
    jsonLd: [getCourseJsonLd(course), getFaqJsonLd(courseDetailFaqs(course))],
  };
}

export function getLandingSeo(page: LandingPage): SeoOptions {
  const url = `${SITE_URL}/${page.slug}`;
  const course = page.primaryCourse ? getCourseBySlug(page.primaryCourse) : undefined;
  const main = page.kind === 'workshop' ? getWorkshopEventJsonLd(url) : course ? getCourseJsonLd(course, url) : null;
  return {
    title: page.title,
    description: page.description,
    imageUrl: `${SITE_URL}${page.image}`,
    robots: page.draft ? 'noindex' : 'index',
    jsonLd: [...(main ? [main] : []), getFaqJsonLd(page.faqs)],
  };
}

export function getGuideSeo(guide: Guide): SeoOptions {
  const url = `${SITE_URL}/${guide.slug}`;
  return {
    title: guide.title,
    description: guide.description,
    imageUrl: `${SITE_URL}${guide.image}`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.h1,
      description: guide.description,
      image: [`${SITE_URL}${guide.image}`],
      datePublished: guide.datePublished,
      dateModified: guide.dateModified,
      inLanguage: 'en',
      author: { '@type': 'Organization', name: 'Qubrex', url: `${SITE_URL}/` },
      publisher: {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'Qubrex',
        logo: { '@type': 'ImageObject', url: DEFAULT_OG_IMAGE },
      },
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    },
  };
}

/** Absolute URL without query or hash, and with no trailing slash except on the root. */
export function getCanonicalUrl(pathname: string): string {
  return SITE_URL + (pathname.replace(/\/+$/, '') || '/');
}

export function getMetaTags(
  options: SeoOptions,
  canonicalUrl: string,
): [attr: 'name' | 'property', key: string, content: string][] {
  const imageUrl = options.imageUrl ?? DEFAULT_OG_IMAGE;
  return [
    ['name', 'description', options.description],
    ['name', 'robots', options.robots === 'noindex' ? 'noindex, follow' : 'index, follow'],
    ['property', 'og:title', options.title],
    ['property', 'og:description', options.description],
    ['property', 'og:url', canonicalUrl],
    ['property', 'og:image', imageUrl],
    ['name', 'twitter:title', options.title],
    ['name', 'twitter:description', options.description],
    ['name', 'twitter:image', imageUrl],
  ];
}

export const PAGE_JSONLD_ID = 'qubrex-page-jsonld';

function setMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(url: string): void {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function setPageJsonLd(jsonLd: PageJsonLd | null): void {
  document.getElementById(PAGE_JSONLD_ID)?.remove();
  if (!jsonLd) return;

  const script = document.createElement('script');
  script.id = PAGE_JSONLD_ID;
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(jsonLd);
  document.head.appendChild(script);
}

export function applySeoMetadata(options: SeoOptions): void {
  const canonicalUrl = getCanonicalUrl(window.location.pathname);
  document.title = options.title;
  for (const [attr, key, content] of getMetaTags(options, canonicalUrl)) {
    setMetaTag(attr, key, content);
  }
  setCanonical(canonicalUrl);
  setPageJsonLd(options.jsonLd ?? null);
}
