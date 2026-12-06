import { renderToString } from 'react-dom/server';
export { buildPageGraph } from './data/schema';
import { StaticRouter } from 'react-router-dom/server';
import { Routes, Route } from 'react-router-dom';
import { TooltipProvider } from '@/components/ui/tooltip';
import Index from './pages/Index';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import TopicalMapServicePage from './pages/TopicalMapServicePage';
import SeoAuditServicePage from './pages/SeoAuditServicePage';
import CaseStudiesPage from './pages/CaseStudiesPage';
import CaseStudyPage from './pages/CaseStudyPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import ContactPage from './pages/ContactPage';
import PrivacyPage from './pages/PrivacyPage';

// Build-time only: renders a route to static HTML so crawlers get the full page body.
export const render = (url: string) => renderToString(
  <TooltipProvider>
    <StaticRouter location={url}>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/about/" element={<AboutPage />} />
        <Route path="/services/" element={<ServicesPage />} />
        <Route path="/services/topical-map/" element={<TopicalMapServicePage />} />
        <Route path="/services/seo-audit/" element={<SeoAuditServicePage />} />
        <Route path="/case-studies/" element={<CaseStudiesPage />} />
        <Route path="/case-studies/:caseSlug/" element={<CaseStudyPage />} />
        <Route path="/blog/" element={<BlogPage />} />
        <Route path="/blog/:postSlug/" element={<BlogPostPage />} />
        <Route path="/contact/" element={<ContactPage />} />
        <Route path="/privacy/" element={<PrivacyPage />} />
      </Routes>
    </StaticRouter>
  </TooltipProvider>
);
