# PPMS scroll storyboard (v2, photoreal)

Refined with ChatGPT (see `gpt-log.md` §3). Copy here is the working draft; the live copy is in `src/content/site.ts`.

**Arc:** Blur → Focus → Clarity. Daylight → optical chamber (dark) → daylight.
**Camera language:** a macro cinema camera with measured dolly and pan, physically plausible depth of field and focus pulls.
No spinning eyeballs, particles or holograms. The beam behaves like light: additive/screen blending, falloff, a soft refraction kink at each interface.
**Rules:** blur belongs to the scene, never to essential UI text (headings get a *slight* blur that's always readable, and it's fully sharp by the lens chapter).
The lens chapter is the peak. After chapter 8 there are no blur effects.

**Global value:** `visionClarity` 0→1 over the hero → lens span. It drives the world-scene blur (24px → 0), saturation (0.55 → 1),
contrast (0.85 → 1) and a light heading blur. It reaches 1 when the lens accommodates.

**Scroll pacing (share of narrative):** problem 18% · light enters 20% · lens 20% · connected understanding 27% · trust + proof 15%.

| # | Chapter | Scene / camera | Transition | Micro-interaction | Headline |
|---|---|---|---|---|---|
| 0 | Hero | Heavily defocused macro of an eye (photoreal), slow 3% dolly-in; type sharp over it | Daylight → exposure fades into the eye; darkens toward the chamber on scroll | Focus-scale scroll cue moving from ∞ to a focus mark | See your practice clearly. |
| 1 | The blur | Photoreal Indian eye-clinic scene: case files, register, monitor, waiting area. Defocused, slow lateral parallax | Highlights in the blurred eye match into the clinic; exits on a desk glint that becomes the ray | Three short annotations pinned to real objects fade in and out | When information loses focus. |
| 2 | Cornea | Master photoreal cross-section, camera framed on the cornea; the beam enters from the left and refracts at the corneal surface | Desk glint → incident light; dolly toward the anterior chamber | Registration chip appears when the beam crosses the cornea | Every journey begins with a patient. |
| 3 | Iris & pupil | Camera on the iris; the pupil constricts slightly as light hits it; light mask sweeps the iris | Through the pupil into shallow focus, lens ahead | Queue card: a patient moves from Waiting to In consultation | Give every visit its rhythm. |
| 4 | Lens (peak) | Camera holds on the lens; accommodation (lens thickens), beam converges; the scene snaps into focus | `visionClarity` hits 1; EMR panel cross-dissolves in sharp | Focus scale − → + ; EMR panel settles | Bring clinical detail into focus. |
| 5 | Vitreous | Slow dolly through clear vitreous; faint volumetric scatter | Calm stabilised move | Consultation → Billing → Dispensing pipeline lights stage by stage | Keep every process connected. |
| 6 | Retina & macula | Beam converges on the macula/fovea; match cut to a photoreal fundus image | Fundus → investigations panel | Visit-history scrubber changes the date and finding | See the complete clinical picture. |
| 7 | Optic nerve | Camera to the optic disc; a soft *signal* pulse runs along the nerve (neural signal, not light) | Brightens back toward daylight; the nerve-fibre lines resolve into chart lines | Today / Week / Month toggle updates a chart | Turn information into understanding. |
| 8 | Clarity | Bright daylight; doctor portrait placeholder (4:5) with a glow frame; credentials; quote | Last trace of blur gone | Credentials reveal as the portrait settles | Designed by a doctor, for doctors. |
| 9 | Proof | Disciplined grid: features, security, UI mockups, FAQ, CTA, footer. Normal scrolling | Clean cut | Feature tabs swap the mockup screen (keyboard accessible, 180–280ms crossfade) | Everything your practice needs, connected. |

## Accuracy notes (ChatGPT + Claude)
- Accommodation changes lens curvature and power; the retina doesn't move. Show the *image on the retina* sharpening.
- The optic nerve carries neural signals, not light. Animate a signal pulse, not the beam.
- The macula sits temporal to the optic disc; the fovea is the central pit of the macula. The optic disc has no photoreceptors (blind spot).
- Aqueous humour fills the anterior and posterior chambers (in front of the lens); vitreous fills the space behind the lens.
- Ciliary body and zonules suspend the lens. Ciliary muscle contraction slackens the zonules, so the lens rounds up for near focus.

## Images (photoreal, no faces, no text, no logos)
1. `hero-eye` 16:9: extreme macro of an iris/cornea, sharp master (blur added in code).
2. `clinic` 16:9: Indian ophthalmology clinic desk, case files, register, waiting area, nobody's face visible.
3. `eye-section` wide: master photoreal sagittal cross-section, cornea left → optic nerve right, dark navy background. Also serves as the anatomy reference.
4. `anterior` 16:9: macro of the anterior segment (cornea, iris, lens).
5. `fundus` 4:3: photoreal fundus with macula, disc and vessels.
6. `texture-iris` / `texture-glass` square: subtle depth textures.
7. `device` 16:9: photoreal laptop on a clinic desk with a blank screen (HTML UI composited on top).

The doctor portrait is **not** generated: `public/assets/doctor-placeholder.jpg` is a neutral initials graphic.
