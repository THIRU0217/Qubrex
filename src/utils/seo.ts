import type { Course } from '../data/courses';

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
  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.seoDescription,
    provider: {
      '@type': 'EducationalOrganization',
      name: 'Qubrex',
      slogan: 'Beyond Learning Into Careers',
    },
    offers: {
      '@type': 'Offer',
      price: String(course.feeNumeric),
      priceCurrency: 'INR',
      category: course.category,
    },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'online',
      courseWorkload: course.duration,
    },
  });
  document.head.appendChild(script);
}

export function applySeoMetadata(options: {
  title: string;
  description: string;
  course?: Course | null;
}): void {
  document.title = options.title;
  setMetaTag('name', 'description', options.description);
  setMetaTag('property', 'og:title', options.title);
  setMetaTag('property', 'og:description', options.description);
  setMetaTag('name', 'twitter:title', options.title);
  setMetaTag('name', 'twitter:description', options.description);

  const canonicalUrl = window.location.origin + window.location.pathname;
  setMetaTag('property', 'og:url', canonicalUrl);
  setCanonical(canonicalUrl);
  setCourseJsonLd(options.course ?? null);
}
