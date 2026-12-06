import { ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandIdentity } from '@/components/BrandIdentity';
import SocialLinks from '@/components/SocialLinks';
import { blogPosts } from '@/data/blog';

const linkClass = 'text-muted-foreground transition-colors hover:text-primary';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const latest = blogPosts.slice(0, 3);

  return (
    <footer className="border-t border-border bg-card/40">
      <div className="container-custom">
        <div className="footer-grid py-12">
          <div>
            <Link to="/" aria-label="Rajesh Tudu, home"><BrandIdentity /></Link>
            <p className="mt-4 text-sm font-medium text-foreground">SEO Specialist at Enfity</p>
            <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">I help businesses show up for the searches their customers make, in Google and in AI answers, with SEO built around their topic.</p>
            <SocialLinks className="mt-5" />
          </div>

          <nav aria-label="Footer pages">
            <h2 className="section-kicker mb-4">Pages</h2>
            <ul className="space-y-3 text-sm">
              <li><Link className={linkClass} to="/about/">About</Link></li>
              <li><Link className={linkClass} to="/services/">SEO Services</Link></li>
              <li><Link className={linkClass} to="/services/topical-map/">Topical Map</Link></li>
              <li><Link className={linkClass} to="/services/seo-audit/">SEO Audit</Link></li>
              <li><Link className={linkClass} to="/case-studies/">Case Studies</Link></li>
              {blogPosts.length > 0 && <li><Link className={linkClass} to="/blog/">Blog</Link></li>}
              <li><Link className={linkClass} to="/contact/">Contact</Link></li>
            </ul>
          </nav>

          {latest.length > 0 && <nav aria-label="Latest guides">
            <h2 className="section-kicker mb-4">Latest Guides</h2>
            <ul className="space-y-3 text-sm">
              {latest.map(p => <li key={p.slug}><Link className={linkClass} to={`/blog/${p.slug}/`}>{p.title.replace(/([?:]).*$/, (_m, c) => (c === '?' ? '?' : ''))}</Link></li>)}
            </ul>
          </nav>}

          <div>
            <h2 className="section-kicker mb-4">Contact</h2>
            <ul className="space-y-2 text-sm">
              <li><a className={linkClass} href="mailto:tudurajesh34@gmail.com">tudurajesh34@gmail.com</a></li>
              <li><a className={linkClass} href="tel:+9779825672407">+977 982-5672407</a></li>
              <li><a className={linkClass} href="tel:+9779746228029">+977 974-6228029</a></li>
              <li className="text-muted-foreground">Available 8:00 AM – 12:00 PM, Nepal Time</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-border py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} Rajesh Tudu. All rights reserved. · <Link className={linkClass} to="/privacy/">Privacy Policy</Link></p>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex items-center gap-2 self-start transition-colors hover:text-primary sm:self-auto" type="button">Back to top <ArrowUp size={13}/></button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
