// Build-time only: renders each public route to HTML for scripts/prerender.mjs.
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppLayout } from './App';
import { COURSES } from './data/courses';
import {
  getCanonicalUrl,
  getCourseJsonLd,
  getCourseSeo,
  getMetaTags,
  HOME_SEO,
  NOT_FOUND_SEO,
  type SeoOptions,
} from './utils/seo';

function head(path: string, seo: SeoOptions) {
  const canonicalUrl = getCanonicalUrl(path);
  return {
    title: seo.title,
    canonicalUrl,
    metaTags: getMetaTags(seo, canonicalUrl),
    courseJsonLd: seo.course ? getCourseJsonLd(seo.course) : null,
  };
}

const pages = [
  { path: '/', seo: HOME_SEO },
  ...COURSES.map((course) => ({ path: `/courses/${course.slug}`, seo: getCourseSeo(course) })),
];

export function renderPages() {
  return pages.map(({ path, seo }) => ({
    path,
    ...head(path, seo),
    appHtml: renderToString(
      <StaticRouter location={path}>
        <AppLayout />
      </StaticRouter>,
    ),
  }));
}

export const notFoundHead = head('/404', NOT_FOUND_SEO);
