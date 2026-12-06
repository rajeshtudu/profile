// Bar chart of the percentage changes a case study reports. It is drawn only from the
// figures in the case study's own metrics, so it never adds a number the page does not state.
type Metric = { label: string; value: string; comparison: string };

export function extractChanges(metrics: Metric[]) {
  const out: { label: string; pct: number }[] = [];
  for (const m of metrics) {
    // "Products +46% · collections +43% · blogs −24%" style breakdowns
    const parts = m.comparison.split(' · ').filter(p => /^[A-Za-z].*[+−-]\d/.test(p) && !/previously|period|month/i.test(p));
    if (parts.length > 1) {
      for (const p of parts) { const r = p.match(/^(.+?)\s*([+−-]\d+(?:\.\d+)?)%/); if (r) out.push({ label: r[1][0].toUpperCase() + r[1].slice(1) + (/clicks/i.test(m.label) ? ' clicks' : ''), pct: parseFloat(r[2].replace('−', '-')) }); }
      continue;
    }
    const r = (m.value + ' ' + m.comparison).match(/([+−-]\d+(?:\.\d+)?)%/);
    if (r) out.push({ label: m.label, pct: parseFloat(r[1].replace('−', '-')) });
  }
  return out;
}

export default function ResultsChart({ metrics, period }: { metrics: Metric[]; period: string }) {
  const rows = extractChanges(metrics);
  if (rows.length < 2) return null;
  const max = Math.max(...rows.map(r => Math.abs(r.pct)));
  const hasNeg = rows.some(r => r.pct < 0);
  const W = 720, labelW = 230, zero = hasNeg ? labelW + 90 : labelW + 10, span = W - zero - 70, rowH = 40;
  const H = rows.length * rowH + 40;
  const alt = `Bar chart of reported changes: ${rows.map(r => `${r.label} ${r.pct > 0 ? '+' : ''}${r.pct}%`).join(', ')}.`;
  return <figure className="cs-figure cs-chart">
    <div role="img" aria-label={alt}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <line x1={zero} y1={8} x2={zero} y2={H - 26} stroke="hsl(var(--border))" strokeWidth={1.5}/>
        {rows.map((r, i) => {
          const y = 14 + i * rowH, w = Math.max(3, (Math.abs(r.pct) / max) * span), bw = r.pct >= 0 ? w : Math.min(w, 80), x = r.pct >= 0 ? zero : zero - bw;
          return <g key={r.label + i}>
            <text x={labelW} y={y + 17} textAnchor="end" style={{ fontSize: 13, fontWeight: 600 }} fill="hsl(var(--foreground))">{r.label}</text>
            <rect x={x} y={y} width={bw} height={26} rx={5} fill={r.pct >= 0 ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))'}/>
            <text x={r.pct >= 0 ? x + bw + 8 : zero + 8} y={y + 17} textAnchor='start' style={{ fontSize: 13, fontWeight: 700 }} fill="hsl(var(--foreground))">{r.pct > 0 ? '+' : ''}{r.pct}%</text>
          </g>;
        })}
        <text x={zero} y={H - 8} textAnchor="middle" style={{ fontSize: 11 }} fill="hsl(var(--muted-foreground))">0%</text>
      </svg>
    </div>
    <figcaption>Reported change for {period}. Chart drawn from the figures on this page.</figcaption>
  </figure>;
}
