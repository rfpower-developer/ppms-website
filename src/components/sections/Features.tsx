"use client";

import { useEffect, useRef, useState } from "react";
import { features } from "@/content/site";
import { type ScreenKind } from "../AppScreen";
import { ScaledScreen } from "../ScaledScreen";
import { Picture } from "../Picture";

/**
 * Features as a scroll-driven sequence: the laptop stays pinned while the list scrolls past it, and the
 * feature crossing the reading line becomes active. Items are still keyboard- and click-selectable tabs.
 */
export function Features() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const item = features.items[active];
  const list = useRef<HTMLDivElement>(null);

  // Scroll-driven selection: the item whose centre is nearest the reading line wins.
  useEffect(() => {
    let raf = 0;
    const pick = () => {
      raf = 0;
      const el = list.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      // Desktop: middle of the screen. Mobile: below the pinned laptop.
      const line = innerWidth >= 1024 ? innerHeight * 0.5 : innerHeight * 0.68;
      let best = 0, dist = Infinity;
      tabs.current.forEach((t, i) => {
        if (!t) return;
        const b = t.getBoundingClientRect();
        const d = Math.abs(b.top + b.height / 2 - line);
        if (d < dist) {
          dist = d;
          best = i;
        }
      });
      setActive((cur) => (cur === best ? cur : best));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(pick);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = features.items.length;
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % n;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next >= 0) {
      e.preventDefault();
      setActive(next);
      tabs.current[next]?.focus();
    }
  };

  return (
    <section id="features" aria-labelledby="features-title" className="bg-[var(--surface)] px-[var(--page-gutter)] py-[var(--section-gap)]">
      <div className="mx-auto max-w-[var(--content-max)]">
        <div className="reveal max-w-[44rem]">
          <h2 id="features-title" className="type-h2">{features.title}</h2>
          <p className="type-lead mt-5 text-[var(--text-muted)]">{features.lead}</p>
        </div>

        <div className="mt-10 grid items-start gap-2 lg:mt-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <div ref={list} role="tablist" aria-label="PPMS features" aria-orientation="vertical" className="flex flex-col pb-[30svh] lg:pb-[24svh] lg:pt-[8svh]">
            {features.items.map((f, i) => {
              const on = i === active;
              return (
                <button
                  key={f.title}
                  ref={(n) => {
                    tabs.current[i] = n;
                  }}
                  role="tab"
                  id={`feat-tab-${i}`}
                  aria-selected={on}
                  aria-controls="feat-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={`my-[9svh] rounded-[var(--radius-md)] border px-5 py-4 text-left transition-[background-color,border-color,box-shadow,opacity] duration-[var(--dur-standard)] lg:my-[11svh] ${
                    on
                      ? "border-[var(--accent)] bg-[var(--surface-raised)] opacity-100 shadow-[var(--shadow-sm)]"
                      : "border-transparent opacity-55 hover:border-[var(--line)] hover:bg-[var(--surface-raised)]/60 hover:opacity-100"
                  }`}
                >
                  <span className={`block text-lg font-semibold ${on ? "text-[var(--accent-text)]" : ""}`}>{f.title}</span>
                  <span className="mt-0.5 block text-[0.95rem] text-[var(--text-muted)]">{f.body}</span>
                </button>
              );
            })}
          </div>

          <div
            id="feat-panel"
            role="tabpanel"
            aria-labelledby={`feat-tab-${active}`}
            className="sticky top-16 z-10 order-first -mx-[var(--page-gutter)] bg-[var(--surface)] px-[var(--page-gutter)] pb-3 pt-3 lg:order-none lg:top-[max(6rem,calc(50svh-14rem))] lg:mx-0 lg:bg-transparent lg:p-0"
          >
            {/* Photoreal laptop (ChatGPT) with the HTML screen composited into its display */}
            {/* The device photo is cropped in around its screen so the interface is large enough to read. */}
            <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-xl)] shadow-[var(--shadow-lg)]">
              <div className="absolute" style={{ width: "190%", left: "-46.1%", top: "-26.3%" }}>
              <Picture name="device" alt="" sizes="(min-width: 1024px) 110vw, 190vw" imgClassName="block h-auto w-full" />
              <div className="absolute" style={{ left: "28.59%", top: "20.51%", width: "44.02%", height: "48.25%" }}>
                <div key={active} className="screen-swap h-full w-full">
                  <ScaledScreen kind={item.screen as ScreenKind} />
                </div>
              </div>
              </div>
            </div>
            <p className="mt-3 flex items-center justify-between gap-4 text-sm text-[var(--text-muted)]">
              <span>
                <span className="font-semibold text-[var(--text)]">{item.title}</span>
                <span className="sr-only"> selected.</span>
              </span>
              <span className="tabular-nums">
                {active + 1} of {features.items.length}
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
