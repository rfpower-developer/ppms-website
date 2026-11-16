"use client";

/**
 * The eye journey: a sticky photoreal stage driven by scroll.
 *
 * One continuous value `s` (0 → 8) describes where the reader is:
 *   0 hero · 1 the blur · 2 cornea · 3 iris · 4 lens · 5 vitreous · 6 retina · 7 optic nerve · 8 exit
 * `visionClarity` (0 → 1) is derived from `s`, written to `--clarity` on <html>, and drives the blur,
 * saturation and contrast of the "world" imagery. It reaches 1 when the lens accommodates.
 *
 * The chapter copy is ordinary flowing HTML (accessible, readable, keyboard-friendly);
 * only the background stage is animated. With prefers-reduced-motion the stage is not
 * scrubbed: it shows a static, sharp, fully-lit eye and fades between chapters.
 */
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ANTERIOR, SECTION, anteriorBeam, sectionBeam, beamPath, camAt, ramp, band, lerp, clamp01, type SceneDef } from "./scenes";
import { STEP_STRUCTURES, NERVE_PATHS } from "./anatomy";
import { eyeLabels, problem, microcopy } from "@/content/site";
import { Picture } from "../Picture";

gsap.registerPlugin(ScrollTrigger);

export const STEP_COUNT = 8;

/** Clarity curve: blurred hero, still soft through cornea and iris, snaps sharp at accommodation. */
export function clarityAt(s: number) {
  if (s < 4.15) return lerp(0, 0.55, clamp01(s / 4.15));
  return lerp(0.55, 1, ramp(s, 4.15, 4.45));
}
const accommodationAt = (s: number) => ramp(s, 4.12, 4.45);

type SceneRefs = {
  wrap: HTMLDivElement | null;
  layer: HTMLDivElement | null;
  beam: SVGPathElement | null;
  core: SVGPathElement | null;
  hole: SVGCircleElement | null;
  glow: SVGCircleElement | null;
  lensCopy: HTMLDivElement | null;
};

