import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageFrame from '@/components/PageFrame';
import { ClosingCta } from '@/components/sections/HomeSpecialistSections';
import { blogPosts } from '@/data/blog';

const formatDate = (d: string) => new Date(d + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export default function BlogPage() {
  return <PageFrame
    kicker="Blog"
    title="SEO Blog"
    intro="SEO guides, research and practical breakdowns from client work and Google Search updates, written in plain language with examples you can apply to your own site."
    next={false}
  >
    <section id="posts" className="section-padding" aria-labelledby="posts-title">
      <div className="container-custom">
        <h2 id="posts-title" className="sr-only">Latest guides</h2>
        {blogPosts.length === 0
          ? <p className="text-muted-foreground">New guides are being written and will appear here soon.</p>
          : <ul className="blog-grid">
            {blogPosts.map(p => <li key={p.slug}>
              <Link to={`/blog/${p.slug}/`} className="blog-card">
                <span className="blog-card-meta">{p.category} · {p.readMinutes} min read</span>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
                <span className="blog-card-foot"><time dateTime={p.date}>{formatDate(p.date)}</time><span className="inline-flex items-center gap-1">Read guide <ArrowUpRight size={14}/></span></span>
              </Link>
            </li>)}
          </ul>}
      </div>
    </section>
    <ClosingCta />
  </PageFrame>;
}
