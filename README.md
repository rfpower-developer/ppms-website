# PPMS for Ophthalmology: website

A cinematic one-page scrollytelling site. Light travels through a photoreal eye, from blurred vision to clear vision,
and each structure maps to a PPMS module. Built with Next.js (App Router, static export), TypeScript, Tailwind v4,
GSAP ScrollTrigger and Lenis.

## Run

```bash
npm install
npm run dev          # http://localhost:3000
```

- Home page: `/`
- Isolated eye-journey test bench: `/lab/eye/` (not indexed)

## Build and deploy

```bash
npm run build        # static site in ./out
npx serve out        # preview the static build locally
```

`./out` is plain HTML, CSS, JS and images, so it deploys to any static host (Vercel, Netlify, Cloudflare Pages, S3,
or nginx). On Vercel, import the repo and keep the defaults; `output: "export"` is set in `next.config.ts`.

Before launch, set the real domain in `src/content/site.ts → site.url` (used for canonical, Open Graph and JSON-LD).

## Replace the placeholders

Everything editable lives in **`src/content/site.ts`**. Search the repo for `TODO:` or `[` to find every placeholder.

| What | Where |
|---|---|
| **Doctor photo** | **`public/assets/doctor.jpg`** (4:5 portrait) is Dr. Darshan Sai's photo, cropped from `design/source-images/doctor-original.jpg` (760×760). To update it, replace that file with a 4:5 photo, ideally at least 1200×1500 px, and keep the name. Also update `public/assets/doctor-thumb.jpg` (square, 128×128; used in the hero badge). |
| Doctor qualification, clinic, city, quote, story | `doctor` in `src/content/site.ts`. The quote is a **draft**; get the doctor's approval before publishing. |
| Contact details and WhatsApp | `contact` in `src/content/site.ts` (support@ppmsai.com, +91 73733 51087) |
| Demo form endpoint | `contact.formEndpoint` (e.g. Formspree, Basin or your own API). If empty, the form opens the visitor's email app with the details filled in. |
| Security claims | `security` in `src/content/site.ts`. Taken from the PPMS pitch deck; confirm each with the dev team. |
| Demo length and response time | `cta` in `src/content/site.ts` |
| PPMS interface mockups | `src/components/AppScreen.tsx`. HTML recreations of the real PPMS layout with **sample data**. Swap in real screenshots (no real patient data) if you prefer. |
| Production URL | `site.url` |

## Legal pages

`/privacy/`, `/terms/` and `/cookies/`. The text is in **`src/content/legal.ts`**. They cover this website only and link to the
PPMS application's own Privacy Policy and Terms of Service at ppmsai.com, whose facts they match: data fiduciary, grievance
timelines, Indian law and Bengaluru courts. The cookie policy says the site sets no cookies; that was verified against the
production build (no cookies, no local or session storage, no third-party requests). If you add analytics, update that policy and
add a consent banner first. **Have a lawyer review these before launch.**

## Images

Generated with ChatGPT image generation (see `design/gpt-log.md`). Originals are in `design/source-images/`.
To re-optimise after replacing an original:

```bash
npm run images       # AVIF + WebP at several widths and a JPEG fallback → public/assets, plus placeholders and the OG image
```

## How the eye journey works

- `src/components/eye/Journey.tsx` contains the sticky stage and the scroll engine. One value `s` (0–8) tracks the chapter.
  **`visionClarity`** (0–1) is derived from it, written to the CSS variable `--clarity`, and drives the blur
  (24px → 0), saturation and contrast of the world imagery and the soft blur on headings. It snaps to 1 when the lens
  accommodates.
- `src/components/eye/scenes.ts` and `anatomy.ts` hold the image-space coordinates of each structure, the camera keyframes
  and the light-beam geometry. Before accommodation the light focuses behind the retina; afterwards it converges on the fovea.
- The chapter copy (`src/components/sections/JourneyCopy.tsx`) is ordinary HTML that scrolls over the stage, so it's
  readable, keyboard-navigable and indexable.
- **Reduced motion:** no smooth scrolling and no scrubbing. A static, sharp, fully lit eye with chapter highlights that fade.
- Scene images beyond the hero load after the first interaction or idle moment, to protect LCP.

## Verification

- `node scripts/screenshots.mjs` (with `npx serve out -l 3211` running) captures every chapter at 1440px and 390px into
  `screenshots/`. Add `reduced` to capture the reduced-motion set into `screenshots/reduced-motion/`. It also reports
  console errors and horizontal overflow.
- Lighthouse reports are in `reports/`.

## Design docs

- `design/design-system.md`: tokens, type, spacing, components and motion
- `design/storyboard.md`: chapters, camera moves, transitions, copy hooks and anatomy notes
- `design/gpt-log.md`: every ChatGPT prompt and a summary of each answer
