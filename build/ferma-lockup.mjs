// Ferma lockup generator — emblem (C-brazde, from product favicon) + "Ferma" Manrope 800 outlined.
// The generator uses the committed emblem and an explicitly supplied font.
// Setup:  curl -sO https://fonts.gstatic.com/s/manrope/v20/xn7_YHE41ni1AdIRqAuZuw1Bx9mbZk59E-_F.ttf
//         mv xn7_*.ttf manrope-800.ttf && npm i opentype.js@1.3.4
// Run:    node build/ferma-lockup.mjs assets/logo
import { readFileSync, writeFileSync } from "node:fs";
import opentype from "opentype.js";
import { fileURLToPath } from "node:url";

const OUT = process.argv[2] || ".";
const font = opentype.loadSync(process.env.MANROPE_TTF || "manrope-800.ttf");
const UPM = font.unitsPerEm;                       // 2000
const SIZE = 2000;                                  // render at 1em = 2000 units
const CAP = font.tables.os2.sCapHeight;             // cap height in units
const TRACK = -0.03;                                // -0.03em, ratified in decision sheet

// emblem source: product favicon (viewBox 0 0 362 381), 4 paths
const fav = readFileSync(fileURLToPath(new URL("../assets/logo/ferma-emblem.svg", import.meta.url)), "utf8");
const emPaths = [...fav.matchAll(/<path[^>]*?\sd="\s*([^"]+)"/gs)].map(m => m[1].trim());
const EW = 362, EH = 381;

// wordmark path
const p = font.getPath("Ferma", 0, 0, SIZE, { kerning: true, letterSpacing: TRACK });
const tb = p.getBoundingBox();                      // text bbox, baseline y=0
const textD = p.toPathData(2);

// geometry (matches the approved sheet: emblem 1.06em, gap 0.42em, centered on cap midline)
const embH = 1.06 * SIZE, s = embH / EH, embW = EW * s;
const gap = 0.42 * SIZE;
const embTop = -CAP / 2 - embH / 2;                 // center emblem on cap midline
const textX = embW + gap;

const minX = 0, maxX = textX + tb.x2;
const minY = Math.min(embTop, tb.y1), maxY = Math.max(embTop + embH, tb.y2);
const pad = 0.04 * (maxY - minY);
const vb = `${(minX - pad).toFixed(1)} ${(minY - pad).toFixed(1)} ${(maxX - minX + 2 * pad).toFixed(1)} ${(maxY - minY + 2 * pad).toFixed(1)}`;

const emblemG = (fill) =>
  `<g transform="translate(0 ${embTop.toFixed(1)}) scale(${s.toFixed(4)})" fill="${fill}">` +
  emPaths.map(d => `<path d="${d}"/>`).join("") + `</g>`;
const lockup = (fill, label) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="Culterio Ferma — ${label}">\n` +
  `  <title>Ferma — lockup (${label})</title>\n` +
  `  ${emblemG(fill)}\n` +
  `  <path fill="${fill}" transform="translate(${textX.toFixed(1)} 0)" d="${textD}"/>\n</svg>\n`;

writeFileSync(`${OUT}/ferma-lockup.svg`,       lockup("#2D5016", "forest, on light"));
writeFileSync(`${OUT}/ferma-lockup-white.svg`, lockup("#F9F9F6", "white, on dark"));
writeFileSync(`${OUT}/ferma-lockup-mono.svg`,  lockup("#000000", "monochrome / print"));

// icon-only emblem, brand asset
writeFileSync(`${OUT}/ferma-emblem.svg`,
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${EW} ${EH}" role="img" aria-label="Ferma — emblem">\n` +
  `  <title>Ferma — emblem (C-brazde, forest)</title>\n  <g fill="#2D5016">` +
  emPaths.map(d => `<path d="${d}"/>`).join("") + `</g>\n</svg>\n`);

// square app tile: white emblem on deep-forest rounded square (parallels parent C. monogram)
const ts = 316 / EH, tw = EW * ts, tx = (512 - tw) / 2, ty = (512 - 316) / 2;
writeFileSync(`${OUT}/ferma-favicon.svg`,
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="Ferma — app icon">\n` +
  `  <title>Ferma — app icon (emblem on deep forest)</title>\n` +
  `  <rect width="512" height="512" rx="96" fill="#173B1E"/>\n` +
  `  <g transform="translate(${tx.toFixed(1)} ${ty.toFixed(1)}) scale(${ts.toFixed(4)})" fill="#F9F9F6">` +
  emPaths.map(d => `<path d="${d}"/>`).join("") + `</g>\n</svg>\n`);

console.log("done. cap:", CAP, "viewBox:", vb);
