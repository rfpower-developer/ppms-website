// Builds the doctor photo fallback (neutral silhouette, never a generated face) if no photo exists,
// its thumbnail, and the Open Graph image. Run: node scripts/build-placeholders.mjs
import sharp from "sharp";

const W = 1200, H = 1500; // 4:5
const silhouette = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="bg" cx="50%" cy="38%" r="75%">
      <stop offset="0" stop-color="#f5f5f1"/><stop offset="1" stop-color="#d9ddd9"/>
    </radialGradient>
    <linearGradient id="fig" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#9aa6a3"/><stop offset="1" stop-color="#7d8a87"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#bg)"/>
  <circle cx="600" cy="560" r="210" fill="url(#fig)"/>
  <path d="M170 1500 C 190 1080, 380 900, 600 900 C 820 900, 1010 1080, 1030 1500 Z" fill="url(#fig)"/>
  <path d="M520 905 L600 1060 L680 905" fill="none" stroke="#f5f5f1" stroke-width="10" opacity=".55"/>
</svg>`;

// The real doctor photo now lives at public/assets/doctor.jpg; only build the silhouette if it's missing.
import { existsSync } from "node:fs";
if (!existsSync("public/assets/doctor.jpg")) {
  await sharp(Buffer.from(silhouette)).jpeg({ quality: 86, mozjpeg: true }).toFile("public/assets/doctor.jpg");
  await sharp(Buffer.from(silhouette)).extract({ left: 250, top: 250, width: 700, height: 700 }).resize(128, 128).jpeg({ quality: 82 }).toFile("public/assets/doctor-thumb.jpg");
}

// Open Graph image 1200×630: the hero eye with the headline.
const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#06231f" stop-opacity=".92"/><stop offset=".55" stop-color="#06231f" stop-opacity=".45"/><stop offset="1" stop-color="#06231f" stop-opacity="0"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <text x="72" y="250" font-family="Helvetica Neue, Helvetica, Arial" font-weight="700" font-size="76" fill="#f0fdfa" letter-spacing="-3">See your</text>
  <text x="72" y="336" font-family="Helvetica Neue, Helvetica, Arial" font-weight="700" font-size="76" fill="#f0fdfa" letter-spacing="-3">practice clearly.</text>
  <text x="74" y="410" font-family="Helvetica Neue, Helvetica, Arial" font-size="28" fill="#cfe7e2">PPMS · Ophthalmology practice management</text>
  <rect x="74" y="460" width="300" height="48" rx="24" fill="#0f766e"/>
  <text x="98" y="492" font-family="Helvetica Neue, Helvetica, Arial" font-weight="600" font-size="22" fill="#ffffff">Designed by a doctor</text>
</svg>`;
await sharp("design/source-images/hero-eye.png")
  .resize(1200, 630, { fit: "cover", position: "right" })
  .composite([{ input: Buffer.from(og) }])
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile("public/assets/og-image.jpg");
console.log("placeholders + og done");
