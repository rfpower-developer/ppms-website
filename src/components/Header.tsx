"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { nav, hero, signIn } from "@/content/site";

/** Fixed header that switches to dark text once the reader reaches the daylight sections. */
/**
 * `daylight`: pages without the dark eye journey (e.g. legal pages) start with the light header.
 * `darkHero`: id of a dark opening section; the header stays dark over it, then turns light.
 */
export function Header({ daylight = false, darkHero }: { daylight?: boolean; darkHero?: string }) {
  const [light, setLight] = useState(daylight && !darkHero);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (daylight && !darkHero) return;
    const journey = document.getElementById(darkHero ?? "journey");
    const update = () => {
      const end = journey ? journey.getBoundingClientRect().bottom : 0;
      setLight(end < 64);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [daylight, darkHero]);

  const tone = light
    ? "bg-[rgba(248,250,252,.85)] text-[var(--text)] border-[var(--line)]"
    : "bg-[rgba(6,35,31,.55)] text-[#f0fdfa] border-white/10";

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-colors duration-[var(--dur-standard)] ${tone}`} data-theme={light ? "daylight" : "optical"}>
      <div className="mx-auto flex h-16 max-w-[var(--content-max)] items-center gap-6 px-[var(--page-gutter)]">
        <Link href="/#top" className="flex items-center gap-2 font-[family-name:var(--font-sora)] text-lg font-semibold tracking-tight" aria-label="PPMS, back to top">
          {/* Hand-inked mark used as a mask so it takes the header's colour: ink teal on light, pale on dark. */}
          <span
            aria-hidden="true"
            className={`block h-9 w-9 shrink-0 transition-colors duration-[var(--dur-standard)] ${light ? "bg-[#0c3f4a]" : "bg-current"}`}
            style={{ mask: "url(/logo-mark.png) center / contain no-repeat", WebkitMask: "url(/logo-mark.png) center / contain no-repeat" }}
          />
          PPMS
        </Link>
        <nav aria-label="Main" className="ml-auto hidden items-center gap-6 whitespace-nowrap text-sm lg:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="opacity-85 underline-offset-4 hover:underline hover:opacity-100">
              {n.label}
            </Link>
          ))}
        </nav>
        <a href={signIn.href} className="ml-auto grid min-h-11 place-items-center text-sm font-semibold underline-offset-4 hover:underline lg:ml-0 whitespace-nowrap">
          {signIn.label}
        </a>
        <Link href="/#demo" className="btn btn-primary -ml-2 !min-h-9 !py-1.5 !px-3 !text-sm whitespace-nowrap lg:ml-0 md:!min-h-10 md:!px-4">
          {hero.primaryCta}
        </Link>
        <button
          type="button"
          className="-mr-2 grid h-11 w-11 place-items-center lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span aria-hidden="true" className="relative block h-3 w-5">
            <span className={`absolute left-0 top-0 h-[1.5px] w-5 bg-current transition-transform ${open ? "translate-y-[5px] rotate-45" : ""}`} />
            <span className={`absolute bottom-0 left-0 h-[1.5px] w-5 bg-current transition-transform ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-current/10 px-[var(--page-gutter)] pb-4 lg:hidden">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-3 text-base">
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
