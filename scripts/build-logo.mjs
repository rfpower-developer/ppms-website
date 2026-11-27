// Turn the hand-inked logo (design/source-images/logo.jpg, teal ink on paper)
// into a transparent mark plus the favicon set.
// Run: node scripts/build-logo.mjs
import sharp from "sharp";
import { writeFile } from "node:fs/promises";

const SRC = "design/source-images/logo.jpg";
// Logo area inside the scan: leaves out the paper edges and the corner sparkle.
const CROP = { left: 110, top: 80, width: 740, height: 770 };
const PAPER = 192; // luminance at or above this is paper -> fully transparent
const INK = 60; // luminance at or below this is solid ink
const INK_RGB = [12, 63, 74]; // flattened teal ink colour for the colour mark

const { data, info } = await sharp(SRC).extract(CROP).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const n = info.width * info.height;
const alpha = Buffer.alloc(n);
for (let i = 0; i < n; i++) {
  const [r, g, b] = [data[i * 3], data[i * 3 + 1], data[i * 3 + 2]];
  const l = 0.3 * r + 0.59 * g + 0.11 * b;
  const t = Math.min(1, Math.max(0, (PAPER - l) / (PAPER - INK)));
  alpha[i] = Math.round(255 * Math.pow(t, 0.7)); // lift the faint wing lines
}

// Trim to the ink, then pad to a square.
const rgba = Buffer.alloc(n * 4);
for (let i = 0; i < n; i++) rgba.set([...INK_RGB, alpha[i]], i * 4);
const trimmed = await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } })
  .trim({ threshold: 10 })
  .png()
  .toBuffer({ resolveWithObject: true });
const side = Math.max(trimmed.info.width, trimmed.info.height);
const square = await sharp(trimmed.data)
  .extend({
    top: Math.floor((side - trimmed.info.height) / 2),
    bottom: Math.ceil((side - trimmed.info.height) / 2),
    left: Math.floor((side - trimmed.info.width) / 2),
    right: Math.ceil((side - trimmed.info.width) / 2),
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  })
  .png()
  .toBuffer();

// Transparent mark used in the header (as a CSS mask) and in structured data.
await sharp(square).resize(512, 512).png({ compressionLevel: 9 }).toFile("public/assets/logo.png");
await sharp(square).resize(160, 160).png({ compressionLevel: 9 }).toFile("public/assets/logo-mark.png");

// Favicons: the mark on a paper-coloured rounded tile, so it reads on light and dark tabs.
async function tile(size, pad = 0.08) {
  const inner = Math.round(size * (1 - pad * 2));
  const mark = await sharp(square).resize(inner, inner).png().toBuffer();
  const r = Math.round(size * 0.22);
  const bg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}" fill="#f6f2ea"/></svg>`,
  );
  return sharp(bg).composite([{ input: mark, gravity: "center" }]).png({ compressionLevel: 9 }).toBuffer();
}
await writeFile("public/assets/icon.png", await tile(512));
// Apple touch icons are shown with their own rounded mask, so fill the square.
const apple = await sharp(square).resize(150, 150).png().toBuffer();
await sharp({ create: { width: 180, height: 180, channels: 4, background: "#f6f2ea" } })
  .composite([{ input: apple, gravity: "center" }])
  .png()
  .toFile("public/assets/apple-icon.png");

// favicon.ico with embedded PNGs (16, 32, 48).
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => tile(s, 0.04)));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, i) => {
  const e = 6 + i * 16;
  header.writeUInt8(s, e);
  header.writeUInt8(s, e + 1);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(pngs[i].length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += pngs[i].length;
});
await writeFile("public/assets/favicon.ico", Buffer.concat([header, ...pngs]));
console.log("logo built:", side, "px source square");
