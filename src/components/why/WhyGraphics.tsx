/**
 * Code-built graphics for the Why PPMS page (storyboard: design/gpt-log.md §6).
 * They are conceptual and clearly marked "Illustrative": no real counts, percentages or outcomes.
 */

const ink = "#042f2e";
const teal = "#0f766e";
const mint = "#ccfbf1";
const muted = "#64748b";
const line = "#e2e8f0";

function Frame({ label, title, children, desc }: { label: string; title: string; desc: string; children: React.ReactNode }) {
  return (
    <figure className="why-graphic my-16 rounded-[var(--radius-xl)] border border-[var(--line)] bg-[var(--surface-raised)] p-5 shadow-[var(--shadow-md)] md:-mx-16 md:p-8">
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="font-[family-name:var(--font-sora)] text-lg font-semibold tracking-tight text-[var(--heading)]">{title}</p>
        <span className="rounded-full bg-[var(--surface)] px-3 py-1 text-xs font-semibold tracking-wide text-[var(--accent-text)]">{label}</span>
      </div>
      <div role="img" aria-label={desc}>
        {children}
      </div>
    </figure>
  );
}

/** 05 · A Living Scorecard: an illustrative trajectory with milestones and a one-click export. */
export function Scorecard() {
  // Shape only: no axis values, no real outcomes.
  const pts = [
    [40, 210], [100, 200], [160, 188], [220, 192], [280, 160], [340, 150], [400, 118], [460, 110], [520, 82], [560, 70],
  ];
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join(" ");
  const milestones = [
    { x: 160, y: 188, t: "Fellowship" },
    { x: 340, y: 150, t: "First complex case series" },
    { x: 520, y: 82, t: "Conference poster" },
  ];
  return (
    <Frame
      title="A living surgical scorecard"
      label="Illustrative"
      desc="Illustrative chart: a rising career trajectory over time with milestones for a fellowship, a complex case series and a conference poster, plus an academic export button. No real data."
    >
      <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_12rem]">
        <svg viewBox="0 0 600 250" className="h-auto w-full">
          {[60, 110, 160, 210].map((y) => (
            <line key={y} x1="30" x2="580" y1={y} y2={y} stroke={line} />
          ))}
          <path d={`${d} L560,230 L40,230 Z`} fill={mint} opacity="0.5" />
          <path d={d} fill="none" stroke={teal} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="draw-path" pathLength={1} />
          {milestones.map((m) => (
            <g key={m.t}>
              <circle cx={m.x} cy={m.y} r="7" fill="#ffffff" stroke={teal} strokeWidth="3" />
              <text x={m.x} y={m.y - 16} textAnchor="middle" fontSize="12" fontWeight="600" fill={ink} className="svg-label">
                {m.t}
              </text>
            </g>
          ))}
          <text x="30" y="246" fontSize="11" fill={muted} className="svg-label">Years in practice</text>
          <text x="580" y="246" textAnchor="end" fontSize="11" fill={muted} className="svg-label">Today</text>
        </svg>
        <ol className="-mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--text-muted)] md:hidden">
          {milestones.map((m) => (
            <li key={m.t} className="flex items-center gap-1.5">
              <span aria-hidden="true" className="h-2 w-2 rounded-full border-2 border-[var(--accent-text)]" />
              {m.t}
            </li>
          ))}
        </ol>
        <ul className="grid content-start gap-2 text-sm">
          {["Surgical outcomes", "Case history", "Outcome trends", "Milestones"].map((t) => (
            <li key={t} className="flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--line)] px-3 py-2 text-[var(--text)]">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              {t}
            </li>
          ))}
          <li className="mt-1 rounded-[var(--radius-sm)] bg-[var(--accent-text)] px-3 py-2 text-center font-semibold text-white">Academic export</li>
        </ul>
      </div>
    </Frame>
  );
}

/** 06 · Financial Sovereignty: an illustrative SWOT with collection reconciliation. */
export function PracticeSwot() {
  const quads = [
    { t: "Strengths", s: "Procedures you're known for", tone: "#f0fdfa" },
    { t: "Weaknesses", s: "Collection gaps", tone: "#fff8ed" },
    { t: "Opportunities", s: "Sessions worth expanding", tone: "#f0fdfa" },
    { t: "Threats", s: "Payment delays", tone: "#fff1f3" },
  ];
  return (
    <Frame
      title="Your practice, read like a business"
      label="Illustrative"
      desc="Illustrative practice SWOT: strengths, weaknesses such as collection gaps, opportunities, and threats such as payment delays, with a collection reconciliation bar split into reconciled, pending and review. No real data."
    >
      <div className="grid grid-cols-2 gap-3">
        {quads.map((q) => (
          <div key={q.t} className="rounded-[var(--radius-md)] border border-[var(--line)] p-4" style={{ background: q.tone }}>
            <p className="font-semibold text-[var(--heading)]">{q.t}</p>
            <p className="mt-1 text-sm text-[var(--text-muted)]">{q.s}</p>
          </div>
        ))}
      </div>
      <div className="mt-5">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-[var(--heading)]">Collection reconciliation</span>
          <span className="text-[var(--text-muted)]">across all centres</span>
        </div>
        <div className="mt-2 flex h-3 overflow-hidden rounded-full bg-[var(--line)]">
          <span className="fill-bar h-full bg-[var(--accent-text)]" style={{ width: "62%" }} />
          <span className="fill-bar h-full bg-[#5eead4]" style={{ width: "24%" }} />
          <span className="fill-bar h-full bg-[#fbbf24]" style={{ width: "14%" }} />
        </div>
        <div className="mt-2 flex gap-5 text-xs text-[var(--text-muted)]">
          <span><span aria-hidden="true" className="mr-1.5 inline-block h-2 w-2 rounded-full bg-[var(--accent-text)]" />Reconciled</span>
          <span><span aria-hidden="true" className="mr-1.5 inline-block h-2 w-2 rounded-full bg-[#5eead4]" />Pending</span>
          <span><span aria-hidden="true" className="mr-1.5 inline-block h-2 w-2 rounded-full bg-[#fbbf24]" />Review</span>
        </div>
      </div>
    </Frame>
  );
}
