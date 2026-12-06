// Inline SVG diagrams for blog posts. Colours come from theme variables, so every diagram
// works in light and dark mode. A post places one with { "type": "figure", "diagram": key }.
const C = {
  line: 'hsl(var(--border))', text: 'hsl(var(--foreground))', muted: 'hsl(var(--muted-foreground))',
  card: 'hsl(var(--card))', accent: 'hsl(var(--primary))', soft: 'hsl(var(--muted))',
};
const font = { fontFamily: 'inherit', fontSize: 13 };

function Node({ x, y, w = 130, h = 40, label, strong, sub }: { x: number; y: number; w?: number; h?: number; label: string; strong?: boolean; sub?: string }) {
  return <g>
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={10} fill={strong ? C.accent : C.card} stroke={strong ? C.accent : C.line} strokeWidth={1.5}/>
    <text x={x} y={sub ? y - 3 : y + 4} textAnchor="middle" style={{ ...font, fontWeight: 600 }} fill={strong ? 'hsl(var(--primary-foreground))' : C.text}>{label}</text>
    {sub && <text x={x} y={y + 13} textAnchor="middle" style={{ ...font, fontSize: 11 }} fill={strong ? 'hsl(var(--primary-foreground))' : C.muted}>{sub}</text>}
  </g>;
}
const Edge = ({ x1, y1, x2, y2, label, dashed }: { x1: number; y1: number; x2: number; y2: number; label?: string; dashed?: boolean }) => <g>
  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.muted} strokeWidth={1.4} strokeDasharray={dashed ? '4 4' : undefined} markerEnd="url(#arrow)"/>
  {label && <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 5} textAnchor="middle" style={{ ...font, fontSize: 11 }} fill={C.muted}>{label}</text>}
</g>;
const Defs = () => <defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill={C.muted}/></marker></defs>;
const Label = ({ x, y, t, anchor = 'middle' }: { x: number; y: number; t: string; anchor?: 'start' | 'middle' | 'end' }) => <text x={x} y={y} textAnchor={anchor} style={{ ...font, fontSize: 12, fontWeight: 700, letterSpacing: '.06em' }} fill={C.accent}>{t}</text>;

// Keyword SEO vs semantic SEO
function KeywordVsSemantic() {
  return <svg viewBox="0 0 720 300">
    <Defs/>
    <Label x={170} y={24} t="KEYWORD SEO"/>
    <Label x={530} y={24} t="SEMANTIC SEO"/>
    <line x1={360} y1={10} x2={360} y2={290} stroke={C.line}/>
    {['seo audit', 'seo audit cost', 'seo audit checklist'].map((k, i) => <g key={k}><Node x={90} y={80 + i * 80} w={140} label={`"${k}"`}/><Edge x1={160} y1={80 + i * 80} x2={215} y2={80 + i * 80}/><Node x={275} y={80 + i * 80} w={110} label="Page" sub="one keyword"/></g>)}
    <Node x={530} y={150} w={120} h={46} label="SEO audit" sub="entity" strong/>
    {[['Cost', 430, 70], ['Checklist', 630, 70], ['Process', 430, 235], ['Tools', 630, 235]].map(([l, x, y]) => <g key={l as string}><Edge x1={530} y1={150} x2={(x as number) + ((x as number) < 530 ? 40 : -40)} y2={(y as number) + ((y as number) < 150 ? 15 : -15)}/><Node x={x as number} y={y as number} w={110} label={l as string} sub="attribute"/></g>)}
  </svg>;
}

// Core and outer sections around a central entity
function CoreOuter() {
  const outer = [['Guides', 110, 70], ['Definitions', 610, 70], ['Comparisons', 110, 250], ['Problems', 610, 250]] as const;
  const core = [['Service A', 260, 160], ['Service B', 460, 160]] as const;
  return <svg viewBox="0 0 720 320">
    <Defs/>
    <ellipse cx={360} cy={160} rx={340} ry={150} fill="none" stroke={C.line} strokeDasharray="5 5"/>
    <ellipse cx={360} cy={160} rx={190} ry={80} fill={C.soft} stroke={C.line}/>
    <Label x={360} y={30} t="OUTER SECTION: AUTHORITY"/>
    <Label x={360} y={98} t="CORE SECTION: WHAT YOU SELL"/>
    <Node x={360} y={160} w={110} h={44} label="Central entity" strong/>
    {core.map(([l, x, y]) => <g key={l}><Edge x1={x} y1={y} x2={x < 360 ? 302 : 418} y2={160} dashed/><Node x={x} y={y + 0} w={100} label={l}/></g>)}
    {outer.map(([l, x, y]) => <g key={l}><Edge x1={x + (x < 360 ? 60 : -60)} y1={y} x2={x < 360 ? 215 : 505} y2={y < 160 ? 150 : 172} label="links to"/><Node x={x} y={y} w={120} label={l}/></g>)}
  </svg>;
}

