// Runs after `vite build`. Writes static HTML for / and every course route, each
// with its own title, meta tags, canonical link and JSON-LD, plus a 404.html.
// GitHub Pages serves dist/courses/<slug>.html at /courses/<slug>.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');
const { renderPages, notFoundHead } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
);
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8');

const escapeHtml = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Replaces the tag if the template has it, otherwise adds it to <head>. */
function upsert(html, pattern, tag) {
  return pattern.test(html)
    ? html.replace(pattern, () => tag)
    : html.replace('</head>', () => `  ${tag}\n  </head>`);
}

function withHead(page) {
  let html = upsert(template, /<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(page.title)}</title>`);
  for (const [attr, key, content] of page.metaTags) {
    html = upsert(
      html,
      new RegExp(`<meta\\s+${attr}="${key}"\\s+content="[^"]*"\\s*/?>`),
      `<meta ${attr}="${key}" content="${escapeHtml(content)}" />`,
    );
  }
  html = upsert(
    html,
    /<link\s+rel="canonical"[^>]*>/,
    `<link rel="canonical" href="${escapeHtml(page.canonicalUrl)}" />`,
  );
  if (page.courseJsonLd) {
    const json = JSON.stringify(page.courseJsonLd).replace(/</g, '\\u003c');
    html = html.replace(
      '</head>',
      () => `  <script id="qubrex-course-jsonld" type="application/ld+json">${json}</script>\n  </head>`,
    );
  }
  return html;
}

const emptyRoot = '<div id="root"></div>';
if (!template.includes(emptyRoot)) throw new Error('prerender: #root not found in dist/index.html');

fs.mkdirSync(path.join(dist, 'courses'), { recursive: true });
const pages = renderPages();
for (const page of pages) {
  const html = withHead(page).replace(emptyRoot, () => `<div id="root">${page.appHtml}</div>`);
  const file = page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`;
  fs.writeFileSync(path.join(dist, file), html);
}

// Unknown URLs get an empty app shell marked noindex, with no canonical URL.
const notFound = withHead(notFoundHead)
  .replace(/\s*<link rel="canonical"[^>]*>/, '')
  .replace(/\s*<meta property="og:url"[^>]*>/, '');
fs.writeFileSync(path.join(dist, '404.html'), notFound);

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`Prerendered ${pages.length} pages and 404.html`);
