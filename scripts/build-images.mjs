// Optimise the ChatGPT source images (design/source-images/*.png) into
// public/assets/<name>-<width>.{avif,webp} plus a PNG/JPG fallback.
// Run: npm run images
import sharp from "sharp";
import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";

const SRC = "design/source-images";
const OUT = "public/assets";
const WIDTHS = {
  "hero-eye": [768, 1280, 1672],
  clinic: [480, 768, 1280, 1672],
  "eye-section": [768, 1280, 1536],
  anterior: [768, 1280, 1672],
  fundus: [480, 960],
  atmosphere: [768, 1280],
  device: [768, 1280, 1672],
  "why-traffic": [640, 1024, 1600],
  "why-consult": [640, 1024, 1600],
  "why-centre": [640, 1024, 1600],
  "why-servers": [640, 1024, 1600],
  "why-listen": [640, 1024, 1600],
  "why-bridge": [640, 1024, 1600],
  "why-console": [640, 1024, 1600],
};

await mkdir(OUT, { recursive: true });
const manifest = {};
for (const file of await readdir(SRC)) {
  const name = path.basename(file, ".png");
  const widths = WIDTHS[name];
  if (!widths || !file.endsWith(".png")) continue;
  const src = sharp(path.join(SRC, file));
  const meta = await src.metadata();
  const ws = widths.filter((w) => w <= meta.width);
  for (const w of ws) {
    const base = src.clone().resize({ width: w });
    await base.clone().avif({ quality: 52, effort: 6 }).toFile(`${OUT}/${name}-${w}.avif`);
    await base.clone().webp({ quality: 78, effort: 6 }).toFile(`${OUT}/${name}-${w}.webp`);
  }
  // Fallback: a mid-size JPEG (PNG would be ~2MB for photographs).
  const fw = ws.at(-2) ?? ws.at(-1);
  await src.clone().resize({ width: fw }).jpeg({ quality: 80, mozjpeg: true }).toFile(`${OUT}/${name}-${fw}.jpg`);
  manifest[name] = { widths: ws, fallback: `${name}-${fw}.jpg`, w: meta.width, h: meta.height };
  console.log(name, ws.join(","));
}
await writeFile("src/components/image-manifest.json", JSON.stringify(manifest, null, 2));
