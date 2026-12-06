import { caseStudies } from './caseStudies';
import { blogPosts } from './blog';

// One schema builder for every page. The build script (prerender) and SeoHead (browser)
// both call buildPageGraph, so the static HTML and the rendered page always agree.
// Site-wide Person, WebSite and the homepage ProfilePage live in index.html; every node
// here links to them by @id.
export const site = 'https://rajeshtudu.com.np';
export const PERSON_ID = `${site}/#person`;
export const WEBSITE_ID = `${site}/#website`;
const BLOG_ID = `${site}/blog/#blog`;

// Entities verified against the Wikipedia API (canonical title, not a disambiguation page)
// with their Wikidata items, on 2026-12-04. Only entities that appear in the page text are used.
const wiki = (title: string, qid: string) => ({
  '@type': 'Thing',
  name: title.replace(/ \(Google\)$/, ''),
  sameAs: [`https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_')).replace(/%2C/g, ',')}`, `https://www.wikidata.org/wiki/${qid}`],
});
const E = {
  seo: wiki('Search engine optimization', 'Q180711'),
  localSeo: wiki('Local search engine optimisation', 'Q30324357'),
  semanticSearch: wiki('Semantic search', 'Q1891170'),
  knowledgeGraph: wiki('Knowledge Graph (Google)', 'Q648625'),
  schemaOrg: wiki('Schema.org', 'Q3475322'),
  wikidata: wiki('Wikidata', 'Q2013'),
  wikipedia: wiki('Wikipedia', 'Q52'),
  semrush: wiki('Semrush', 'Q48818116'),
  gsc: wiki('Google Search Console', 'Q328216'),
  ga: wiki('Google Analytics', 'Q220577'),
  trends: wiki('Google Trends', 'Q847115'),
  sheets: wiki('Google Sheets', 'Q46261310'),
  chatgpt: wiki('ChatGPT', 'Q115564437'),
  googleSearch: wiki('Google Search', 'Q9366'),
  aiMode: wiki('AI Mode', 'Q135474941'),
  aiOverviews: wiki('AI Overviews', 'Q131861047'),
  domainAuthority: wiki('Domain authority', 'Q22907896'),
  keywordResearch: wiki('Keyword research', 'Q6398555'),
  doorway: wiki('Doorway page', 'Q251449'),
  shopify: wiki('Shopify', 'Q7501150'),
  backlink: wiki('Backlink', 'Q373952'),
};

const postEntities: Record<string, { about: object[]; mentions: object[] }> = {
  'what-is-semantic-seo': { about: [E.semanticSearch, E.seo], mentions: [E.knowledgeGraph, E.schemaOrg, E.keywordResearch, E.aiOverviews] },
  'what-is-topical-authority': { about: [E.seo], mentions: [E.domainAuthority, E.gsc, E.backlink, E.aiOverviews] },
  'how-to-create-a-topical-map': { about: [E.seo], mentions: [E.gsc, E.trends, E.sheets, E.semrush, E.chatgpt, E.doorway] },
  'entity-seo': { about: [E.knowledgeGraph, E.seo], mentions: [E.wikidata, E.wikipedia, E.schemaOrg, E.semrush] },
  'freelance-seo-vs-agency': { about: [E.seo], mentions: [] },
  'how-to-hire-an-seo-specialist': { about: [E.seo], mentions: [E.gsc, E.ga, E.googleSearch] },
  'seo-audit-cost': { about: [E.seo], mentions: [E.gsc] },
  'where-google-search-is-heading': { about: [E.googleSearch, E.seo], mentions: [E.aiOverviews, E.aiMode, E.gsc, E.schemaOrg] },
};

const crumbs = (items: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', `${site}/`] as [string, string], ...items].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
});

const page = (type: string, url: string, name: string, description: string, extra: object = {}) => ({
  '@type': type, '@id': `${url}#webpage`, url, name, description, inLanguage: 'en',
  isPartOf: { '@id': WEBSITE_ID }, ...extra,
});

