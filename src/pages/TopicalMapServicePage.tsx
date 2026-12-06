import { Link } from 'react-router-dom';
import PageFrame from '@/components/PageFrame';
import { QuoteRequest, TopicalMapMethod, CaseStudyCards } from '@/components/sections/HomeSpecialistSections';

const deliverables = [
  { t: 'Entity Ontology', d: 'The central entity, its related entities and their attributes, each with a definition and a salience score that sets core or outer placement.' },
  { t: 'Query Network', d: 'The query network collects searches from Search Console, the top-ranking pages and competitors, grouped by searcher intent with noise and duplicates removed.' },
  { t: 'Page Plan', d: 'One row per query group with a decision: its own page, a section inside a parent page, or dropped, plus the reason from the search results.' },
  { t: 'Content Briefs', d: 'A brief for every planned page: title, headings, the questions each section answers and the entities it names.' },
  { t: 'Internal Link Plan', d: 'Which section of which page links to which page, so links follow the map from guides to service pages.' },
  { t: 'Schema Plan', d: 'The schema plan sets the structured data each page type carries, with every entity checked against Wikipedia and Wikidata.' },
];

const fits = [
  { t: 'New Websites', d: 'New websites get their pages, URLs and links set by the topical map before content is written, so the site launches without overlap.' },
  { t: 'Content Resets', d: 'Content resets start from a map that shows which pages to keep, merge or redirect on sites with many posts and flat traffic.' },
  { t: 'Sites Entering a New Topic', d: 'Sites entering a new topic, such as a new service or product line, get a map for the new section that connects to the existing pages.' },
  { t: 'Agencies and Writers', d: 'Teams that write the content themselves get the research and briefs to work from.' },
];

const example = [
  ['Central entity', 'Semantic SEO'],
  ['Search terms checked', '49, top 5 results each'],
  ['Own pages', '27, of which 7 were already live'],
  ['Sections inside parent pages', '16'],
  ['Dropped', '5, each with a reason'],
];

