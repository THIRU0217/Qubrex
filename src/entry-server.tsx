// Build-time only: renders each public route to HTML for scripts/prerender.mjs.
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppLayout } from './App';
import { COURSES } from './data/courses';
import { GUIDES } from './data/guides';
import { LANDING_PAGES, REDIRECTS } from './data/landingPages';
import {
  getCanonicalUrl,
  getCourseSeo,
  getGuideSeo,
  getLandingSeo,
  getMetaTags,
  HOME_SEO,
  NOT_FOUND_SEO,
  PAGE_SEO,
  PAGES,
  type SeoOptions,
} from './utils/seo';

function head(path: string, seo: SeoOptions) {
  const canonicalUrl = getCanonicalUrl(path);
  return {
    title: seo.title,
    canonicalUrl,
    metaTags: getMetaTags(seo, canonicalUrl),
    jsonLd: seo.jsonLd ?? null,
    /** Drafts are prerendered but left out of the sitemap. */
    indexable: seo.robots !== 'noindex',
  };
}

const pages = [
  { path: '/', seo: HOME_SEO },
  ...PAGES.map((page) => ({ path: `/${page}`, seo: PAGE_SEO[page] })),
  ...LANDING_PAGES.map((page) => ({ path: `/${page.slug}`, seo: getLandingSeo(page) })),
  ...GUIDES.map((guide) => ({ path: `/${guide.slug}`, seo: getGuideSeo(guide) })),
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

export const redirects = Object.entries(REDIRECTS).map(([from, to]) => ({ from, to, canonicalUrl: getCanonicalUrl(to) }));

export const notFoundHead = {
  ...head('/404', NOT_FOUND_SEO),
  // '/404' matches no route, so this renders the not-found page inside the normal layout.
  appHtml: renderToString(
    <StaticRouter location="/404">
      <AppLayout />
    </StaticRouter>,
  ),
};
