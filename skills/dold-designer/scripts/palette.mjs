#!/usr/bin/env node
// Palette builder: seed hex colors -> OKLCH 11-step scales, light/dark role tokens, WCAG contrast report.
// Usage: node palette.mjs <accent-hex> [support-hex ...] [--neutral-hue <deg>] [--neutral-chroma <c>] [--json]
//        node palette.mjs --from-image <file>   (measured dominant colors; needs macOS sips or ImageMagick)
//        node palette.mjs --test
// No dependencies. Roles that fail contrast are moved along their scale until they pass, and the report says so.

import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const L_TARGET = [0.975, 0.945, 0.89, 0.82, 0.72, 0.63, 0.54, 0.46, 0.38, 0.3, 0.22];
const C_SHAPE = [0.12, 0.25, 0.45, 0.7, 0.9, 1, 0.95, 0.85, 0.7, 0.55, 0.45];
const SEMANTIC_HUES = { danger: 25, warning: 70, success: 150, info: 250 };

// --- color math (OKLab: Björn Ottosson; luminance and contrast: WCAG 2.2) ---
const toLin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const fromLin = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

function hexToRgb(hex) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) throw new Error(`Not a hex color: ${hex}`);
  let h = m[1];
  if (h.length === 3) h = [...h].map((x) => x + x).join("");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
}
const rgbToHex = (rgb) =>
  "#" + rgb.map((c) => Math.round(Math.min(1, Math.max(0, c)) * 255).toString(16).padStart(2, "0")).join("");

function rgbToOklch([r, g, b]) {
  [r, g, b] = [r, g, b].map(toLin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [L, Math.hypot(A, B), ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360];
}

function oklchToRgbRaw([L, C, H]) {
  const a = C * Math.cos((H * Math.PI) / 180), b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map(fromLin);
}
const inGamut = (rgb) => rgb.every((c) => c >= -1e-4 && c <= 1 + 1e-4);

// Keep lightness and hue, reduce chroma until the color fits sRGB.
function oklchToHex([L, C, H]) {
  if (inGamut(oklchToRgbRaw([L, C, H]))) return rgbToHex(oklchToRgbRaw([L, C, H]));
  let lo = 0, hi = C;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    inGamut(oklchToRgbRaw([L, mid, H])) ? (lo = mid) : (hi = mid);
  }
  return rgbToHex(oklchToRgbRaw([L, lo, H]));
}