// Five steps of building a topical map
function MapSteps() {
  const s = ['Central entity', 'Query network', 'Core + outer', 'Briefs + publish', 'Measure + expand'];
  return <svg viewBox="0 0 720 160">
    <Defs/>
    {s.map((t, i) => <g key={t}>
      <Node x={72 + i * 144} y={80} w={124} h={52} label={t} sub={`Step ${i + 1}`} strong={i === 0}/>
      {i < s.length - 1 && <Edge x1={134 + i * 144} y1={80} x2={154 + i * 144} y2={80}/>}
    </g>)}
    <path d="M648 110 C 648 150, 72 150, 72 110" fill="none" stroke={C.muted} strokeDasharray="4 4" markerEnd="url(#arrow)"/>
    <text x={360} y={152} textAnchor="middle" style={{ ...font, fontSize: 11 }} fill={C.muted}>results feed the next round of the map</text>
  </svg>;
}

// A brand entity and the sources that confirm it
function EntityGraph() {
  const around = [['Website', 'About page + schema', 140, 60], ['LinkedIn', 'sameAs', 580, 60], ['Wikidata', 'sameAs', 140, 250], ['Business profiles', 'same name, same facts', 580, 250], ['Mentions', 'other sites', 360, 285]] as const;
  return <svg viewBox="0 0 720 320">
    <Defs/>
    <Node x={360} y={150} w={150} h={52} label="Brand entity" sub="one name, one @id" strong/>
    {around.map(([l, sub, x, y]) => <g key={l}><Edge x1={x + (x < 360 ? 80 : x > 360 ? -80 : 0)} y1={y + (y < 150 ? 20 : -20)} x2={x < 360 ? 290 : x > 360 ? 430 : 360} y2={y < 150 ? 135 : 176}/><Node x={x} y={y} w={160} h={46} label={l} sub={sub}/></g>)}
  </svg>;
}

// Six shifts in Google Search
function SearchShifts() {
  const s = ['AI Overviews and AI Mode', 'Spam policies cover AI answers', 'Original, expert content', 'Structured data shrinking', 'Search Console AI reporting', "Google's own local units"];
  return <svg viewBox="0 0 720 230">
    <Defs/>
    <Node x={360} y={30} w={220} h={40} label="Where Google Search is heading" strong/>
    {s.map((t, i) => { const x = 125 + (i % 3) * 235, y = 115 + Math.floor(i / 3) * 75; return <g key={t}><Edge x1={360} y1={50} x2={x} y2={y - 22}/><Node x={x} y={y} w={215} h={44} label={t} sub={`Shift ${i + 1}`}/></g>; })}
  </svg>;
}

const Note = ({ x, y, t, anchor = 'middle' }: { x: number; y: number; t: string; anchor?: 'start' | 'middle' | 'end' }) => <text x={x} y={y} textAnchor={anchor} style={{ ...font, fontSize: 11 }} fill={C.muted}>{t}</text>;

// Entity, attribute and relationship
function TripleDiagram() {
  return <svg viewBox="0 0 720 260">
    <Defs/>
    <Label x={360} y={28} t="ENTITY · RELATIONSHIP · ENTITY"/>
    <Node x={150} y={110} w={160} h={50} label="Bakery" sub="entity" strong/>
    <Node x={570} y={110} w={160} h={50} label="Wedding cake" sub="entity" strong/>
    <Edge x1={230} y1={110} x2={488} y2={110} label="offers (relationship)"/>
    <Edge x1={150} y1={135} x2={150} y2={198}/>
    <Edge x1={570} y1={135} x2={570} y2={198}/>
    <Note x={160} y={172} t="located in" anchor="start"/>
    <Note x={580} y={172} t="has" anchor="start"/>
    <Node x={150} y={220} w={170} h={40} label="Kathmandu" sub="place entity"/>
    <Node x={570} y={220} w={190} h={40} label="Price, size, lead time" sub="attributes"/>
  </svg>;
}