export function Journey({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const heroLayer = useRef<HTMLDivElement>(null);
  const clinicLayer = useRef<HTMLDivElement>(null);
  const chamber = useRef<HTMLDivElement>(null);
  const porthole = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);
  const labelName = useRef<HTMLSpanElement>(null);
  const labelLine = useRef<HTMLSpanElement>(null);
  const notes = useRef<(HTMLDivElement | null)[]>([]);
  const progressBar = useRef<HTMLDivElement>(null);
  // Scene images beyond the hero load only after the first scroll or an idle moment,
  // so the first paint isn't competing with six large image decodes.
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (armed) return;
    const arm = () => setArmed(true);
    window.addEventListener("scroll", arm, { once: true, passive: true });
    window.addEventListener("pointerdown", arm, { once: true });
    window.addEventListener("keydown", arm, { once: true });
    const t = window.setTimeout(arm, 3500);
    return () => {
      window.removeEventListener("scroll", arm);
      window.removeEventListener("pointerdown", arm);
      window.removeEventListener("keydown", arm);
      window.clearTimeout(t);
    };
  }, [armed]);

  // Once armed, decode the hidden scene images so a scene never paints blank the first time it fades in.
  useEffect(() => {
    if (!armed) return;
    const t = window.setTimeout(() => stage.current?.querySelectorAll("img").forEach((i) => i.decode?.().catch(() => {})), 200);
    return () => window.clearTimeout(t);
  }, [armed]);
  const daylight = useRef<HTMLDivElement>(null);
  const chapterNav = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = root.current!;
    const st = stage.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const docEl = document.documentElement;
    let W = st.clientWidth, H = st.clientHeight;
    let mobile = W < 768;
    let sShown = 0;
    let lastClarity = -1;
    let lastLabel = "";
    let inView = true;

    const steps = Array.from(el.querySelectorAll<HTMLElement>("[data-step]"));
    const q = <T extends Element>(scene: string, part: string) => st.querySelector<T>(`[data-scene="${scene}"] [data-part="${part}"]`);
    const sceneRefs = (key: string): SceneRefs => ({
      wrap: st.querySelector<HTMLDivElement>(`[data-scene="${key}"]`),
      layer: q<HTMLDivElement>(key, "layer"),
      beam: q<SVGPathElement>(key, "beam"),
      core: q<SVGPathElement>(key, "core"),
      hole: q<SVGCircleElement>(key, "hole"),
      glow: q<SVGCircleElement>(key, "glow"),
      lensCopy: q<HTMLDivElement>(key, "lens"),
    });
    const scenes = { anterior: sceneRefs("anterior"), section: sceneRefs("section") };


    // Size each scene layer so that zoom 1 covers the stage.
    const sizeScene = (def: SceneDef, refs: SceneRefs) => {
      if (!refs.layer) return;
      const s0 = Math.max(W / def.w, H / def.h);
      refs.layer.style.width = `${def.w * s0}px`;
      refs.layer.style.height = `${def.h * s0}px`;
    };
    const resize = () => {
      W = st.clientWidth;
      H = st.clientHeight;
      mobile = W < 768;
      sizeScene(ANTERIOR, scenes.anterior);
      sizeScene(SECTION, scenes.section);
    };
    resize();

    /** Continuous progress through the steps. */
    const measure = () => {
      const vh = window.innerHeight;
      let s = 0;
      for (let i = 0; i < steps.length; i++) {
        const r = steps[i].getBoundingClientRect();
        // A step "starts" when its top reaches 60% of the viewport, ends when its bottom does.
        const t = (vh * 0.6 - r.top) / r.height;
        if (t >= 0) s = i + Math.min(1, t);
      }
      return Math.min(STEP_COUNT, s);
    };

    // Where on screen the focused structure should sit (the copy column takes the left on desktop).
    const target = () => (mobile ? { tx: W * 0.5, ty: H * 0.3 } : { tx: W * 0.64, ty: H * 0.5 });

    const placeScene = (def: SceneDef, refs: SceneRefs, s: number) => {
      if (!refs.layer) return { left: 0, top: 0, scale: 1 };
      const s0 = Math.max(W / def.w, H / def.h);
      const cam = reduce ? { fx: 0.5, fy: 0.5, zoom: mobile ? 0.9 : 0.85 } : camAt(def.cams, s);
      const zoom = mobile ? Math.max(0.7, cam.zoom * 0.9) : cam.zoom;
      const { tx, ty } = reduce ? { tx: W / 2, ty: H / 2 } : target();
      const dw = def.w * s0 * zoom, dh = def.h * s0 * zoom;
      const left = tx - cam.fx * dw, top = ty - cam.fy * dh;
      refs.layer.style.transform = `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, 0) scale(${zoom.toFixed(4)})`;
      return { left, top, scale: s0 * zoom };
    };

    const render = (s: number) => {
      // ---- Global clarity ----
      const clarity = reduce ? 1 : clarityAt(s);
      if (Math.abs(clarity - lastClarity) > 0.004) {
        docEl.style.setProperty("--clarity", clarity.toFixed(3));
        lastClarity = clarity;
      }
      const blurPx = Math.round((1 - clarity) * 24 * 2) / 2; // quantised to 0.5px

      // ---- Scene opacities ----
      const heroO = reduce ? (s < 0.6 ? 1 : 0) : 1 - ramp(s, 0.7, 1.15);
      const clinicO = reduce ? (s >= 0.6 && s < 1.6 ? 1 : 0) : Math.min(ramp(s, 0.7, 1.15), 1 - ramp(s, 1.7, 2.1));
      const chamberO = reduce ? (s >= 1.6 ? 1 : 0) : ramp(s, 1.7, 2.1);
      const antO = reduce ? 0 : 1 - ramp(s, 4.55, 4.95);

      if (heroLayer.current) {
        heroLayer.current.style.opacity = String(heroO);
        if (heroO > 0) {
          const img = heroLayer.current.querySelector("img");
          if (img) {
            img.style.transform = reduce ? "none" : `scale(${(1.02 + 0.04 * clamp01(s)).toFixed(4)})`;
            img.style.filter = reduce ? "none" : `blur(${blurPx}px) saturate(${lerp(0.55, 1, clarity).toFixed(2)}) contrast(${lerp(0.85, 1, clarity).toFixed(2)})`;
          }
        }
      }
      if (clinicLayer.current) {
        clinicLayer.current.style.opacity = String(clinicO);
        if (clinicO > 0) {
          const img = clinicLayer.current.querySelector("img");
          if (img) {
            const pan = reduce ? 0 : ramp(s, 0.8, 2) * -3;
            img.style.transform = reduce ? "" : `translate3d(${pan.toFixed(2)}%,0,0) scale(1.06)`;
            img.style.filter = reduce ? "" : `blur(${Math.max(8, blurPx)}px) saturate(0.6) contrast(0.88)`;
          }
          notes.current.forEach((n, i) => {
            if (!n) return;
            const o = reduce ? 1 : band(s, 1.1 + i * 0.12, 1.25 + i * 0.12, 1.75, 1.95);
            n.style.opacity = o.toFixed(3);
            n.style.transform = `translate3d(0, ${((1 - o) * 8).toFixed(1)}px, 0)`;
          });
        }
      }
      if (chamber.current) chamber.current.style.opacity = String(chamberO);

      // ---- Eye scenes ----
      const a = scenes.anterior, b = scenes.section;
      const showAnterior = !reduce && antO > 0.001;
      if (a.wrap) a.wrap.style.opacity = String(antO);
      if (b.wrap) b.wrap.style.opacity = String(reduce ? 1 : 1 - antO);

      const acc = reduce ? 1 : accommodationAt(s);
      let activeKey = "";
      let activeScene: SceneDef = SECTION;
      let activePlace = { left: 0, top: 0, scale: 1 };
      let hl = 0;

      const step = Math.floor(Math.min(s, 7.999));
      const structs = STEP_STRUCTURES[step] || [];
      // Highlight intensity: rises into a chapter, holds, fades as it ends.
      const local = s - step;
      hl = reduce ? (structs.length ? 1 : 0) : structs.length ? Math.min(ramp(local, 0.05, 0.3), 1 - ramp(local, 0.8, 1)) : 0;
      activeKey = structs[0] || "";

      if (showAnterior && a.layer) {
        const p = placeScene(ANTERIOR, a, s);
        const pupil = band(s, 2.85, 3.2, 3.8, 4.1);
        const head = lerp(-0.06, 0.29, ramp(s, 1.9, 2.4)) + 0.25 * ramp(s, 2.6, 3.3) + 0.25 * ramp(s, 3.5, 4.1) + 0.32 * ramp(s, 4.1, 4.5);
        const st = anteriorBeam(acc, pupil);
        a.beam?.setAttribute("d", beamPath(st, ANTERIOR.axis, ANTERIOR.w, ANTERIOR.h, head));
        a.core?.setAttribute("d", beamPath(st.map((q) => ({ x: q.x, h: q.h * 0.18 })), ANTERIOR.axis, ANTERIOR.w, ANTERIOR.h, head));
        if (a.lensCopy) {
          const L = ANTERIOR.lens;
          a.lensCopy.style.transform = `scale(${(1 + 0.1 * acc).toFixed(4)}, ${(1 - 0.025 * acc).toFixed(4)})`;
          a.lensCopy.style.transformOrigin = `${(L.x * 100).toFixed(2)}% ${(L.y * 100).toFixed(2)}%`;
          a.lensCopy.style.filter = `brightness(${(1 + 0.25 * band(s, 4.2, 4.4, 4.5, 4.8)).toFixed(3)})`;
        }
        if (s < 4.6 && activeKey && ANTERIOR.structures[activeKey]) {
          activeScene = ANTERIOR;
          activePlace = p;
          spot(a, ANTERIOR, activeKey, hl);
        } else spot(a, ANTERIOR, "", 0);
      }
      if (b.layer) {
        const p = placeScene(SECTION, b, s);
        const head = reduce ? SECTION.structures.macula.x : lerp(0.36, SECTION.structures.macula.x, ramp(s, 4.6, 5.9));
        const focus = reduce ? 1 : acc;
        const st = sectionBeam(focus);
        b.beam?.setAttribute("d", beamPath(st, SECTION.axis, SECTION.w, SECTION.h, s < 4.4 && !reduce ? -1 : head));
        b.core?.setAttribute("d", beamPath(st.map((q) => ({ x: q.x, h: q.h * 0.2 })), SECTION.axis, SECTION.w, SECTION.h, s < 4.4 && !reduce ? -1 : head));
        if (!(showAnterior && s < 4.6)) {
          activeScene = SECTION;
          activePlace = p;
          spot(b, SECTION, activeKey, hl);
        } else spot(b, SECTION, "", 0);
        // Neural signal along the optic nerve (a signal, not light).
        const sig = stage.current?.querySelector<SVGGElement>("[data-signal]");
        if (sig) sig.style.opacity = (reduce ? (step === 7 ? 0.7 : 0) : 0.7 * band(s, 6.55, 6.85, 7.7, 7.95)).toFixed(3);
      }

      // ---- "What the eye sees" porthole ----
      if (porthole.current) {
        const o = reduce ? 0 : band(s, 2.05, 2.35, 5.0, 5.3);
        porthole.current.style.opacity = o.toFixed(3);
        porthole.current.style.visibility = o > 0.01 ? "visible" : "hidden";
        if (o > 0) {
          const img = porthole.current.querySelector("img") as HTMLElement | null;
          if (img) img.style.filter = `blur(${(blurPx / 3).toFixed(1)}px) saturate(${lerp(0.6, 1, clarity).toFixed(2)})`;
        }
      }

      // ---- Label for the active structure ----
      if (label.current) {
        const def = activeScene.structures[activeKey];
        const show = def && hl > 0.02 && chamberO > 0.5;
        label.current.style.opacity = show ? hl.toFixed(3) : "0";
        if (show) {
          const x = activePlace.left + def.x * activeScene.w * activePlace.scale;
          const y = activePlace.top + def.y * activeScene.h * activePlace.scale;
          label.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
          // Card sits right of the anchor; flip left only if it would overflow and there is room on the left.
          const cardW = mobile ? 210 : 290;
          label.current.dataset.flip = x + cardW > W - 16 && x - cardW >= 16 ? "1" : "0";
          if (lastLabel !== activeKey) {
            const L = eyeLabels[activeKey];
            if (labelName.current) labelName.current.textContent = L?.name ?? "";
            if (labelLine.current) labelLine.current.textContent = L?.line ?? "";
            lastLabel = activeKey;
          }
        }
      }

      // ---- Return to daylight at the end of the journey ----
      if (daylight.current) daylight.current.style.opacity = (reduce ? (s >= 7.9 ? 1 : 0) : ramp(s, 7.38, 7.64)).toFixed(3); // done before the sticky stage releases (~s 7.65)

      // ---- Chapter progress labels: Cornea … Optic nerve (steps 2–7), then Clarity ----
      if (chapterNav.current) {
        const idx = s >= 7.6 ? 6 : s >= 2 ? Math.min(5, Math.floor(s) - 2) : -1;
        const items = chapterNav.current.children;
        for (let i = 0; i < items.length; i++) (items[i] as HTMLElement).dataset.active = i === idx ? "1" : i < idx ? "past" : "0";
        chapterNav.current.style.opacity = (reduce ? (s >= 1.6 ? 1 : 0) : ramp(s, 1.75, 2.1) * (1 - ramp(s, 7.6, 7.9))).toFixed(3);
      }

      if (progressBar.current) progressBar.current.style.transform = `scaleX(${(s / STEP_COUNT).toFixed(4)})`;
    };

    function spot(refs: SceneRefs, def: SceneDef, key: string, intensity: number) {
      const d = def.structures[key];
      if (refs.hole && refs.glow) {
        if (d) {
          const cx = (d.x * def.w).toFixed(1), cy = (d.y * def.h).toFixed(1), r = (d.r * def.w).toFixed(1);
          refs.hole.setAttribute("cx", cx);
          refs.hole.setAttribute("cy", cy);
          refs.hole.setAttribute("r", r);
          refs.glow.setAttribute("cx", cx);
          refs.glow.setAttribute("cy", cy);
          refs.glow.setAttribute("r", (d.r * def.w * 0.9).toFixed(1));
        }
        const dim = refs.hole.ownerSVGElement?.querySelector<SVGRectElement>("[data-dim]");
        if (dim) dim.style.opacity = (0.5 * intensity).toFixed(3);
        refs.glow.style.opacity = (0.55 * intensity).toFixed(3);
      }
    }

    // ---- Loop ----
    let lenis: { raf: (t: number) => void; destroy: () => void; on: (e: string, cb: () => void) => void } | null = null;
    
    const tick = () => {
      if (inView) {
        const s = measure();
        if (reduce) {
          const q = Math.round(s * 2) / 2; // chapter-level states only; CSS fades between them
          if (q !== sShown) {
            sShown = q;
            render(Math.floor(s) + 0.5);
          }
        } else {
          sShown += (s - sShown) * 0.2;
          if (Math.abs(s - sShown) < 0.0005) sShown = s;
          render(sShown);
        }
      }
    };
    gsap.ticker.add(tick);

    if (!reduce) {
      import("lenis").then(({ default: Lenis }) => {
        const l = new Lenis({ lerp: 0.12, smoothWheel: true });
        l.on("scroll", ScrollTrigger.update);
        gsap.ticker.add((t) => l.raf(t * 1000));
        gsap.ticker.lagSmoothing(0);
        lenis = l as unknown as typeof lenis;
        // In-page anchor links scroll smoothly through Lenis.
        document.addEventListener("click", onAnchor);
      });
    }
    function onAnchor(e: MouseEvent) {
      const a = (e.target as HTMLElement).closest?.("a[href^='#'], a[href^='/#']") as HTMLAnchorElement | null;
      if (!a || !lenis) return;
      const id = a.getAttribute("href")!.replace(/^\/?#/, "");
      const t = id ? document.getElementById(id) : null;
      if (!t) return;
      e.preventDefault();
      (lenis as unknown as { scrollTo: (el: HTMLElement, o: object) => void }).scrollTo(t, { offset: 0, duration: 1.4 });
      history.replaceState(null, "", `#${id}`);
      t.setAttribute("tabindex", "-1");
      t.focus({ preventScroll: true });
    }

    const trig = ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) => {
        inView = self.isActive;
      },
    });

    const ro = new ResizeObserver(() => {
      resize();
      render(sShown);
    });
    ro.observe(st);
    render(measure());
    sShown = measure();
    st.dataset.ready = "true";

    return () => {
      gsap.ticker.remove(tick);
      trig.kill();
      ro.disconnect();
      lenis?.destroy();
      document.removeEventListener("click", onAnchor);
      docEl.style.removeProperty("--clarity");
    };
  }, []);

  const sceneEl = (def: SceneDef, src: string, alt: string, opts: { lensCopy?: boolean; signal?: boolean } = {}) => (
    <div
      data-scene={def.key}
      className="absolute inset-0"
      style={{ willChange: "opacity" }}
    >
      <div
        data-part="layer"
        className="absolute left-0 top-0 origin-top-left"
        style={{ willChange: "transform", WebkitMaskImage: "radial-gradient(ellipse 72% 72% at 50% 50%, #000 62%, transparent 100%)", maskImage: "radial-gradient(ellipse 72% 72% at 50% 50%, #000 62%, transparent 100%)" }}
      >
        {armed && <Picture name={src} alt={alt} sizes="100vw" className="absolute inset-0 h-full w-full" imgClassName="h-full w-full object-cover" />}
        {opts.lensCopy && (
          <div
            data-part="lens"
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              WebkitMaskImage: `radial-gradient(ellipse ${def.lens.rx * 100}% ${def.lens.ry * 100}% at ${def.lens.x * 100}% ${def.lens.y * 100}%, #000 72%, transparent 100%)`,
              maskImage: `radial-gradient(ellipse ${def.lens.rx * 100}% ${def.lens.ry * 100}% at ${def.lens.x * 100}% ${def.lens.y * 100}%, #000 72%, transparent 100%)`,
            }}
          >
            {armed && <Picture name={src} alt="" sizes="100vw" className="absolute inset-0 h-full w-full" imgClassName="h-full w-full object-cover" />}
          </div>
        )}
        <svg viewBox={`0 0 ${def.w} ${def.h}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <mask id={`spot-${def.key}`}>
              <rect width={def.w} height={def.h} fill="#fff" />
              <circle
                data-part="hole"
                cx="0"
                cy="0"
                r="1"
                fill={`url(#hole-${def.key})`}
              />
            </mask>
            <radialGradient id={`hole-${def.key}`}>
              <stop offset="0.35" stopColor="#000" />
              <stop offset="1" stopColor="#fff" />
            </radialGradient>
            <radialGradient id={`glow-${def.key}`}>
              <stop offset="0" stopColor="#9fd9ed" stopOpacity="0.55" />
              <stop offset="1" stopColor="#9fd9ed" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`beamfill-${def.key}`} x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#fff1ce" stopOpacity="0" />
              <stop offset="0.16" stopColor="#fff1ce" stopOpacity="0.32" />
              <stop offset="0.6" stopColor="#cfeefa" stopOpacity="0.38" />
              <stop offset="1" stopColor="#9fd9ed" stopOpacity="0.5" />
            </linearGradient>
            <filter id={`soft-${def.key}`} x="-20%" y="-80%" width="140%" height="260%">
              <feGaussianBlur stdDeviation={def.w * 0.014} />
            </filter>
            <filter id={`softcore-${def.key}`} x="-10%" y="-50%" width="120%" height="200%">
              <feGaussianBlur stdDeviation={def.w * 0.004} />
            </filter>
          </defs>
          <rect data-dim width={def.w} height={def.h} fill="#06101b" mask={`url(#spot-${def.key})`} style={{ opacity: 0 }} />
          <g style={{ mixBlendMode: "screen" }}>
            <circle
              data-part="glow"
              cx="0"
              cy="0"
              r="1"
              fill={`url(#glow-${def.key})`}
              style={{ opacity: 0 }}
            />
            <path
              data-part="beam"
              d=""
              fill={`url(#beamfill-${def.key})`}
              filter={`url(#soft-${def.key})`}
            />
            <path
              data-part="core"
              d=""
              fill="#fffaf0"
              opacity="0.45"
              filter={`url(#softcore-${def.key})`}
            />
          </g>
          {opts.signal && (
            <g data-signal style={{ opacity: 0 }}>
              {NERVE_PATHS.map((path, i) => (
                <path
                  key={i}
                  d={`M${path.map((p) => `${(p.x * def.w).toFixed(0)},${(p.y * def.h).toFixed(0)}`).join("L")}`}
                  fill="none"
                  stroke="#dfe7f5"
                  strokeWidth={def.w * 0.0022}
                  strokeLinecap="round"
                  strokeDasharray={`${def.w * 0.008} ${def.w * 0.045}`}
                  className="nerve-signal"
                  style={{ animationDelay: `${i * -0.7}s`, filter: "drop-shadow(0 0 3px rgba(223,231,245,.8))" }}
                />
              ))}
            </g>
          )}
        </svg>
      </div>
    </div>
  );

  return (
    <section
      ref={root}
      id="journey"
      aria-label="How PPMS works, told through the eye"
      className="relative"
      data-theme="optical"
      // The sticky stage uses a -100svh bottom margin, so without clipping it would hang over the next section.
      // clip-path contains it without creating a scroll container (which would break position: sticky).
      style={{ clipPath: "inset(0)" }}
    >
      {/* ---------------- Sticky stage ---------------- */}
      <div
        ref={stage}
        className="sticky top-0 h-[100svh] w-full overflow-hidden"
        style={{ background: "#101c2a", marginBottom: "-100svh" }}
        aria-hidden="true"
      >
        {/* Chamber (eye scenes) sits at the back; hero and clinic fade over it. */}
        <div ref={chamber} className="absolute inset-0" style={{ opacity: 0 }}>
          {armed && <Picture name="atmosphere" alt="" sizes="100vw" className="absolute inset-0" imgClassName="h-full w-full object-cover opacity-60" />}
          {sceneEl(SECTION, "eye-section", "", { signal: true })}
          {sceneEl(ANTERIOR, "anterior", "", { lensCopy: true })}
        </div>

        <div ref={clinicLayer} className="absolute inset-0 overflow-hidden" style={{ opacity: 0 }}>
          {armed && <Picture name="clinic" alt="" sizes="100vw" className="absolute inset-0 h-full w-full" imgClassName="h-full w-full object-cover" style={{ willChange: "transform, filter" }} />}
          <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(16,28,42,.55), rgba(16,28,42,.1) 60%)" }} />
          {problem.notes.map((n, i) => (
            <div
              key={n.label}
              ref={(el) => {
                notes.current[i] = el;
              }}
              className="absolute hidden md:block"
              style={{ left: `${n.x * 100}%`, top: `${n.y * 100}%`, opacity: 0 }}
            >
              <span className="block h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#fff1ce] bg-[#fff1ce]/30" />
              <span className="glass mt-2 block max-w-[15rem] rounded-md px-3 py-1.5 text-sm text-[#edf3f5]">{n.label}</span>
            </div>
          ))}
        </div>

        <div ref={heroLayer} className="absolute inset-0 overflow-hidden">
          <Picture name="hero-eye" alt="" sizes="100vw" priority className="absolute inset-0 h-full w-full" imgClassName="h-full w-full object-cover object-[65%_50%]" style={{ willChange: "transform, filter", filter: "blur(24px) saturate(.55) contrast(.85)", transform: "scale(1.02)" }} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(16,28,42,.85) 0%, rgba(16,28,42,.45) 45%, rgba(16,28,42,0) 75%)" }} />
        </div>

        {/* Label for the structure the light has reached */}
        <div ref={label} className="pointer-events-none absolute left-0 top-0 z-10" style={{ opacity: 0 }}>
          <span className="absolute -left-[7px] -top-[7px] block h-[14px] w-[14px] rounded-full border border-[#9fd9ed] shadow-[0_0_12px_#9fd9ed]" />
          <span className="label-line absolute left-0 top-0 block h-px w-14 origin-left -rotate-[35deg] bg-[#9fd9ed]/70 max-md:w-10" />
          <span className="label-card glass absolute left-11 -top-20 block w-56 rounded-md px-3 py-2 max-md:left-6 max-md:-top-16 max-md:w-44">
            <span ref={labelName} className="block text-sm font-semibold text-[#edf3f5]" />
            <span ref={labelLine} className="block text-xs leading-snug text-[#a9bac6]" />
          </span>
        </div>

        {/* What the eye sees: the world scene, coming into focus */}
        <div
          ref={porthole}
          className="absolute bottom-[7vh] right-[3vw] z-10 hidden w-[min(14vw,170px)] md:block"
          style={{ opacity: 0, visibility: "hidden" }}
        >
          <div className="aspect-square overflow-hidden rounded-full border border-[#9fd9ed]/30 shadow-[0_0_60px_rgba(159,217,237,.18)]">
            {armed && <Picture name="clinic" alt="" sizes="240px" className="block h-full w-full" imgClassName="h-full w-full scale-110 object-cover" />}
          </div>
          <p className="mt-3 text-center text-xs text-[#a9bac6]">What the eye sees</p>
        </div>

        {/* Film grain + edge vignette */}
        <div className="grain pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(6,12,20,.55) 100%)" }} />

        {/* Daylight wash: the optical chamber opens back into the clinic */}
        <div ref={daylight} className="absolute inset-0 z-20" style={{ opacity: 0, background: "radial-gradient(ellipse at 70% 30%, #fff1ce 0%, #e7e9e6 55%)" }} />

        {/* Chapter progress labels */}
        <ol ref={chapterNav} className="chapter-nav absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-white/10 bg-[rgba(16,28,42,.55)] px-2 py-1.5 text-xs backdrop-blur-md md:flex" style={{ opacity: 0 }}>
          {microcopy.chapterLabels.map((l) => (
            <li key={l} data-active="0" className="rounded-full px-2.5 py-1 text-[#a9bac6] transition-colors duration-[var(--dur-standard)]">
              {l}
            </li>
          ))}
        </ol>

        {/* Journey progress (focus scale) */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10">
          <div ref={progressBar} className="h-full origin-left bg-[#d5ac70]" style={{ transform: "scaleX(0)" }} />
        </div>
      </div>

      {/* Text alternatives for the visual stage (the stage itself is aria-hidden) */}
      <p className="sr-only">{microcopy.heroAlt}. {microcopy.eyeAlt}.</p>
      <p className="sr-only reduced-motion-note">{microcopy.reducedMotion}</p>

      {/* ---------------- Flowing chapter copy ---------------- */}
      <div className="relative z-10">{children}</div>
    </section>
  );
}
