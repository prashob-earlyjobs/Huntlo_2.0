/**
 * Generates 1200×630 OG images for the four new voice-vendor compare pages.
 * Usage: node scripts/generate-compare-voice-og-images.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const outDir = path.join(root, "public", "og_image");
const logoPath = path.join(root, "public", "huntlologo.png");

const PAGES = [
  { file: "compare-bolna.jpg", headline: "Bolna vs Huntlo", sub: "Voice toolkit vs hiring system" },
  {
    file: "compare-blue-machines.jpg",
    headline: "Blue Machines vs Huntlo",
    sub: "Horizontal voice platform vs HR workflows",
  },
  { file: "compare-jivika.jpg", headline: "Jivika vs Huntlo", sub: "Frontline hiring AI India" },
  { file: "compare-vahan.jpg", headline: "Vahan vs Huntlo", sub: "Candidate supply vs hiring infrastructure" },
];

function escapeXml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function waveformBars() {
  const heights = [28, 46, 72, 98, 64, 110, 86, 52, 120, 74, 96, 58, 108, 70, 44, 88, 62, 100, 48, 76];
  return heights
    .map((h, i) => {
      const x = 720 + i * 18;
      const y = 315 - h / 2;
      return `<rect x="${x}" y="${y}" width="10" height="${h}" rx="5" fill="#0050cb" opacity="${0.55 + (i % 5) * 0.08}"/>`;
    })
    .join("");
}

function buildSvg(headline, sub) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="55%" stop-color="#f5f8ff"/>
      <stop offset="100%" stop-color="#e8efff"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  ${waveformBars()}
  <rect x="64" y="150" width="72" height="4" rx="2" fill="#0050cb"/>
  <text x="64" y="230" font-family="Arial, Helvetica, sans-serif" font-size="48" font-weight="700" fill="#0b1f4d">${escapeXml(headline)}</text>
  <text x="64" y="286" font-family="Arial, Helvetica, sans-serif" font-size="22" fill="#5a6478">${escapeXml(sub)}</text>
</svg>`;
}

async function main() {
  fs.mkdirSync(outDir, { recursive: true });
  const logo = await sharp(logoPath).resize({ width: 160, height: 40, fit: "inside" }).png().toBuffer();
  for (const page of PAGES) {
    const svg = Buffer.from(buildSvg(page.headline, page.sub));
    await sharp(svg)
      .composite([{ input: logo, left: 64, top: 48 }])
      .jpeg({ quality: 88, mozjpeg: true })
      .toFile(path.join(outDir, page.file));
    console.log("wrote", page.file);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
