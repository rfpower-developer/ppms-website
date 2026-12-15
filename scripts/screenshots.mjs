// Screenshot every chapter at desktop (1440) and mobile (390), and check the console.
// Usage: npx serve out -l 3211  (in another terminal), then: node scripts/screenshots.mjs [reduced]
import { chromium } from "playwright-core";
import { mkdir } from "node:fs/promises";

const BASE = process.env.BASE || "http://localhost:3211";
const reduced = process.argv.includes("reduced");
const OUT = reduced ? "screenshots/reduced-motion" : "screenshots";
await mkdir(OUT, { recursive: true });

const names = ["00-hero", "01-blur", "02-cornea", "03-iris-pupil", "04-lens", "05-vitreous", "06-retina-macula", "07-optic-nerve"];
const sections = [["08-clarity-doctor", "doctor"], ["09a-features", "features"], ["09b-security", "security"], ["09c-faq", "faq"], ["09d-demo-cta", "demo"]];
const browser = await chromium.launch({ channel: "chrome" });
const problems = [];

for (const vp of [{ tag: "desktop", width: 1440, height: 900 }, { tag: "mobile", width: 390, height: 844, isMobile: true, deviceScaleFactor: 2 }]) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: !!vp.isMobile, deviceScaleFactor: vp.deviceScaleFactor || 1, reducedMotion: reduced ? "reduce" : "no-preference" });
  const page = await ctx.newPage();
  page.on("console", (m) => (m.type() === "error" || m.type() === "warning") && problems.push(`[${vp.tag}] ${m.type()}: ${m.text()}`));
  page.on("pageerror", (e) => problems.push(`[${vp.tag}] pageerror: ${e.message}`));
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  // Steps: put the middle of each step at 60% of the viewport (the "reading" point). Lens: just after focus.
  for (let i = 0; i < names.length; i++) {
    const t = i === 0 ? 0 : i === 4 ? 0.42 : 0.5;
    await page.evaluate(([i, t]) => {
      const el = document.querySelectorAll("[data-step]")[i];
      const r = el.getBoundingClientRect();
      window.scrollTo(0, i === 0 ? 0 : window.scrollY + r.top - innerHeight * 0.6 + r.height * t);
    }, [i, t]);
    await page.waitForTimeout(1600);
    await page.screenshot({ path: `${OUT}/${vp.tag}-${names[i]}.png` });
  }
  for (const [name, id] of sections) {
    await page.evaluate((id) => document.getElementById(id).scrollIntoView(), id);
    await page.waitForTimeout(1300);
    await page.screenshot({ path: `${OUT}/${vp.tag}-${name}.png` });
  }
  // Layout sanity: no horizontal overflow.
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (overflow > 0) problems.push(`[${vp.tag}] horizontal overflow ${overflow}px`);
  await ctx.close();
}
await browser.close();
console.log(problems.length ? problems.join("\n") : "No console errors or warnings; no horizontal overflow.");