export default function TopicalMapServicePage() {
  return <PageFrame
    kicker="Topical Map"
    title="Topical Map"
    parent={{ label: 'SEO Services', href: '/services/' }}
    intro="Request a topical map with your business details and Search Console access, and the topical map plans every page your website needs, from entity research and the query network to content briefs, internal links and schema. Rajesh Tudu builds each map in five steps with Search Console, Semrush and Screaming Frog data, for new sites and content resets, as the worked example of this website shows. Topical maps carry no ranking guarantee and start from $600."
    actions={[{ label: 'Request a Topical Map', href: '#request-quote', primary: true }, { label: 'See the Example', href: '#map-example' }]}
    next={false}
  >
    <section id="map-deliverables" className="section-padding" aria-labelledby="deliverables-title">
      <div className="container-custom">
        <div className="home-section-head"><div><p className="section-kicker mb-4">Deliverables</p><h2 id="deliverables-title" className="section-heading">What the Topical Map Includes</h2></div><p className="home-section-aside">A topical map includes six deliverables, delivered as a spreadsheet and a readable report. Each page decision is backed by the search results for that query, not by a keyword list alone.</p></div>
        <ul className="engage-grid">
          {deliverables.map(d => <li key={d.t} className="engage-card"><h3>{d.t}</h3><p>{d.d}</p></li>)}
        </ul>
      </div>
    </section>
    <TopicalMapMethod />
    <section id="map-fit" className="section-padding" aria-labelledby="fit-title">
      <div className="container-custom">
        <div className="home-section-head"><div><p className="section-kicker mb-4">Who It Suits</p><h2 id="fit-title" className="section-heading">Who a Topical Map Suits</h2></div><p className="home-section-aside">A topical map suits four situations where the page structure is still open to change. Sites that only need fixes to existing pages are better served by an SEO audit.</p></div>
        <ul className="engage-grid">
          {fits.map(f => <li key={f.t} className="engage-card"><h3>{f.t}</h3><p>{f.d}</p></li>)}
        </ul>
      </div>
    </section>
    <section id="map-example" className="section-padding" aria-labelledby="example-title">
      <div className="container-custom quote-layout">
        <div>
          <p className="section-kicker mb-4">Worked Example</p>
          <h2 id="example-title" className="section-heading">Topical Map Example: This Website</h2>
          <p className="mt-5 text-muted-foreground leading-7">The topical map for this website uses Semantic SEO as the central entity. Each search term was checked against the pages Google ranks for it. A term earned its own page only when the ranking pages were dedicated to it, and became a section when guides covered it inside a broader page.</p>
          <p className="mt-4 text-muted-foreground leading-7">Searches for &ldquo;topical map template&rdquo; and &ldquo;topical map example&rdquo; show templates inside how-to guides, so both became sections of the <Link to="/blog/how-to-create-a-topical-map/" className="project-link">guide to creating a topical map</Link> rather than separate pages.</p>
        </div>
        <div className="paper-card p-7 md:p-9">
          <table className="w-full text-sm">
            <caption className="sr-only">Topical map example summary</caption>
            <tbody>{example.map(([k, v]) => <tr key={k} className="border-b border-border last:border-0"><th scope="row" className="py-3 pr-4 text-left font-medium">{k}</th><td className="py-3 text-muted-foreground">{v}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
    <section id="map-inputs" className="section-padding" aria-labelledby="map-inputs-title">
      <div className="container-custom">
        <div className="home-section-head"><div><p className="section-kicker mb-4">Your Input</p><h2 id="map-inputs-title" className="section-heading">What a Topical Map Project Needs From You</h2></div><p className="home-section-aside">A topical map project needs four inputs from the business. Access and answers at the start keep the map tied to what the business sells.</p></div>
        <ul className="engage-grid">
          <li className="engage-card"><h3>Business Details</h3><p>Business details, such as what you sell, who buys it and which services matter most, set where the topical map project starts.</p></li>
          <li className="engage-card"><h3>Search Console Access</h3><p>Read access to Search Console adds the queries your site already appears for to the query network.</p></li>
          <li className="engage-card"><h3>Competitor List</h3><p>A list of competitors you lose to sets which sites the map is compared against.</p></li>
          <li className="engage-card"><h3>Existing Content</h3><p>Existing content, as a list or export of current pages, shows what to keep, merge or redirect.</p></li>
        </ul>
      </div>
    </section>
    <section id="tools" className="section-padding" aria-labelledby="tools-title">
      <div className="container-custom">
        <div className="home-section-head"><div><p className="section-kicker mb-4">Tools and Data</p><h2 id="tools-title" className="section-heading">Topical Map Tools and Data Sources</h2></div><p className="home-section-aside">The topical map draws on first-party data from your own accounts, crawl data and live search results. Each source answers a different question.</p></div>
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
        <div><p className="section-kicker mb-4">Who Does the Work</p><h2 id="provider-title" className="section-heading">Who Delivers the Topical Map Project</h2></div>
        <div><p className="text-muted-foreground leading-7">Rajesh Tudu delivers every topical map project. Rajesh works as an SEO Specialist at Enfity and has worked in SEO since 2024 on client sites in e-commerce, SaaS, finance, law and home services. Read more <Link to="/about/" className="project-link">about Rajesh Tudu</Link>.</p></div>
      </div>
    </section>
    <section id="expectations" className="section-padding" aria-labelledby="expect-title">
      <div className="container-custom">
        <div className="home-section-head"><div><p className="section-kicker mb-4">Expectations</p><h2 id="expect-title" className="section-heading">What to Expect From a Topical Map</h2></div><p className="home-section-aside">a Topical Map sets direction and evidence. Results depend on what is implemented afterwards and on factors outside the site.</p></div>
        <ul className="engage-grid">
          <li className="engage-card"><h3>No Ranking Guarantee</h3><p>Ranking positions are not guaranteed: a topical map plans coverage and structure, and no one can promise a ranking position, and this project does not either.</p></li>
          <li className="engage-card"><h3>Results Follow Publishing</h3><p>Search visibility grows as the planned pages are written, published and linked, usually section by section.</p></li>
          <li className="engage-card"><h3>Decisions Are Revisited</h3><p>Page decisions made without search-volume data are marked provisional and are rechecked once Search Console shows demand.</p></li>
        </ul>
      </div>
    </section>
    <section id="map-pricing" className="section-padding" aria-labelledby="pricing-title">
      <div className="container-custom">
        <div className="home-section-head"><div><p className="section-kicker mb-4">Pricing</p><h2 id="pricing-title" className="section-heading">Topical Map Pricing</h2></div><p className="home-section-aside">Topical map pricing starts at $600 per project, in US dollars. The quote depends on how many entities and services the business covers and whether content briefs are needed for every page.</p></div>
        <p className="text-muted-foreground leading-7">Topical map projects for a single service or a small site sit near the starting price. Projects for stores with large catalogs, or businesses with several service lines, cost more because each line needs its own research. Writing, publishing and monthly measurement are quoted separately as <Link to="/services/" className="project-link">ongoing SEO support</Link>.</p>
      </div>
    </section>
    <QuoteRequest />
  </PageFrame>;
}
