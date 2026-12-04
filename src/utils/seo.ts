import type { Course } from '../data/courses';

export const SITE_URL = 'https://qubrex.in';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/aistudio/qubrex_logo_transparent_4k_3de58349.png`;

export interface SeoOptions {
  title: string;
  description: string;
  course?: Course | null;
  imageUrl?: string;
  robots?: 'index' | 'noindex';
}

// The page settings live here so that the browser and the build-time prerender
// (src/entry-server.tsx) always write the same tags.
export const HOME_SEO: SeoOptions = {
  title: 'Qubrex | Career Courses in Puducherry & Nearby Towns',
  description:
    'Career courses in AI, full stack, Power BI, UI/UX, digital marketing and embedded IoT for Puducherry, Cuddalore, Villupuram and Chidambaram. ₹36,000 per cohort.',
};

export const NOT_FOUND_SEO: SeoOptions = {
  title: 'Page Not Found | Qubrex',
  description: 'This page does not exist. Browse Qubrex career courses in Puducherry and nearby towns.',
  robots: 'noindex',
};

export function getCourseSeo(course: Course): SeoOptions {
  return {
    title: course.seoTitle,
    description: course.seoDescription,
    course,
    imageUrl: `${SITE_URL}${course.image}`,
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

export function getCourseJsonLd(course: Course) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.seoDescription,
    provider: {
      '@type': 'EducationalOrganization',
      name: 'Qubrex',
      slogan: 'Beyond Learning Into Careers',
      url: `${SITE_URL}/`,
    },
    offers: {
      '@type': 'Offer',
      price: String(course.feeNumeric),
      priceCurrency: 'INR',
      category: course.category,
    },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: ['online', 'onsite'],
      courseWorkload: course.duration,
    },
  };
}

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

function setCourseJsonLd(course: Course | null): void {
  const existing = document.getElementById('qubrex-course-jsonld');
  if (existing) {
    existing.remove();
  }
  if (!course) return;

  const script = document.createElement('script');
  script.id = 'qubrex-course-jsonld';
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(getCourseJsonLd(course));
  document.head.appendChild(script);
}

export function applySeoMetadata(options: SeoOptions): void {
  const canonicalUrl = getCanonicalUrl(window.location.pathname);
  document.title = options.title;
  for (const [attr, key, content] of getMetaTags(options, canonicalUrl)) {
    setMetaTag(attr, key, content);
  }
  setCanonical(canonicalUrl);
  setCourseJsonLd(options.course ?? null);
}
