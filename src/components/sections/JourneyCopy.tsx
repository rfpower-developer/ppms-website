/**
 * The readable copy that scrolls over the sticky eye stage. Each [data-step] element is one
 * step of the journey (0 hero, 1 the blur, 2–7 the anatomy chapters). Order matters.
 */
import { hero, problem, chapters } from "@/content/site";
import { AppScreen, type ScreenKind } from "../AppScreen";

const panel =
  "glass rounded-[var(--radius-lg)] p-6 md:p-7 text-[var(--text)] w-full max-w-[29rem]";

export function JourneyCopy({ lab = false }: { lab?: boolean }) {
  return (
    <>
      {/* Step 0: hero */}
      <div data-step="0" className="flex min-h-[100svh] items-center px-[var(--page-gutter)] pt-24 pb-28">
        <div className="max-w-[44rem]">
          <a
            href="#doctor"
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 py-1.5 pl-1.5 pr-4 text-sm font-medium text-[#f0fdfa] backdrop-blur-md transition-colors hover:bg-white/15"
          >
            {/* Doctor photo thumbnail: public/assets/doctor-thumb.jpg */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/doctor-thumb.jpg" alt="" width={64} height={64} className="h-8 w-8 rounded-full object-cover ring-1 ring-[#2dd4bf]/60" />
            {hero.badge}
          </a>
          <p className="type-label mb-4 text-[#2dd4bf]">{hero.eyebrow}</p>
          {lab ? (
            <h1 className="type-display clarity-text max-w-[12ch] text-[#f0fdfa]">Eye lab</h1>
          ) : (
            <h1 className="type-display clarity-text max-w-[12ch] text-[#f0fdfa]">{hero.title}</h1>
          )}
          <p className="type-lead mt-6 max-w-[34rem] text-[#cfe7e2]">{hero.lead}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#demo" className="btn btn-primary">{hero.primaryCta}</a>
            <a href="#blur" className="btn btn-secondary">
              {hero.secondaryCta}
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>

      {/* Step 1: the blur (problem) */}
      <div data-step="1" id={problem.id} className="flex min-h-[80svh] items-center justify-end px-[var(--page-gutter)] py-16 max-md:items-end">
        <article className={panel}>
          <p className="type-label text-[var(--accent-text)]">{problem.kicker}</p>
          <h2 className="type-h2 mt-3">{problem.title}</h2>
          <p className="mt-4 text-[var(--text-muted)]">{problem.lead}</p>
          <ul className="mt-5 space-y-2 md:hidden" aria-label="What that looks like">
            {problem.notes.map((n) => (
              <li key={n.label} className="flex gap-3 text-sm text-[var(--text-muted)]">
                <span className="mt-2 block h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--beam)]" />
                {n.label}
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-white/15 pt-4 font-[family-name:var(--font-sora)] text-lg font-medium text-[var(--accent-text)]">{problem.transition}</p>
        </article>
      </div>

      {/* Steps 2–7: anatomy chapters */}
      {chapters.map((c, i) => (
        <div
          key={c.id}
          data-step={i + 2}
          id={c.id}
          className={`flex px-[var(--page-gutter)] py-16 max-md:items-end ${c.id === "lens" ? "min-h-[130svh] flex-col items-start justify-start pt-[18svh] max-md:items-stretch" : "min-h-[90svh] items-center"}`}
        >
          <article className={panel} aria-labelledby={`${c.id}-title`}>
            <p className="type-label text-[var(--accent-text)]">{c.kicker}</p>
            <h2 id={`${c.id}-title`} className="mt-3 font-[family-name:var(--font-sora)] text-[clamp(1.75rem,2.5vw,2.375rem)] font-semibold leading-[1.12] tracking-[-0.035em]">{c.title}</h2>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-[var(--text-muted)]">{c.lead}</p>
            <p className="mt-4 border-l border-white/25 pl-3 text-sm text-[var(--text-muted)]">{c.anatomy}</p>
            <h3 className="mt-5 text-lg font-semibold">{c.module}</h3>
            <ul className="mt-2 space-y-1.5">
              {c.points.map((p) => (
                <li key={p} className="flex gap-3 text-[0.9375rem] leading-snug">
                  <span className="mt-[0.6em] block h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--text-muted)]" />
                  {p}
                </li>
              ))}
            </ul>
            {/* The app screen appears only at the lens, where it snaps into focus; the features section shows the rest. */}
            {c.screen && c.id === "lens" && (
              <AppScreen
                kind={c.screen as ScreenKind}
                className="focus-snap mt-5 shadow-[0_20px_50px_rgba(0,0,0,.35)] ring-1 ring-white/10 max-md:hidden"
              />
            )}
          </article>
          {c.moment && (
            <p aria-hidden="true" className="moment-line pointer-events-none mt-10 max-w-[14ch] font-[family-name:var(--font-sora)] text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-[#f0fdfa]">
              {c.moment}
            </p>
          )}
          {c.moment && <p className="sr-only">{c.moment}</p>}
        </div>
      ))}
    </>
  );
}