// Six core elements
function SixElements() {
  const e = ['Entities', 'Topical map', 'Query network', 'Contextual links', 'Structured data', 'Direct answers'];
  return <svg viewBox="0 0 720 300">
    <Node x={360} y={150} w={150} h={50} label="Semantic SEO" sub="one site, one subject" strong/>
    {e.map((t, i) => {
      const a = -Math.PI / 2 + i * Math.PI / 3, x = 360 + Math.cos(a) * 260, y = 150 + Math.sin(a) * 110;
      return <g key={t}>
        <line x1={360 + Math.cos(a) * 80} y1={150 + Math.sin(a) * 28} x2={x - Math.cos(a) * 72} y2={y - Math.sin(a) * 22} stroke={C.line} strokeWidth={1.4}/>
        <Node x={x} y={y} w={140} h={40} label={t} sub={`Element ${i + 1}`}/>
      </g>;
    })}
  </svg>;
}

// Four proxies for topical authority
function FourProxies() {
  const p = [['Cluster rankings', 'topic searches on page one'], ['Branded topic searches', 'brand + topic in GSC'], ['AI mentions', 'AI answers naming the site'], ['Topical focus', 'pages on one subject']];
  return <svg viewBox="0 0 720 200">
    <Defs/>
    <Node x={360} y={32} w={250} h={40} label="Topical authority: no single score" strong/>
    {p.map(([t, d], i) => { const x = 95 + i * 177; return <g key={t}><Edge x1={360} y1={52} x2={x} y2={116}/><Node x={x} y={145} w={165} h={52} label={t} sub={d}/></g>; })}
  </svg>;
}

// Consolidating overlapping pages
function Consolidate() {
  return <svg viewBox="0 0 720 220">
    <Defs/>
    <Label x={160} y={28} t="BEFORE"/><Label x={560} y={28} t="AFTER"/>
    <Node x={160} y={80} w={200} h={44} label="Cake prices" sub="stalled page"/>
    <Node x={160} y={160} w={200} h={44} label="Cake cost guide" sub="same question"/>
    <Edge x1={262} y1={80} x2={455} y2={112} label="merge content"/>
    <Edge x1={262} y1={160} x2={455} y2={128} label="301 redirect" dashed/>
    <Node x={560} y={120} w={200} h={52} label="One cake prices page" sub="answers the question once" strong/>
  </svg>;
}

// Three tests for each attribute
function ThreeTests() {
  const t = [['Prominence', 'central to the entity?'], ['Popularity', 'do people search it?'], ['Relevance', 'matters to the business?']];
  return <svg viewBox="0 0 720 170">
    <Defs/>
    <Node x={65} y={80} w={110} h={50} label="Attribute" sub="candidate"/>
    {t.map(([a, b], i) => <g key={a}><Edge x1={122 + i * 160} y1={80} x2={160 + i * 160} y2={80}/><Node x={230 + i * 160} y={80} w={138} h={56} label={a} sub={b}/></g>)}
    <Edge x1={600} y1={80} x2={632} y2={80}/>
    <Node x={675} y={80} w={76} h={50} label="Keep" strong/>
    <Note x={360} y={150} t="an attribute that fails a test becomes a section or is left out"/>
  </svg>;
}

