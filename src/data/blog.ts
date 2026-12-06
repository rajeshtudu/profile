import data from './blogPosts.json';

// A post is a list of blocks. Inline text supports [label](/url) links and **bold**.
export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string; id?: string }
  | { type: 'h3'; text: string }
  | { type: 'ul' | 'ol'; items: string[] }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'code'; text: string }
  | { type: 'figure'; diagram: string; alt: string; caption: string };

export type BlogPost = {
  slug: string; date: string; updated?: string; category: string; readMinutes: number;
  title: string; excerpt: string; seoTitle: string; seoDescription: string;
  intro: string; blocks: BlogBlock[];
};

// Add a post by adding one object to blogPosts.json. The listing, the post page, SEO tags,
// prerendering and the sitemap all read from it. Newest first.
export const blogPosts = (data as BlogPost[]).slice().sort((a, b) => b.date.localeCompare(a.date));
export const getBlogPost = (slug?: string) => blogPosts.find(p => p.slug === slug);
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
