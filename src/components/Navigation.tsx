import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ThemeToggle from '@/components/ThemeToggle';
import InquiryDialog from '@/components/InquiryDialog';
import { blogPosts } from '@/data/blog';
import { BrandIdentity } from '@/components/BrandIdentity';

const navItems = [
  { name: 'About', href: '/about/' },
  { name: 'Services', href: '/services/', children: [
    { name: 'Topical Map', href: '/services/topical-map/' },
    { name: 'SEO Audit', href: '/services/seo-audit/' },
  ] },
  { name: 'Case Studies', href: '/case-studies/' },
  ...(blogPosts.length ? [{ name: 'Blog', href: '/blog/' }] : []),
  { name: 'Contact', href: '/contact/' },
];

const Navigation = () => {
  const [open, setOpen] = useState(false);
  const [talkOpen, setTalkOpen] = useState(false);
  const openTalk = () => { setOpen(false); setTalkOpen(true); };
  const location = useLocation();
  const pageHref = (path: string) => path === '/' || path.endsWith('/') || path.includes('#') ? path : `${path}/`;
  const currentPath = location.pathname.endsWith('/') ? location.pathname : `${location.pathname}/`;
  const close = () => setOpen(false);
  return <header className="site-header">
    <nav className="container-custom nav-inner" aria-label="Main navigation">
      <Link to={pageHref('/')} onClick={close} aria-label="Rajesh Tudu, home"><BrandIdentity /></Link>
      <div className="nav-links">{navItems.map(item => item.children
        ? <div key={item.href} className="nav-drop"><Link to={pageHref(item.href)} aria-haspopup="true" aria-current={currentPath.startsWith(item.href) ? 'page' : undefined}>{item.name}<ChevronDown size={14} aria-hidden="true"/></Link><ul className="nav-drop-menu">{item.children.map(c => <li key={c.name}><Link to={c.href} aria-current={currentPath === c.href ? 'page' : undefined}>{c.name}</Link></li>)}</ul></div>
        : <Link key={item.href} to={pageHref(item.href)} onClick={close} aria-current={currentPath === pageHref(item.href) ? 'page' : undefined}>{item.name}</Link>)}</div>
      <button type="button" className="nav-contact" onClick={openTalk}>Let’s talk <ArrowUpRight size={15}/></button>
      <div className="desktop-theme"><ThemeToggle /></div>
      <Button variant="ghost" size="icon" className="mobile-menu-button" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</Button>
    </nav>
    {open && <div className="mobile-nav">{navItems.flatMap(item => item.children
      ? [<Link key={item.href} to={pageHref(item.href)} onClick={close}>{item.name}</Link>, ...item.children.map(c => <Link key={c.href} to={c.href} onClick={close} className="mobile-nav-sub">{c.name}</Link>)]
      : [<Link key={item.href} to={pageHref(item.href)} onClick={close}>{item.name}</Link>])}<button type="button" className="mobile-nav-cta" onClick={openTalk}>Let’s talk ↗</button></div>}
    <InquiryDialog open={talkOpen} onOpenChange={setTalkOpen} />
  </header>;
};
export default Navigation;
