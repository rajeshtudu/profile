import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const outDir = path.resolve('dist');
const site = 'https://rajeshtudu.com.np';
const pages = [
  { route: 'about', title: 'About Rajesh Tudu | SEO Specialist in Nepal', description: 'Rajesh Tudu plans client websites around entities and topical maps, with work across e-commerce, SaaS, health, insurance, B2B and more.' },
  { route: 'services/seo-audit', title: 'SEO Audit | Rajesh Tudu', description: 'SEO audit service from Rajesh Tudu: indexing, technical health, relevance, topic coverage, links and entity signals, with a prioritized fix plan. From $300.' },
  { route: 'services/topical-map', title: 'Topical Map | Rajesh Tudu', description: 'Topical map service from Rajesh Tudu: entity research, a page plan, content briefs, internal links and schema for your site. From $600.' },
  { route: 'services', title: 'Semantic SEO Services | Rajesh Tudu', description: 'SEO services built on entity research and topical maps: audits, internal linking, schema, content and technical SEO.' },
  { route: 'case-studies', title: 'SEO Case Studies | Rajesh Tudu', description: 'SEO case studies from real client work, showing changes in organic traffic, search visibility, leads and sales, with the data source behind every figure.' },
  { route: 'privacy', title: 'Privacy Policy | Rajesh Tudu', description: 'How rajeshtudu.com.np uses Google Analytics data and email you send, and how to opt out or ask for your email correspondence to be deleted.' },
  { route: 'contact', title: 'Contact Rajesh Tudu | SEO Projects', description: 'Contact Rajesh Tudu about an SEO project, an audit, ongoing support or freelance work. Use the form, send an email or call.' },
];

const caseStudies = JSON.parse(await readFile(path.resolve('src/data/caseStudies.json'), 'utf8'));
const blogPosts = JSON.parse(await readFile(path.resolve('src/data/blogPosts.json'), 'utf8'));
pages.push({ route: 'blog', title: 'SEO Blog | Rajesh Tudu', description: 'SEO guides and research from client work and Google Search updates, written in plain language with examples you can apply to your own site.' });
pages.push(...blogPosts.map(p => ({ route: `blog/${p.slug}`, title: p.seoTitle, description: p.seoDescription })));
pages.push(...caseStudies.map(c => ({ route: `case-studies/${c.slug}`, title: c.seoTitle, description: c.seoDescription })));

const escapeHtml = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const template = await readFile(path.join(outDir, 'index.html'), 'utf8');

// Prerender each route's body with jsdom globals so crawlers get full HTML without JavaScript.
const { JSDOM } = await import('jsdom');
const dom = new JSDOM('<!doctype html><html><head></head><body></body></html>', { url: `${site}/` });
dom.window.matchMedia ??= () => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} });
for (const key of ['window', 'document', 'navigator', 'localStorage', 'HTMLElement', 'Node', 'getComputedStyle', 'matchMedia']) {
  Object.defineProperty(globalThis, key, { value: dom.window[key], configurable: true, writable: true });
}
const { render, buildPageGraph } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href);
const prerender = (html, url) => html.replace('<div id="root"></div>', `<div id="root">${render(url)}</div>`);
await writeFile(path.join(outDir, 'index.html'), prerender(template, '/'));
for (const page of pages) {
  const destination = path.join(outDir, page.route, 'index.html');
  const relativeRoot = '../'.repeat(page.route.split('/').length);
  await mkdir(path.dirname(destination), { recursive: true });
  const canonical = `${site}/${page.route}/`;
  const graph = buildPageGraph(`/${page.route}/`, page.title, page.description);
  const pageSchema = graph ? JSON.stringify(graph).replaceAll('<', '\\u003c') : '';
  const html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(page.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escapeHtml(page.description)}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${canonical}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escapeHtml(page.title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${escapeHtml(page.description)}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${canonical}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`)
    .replace(/<!-- ProfilePage Schema -->[\s\S]*?<\/script>/, '')
    .replaceAll('./assets/', `${relativeRoot}assets/`)
    .replaceAll('href="./favicon-rt-v2.svg?v=3"', `href="${relativeRoot}favicon-rt-v2.svg?v=3"`)
    .replaceAll('href="./favicon.ico"', `href="${relativeRoot}favicon.ico"`)
    .replaceAll('href="./apple-touch-icon.png"', `href="${relativeRoot}apple-touch-icon.png"`)
    .replace('</head>', pageSchema ? `  <script type="application/ld+json" data-page-schema="true">${pageSchema}</script>\n  </head>` : '</head>');
  await writeFile(destination, prerender(html, `/${page.route}/`));
}

console.log(`Created ${pages.length} GitHub Pages route documents.`);

const legacyRoutes = [
  { from: 'work', to: 'case-studies' },
  { from: 'work/ecommerce-search-performance', to: 'case-studies/ecommerce-search-performance' },
  { from: 'work/local-search-review', to: 'case-studies/local-search-review' },
  { from: 'work/ecommerce-visibility-sales', to: 'case-studies/ecommerce-visibility-sales' },
];

for (const route of legacyRoutes) {
  const destination = path.join(outDir, route.from, 'index.html');
  const target = `${site}/${route.to}/`;
  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex,follow" />
    <link rel="canonical" href="${target}" />
    <meta http-equiv="refresh" content="0;url=${target}" />
    <title>Case study page moved | Rajesh Tudu</title>
    <script>window.location.replace(${JSON.stringify(target)} + window.location.search + window.location.hash);</script>
  </head>
  <body>
    <p>This page has moved. <a href="${target}">Continue to the case study page</a>.</p>
  </body>
</html>`;
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, html);
}

console.log(`Created ${legacyRoutes.length} legacy case-study redirects.`);

// Sitemap: add any page route (including new case studies) that public/sitemap.xml does not list yet.
const sitemapPath = path.join(outDir, 'sitemap.xml');
let sitemap = await readFile(sitemapPath, 'utf8');
const today = new Date().toISOString().slice(0, 10);
const missing = pages.map(p => `${site}/${p.route}/`).filter(u => !sitemap.includes(`<loc>${u}</loc>`));
if (missing.length) {
  sitemap = sitemap.replace('</urlset>', missing.map(u => { const post = blogPosts.find(p => u === `${site}/blog/${p.slug}/`); return `  <url><loc>${u}</loc><lastmod>${post ? (post.updated ?? post.date) : today}</lastmod></url>`; }).join('\n') + '\n</urlset>');
  await writeFile(sitemapPath, sitemap);
}
console.log(`Sitemap: added ${missing.length} new URL(s).`);
