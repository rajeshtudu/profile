import { Link } from 'react-router-dom';
import PageFrame from '@/components/PageFrame';
import { QuoteRequest, CaseStudyCards } from '@/components/sections/HomeSpecialistSections';

const checks = [
  { t: 'Indexing and Crawling', d: 'Indexing checks cover which pages Google can crawl and index, with canonicals, redirects, sitemaps and robots rules reviewed against Search Console.' },
  { t: 'Technical Health', d: 'Technical health covers rendering, page speed, structured data errors and site architecture, with every issue tied to the affected URLs.' },
  { t: 'Page Relevance and Intent', d: 'Page relevance checks whether each priority page matches the intent of the searches it targets, and whether two pages compete for the same query.' },
  { t: 'Topic Coverage', d: 'Topic coverage compares the site with the entities and questions its subject needs, and lists the gaps a topical map would fill.' },
  { t: 'Internal Links', d: 'Internal links are reviewed for orphan pages, missing links between related pages and anchors that do not describe the target.' },
  { t: 'Entity and Trust Signals', d: 'Entity signals cover schema, author and business details, and how consistently the business is described across its own pages and profiles.' },
  { t: 'Local and Off-Page Signals', d: 'Local and off-page checks cover the Google Business Profile, business details across listings and the relevance of referring sites.' },
];

const steps = [
  { t: 'Agree the Goal and Access', d: 'The audit goal, priority pages and access to Search Console and analytics are agreed before any review starts.' },
  { t: 'Collect the Data', d: 'Crawl data, Search Console performance and indexing reports and the live search results form the evidence base.' },
  { t: 'Review and Verify', d: 'Every finding is checked against the live page and the data, and verified issues are kept apart from hypotheses.' },
  { t: 'Prioritize the Fixes', d: 'Findings are ordered by expected impact and effort, so the most valuable fixes come at the top of the plan.' },
  { t: 'Walk Through the Plan', d: 'The findings and fix plan are explained in plain language, with notes for whoever will make the changes.' },
];

const fits = [
  { t: 'Traffic Has Dropped', d: 'An SEO audit separates a site problem from a Google update or seasonal change after organic traffic falls.' },
  { t: 'Pages Are Indexed but Not Ranking', d: 'An SEO audit finds why indexed pages stay out of the top results, from intent mismatch to pages competing with each other.' },
  { t: 'Before a Redesign or Migration', d: 'A redesign or migration keeps its traffic when an SEO audit records what currently ranks, so the new site keeps the URLs, content and links that earn traffic.' },
  { t: 'Starting SEO Work', d: 'An SEO audit gives a new SEO project a measured starting point and a ranked list of fixes.' },
];