const luminance = (hex) => {
  const [r, g, b] = hexToRgb(hex).map(toLin);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
function contrast(a, b) {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

// --- scales ---
function buildScale(L0, C0, H, { anchorHex } = {}) {
  const scale = STEPS.map((_, i) => oklchToHex([L_TARGET[i], C0 * C_SHAPE[i], H]));
  let anchor = null;
  if (anchorHex) {
    const i = L_TARGET.reduce((best, l, j) => (Math.abs(l - L0) < Math.abs(L_TARGET[best] - L0) ? j : best), 0);
    if (Math.abs(L_TARGET[i] - L0) < 0.05) {
      scale[i] = anchorHex.toLowerCase();
      anchor = STEPS[i];
    }
  }
  return { scale, anchor };
}

// Move from a starting step toward darker (+1) or lighter (-1) until text on every background reaches min.
function pick(name, scaleName, scale, start, dir, bgs, min, log) {
  let i = STEPS.indexOf(start);
  while (i > 0 && i < STEPS.length - 1 && bgs.some(([, bg]) => contrast(scale[i], bg) < min)) i += dir;
  const moved = STEPS[i] !== start ? ` (moved from ${scaleName}-${start})` : "";
  for (const [bgName, bg] of bgs)
    log.push({ pair: `${name} on ${bgName}`, fg: scale[i], bg, ratio: contrast(scale[i], bg), min, note: moved });
  return { ref: `${scaleName}-${STEPS[i]}`, hex: scale[i] };
}

function build(seeds, opts = {}) {
  const parsed = seeds.map((hex) => ({ hex, lch: rgbToOklch(hexToRgb(hex)) }));
  const [accent] = parsed;
  const scales = {};
  const anchors = {};
  parsed.forEach((p, i) => {
    const name = i === 0 ? "accent" : `support${parsed.length > 2 ? i : ""}`;
    const [L, C, H] = p.lch;
    const { scale, anchor } = buildScale(L, C, H, { anchorHex: p.hex });
    scales[name] = scale;
    anchors[name] = { input: p.hex, step: anchor, oklch: p.lch.map((v) => +v.toFixed(3)) };
  });
  const nHue = opts.neutralHue ?? accent.lch[2];
  // A grey seed has no meaningful hue, so its neutrals stay untinted.
  const nChroma = opts.neutralChroma ?? (accent.lch[1] < 0.015 ? 0 : Math.min(0.012, Math.max(0.004, accent.lch[1] * 0.06)));
  scales.neutral = STEPS.map((_, i) => oklchToHex([L_TARGET[i], nChroma * (i === 0 || i === 10 ? 0.6 : 1), nHue]));
  // Semantics share the accent's intensity: muted brand -> muted states.
  const semC = Math.min(0.2, Math.max(0.09, accent.lch[1]));
  for (const [name, h] of Object.entries(SEMANTIC_HUES)) scales[name] = buildScale(0.6, semC, h).scale;

  const s = (n, step) => scales[n][STEPS.indexOf(step)];
  const roles = { light: {}, dark: {} };
  const report = { light: [], dark: [] };

  for (const mode of ["light", "dark"]) {
    const r = roles[mode], log = report[mode], L = mode === "light";
    // Dark surfaces sit below the scale's darkest step; elevation reads as small lightness steps.
    const dk = (l) => oklchToHex([l, nChroma, nHue]);
    const canvas = L ? s("neutral", 50) : dk(0.17);
    const surface = L ? "#ffffff" : dk(0.21);
    const raised = L ? "#ffffff" : dk(0.25);
    const bgs = [["canvas", canvas], ["surface", surface], ["raised", raised]];
    Object.assign(r, { canvas, surface, "surface-raised": raised });
    const dir = L ? 1 : -1;
    r.border = L ? s("neutral", 200) : dk(0.31);
    r["border-strong"] = pick("border-strong", "neutral", scales.neutral, L ? 400 : 600, dir, [["canvas", canvas]], 3, log).hex;
    r.text = pick("text", "neutral", scales.neutral, L ? 950 : 50, dir, bgs, 4.5, log).hex;
    r["text-secondary"] = pick("text-secondary", "neutral", scales.neutral, L ? 700 : 300, dir, bgs, 4.5, log).hex;
    r["text-muted"] = pick("text-muted", "neutral", scales.neutral, L ? 500 : 400, dir, bgs, 4.5, log).hex;
    // Accent fill: a UI control, 3:1 against the canvas; its label picks white or near-black.
    // A mid-lightness fill can fail with both label colors, so keep moving until one label reaches 4.5.
    const onDark = s("neutral", 950);
    const best = (hex) => (contrast("#ffffff", hex) >= contrast(onDark, hex) ? "#ffffff" : onDark);
    let fi = STEPS.indexOf(L ? 500 : 400);
    while (fi > 0 && fi < 10 && (contrast(scales.accent[fi], canvas) < 3 || contrast(best(scales.accent[fi]), scales.accent[fi]) < 4.5)) fi += dir;
    const fill = scales.accent[fi];
    const fillNote = fi !== STEPS.indexOf(L ? 500 : 400) ? ` (moved from accent-${L ? 500 : 400})` : "";
    log.push({ pair: "accent (fill) on canvas", fg: fill, bg: canvas, ratio: contrast(fill, canvas), min: 3, note: fillNote });
    r.accent = fill;
    r["accent-hover"] = scales.accent[Math.min(10, Math.max(0, fi + dir))];
    const on = best(fill);
    r["on-accent"] = on;
    log.push({ pair: "on-accent on accent", fg: on, bg: fill, ratio: contrast(on, fill), min: 4.5, note: "" });
    r["accent-text"] = pick("accent-text", "accent", scales.accent, L ? 600 : 300, dir, bgs, 4.5, log).hex;
    r.focus = pick("focus ring", "accent", scales.accent, L ? 500 : 400, dir, [["canvas", canvas], ["surface", surface]], 3, log).hex;
    r.selection = s("accent", L ? 100 : 900);
    r.overlay = `color-mix(in oklch, ${s("neutral", 950)} ${L ? 50 : 70}%, transparent)`;
    for (const name of Object.keys(SEMANTIC_HUES)) {
      const subtle = s(name, L ? 50 : 950);
      r[`${name}-subtle`] = subtle;
      r[name] = pick(name, name, scales[name], L ? 600 : 400, dir, [["surface", surface], [`${name}-subtle`, subtle]], 4.5, log).hex;
    }
  }
  return { scales, anchors, roles, report, neutral: { hue: +nHue.toFixed(1), chroma: +nChroma.toFixed(4) } };
}

function toCss({ scales, roles }) {
  const lines = [":root {"];
  for (const [name, scale] of Object.entries(scales))
    scale.forEach((hex, i) => lines.push(`  --${name}-${STEPS[i]}: ${hex};`));
  for (const [k, v] of Object.entries(roles.light)) lines.push(`  --color-${k}: ${v};`);
  lines.push("}", "", ".dark, [data-theme=\"dark\"] {");
  for (const [k, v] of Object.entries(roles.dark)) lines.push(`  --color-${k}: ${v};`);
  lines.push("}");
  return lines.join("\n");
}

function printReport(out) {
  const p = (s = "") => console.log(s);
  p("# Palette report");
  for (const [name, a] of Object.entries(out.anchors))
    p(`- ${name}: input ${a.input} oklch(${a.oklch.join(" ")}) ${a.step ? `kept exactly as ${name}-${a.step}` : "not kept: too far from any step lightness, nearest generated step used"}`);
  p(`- neutral: hue ${out.neutral.hue}, chroma ${out.neutral.chroma}`);
  for (const mode of ["light", "dark"]) {
    p(`\n## Contrast, ${mode}\n\n| pair | fg | bg | ratio | needs | result |\n|---|---|---|---|---|---|`);
    for (const r of out.report[mode])
      p(`| ${r.pair}${r.note} | ${r.fg} | ${r.bg} | ${r.ratio.toFixed(2)} | ${r.min} | ${r.ratio >= r.min ? "pass" : "FAIL"} |`);
  }
  p("\n## Tokens\n\n```css\n" + toCss(out) + "\n```");
}


// --- image colors: downscale to an uncompressed BMP with a system tool, then cluster in OKLab ---
function readBmp(buf) {
  const off = buf.readUInt32LE(10), w = buf.readInt32LE(18), h = Math.abs(buf.readInt32LE(22)), bpp = buf.readUInt16LE(28);
  if (buf.toString("latin1", 0, 2) !== "BM" || (bpp !== 24 && bpp !== 32) || buf.readUInt32LE(30) > 3) throw new Error("unsupported BMP");
  const row = Math.ceil((w * bpp) / 32) * 4, px = [];
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = off + y * row + (x * bpp) / 8;
      px.push([buf[i + 2] / 255, buf[i + 1] / 255, buf[i] / 255]);
    }
  return px;
}

function imagePixels(file) {
  if (!existsSync(file)) throw new Error(`No such file: ${file}`);
  const dir = mkdtempSync(join(tmpdir(), "dold-")), out = join(dir, "small.bmp");
  try {
    try { execFileSync("sips", ["-s", "format", "bmp", "-Z", "400", file, "--out", out], { stdio: "ignore" }); }
    catch { execFileSync("magick", [file, "-resize", "400x400", "-type", "TrueColor", "BMP3:" + out], { stdio: "ignore" }); }
    return readBmp(readFileSync(out));
  } catch (e) {
    throw new Error(`Could not read ${file}: needs macOS sips or ImageMagick (${e.message})`);
  } finally { rmSync(dir, { recursive: true, force: true }); }
}

const toLab = (rgb) => { const [L, C, H] = rgbToOklch(rgb); return [L, C * Math.cos((H * Math.PI) / 180), C * Math.sin((H * Math.PI) / 180)]; };
const labToHex = ([L, a, b]) => oklchToHex([L, Math.hypot(a, b), ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360]);
const dist = (p, q) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2;

// Deterministic k-means: farthest-point seeding, fixed iterations.
function kmeans(points, k) {
  if (!points.length) return [];
  const centers = [points[0]];
  while (centers.length < Math.min(k, points.length)) {
    let best = points[0], bestD = -1;
    for (const p of points) { const d = Math.min(...centers.map((c) => dist(p, c))); if (d > bestD) [best, bestD] = [p, d]; }
    if (bestD < 1e-4) break;
    centers.push(best);
  }
  let counts = [];
  for (let it = 0; it < 12; it++) {
    const sums = centers.map(() => [0, 0, 0]); counts = centers.map(() => 0);
    for (const p of points) {
      let j = 0; for (let c = 1; c < centers.length; c++) if (dist(p, centers[c]) < dist(p, centers[j])) j = c;
      sums[j][0] += p[0]; sums[j][1] += p[1]; sums[j][2] += p[2]; counts[j]++;
    }
    centers.forEach((c, j) => { if (counts[j]) centers[j] = sums[j].map((v) => v / counts[j]); });
  }
  return centers.map((c, j) => ({ hex: labToHex(c), lch: rgbToOklch(hexToRgb(labToHex(c))), count: counts[j] })).filter((c) => c.count);
}

// Neutrals and chromatic pixels cluster apart, so a small accent is not swallowed by a large background.
function extractColors(pixels) {
  const lab = pixels.map(toLab), chroma = (p) => Math.hypot(p[1], p[2]);
  const groups = { neutral: kmeans(lab.filter((p) => chroma(p) < 0.04), 5), chromatic: kmeans(lab.filter((p) => chroma(p) >= 0.04), 10) };
  // Share of its own group: a small accent swatch is a real share of the colored pixels even when tiny overall.
  for (const g of Object.values(groups)) {
    const total = g.reduce((t, c) => t + c.count, 0);
    g.forEach((c) => (c.share = (100 * c.count) / total));
    g.sort((a, b) => b.count - a.count);
  }
  return groups;
}

function printExtract(file, groups) {
  console.log(`# Colors in ${file}\n\nMeasured from pixels and clustered. Share is within each group; clusters under 1.5% are hidden as anti-aliasing noise.\n`);
  for (const [name, list] of Object.entries(groups)) {
    console.log(`## ${name}\n\n| hex | oklch | share |\n|---|---|---|`);
    for (const c of list.filter((c) => c.share >= 1.5)) console.log(`| ${c.hex} | ${c.lch.map((v) => v.toFixed(3)).join(" ")} | ${c.share.toFixed(1)}% |`);
    console.log();
  }
}

function selfTest() {
  const assert = (ok, msg) => { if (!ok) throw new Error(`self-test failed: ${msg}`); };
  for (const hex of ["#133174", "#ff5a1f", "#22c55e", "#777777", "#ffffff", "#000000"])
    assert(oklchToHex(rgbToOklch(hexToRgb(hex))) === hex, `round trip ${hex}`);
  assert(Math.abs(contrast("#000000", "#ffffff") - 21) < 1e-9, "black on white is 21");
  assert(Math.abs(contrast("#777777", "#ffffff") - 4.48) < 0.01, "#777 on white is 4.48");
  for (const seeds of [["#133174"], ["#ffd400"], ["#e11d48", "#0ea5e9"], ["#808080"]]) {
    const out = build(seeds);
    for (const mode of ["light", "dark"])
      for (const r of out.report[mode]) assert(r.ratio >= r.min, `${seeds} ${mode} ${r.pair} ${r.ratio.toFixed(2)}`);
    for (const scale of Object.values(out.scales)) assert(scale.length === 11 && scale.every((h) => /^#[0-9a-f]{6}$/.test(h)), "scale shape");
  }
  // A synthetic 2-color BMP: 90% grey, 10% orange; both must be found.
  const w = 10, h = 10, row = 32, b = Buffer.alloc(54 + row * h);
  b.write("BM", 0, "latin1"); b.writeUInt32LE(54, 10); b.writeInt32LE(w, 18); b.writeInt32LE(-h, 22); b.writeUInt16LE(24, 28);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) b.set(y === 0 ? [31, 90, 255] : [240, 240, 240], 54 + y * row + x * 3);
  const g = extractColors(readBmp(b));
  assert(g.neutral[0].hex === "#f0f0f0" && Math.round(g.neutral[0].share) === 100, "neutral cluster");
  assert(g.chromatic[0].hex === "#ff5a1f" && Math.round(g.chromatic[0].share) === 100, "chromatic cluster");
  console.log("self-test passed");
}

const args = process.argv.slice(2);
if (args.includes("--test")) selfTest();
else if (args.includes("--from-image")) {
  const file = args[args.indexOf("--from-image") + 1];
  if (!file) { console.error("Usage: node palette.mjs --from-image <file>"); process.exit(1); }
  let groups;
  try { groups = extractColors(imagePixels(file)); } catch (e) { console.error(e.message); process.exit(1); }
  args.includes("--json") ? console.log(JSON.stringify(groups, null, 2)) : printExtract(file, groups);
} else {
  const opt = (flag) => { const i = args.indexOf(flag); return i >= 0 ? parseFloat(args[i + 1]) : undefined; };
  const seeds = args.filter((a, i) => !a.startsWith("--") && !["--neutral-hue", "--neutral-chroma"].includes(args[i - 1]));
  if (!seeds.length) {
    console.error("Usage: node palette.mjs <accent-hex> [support-hex ...] [--neutral-hue <deg>] [--neutral-chroma <c>] [--json]");
    process.exit(1);
  }
  const out = build(seeds, { neutralHue: opt("--neutral-hue"), neutralChroma: opt("--neutral-chroma") });
  args.includes("--json") ? console.log(JSON.stringify({ ...out, css: toCss(out) }, null, 2)) : printReport(out);
  if (Object.values(out.report).flat().some((r) => r.ratio < r.min)) process.exitCode = 2;
}