export function buildPageGraph(route: string, name: string, description: string): object | null {
  const r = route.replace(/\/$/, '') || '/';
  if (r === '/') return null; // homepage uses the ProfilePage in index.html
  const url = `${site}${r}/`;
  const graph: object[] = [];

  if (r === '/about') {
    graph.push(page('AboutPage', url, name, description, { mainEntity: { '@id': PERSON_ID } }), crumbs([['About', url]]));
  } else if (r === '/contact') {
    graph.push(page('ContactPage', url, name, description, { mainEntity: { '@id': PERSON_ID } }), crumbs([['Contact', url]]));
  } else if (r === '/services') {
    graph.push(page('WebPage', url, name, description, { mainEntity: { '@id': `${url}#service` } }), crumbs([['SEO Services', url]]), {
      '@type': 'Service', '@id': `${url}#service`, name: 'SEO Services', url,
      description, provider: { '@id': PERSON_ID },
      about: [E.seo, E.localSeo], mentions: [E.gsc, E.ga, E.shopify, E.backlink],
      // Prices mirror the visible "From $X" pricing cards on /services/.
      hasOfferCatalog: {
        '@type': 'OfferCatalog', name: 'Ways to work together',
        itemListElement: [
          { '@type': 'Offer', name: 'SEO Audit', priceSpecification: { '@type': 'PriceSpecification', minPrice: 300, priceCurrency: 'USD' } },
          { '@type': 'Offer', name: 'Topical Map Project', priceSpecification: { '@type': 'PriceSpecification', minPrice: 600, priceCurrency: 'USD' } },
          { '@type': 'Offer', name: 'Ongoing SEO Support', priceSpecification: { '@type': 'UnitPriceSpecification', minPrice: 800, priceCurrency: 'USD', unitText: 'month' } },
          { '@type': 'Offer', name: 'Freelance & Remote SEO' },
        ],
      },
    });
  } else if (r === '/services/topical-map') {
    graph.push(page('WebPage', url, name, description, { mainEntity: { '@id': `${url}#service` } }), crumbs([['SEO Services', `${site}/services/`], ['Topical Map', url]]), {
      '@type': 'Service', '@id': `${url}#service`, name: 'Topical Map', serviceType: 'Topical map', url, description,
      provider: { '@id': PERSON_ID }, isRelatedTo: { '@id': `${site}/services/#service` },
      about: [E.seo, E.semanticSearch], mentions: [E.knowledgeGraph, E.schemaOrg, E.wikidata, E.wikipedia, E.gsc],
      offers: { '@type': 'Offer', priceSpecification: { '@type': 'PriceSpecification', minPrice: 600, priceCurrency: 'USD' } },
    });
  } else if (r === '/services/seo-audit') {
    graph.push(page('WebPage', url, name, description, { mainEntity: { '@id': `${url}#service` } }), crumbs([['SEO Services', `${site}/services/`], ['SEO Audit', url]]), {
      '@type': 'Service', '@id': `${url}#service`, name: 'SEO Audit', serviceType: 'SEO audit', url, description,
      provider: { '@id': PERSON_ID }, isRelatedTo: { '@id': `${site}/services/#service` },
      about: [E.seo], mentions: [E.gsc, E.ga, E.schemaOrg, E.backlink, E.localSeo],
      offers: { '@type': 'Offer', priceSpecification: { '@type': 'PriceSpecification', minPrice: 300, priceCurrency: 'USD' } },
    });
  } else if (r === '/case-studies') {
    graph.push(page('CollectionPage', url, name, description, {
      mainEntity: { '@type': 'ItemList', itemListElement: caseStudies.map((c, i) => ({ '@type': 'ListItem', position: i + 1, url: `${site}/case-studies/${c.slug}/`, name: c.title })) },
    }), crumbs([['Case Studies', url]]));
  } else if (r.startsWith('/case-studies/')) {
    const c = caseStudies.find(x => r === `/case-studies/${x.slug}`);
    if (!c) return null;
    graph.push(page('WebPage', url, name, description, { mainEntity: { '@id': `${url}#article` } }), crumbs([['Case Studies', `${site}/case-studies/`], [c.title, url]]), {
      '@type': 'Article', '@id': `${url}#article`, headline: c.title, description: c.seoDescription, url, datePublished: c.published, dateModified: c.published,
      author: { '@id': PERSON_ID }, publisher: { '@id': PERSON_ID }, about: [E.seo], isPartOf: { '@id': `${site}/case-studies/#webpage` },
    });
  } else if (r === '/blog') {
    graph.push(page('CollectionPage', url, name, description, { mainEntity: { '@id': BLOG_ID } }), crumbs([['Blog', url]]), {
      '@type': 'Blog', '@id': BLOG_ID, name: 'SEO Blog', url, author: { '@id': PERSON_ID }, publisher: { '@id': PERSON_ID },
      blogPost: blogPosts.map(p => ({ '@id': `${site}/blog/${p.slug}/#article` })),
    });
  } else if (r.startsWith('/blog/')) {
    const p = blogPosts.find(x => r === `/blog/${x.slug}`);
    if (!p) return null;
    const ent = postEntities[p.slug] ?? { about: [E.seo], mentions: [] };
    graph.push(page('WebPage', url, name, description, { mainEntity: { '@id': `${url}#article` } }), crumbs([['Blog', `${site}/blog/`], [p.title, url]]), {
      '@type': 'BlogPosting', '@id': `${url}#article`, headline: p.title, description: p.seoDescription, url, inLanguage: 'en',
      datePublished: p.date, dateModified: p.updated ?? p.date,
      author: { '@id': PERSON_ID }, publisher: { '@id': PERSON_ID },
      isPartOf: { '@type': 'Blog', '@id': BLOG_ID, name: 'SEO Blog', url: `${site}/blog/` }, mainEntityOfPage: { '@id': `${url}#webpage` },
      about: ent.about, ...(ent.mentions.length ? { mentions: ent.mentions } : {}),
    });
  } else {
    graph.push(page('WebPage', url, name, description), crumbs([[name.split(' | ')[0], url]]));
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
