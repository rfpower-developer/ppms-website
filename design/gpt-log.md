# ChatGPT design log

All design work was done with ChatGPT (chatgpt.com, signed-in account, "Instant" model) in the Claude desktop app's built-in browser.
(Claude in Chrome was not connected; the user approved using the built-in browser instead.)

Conversation: "Art Direction Concepts"

---

## 1. Art direction

**Prompt (summary of exact prompt):**
> You are my art director. I'm building a premium, cinematic one-page scrollytelling website for PPMS (Private Patient Management System) for Ophthalmology … designed by a practising ophthalmologist. Core metaphor: light travelling through the eye … from blurry to clear vision as the user scrolls; each structure maps to a PPMS module. Audience: ophthalmologists and clinic owners in India and beyond, skeptical of flashy software, value clinical credibility. Propose 3 distinct premium art directions: (A) clinical luxury, (B) dark optical glass, (C) warm surgical precision. For each: one-line concept; 6 named hex colours with roles; free font pairing; texture/lighting mood; 5 adjectives; how the blur-to-clear eye animation looks; risks. Avoid clichés (cream + terracotta, near-black + acid green, SaaS gradient cards). Recommend one with a short rationale.

**Answer summary:**

| | A. Clinical Luxury | B. Dark Optical Glass | C. Warm Surgical Precision |
|---|---|---|---|
| Concept | Precision of a diagnostic instrument, restraint of a Swiss luxury brand | An immersive journey through the physics of sight | Quiet confidence of an experienced surgeon, expressed through light and material |
| Background | #E9EFF1 | #101C2A | #E7E9E6 |
| Surface | #F7FAFA | #182A3A | #F5F5F1 |
| Text | #183448 | #EDF3F5 | #273C3D |
| Muted | #66808C | #8DA5B5 | #727D7C |
| Accent | #386B80 | #D5AC70 (brass) | #B88D58 (champagne/bronze) |
| Beam | #B9DDE8 | #9FD9ED | #FFF1CE |
| Type | Manrope + Inter | Space Grotesk + IBM Plex Sans | DM Sans + Newsreader |
| Mood | Frosted glass, etched measurement lines, cool daylight | Midnight optical chamber, volumetric light, brass highlights | Matte ceramic, brushed steel, daylight through an operating microscope, fine grain |
| Adjectives | Swiss, calibrated, sterile, architectural, assured | Cinematic, immersive, optical, mysterious, engineered | Human, meticulous, tactile, composed, trustworthy |
| Eye animation | Blue-white ray refracts, converges on retina, instrument-like transitions | Cyan beam through transparent structures, refraction distorts content, brass at moments of resolution | Champagne-white ray, structures emerge through gentle focus pulls "like adjusting a slit lamp" |
| Risks | Can feel like diagnostic-equipment brand; cold | Highest complexity; can look like a gaming/AI startup; dark reduces readability | Can feel like a hospital brand; too much gold reads as jewellery |

**ChatGPT's recommendation:** C — Warm Surgical Precision, as the brand foundation; borrow B's optical depth for the immersive eye journey and A's disciplined information design for product demos. Journey: warm clinical surroundings → darker optical interior → bright, perfectly focused PPMS interface. Rule: "the spectacle should demonstrate optical clarity, the software sections should demonstrate operational clarity."

**Decision (Claude):** Accept C-led hybrid. Rationale: the audience distrusts flash, so the warm, matte, daylight base carries credibility; the eye journey genuinely needs a dark chamber for light to read as light (a beam on a pale ground has no contrast); returning to bright daylight at "clarity" makes the metaphor physical — the page itself comes into focus and into the light.

---

## 2. Design system

**Prompt (summary):** Produce the design system for the C-led hybrid. WCAG AA for all text with contrast ratios; darker bronze if #B88D58 fails on light; reconsider DM Sans + Newsreader (too common) and propose a stronger free display pairing; output colour tokens for a light "daylight" and dark "optical chamber" theme, fluid type scale, spacing, radii, shadows/glass CSS, button and card styles with states, motion tokens.

**Answer summary:** Full token set (now in `design-system.md`). Key points:
- Daylight and Optical Chamber themes sharing a bronze family; `#B88D58` is decorative only (2.75:1); `#805A2C` for bronze text on light (5.62:1).
- Fonts changed to **Sora** (display, H1, H2) + **IBM Plex Sans** (everything else). Rationale: Sora's "precise, almost optical geometry" without DM Sans's softness; Plex for dense clinical data with legible numerals.
- 4px spacing grid; radii 4–28px; "daylight uses physical material depth, optical chamber uses transmitted light, not drop shadows".
- Motion tokens 100ms → 2200ms; eye journey driven by one smoothed 0–1 scroll value; avoid animating large `blur()` layers, prefer pre-rendered blur states.
- Split: daylight ~70%, optical ~30%. End the optical journey on a real PPMS product screen.
- Caveat: `--line` and glass borders are decorative, not 3:1 control boundaries.