// Sample bakery topical map
function BakeryMap() {
  const core = ['Wedding Cakes', 'Birthday Cakes', 'Eggless Cakes', 'Cake Delivery', 'Cake Prices'];
  const outer: [string, number, number][] = [['Wedding Cake Size', 110, 110], ['Buttercream vs Fondant', 300, 110], ['Cake Flavours', 490, 235]];
  return <svg viewBox="0 0 720 330">
    <Defs/>
    <Node x={360} y={35} w={240} h={44} label="Custom Cakes in Kathmandu" sub="core hub" strong/>
    <Label x={16} y={100} t="CORE" anchor="start"/><Label x={16} y={250} t="OUTER" anchor="start"/>
    {core.map((c, i) => { const x = 110 + i * 125; return <g key={c}><Edge x1={360} y1={57} x2={x} y2={108}/><Node x={x} y={130} w={115} h={40} label={c}/></g>; })}
    {outer.map(([o, x, tx]) => <g key={o}><Edge x1={x} y1={255} x2={tx} y2={152} dashed/><Node x={x} y={275} w={175} h={40} label={o}/></g>)}
    <Node x={640} y={275} w={130} h={40} label="Cake Freshness"/>
    <Edge x1={640} y1={255} x2={470} y2={57} dashed/>
    <Note x={360} y={318} t="dashed lines: outer guides link to the core page they support"/>
  </svg>;
}

// Keyword vs entity
function KeywordEntity() {
  return <svg viewBox="0 0 720 230">
    <Defs/>
    <Label x={175} y={26} t="KEYWORD: MANY MEANINGS"/>
    <Label x={540} y={26} t="ENTITY: ONE MEANING"/>
    <Node x={175} y={75} w={120} h={40} label="“Apple”" strong/>
    {['the fruit', 'the company', 'a record label'].map((m, i) => <g key={m}><Edge x1={175} y1={95} x2={65 + i * 110} y2={160}/><Node x={65 + i * 110} y={180} w={100} h={36} label={m}/></g>)}
    <line x1={355} y1={20} x2={355} y2={215} stroke={C.line}/>
    <Node x={540} y={110} w={240} h={56} label="Apple Inc." sub="company · makes the iPhone" strong/>
    <Note x={540} y={175} t="identity, attributes and relationships"/>
    <Note x={540} y={190} t="remove the ambiguity"/>
  </svg>;
}

// Four checks for entity recognition
function EntityChecks() {
  const c = [['Knowledge Panel', 'search the brand name'], ['Knowledge Graph API', 'query the brand'], ['Natural Language API', 'test the About page'], ['AI assistants', 'compare their answers']];
  return <svg viewBox="0 0 720 150">
    <Defs/>
    {c.map(([a, b], i) => <g key={a}><Node x={95 + i * 177} y={70} w={160} h={56} label={a} sub={b} strong={i === 0}/>{i < 3 && <Edge x1={175 + i * 177} y1={70} x2={195 + i * 177} y2={70}/>}</g>)}
    <Note x={360} y={130} t="checks 1 to 4, from Google's own surfaces to AI answers"/>
  </svg>;
}

// Updates from mid-2025 to late 2026
function UpdateTimeline() {
  const u: [string, string, boolean][] = [['Jun 2025', 'Core', true], ['Aug 2025', 'Spam', false], ['Dec 2025', 'Core', true], ['Mar 2026', 'Spam', false], ['Mar 2026', 'Core', true], ['May 2026', 'Core', true], ['Jun 2026', 'Spam', false], ['Aug 2026', 'Spam', false], ['Sep 2026', 'Spam', false], ['10 Nov 2026', 'Core', true], ['24 Nov 2026', 'Core', true]];
  return <svg viewBox="0 0 720 180">
    <line x1={20} y1={85} x2={700} y2={85} stroke={C.line} strokeWidth={2}/>
    {u.map(([d, t, core], i) => { const x = 40 + i * 64; return <g key={i}>
      <circle cx={x} cy={85} r={core ? 9 : 6} fill={core ? C.accent : C.card} stroke={core ? C.accent : C.muted} strokeWidth={1.5}/>
      <text x={x} y={i % 2 ? 122 : 58} textAnchor="middle" style={{ ...font, fontSize: 11, fontWeight: 600 }} fill={C.text}>{t}</text>
      <text x={x} y={i % 2 ? 137 : 43} textAnchor="middle" style={{ ...font, fontSize: 10 }} fill={C.muted}>{d}</text>
    </g>; })}
    <Note x={700} y={170} t="filled: core update · outlined: spam update" anchor="end"/>
  </svg>;
}