export default function SeoAuditServicePage() {
  return <PageFrame
    kicker="SEO Audit"
    title="SEO Audit"
    parent={{ label: 'SEO Services', href: '/services/' }}
    intro="Request an SEO audit with your site address, your goal and read access to Search Console, and the SEO audit reviews indexing, technical health, page relevance, topic coverage, internal links and entity signals. Rajesh Tudu runs each audit in five steps with Search Console, Semrush and Screaming Frog data, for sites with falling traffic or pages that will not rank, and delivers a findings spreadsheet with a prioritized fix plan. Audits carry no ranking guarantee and start from $300."
    actions={[{ label: 'Request an Audit', href: '#request-quote', primary: true }, { label: 'See What It Covers', href: '#audit-scope' }]}
    next={false}
  >
    <section id="audit-scope" className="section-padding" aria-labelledby="scope-title">
      <div className="container-custom">
        <div className="home-section-head"><div><p className="section-kicker mb-4">Scope</p><h2 id="scope-title" className="section-heading">What an SEO Audit Includes</h2></div><p className="home-section-aside">An SEO audit includes seven areas of review, from indexing to off-page signals. The weight given to each area depends on the goal agreed at the start.</p></div>
        <ol className="service-index">
          {checks.map((c, i) => <li key={c.t}><span>{String(i + 1).padStart(2, '0')}</span><h3>{c.t}</h3><p>{c.d}</p></li>)}
        </ol>
      </div>
    </section>
    <section id="audit-process" className="section-padding" aria-labelledby="process-title">
      <div className="container-custom">
        <div className="home-section-head"><div><p className="section-kicker mb-4">Process</p><h2 id="process-title" className="section-heading">SEO Audit Process in Five Steps</h2></div><p className="home-section-aside">The SEO audit process runs in five steps, from agreeing the goal to walking through the fix plan. Each finding states its evidence, so a developer or writer can act on it without guessing.</p></div>
        <ul className="engage-grid">
          {steps.map((s, i) => <li key={s.t} className="engage-card"><p className="section-kicker">Step {i + 1}</p><h3>{s.t}</h3><p>{s.d}</p></li>)}
        </ul>
      </div>
    </section>
    <section id="audit-fit" className="section-padding" aria-labelledby="fit-title">
      <div className="container-custom">
        <div className="home-section-head"><div><p className="section-kicker mb-4">When to Audit</p><h2 id="fit-title" className="section-heading">When a Site Needs an SEO Audit</h2></div><p className="home-section-aside">A site needs an SEO audit in four common situations. Each one starts with a question the data can answer before any fix is made.</p></div>
        <ul className="engage-grid">
          {fits.map(f => <li key={f.t} className="engage-card"><h3>{f.t}</h3><p>{f.d}</p></li>)}
        </ul>
      </div>
    </section>
    <section id="audit-output" className="section-padding" aria-labelledby="audit-output-title">
      <div className="container-custom">
        <div className="home-section-head"><div><p className="section-kicker mb-4">Deliverables</p><h2 id="audit-output-title" className="section-heading">What the SEO Audit Delivers</h2></div><p className="home-section-aside">The SEO audit delivers three outputs that a developer, writer or business owner can act on without further interpretation.</p></div>
        <ul className="engage-grid">
          <li className="engage-card"><h3>Findings Spreadsheet</h3><p>The findings spreadsheet lists every issue with its affected URLs, evidence and whether it is verified or a hypothesis.</p></li>
          <li className="engage-card"><h3>Prioritized Fix Plan</h3><p>The prioritized fix plan orders each fix by expected impact and effort, with a note on who makes the change.</p></li>
          <li className="engage-card"><h3>Walkthrough</h3><p>The walkthrough explains the findings in plain language and answers questions about the plan.</p></li>
        </ul>
      </div>
    </section>
    <section id="audit-inputs" className="section-padding" aria-labelledby="audit-inputs-title">
      <div className="container-custom">
        <div className="home-section-head"><div><p className="section-kicker mb-4">Your Input</p><h2 id="audit-inputs-title" className="section-heading">What an SEO Audit Needs From You</h2></div><p className="home-section-aside">An SEO audit needs read access and a clear goal. Both are agreed before the review starts.</p></div>
        <ul className="engage-grid">
          <li className="engage-card"><h3>Search Console Access</h3><p>Read access to Search Console shows indexing status, queries and pages from Google itself.</p></li>
          <li className="engage-card"><h3>Analytics Access</h3><p>Google Analytics 4 access connects search traffic to leads, calls and sales.</p></li>
          <li className="engage-card"><h3>Audit Goal</h3><p>A stated goal, such as recovering traffic or preparing a migration, sets which review areas get the most weight.</p></li>
        </ul>
      </div>
    </section>
    <section id="tools" className="section-padding" aria-labelledby="tools-title">
      <div className="container-custom">
        <div className="home-section-head"><div><p className="section-kicker mb-4">Tools and Data</p><h2 id="tools-title" className="section-heading">SEO Audit Tools and Data Sources</h2></div><p className="home-section-aside">The SEO audit draws on first-party data from your own accounts, crawl data and live search results. Each source answers a different question.</p></div>
        <ul className="engage-grid">
          <li className="engage-card"><h3>Google Search Console and GA4</h3><p>Search Console and Google Analytics 4 show the queries, pages and clicks your site already earns.</p></li>
          <li className="engage-card"><h3>Semrush and Ahrefs</h3><p>Semrush and Ahrefs supply competitor pages, keyword data and backlink profiles.</p></li>
          <li className="engage-card"><h3>Screaming Frog</h3><p>Screaming Frog crawls the site to record URLs, status codes, canonicals, headings and internal links.</p></li>
          <li className="engage-card"><h3>Python Scripts</h3><p>Python scripts collect live search results and check every schema entity against Wikipedia and Wikidata.</p></li>
        </ul>
      </div>
    </section>
    <CaseStudyCards />
    <section id="provider" className="section-padding" aria-labelledby="provider-title">
      <div className="container-custom quote-layout">
        <div><p className="section-kicker mb-4">Who Does the Work</p><h2 id="provider-title" className="section-heading">Who Delivers the SEO Audit</h2></div>
        <div><p className="text-muted-foreground leading-7">Rajesh Tudu delivers every SEO audit. Rajesh works as an SEO Specialist at Enfity and has worked in SEO since 2024 on client sites in e-commerce, SaaS, finance, law and home services. Read more <Link to="/about/" className="project-link">about Rajesh Tudu</Link>.</p></div>
      </div>
    </section>
    <section id="expectations" className="section-padding" aria-labelledby="expect-title">
      <div className="container-custom">
        <div className="home-section-head"><div><p className="section-kicker mb-4">Expectations</p><h2 id="expect-title" className="section-heading">What to Expect From an SEO Audit</h2></div><p className="home-section-aside">an SEO Audit sets direction and evidence. Results depend on what is implemented afterwards and on factors outside the site.</p></div>
        <ul className="engage-grid">
          <li className="engage-card"><h3>No Ranking Guarantee</h3><p>Ranking positions are not guaranteed: an SEO audit finds and ranks problems, and no one can promise a ranking position, and this audit does not either.</p></li>
          <li className="engage-card"><h3>Fixes Need Implementation</h3><p>Search visibility changes only after the fixes are made, by your team, your developer or as ongoing SEO support.</p></li>
          <li className="engage-card"><h3>Hypotheses Are Labelled</h3><p>Findings that the data cannot confirm are marked as hypotheses, so they are tested before money is spent on them.</p></li>
        </ul>
      </div>
    </section>
    <section id="audit-pricing" className="section-padding" aria-labelledby="pricing-title">
      <div className="container-custom">
        <div className="home-section-head"><div><p className="section-kicker mb-4">Pricing</p><h2 id="pricing-title" className="section-heading">SEO Audit Pricing</h2></div><p className="home-section-aside">SEO audit pricing starts at $300 for a one-time audit, in US dollars. The quote depends on the number of pages, the platform and how many of the seven review areas the goal needs.</p></div>
        <p className="text-muted-foreground leading-7">SEO audits for small service sites sit near the starting price. Audits for large stores or sites with several service lines cost more because each template and section is reviewed. When an audit shows the site structure itself needs to change, a <Link to="/services/topical-map/" className="project-link">topical map project</Link> plans the new structure.</p>
      </div>
    </section>
    <QuoteRequest />
  </PageFrame>;
}
