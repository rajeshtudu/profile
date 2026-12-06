import { diagrams } from '@/components/blog/Diagrams';
import { Fragment, type ReactNode } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Linkedin, Youtube, X as XIcon } from 'lucide-react';
import profileImage from '@/assets/rajesh-profile.jpg';
import PageFrame from '@/components/PageFrame';
import { ClosingCta } from '@/components/sections/HomeSpecialistSections';
import { blogPosts, getBlogPost, slugify, type BlogBlock } from '@/data/blog';

const site = 'https://rajeshtudu.com.np';
const authorProfiles = [
  { label: 'LinkedIn', href: 'https://linkedin.com/in/rajeshtudu', Icon: Linkedin },
  { label: 'YouTube', href: 'https://www.youtube.com/@rajeshtuduseo', Icon: Youtube },
  { label: 'X', href: 'https://x.com/tudurajesh0', Icon: XIcon },
];
const formatDate = (d: string) => new Date(d + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

// Inline [label](url) links and **bold**. Internal links use the router; external open in a new tab.
function inline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0; let m: RegExpExecArray | null; let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1]) {
      const href = m[2];
      parts.push(href.startsWith('/')
        ? <Link key={i++} to={href} className="project-link">{m[1]}</Link>
        : <a key={i++} href={href} target="_blank" rel="noopener noreferrer" className="project-link">{m[1]}</a>);
    } else parts.push(<strong key={i++}>{m[3]}</strong>);
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function Block({ b }: { b: BlogBlock }) {
  switch (b.type) {
    case 'p': return <p>{inline(b.text)}</p>;
    case 'h2': return <h2 id={b.id ?? slugify(b.text)}>{b.text}</h2>;
    case 'h3': return <h3>{b.text}</h3>;
    case 'ul': return <ul>{b.items.map(t => <li key={t}>{inline(t)}</li>)}</ul>;
    case 'ol': return <ol>{b.items.map(t => <li key={t}>{inline(t)}</li>)}</ol>;
    case 'table': return <div className="blog-table"><table><thead><tr>{b.head.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{b.rows.map((r, ri) => <tr key={ri}>{r.map((c, ci) => <td key={ci}>{inline(c)}</td>)}</tr>)}</tbody></table></div>;
    case 'figure': { const D = diagrams[b.diagram]; return D ? <figure className="blog-figure"><div role="img" aria-label={b.alt}><D/></div><figcaption>{inline(b.caption)}</figcaption></figure> : null; }
    case 'code': return <pre className="blog-code"><code>{b.text}</code></pre>;
  }
}

export default function BlogPostPage() {
  const { postSlug } = useParams();
  const post = getBlogPost(postSlug);
  if (!post) return <Navigate to="/blog/" replace />;
  const toc = post.blocks.filter((b): b is Extract<BlogBlock, { type: 'h2' }> => b.type === 'h2');
  const others = blogPosts.filter(p => p.slug !== post.slug).slice(0, 3);

  return <PageFrame kicker={`${post.category} · ${post.readMinutes} min read`} title={post.title} intro={post.intro} next={false} parent={{ label: 'Blog', href: '/blog/' }}>
    <section className="section-padding" aria-label="Article">
      <div className="container-custom blog-layout">
        <article className="blog-article">
          <p className="blog-byline">By <Link to="/about/">Rajesh Tudu</Link>, SEO Specialist · <time dateTime={post.date}>{formatDate(post.date)}</time>{post.updated && <> · Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time></>}</p>
          {post.blocks.map((b, i) => <Fragment key={i}><Block b={b} /></Fragment>)}
          <p className="blog-method"><strong>How this guide was researched:</strong> the top-ranking pages for this topic were compared for what they cover and what they miss, every claim about Google was checked against Google&rsquo;s own documentation on <time dateTime={post.updated ?? post.date}>{formatDate(post.updated ?? post.date)}</time>, and practitioner methods are labelled as such.</p>
          <aside className="author-box" aria-label="About the author">
            <img src={profileImage} alt="Rajesh Tudu" width={96} height={96} loading="lazy" />
            <div>
              <p className="author-kicker">Written by</p>
              <p className="author-name"><Link to="/about/">Rajesh Tudu</Link></p>
              <p className="author-role">SEO Specialist at Enfity</p>
              <p className="author-bio">Rajesh Tudu has worked in SEO since 2024, from keyword research and link building to entity research, topical maps and technical SEO for clients in 10+ industries.</p>
              <ul className="author-links" aria-label="Rajesh Tudu on other sites">{authorProfiles.map(({ label, href, Icon }) => <li key={label}><a href={href} target="_blank" rel="noopener noreferrer me"><Icon size={15} aria-hidden="true"/> {label}</a></li>)}</ul>
            </div>
          </aside>
        </article>
        {toc.length > 2 && <aside className="blog-toc" aria-label="On this page">
          <p className="section-kicker mb-3">On This Page</p>
          <ol>{toc.map(h => <li key={h.text}><a href={`#${h.id ?? slugify(h.text)}`}>{h.text}</a></li>)}</ol>
        </aside>}
      </div>
      <div className="container-custom">
        <nav className="cs-next" aria-label="More guides">
          <Link to="/blog/" className="project-link inline-flex items-center gap-2"><ArrowLeft size={15}/> All guides</Link>
          {others[0] && <Link to={`/blog/${others[0].slug}/`} className="cs-next-card"><span>Next guide</span><strong>{others[0].title}</strong><ArrowUpRight size={18}/></Link>}
        </nav>
      </div>
    </section>
    <ClosingCta />
  </PageFrame>;
}
