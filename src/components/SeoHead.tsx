import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { caseStudies } from '@/data/caseStudies';
import { blogPosts } from '@/data/blog';
import { buildPageGraph } from '@/data/schema';

const site = 'https://rajeshtudu.com.np';
const home = {
  title: 'Rajesh Tudu | Semantic SEO Specialist',
  description: 'Rajesh Tudu is an SEO specialist who plans websites around entities and topical maps, with schema, internal links and content.',
};
const pageMetadata: Record<string, { title: string; description: string }> = {
  '/blog': { title: 'SEO Blog | Rajesh Tudu', description: 'SEO guides and research from client work and Google Search updates, written in plain language with examples you can apply to your own site.' },
  ...Object.fromEntries(blogPosts.map(p => [`/blog/${p.slug}`, { title: p.seoTitle, description: p.seoDescription }])),
  ...Object.fromEntries(caseStudies.map(c => [`/case-studies/${c.slug}`, { title: c.seoTitle, description: c.seoDescription }])),
  '/about': {
    title: 'About Rajesh Tudu | SEO Specialist in Nepal',
    description: 'Rajesh Tudu plans client websites around entities and topical maps, with work across e-commerce, SaaS, health, insurance, B2B and more.',
  },
  '/services/seo-audit': {
    title: 'SEO Audit | Rajesh Tudu',
    description: 'SEO audit service from Rajesh Tudu: indexing, technical health, relevance, topic coverage, links and entity signals, with a prioritized fix plan. From $300.',
  },
  '/services/topical-map': {
    title: 'Topical Map | Rajesh Tudu',
    description: 'Topical map service from Rajesh Tudu: entity research, a page plan, content briefs, internal links and schema for your site. From $600.',
  },
  '/services': {
    title: 'Semantic SEO Services | Rajesh Tudu',
    description: 'SEO services built on entity research and topical maps: audits, internal linking, schema, content and technical SEO.',
  },
  '/case-studies': {
    title: 'SEO Case Studies | Rajesh Tudu',
    description: 'SEO case studies from real client work, showing changes in organic traffic, search visibility, leads and sales, with the data source behind every figure.',
  },
  '/privacy': {
    title: 'Privacy Policy | Rajesh Tudu',
    description: 'How rajeshtudu.com.np uses Google Analytics data and email you send, and how to opt out or ask for your email correspondence to be deleted.',
  },
  '/contact': {
    title: 'Contact Rajesh Tudu | SEO Projects',
    description: 'Contact Rajesh Tudu about an SEO project, an audit, ongoing support or freelance work. Use the form, send an email or call.',
  },
};

function setMeta(selector: string, content: string, attribute = 'content') {
  const element = document.head.querySelector<HTMLMetaElement>(selector);
  element?.setAttribute(attribute, content);
}

export default function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const route = pathname.replace(/\/$/, '') || '/';
    const page = pageMetadata[route];
    const title = route === '/' ? home.title : page?.title ?? 'Page not found | Rajesh Tudu';
    const description = route === '/' ? home.description : page?.description ?? 'The page you requested could not be found. Return to Rajesh Tudu’s SEO portfolio to explore services, work, and contact details.';
    const canonicalPath = route === '/' ? '/' : `${route}/`;
    const canonical = `${site}${canonicalPath}`;

    document.title = title;
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:url"]', canonical);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);

    let canonicalTag = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.rel = 'canonical';
      document.head.append(canonicalTag);
    }
    canonicalTag.href = canonical;

    let robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.name = 'robots';
      document.head.append(robots);
    }
    robots.content = page ? 'index,follow' : route === '/' ? 'index,follow' : 'noindex,follow';

    if (route !== '/') document.head.querySelector('script[data-profile-schema="true"]')?.remove();
    const graph = buildPageGraph(route, title, description);
    let pageSchema = document.head.querySelector<HTMLScriptElement>('script[data-page-schema="true"]');
    if (!graph) { pageSchema?.remove(); return; }
    if (!pageSchema) {
      pageSchema = document.createElement('script');
      pageSchema.type = 'application/ld+json';
      pageSchema.dataset.pageSchema = 'true';
      document.head.append(pageSchema);
    }
    pageSchema.textContent = JSON.stringify(graph);
  }, [pathname]);

  return null;
}
