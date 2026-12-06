import { ReactNode, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { MotionConfig } from 'framer-motion';
import ScrollProgress from '@/components/ScrollProgress';

type PageFrameProps = { kicker: string; title: string; intro: string; children: ReactNode; actions?: Array<{ label: string; href: string; primary?: boolean; external?: boolean }>; next?: { title: string; href: string; label: string } | false; parent?: { label: string; href: string } };

export default function PageFrame({ kicker, title, intro, children, actions = [], next, parent }: PageFrameProps) {
  const location = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [location.pathname]);

  return <MotionConfig reducedMotion="user"><div className="min-h-screen bg-background text-foreground">
    <ScrollProgress/><Navigation/>
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-background focus:px-4 focus:py-2 focus:ring-2 focus:ring-primary">Skip to content</a>
    <main id="main" className="page-main">
      <header className="page-intro container-custom">
        <p className="section-kicker">{kicker}</p>
        <h1 className="page-title">{title}</h1>
        <p className="page-lede">{intro}</p>
        {actions.length > 0 && <div className="page-intro-actions">{actions.map(action => {
          const className = action.primary ? 'button-primary' : 'button-secondary';
          const content = <>{action.label}<ArrowUpRight size={16}/></>;
          return action.external || action.href.startsWith('mailto:') || action.href.startsWith('#')
            ? <a key={action.label} className={className} href={action.href} target={action.external ? '_blank' : undefined} rel={action.external ? 'noreferrer' : undefined}>{content}</a>
            : <Link key={action.label} className={className} to={action.href}>{content}</Link>;
        })}</div>}
        <nav className="page-breadcrumb" aria-label="Breadcrumb">
          <ol className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
            <li><Link to="/">Home</Link></li>
            <li aria-hidden="true">/</li>
            {parent && <><li><Link to={parent.href}>{parent.label}</Link></li><li aria-hidden="true">/</li></>}
            <li className="min-w-0 break-words" aria-current="page">{title}</li>
          </ol>
        </nav>
      </header>
      {children}
      {next && <section className="page-next container-custom" aria-label="Continue exploring">
        <p className="section-kicker">Next step</p>
        <h2>{next.title}</h2>
        <Link to={next.href} className="project-link inline-flex items-center gap-2">{next.label} <ArrowUpRight size={16}/></Link>
      </section>}
    </main>
    <Footer/>
  </div></MotionConfig>;
}
