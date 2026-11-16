"use client";

import { useRef, useState } from "react";
import { features } from "@/content/site";
import { type ScreenKind } from "../AppScreen";
import { ScaledScreen } from "../ScaledScreen";
import { Picture } from "../Picture";

/** Feature grid as accessible tabs: choosing a feature shows its screen on the laptop. */
export function Features() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const item = features.items[active];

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

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <div role="tablist" aria-label="PPMS features" aria-orientation="vertical" className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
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
                  className={`rounded-[var(--radius-md)] border px-4 py-3 text-left transition-[background-color,border-color,box-shadow] duration-[var(--dur-fast)] ${
                    on
                      ? "border-[var(--accent)] bg-[var(--surface-raised)] shadow-[var(--shadow-sm)]"
                      : "border-transparent hover:border-[var(--line)] hover:bg-[var(--surface-raised)]/60"
                  }`}
                >
                  <span className={`block font-semibold ${on ? "text-[var(--accent-text)]" : ""}`}>{f.title}</span>
                  <span className="block text-sm text-[var(--text-muted)]">{f.body}</span>
                </button>
              );
            })}
          </div>

          <div id="feat-panel" role="tabpanel" aria-labelledby={`feat-tab-${active}`} className="lg:sticky lg:top-24">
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
            <p className="mt-4 text-sm text-[var(--text-muted)]">Interface shown with sample data.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