**Decision:** adopted as-is.

**Mid-session user direction (16 Nov 2026):** "eye and design elements should be realistic not animated." → All eye imagery switches from layered vector SVG to photoreal generated renders/macro photography, animated with camera moves, focus pulls and light compositing.

---

## 3. Scroll storyboard

**Prompt (summary):** Hard requirement that everything is photoreal, animated with camera language (scroll-driven dolly/zoom over a photoreal cross-section, focus pulls, screen-blended volumetric beam, light masks). Refine chapters 0–9: for each, the scene and camera move, transition in/out, one micro-interaction, headline (≤8 words), supporting line, 2–3 module bullets with no exaggerated claims. Also a FAQ with 6 Q&As, and a minimal photoreal image list (≤9) with ratios.

**Answer summary:** "Photorealistic Scroll Storyboard v2.0". Recorded in full in `storyboard.md`. Highlights:
- One master photoreal cross-section for chapters 2–7 keeps the anatomy continuous; 2D pan/zoom/parallax only (a flat still can't do a true dolly *through* the eye).
- Headlines: See your practice clearly · When information loses focus · Every journey begins with a patient · Give every visit its rhythm · Bring clinical detail into focus · Keep every process connected · See the complete clinical picture · Turn information into understanding · Designed by a doctor, for doctors · Everything your practice needs, connected · See PPMS in your practice.
- Lens chapter is the peak: accommodation, the beam converges, the image sharpens, the EMR screen cross-dissolves in.
- Accuracy notes: accommodation sharpens the retinal image (the retina doesn't move); optic nerve = neural signals, not light; no self-glowing retina.
- Honesty notes: don't claim certifications or security features until verified; the doctor quote is a proposal pending approval; use a real doctor photo, never an AI face.
- FAQ: 6 Qs (ophthalmology-specific? detailed exams? multiple doctors? previous visits? importing records? data protection?).
- Asset list: 7 master images (hero macro, clinic, master cross-section 21:9, anterior segment, fundus, optic nerve cutaway, doctor portrait = real photo only) plus real PPMS screenshots.

**Decision:** adopted. Deviations: (a) the doctor portrait is a neutral placeholder, not generated (per brief); (b) PPMS screens are built as HTML mockups with clearly placeholder data, because real screenshots aren't available yet (TODO: swap in real screenshots); (c) the optic-nerve image is folded into the master cross-section to keep the count down; textures and a device frame are added per the original brief.

---

## 4. Images (ChatGPT image generation)

Downloaded from ChatGPT to `design/source-images/` (originals), optimised to `public/assets/` by `npm run images`
(AVIF + WebP at several widths, JPEG fallback; a PNG fallback for photographs would be ~2MB each, so JPEG is used).

| # | File | Prompt (summary) | Result |
|---|---|---|---|
| 1 | `hero-eye.png` 1672×941 | Extreme macro of a human eye, hazel-amber iris, window catchlight, 100mm f/8, eye right of centre with negative space left; no face, text or logos | Excellent. Used blurred as the hero |
| 2 | `clinic.png` 1672×941 | Documentary photo of an Indian ophthalmology OPD from the doctor's desk: case files, register, trial frame, monitor, unreadable eye chart, slit lamp, waiting area with no recognisable faces | Excellent. The "world" scene for blur-to-sharp and chapter 1 |
| 3 | `eye-section.png` 1536×1024 | Photoreal anatomically accurate sagittal cross-section, cornea left and optic nerve right; cornea, anterior chamber, iris/pupil, lens on zonules from the ciliary body, vitreous, sclera/choroid/retina, macula + fovea on axis, optic disc + nerve; navy background; no labels | Very good. Anatomy reference and master journey asset. Stylisation: the iris is shown partly face-on through the cornea |
| 4 | `anterior.png` 1672×941 | Same style; macro side view of cornea, anterior chamber, iris, lens and zonules | Excellent. Used for chapters 2–4 and the accommodation effect |
| 5 | `fundus.png` 1448×1086 | Clinical colour fundus photo of a healthy right eye: disc nasal (right), macula with foveal reflex, vessel arcades | Excellent, clinically plausible |
| 6 | `atmosphere.png` 1672×941 | Abstract photographic optical atmosphere: bokeh, anamorphic flare, refraction rings, faint iris-fibre streaks at the edge, navy/blue-white/bronze | Excellent. Optical-chamber background texture |
| 7 | `device.png` 1672×941 | Straight-on silver laptop with a blank white screen on a daylit clinic desk; slit lamp and phoropter behind; no logos | Excellent. The screen rect (28.59%, 20.51%, 44.02% × 48.25%) holds the HTML UI |

No real faces, logos or text in any image. The doctor photo is **not** generated.

Transfer note: the browser pane's downloads land in ~/Downloads after 1–2 minutes; files were then moved into the project.

---

## 5. Copy polish

**Prompt (summary):** Tighten 13 microcopy lines (hero lead, badge, scroll cue, 6 anatomy lines, doctor quote, CTA lead, form success/error). Premium, calm, credible, sentence case, no buzzwords; flag anatomy inaccuracies.

**Answer summary:** Table of improvements plus an accuracy review:
- Cornea: "refractive power" is more precise than "focusing" (~2/3 of total power is correct).
- Iris: "never too much and never too little" overstates; the response varies with physiology, drugs and disease.
- Lens: the ciliary muscle doesn't reshape the lens directly; contraction *reduces zonular tension* so the elastic lens rounds up. Precise line: "The ciliary muscle adjusts zonular tension, allowing the lens to change shape and focus light on the retina."
- Vitreous: "unobstructed" is too absolute (opacities exist).
- Retina: the fovea is *within* the macula, not alongside it.
- Optic nerve: vision is processed across several brain regions → "processed into vision".
- Safeguards: the quote is a draft until the doctor approves it; only promise "30-minute" and "one working day" if true.
- Rule: "Let the visuals be cinematic. Let the words be clinical."

**Decision:** applied all, except: the badge stays "Designed by a doctor" (the brief's wording; ChatGPT suggested "Designed by an ophthalmologist"); the form error drops "Please" (UX-writing guidance); the duration and response-time promises are marked TODO.

---

## 6. Why PPMS page: visual storyboard (23 Nov 2026)

Conversation: "Visual Storyboard Plan". The PPMS palette now matches the app (#06231f/#0c403c, #0f766e, #ccfbf1, #f8fafc, #042f2e).

**Prompt (summary):** Long-form "Why PPMS" page publishing the founder's narrative verbatim. Storyboard its 9 beats (max 6 photoreal
images + 3 code-built graphics), give exact image prompts in the palette (photoreal, cinematic, no faces, logos or readable text),
and short framing content to add around the narrative: chapter labels, captions, graphic labels (illustrative only).

**Answer summary:** "From fragmented practice to quiet sovereignty": a cinematic documentary about a surgeon's working life that
resolves into a calm product story.
| Beat | Label | Visual | Caption |
|---|---|---|---|
| 01 | The Breaking Point | Photo: Bengaluru evening traffic from a car, scrubs at the frame edge | A day divided between surgery and systems. |
| 02 | Kill the Keyboard | Photo: consultation, hands away from the keyboard, tablet face-down | More eye contact. Less screen time. |
| 03 | Beyond the EMR | SVG: clinician at the centre of craft, history, practice health, academic legacy | Built around the clinician, not the institution. |
| 04 | The Fragmented Legacy | Photo: three separated server rows in a hospital server room | Your work deserves more than scattered records. |
| 05 | A Living Scorecard | SVG: illustrative outcome trend + milestones + academic export | A career you can see, study and grow. |
| 06 | Financial Sovereignty | SVG: illustrative SWOT + collection reconciliation | Understand the practice behind the medicine. |
| 07 | Invisible Intelligence | Photo: discreet tabletop microphone in a consultation room | Intelligence that listens without interrupting. |
| 08 | The Bridge Home | Photo: glass bridge between two hospital buildings | One private home for your clinical history. |
| 09 | Your Sovereign Console | Photo: private ophthalmologist's workspace at sunrise | Your craft. Your practice. Your legacy. |

Rules from ChatGPT: keep the narrative as selectable HTML; text on opaque or gradient backing, never over busy photos; graphics
are labelled "Illustrative" with no fabricated counts or percentages; no fictional PPMS dashboards inside photos; reduced-motion
support; 4:5 crops on mobile.

**Decision:** adopted.

### Why PPMS images (ChatGPT image generation, 23 Nov 2026)

Shared spec in every prompt: photoreal cinematic editorial, 16:9, PPMS palette (#06231f, #0c403c, #0f766e, #ccfbf1), no faces,
logos, readable text or watermark. Originals in `design/source-images/why-*.png` (≈1672×941), optimised to
`public/assets/why-*-{640,1024,1600}.{avif,webp}` + JPEG fallback.

| # | File | Prompt (summary) | Result |
|---|---|---|---|
| 1 | `why-traffic` | Inside a car in Bengaluru evening traffic after rain, metro line, brake lights, teal scrub shoulder at the right edge, hospital bag; left 45% dark | Excellent. Opening background |
| 2 | `why-consult` | Ophthalmology consultation, clinician and patient shoulders-down, hands away from the keyboard, tablet flat, slit lamp behind | Excellent. No faces, natural |
| 3 | `why-servers` | Hospital server room, three separated rack rows, green status lights, dark negative space left | Excellent |
| 4 | `why-listen` | Discreet tabletop microphone by a notebook and slit lamp; consultation soft-focus behind | Very good. Background figures out of focus, faces not visible |
| 5 | `why-bridge` | Enclosed glass bridge between two hospital buildings, teal framing to mint daylight | Excellent |
| 6 | `why-console` | Private ophthalmologist's workspace at sunrise, walnut desk on the left third with laptop, trial frame and slit lamp; right half calm dark green | Excellent. Closing background |

The three graphics (capability map, living scorecard, practice SWOT) are built in code (`src/components/why/WhyGraphics.tsx`)
and labelled "Concept" / "Illustrative", with no numbers presented as real.

---

## 7. "Built around the clinician" graphic redesign (23 Nov 2026)

**Prompt (summary):** Redesign the beat-03 graphic (was: a clinician circle with 4 dashed lines to boxes) so it instantly shows
that generic EMR/HMIS software is built around the institution, while PPMS is built around the clinician. Inline SVG + CSS in React,
PPMS palette, Sora labels, readable at 360px (≥12px), conceptual only, one animation that plays once on reveal (<2.5s),
reduced-motion static version, accessible text alternative. Asked for 2 concepts, a recommendation, and complete code.

**Answer summary:**
- Option A, "The centre of gravity" (recommended): two panels side by side. A muted, grey institution-centred hub (building
  icon) orbited by Beds, Billing and Inventory, beside a dark-teal clinician-centred core connected to Clinical craft,
  Patient history, Practice health and Academic legacy.
- Option B, "The architecture shift": a rigid vertical stack versus an assembling constellation.
- Animation (2.2s, once): the institution side settles (0–0.65s) → halo scales in (0.55s) → core, ring and figure fade in
  (0.65s) → connections draw outward (1.15s) → nodes (1.65s) → labels (1.8s). Separate vertical SVG for phones; static
  under prefers-reduced-motion. ChatGPT's own caveats: raise its 10px labels to ≥12px, and give the halo
  `transform-box: fill-box; transform-origin: center`.
- Its note: the institutional side never collapses or disappears, so the graphic shows a different philosophy
  without disparaging hospital systems.

**Decision:** built Option A in `src/components/why/WhyGraphics.tsx` (CSS in `globals.css`, `.beyond-emr`), with these changes:
both of ChatGPT's caveats applied; sentence-case kickers instead of all caps; "Inventory" shortened to "Stock" to fit inside its
node at 12px; the clinician figure nudged up so the "Clinician" label clears it; mobile viewBox 300 wide (text renders ≥14px at 390px).

**Superseded the same day.** The client found the built diagram clumsy, so we sent ChatGPT a critique: three nested
containers, "Built around…" repeated four times, mismatched geometry on the two sides, and crowded labels. It replied with a
simplified single-composition version, but the client then asked for a generated image instead of an animated graphic.

### Beat 03 image: `why-centre` (ChatGPT image generation)
**Prompt (summary):** Top-down overhead editorial photo of an ophthalmologist's desk. A doctor's two hands rest at the centre
(white coat cuffs, teal scrub sleeves, no face), ringed with generous space by an open trial-lens set (clinical craft), patient
case files with teal tabs (patient history), a leather ledger with a fountain pen (practice health) and an academic journal with
a conference lanyard (academic legacy). Matte warm-white stone, soft mint light, PPMS palette, minimalist editorial, no faces,
logos or readable text. (The first attempt returned no image; resent shorter.)
**Result:** Excellent. Reads literally as "built around the clinician". Used full-bleed in chapter 03, with the mobile crop
centred on the hands. The diagram component and its CSS were removed.