// Five claims to stop repeating
function StopClaims() {
  const c = [['AEO/GEO is separate', 'it is still SEO'], ['You need llms.txt', 'Google ignores it'], ['Special AI schema', 'none is needed'], ['FAQ rich result', 'deprecated 2026'], ['Variation pages', 'scaled content risk']];
  return <svg viewBox="0 0 720 160">
    {c.map(([a, b], i) => { const x = 74 + i * 143; return <g key={a}>
      <rect x={x - 66} y={20} width={132} height={115} rx={10} fill={C.card} stroke={C.line}/>
      <text x={x} y={48} textAnchor="middle" style={{ ...font, fontSize: 11, fontWeight: 700 }} fill={C.muted} textDecoration="line-through">{a}</text>
      <line x1={x - 46} y1={66} x2={x + 46} y2={66} stroke={C.line}/>
      <text x={x} y={94} textAnchor="middle" style={{ ...font, fontSize: 12, fontWeight: 600 }} fill={C.accent}>{b}</text>
      <text x={x} y={118} textAnchor="middle" style={{ ...font, fontSize: 10 }} fill={C.muted}>{`Claim ${i + 1}`}</text>
    </g>; })}
  </svg>;
}

// SEO audit price tiers
function AuditPriceLadder() {
  const t: [string, string, string][] = [['Free scan', '$0–$150', 'automated report'], ['Lite audit', '$500–$2,500', 'manual, small site'], ['Strategic audit', '$2,500–$7,500', 'technical, content, links'], ['Enterprise', '$10,000–$20,000+', 'large or multi-site']];
  return <svg viewBox="0 0 720 250">
    <line x1={30} y1={235} x2={700} y2={235} stroke={C.line} strokeWidth={2}/>
    {t.map(([a, p, d], i) => { const h = 40 + i * 40, x = 30 + i * 170, B = 235; return <g key={a}>
      <rect x={x} y={B - h} width={150} height={h} rx={8} fill={i === 3 ? C.accent : C.soft} stroke={C.line}/>
      <text x={x + 75} y={B - h - 30} textAnchor="middle" style={{ ...font, fontWeight: 700 }} fill={C.text}>{a}</text>
      <text x={x + 75} y={B - h - 13} textAnchor="middle" style={{ ...font, fontSize: 12, fontWeight: 600 }} fill={C.accent}>{p}</text>
      <text x={x + 75} y={B - h / 2 + 4} textAnchor="middle" style={{ ...font, fontSize: 11 }} fill={i === 3 ? 'hsl(var(--primary-foreground))' : C.muted}>{d}</text>
    </g>; })}
  </svg>;
}

// Five factors behind an audit quote
function AuditCostFactors() {
  const f: [string, number][] = [['Site size', 100], ['Audit scope', 80], ['Provider experience', 65], ['Competition', 50], ['Turnaround', 40]];
  return <svg viewBox="0 0 720 230">
    {f.map(([l, w], i) => { const y = 25 + i * 40; return <g key={l}>
      <text x={190} y={y + 18} textAnchor="end" style={{ ...font, fontWeight: 600 }} fill={C.text}>{l}</text>
      <rect x={205} y={y} width={w * 4.6} height={26} rx={6} fill={i === 0 ? C.accent : C.soft} stroke={C.line}/>
    </g>; })}
    <text x={205} y={222} style={{ ...font, fontSize: 11 }} fill={C.muted}>bar length shows relative weight, not a measured value</text>
  </svg>;
}

// Freelance SEO vs agency
function FreelanceAgencyCompare() {
  const left = ['Direct contact', 'Depth in a few areas', 'Lower overhead', 'One person\'s capacity'];
  const right = ['Account manager layer', 'Breadth across specialists', 'Higher cost', 'Team continuity'];
  return <svg viewBox="0 0 720 270">
    <Node x={180} y={35} w={200} h={44} label="Freelance SEO" sub="one specialist" strong/>
    <Node x={540} y={35} w={200} h={44} label="SEO agency" sub="a team" strong/>
    <line x1={360} y1={10} x2={360} y2={260} stroke={C.line}/>
    {left.map((t, i) => <Node key={t} x={180} y={100 + i * 45} w={220} h={36} label={t}/>)}
    {right.map((t, i) => <Node key={t} x={540} y={100 + i * 45} w={220} h={36} label={t}/>)}
  </svg>;
}

// Decision path
function FreelanceAgencyDecision() {
  return <svg viewBox="0 0 720 320">
    <Defs/>
    <Node x={200} y={35} w={250} h={44} label="Large or complex site?" sub="hundreds of pages, many markets"/>
    <Edge x1={325} y1={35} x2={520} y2={35} label="yes"/>
    <Node x={600} y={35} w={150} h={44} label="SEO agency" strong/>
    <Edge x1={200} y1={57} x2={200} y2={118} label="no"/>
    <Node x={200} y={140} w={250} h={44} label="Can your team implement?" sub="developers and writers"/>
    <Edge x1={325} y1={140} x2={520} y2={140} label="yes"/>
    <Node x={600} y={140} w={150} h={44} label="Freelance SEO" strong/>
    <Edge x1={200} y1={162} x2={200} y2={223} label="no"/>
    <Node x={200} y={245} w={250} h={44} label="Is one contact an acceptable risk?"/>
    <Edge x1={325} y1={238} x2={500} y2={215} label="yes"/>
    <Node x={600} y={210} w={200} h={44} label="Freelancer + contractors" strong/>
    <Edge x1={325} y1={255} x2={520} y2={280} label="no"/>
    <Node x={600} y={285} w={150} h={44} label="SEO agency" strong/>
  </svg>;
}

// Six hiring steps
function HireSteps() {
  const s = ['Set the goal', 'Choose the model', 'Check real results', 'Ask the questions', 'Paid trial', 'Grant access'];
  return <svg viewBox="0 0 720 150">
    <Defs/>
    {s.map((t, i) => <g key={t}><Node x={62 + i * 119} y={70} w={104} h={52} label={t} sub={`Step ${i + 1}`} strong={i === 0}/>{i < s.length - 1 && <Edge x1={114 + i * 119} y1={70} x2={129 + i * 119} y2={70}/>}</g>)}
    <Note x={360} y={130} t="each step narrows the shortlist before any long contract"/>
  </svg>;
}

// Red flags and green flags
function HireFlags() {
  const red = ['Guaranteed rankings', 'Secret methods', 'Cheap bulk links', 'No case studies', 'Accounts in their name', 'Full payment upfront'];
  const green = ['A named scope', 'Evidence for each claim', 'Follows Search Essentials', 'Your accounts, your data', 'A short paid trial'];
  return <svg viewBox="0 0 720 300">
    <Label x={180} y={24} t="RED FLAGS"/><Label x={540} y={24} t="GREEN FLAGS"/>
    <line x1={360} y1={10} x2={360} y2={290} stroke={C.line}/>
    {red.map((t, i) => <g key={t}><rect x={70} y={42 + i * 41} width={220} height={32} rx={8} fill={C.card} stroke={C.line}/><text x={180} y={63 + i * 41} textAnchor="middle" style={{ ...font, fontWeight: 600 }} fill={C.text}>✕ {t}</text></g>)}
    {green.map((t, i) => <g key={t}><rect x={430} y={42 + i * 41} width={220} height={32} rx={8} fill={C.soft} stroke={C.line}/><text x={540} y={63 + i * 41} textAnchor="middle" style={{ ...font, fontWeight: 600 }} fill={C.accent}>✓ {t}</text></g>)}
  </svg>;
}

export const diagrams: Record<string, () => JSX.Element> = {
  'hire-steps': HireSteps, 'hire-flags': HireFlags,
  'freelance-agency-compare': FreelanceAgencyCompare, 'freelance-agency-decision': FreelanceAgencyDecision,
  'audit-price-ladder': AuditPriceLadder, 'audit-cost-factors': AuditCostFactors,
  triple: TripleDiagram, 'six-elements': SixElements, 'four-proxies': FourProxies, consolidate: Consolidate,
  'three-tests': ThreeTests, 'bakery-map': BakeryMap, 'keyword-entity': KeywordEntity, 'entity-checks': EntityChecks,
  'update-timeline': UpdateTimeline, 'stop-claims': StopClaims,
  'keyword-vs-semantic': KeywordVsSemantic,
  'core-outer': CoreOuter,
  'map-steps': MapSteps,
  'entity-graph': EntityGraph,
  'search-shifts': SearchShifts,
};
