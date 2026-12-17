// Generates placeholder dumpling art into /public/products/<slug>/<variant>-<n>.svg
// These are stand-ins until real product photography is added. Run: npm run placeholders
import { mkdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "products");
const INK = "#151515";

const shapes = {
  "bao-bandit": {
    body: "M150 560 C150 330 260 225 400 225 C540 225 650 330 650 560 C650 625 560 655 400 655 C240 655 150 625 150 560 Z",
    extra: (c) => `
      <path d="M372 262 C360 238 384 214 410 224 C436 236 428 270 402 268 C386 266 384 250 398 246" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
      <path d="M222 410 C300 380 500 380 578 410 L572 478 C500 455 300 455 228 478 Z" fill="${INK}"/>
      <path d="M578 420 C620 410 650 430 668 470 M574 448 C610 452 630 480 636 510" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round"/>`,
    eyes: [340, 430, 460, 430],
    maskEyes: true,
    mouth: 520,
  },
  "gyoza-goblin": {
    body: "M110 540 C150 340 290 270 400 270 C510 270 650 340 690 540 C610 615 520 635 400 635 C280 635 190 615 110 540 Z",
    extra: () =>
      [170, 230, 290, 350, 410, 470, 530, 590]
        .map((x, i) => {
          const y = 330 - Math.sin(((x - 110) / 580) * Math.PI) * 50;
          return `<path d="M${x} ${y + 20} q${15} ${-34} ${30 + (i % 2) * 4} 0" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`;
        })
        .join(""),
    eyes: [345, 455, 455, 455],
    brows: true,
    mouth: 540,
  },
  "xiao-long-boo": {
    body: "M170 585 C170 410 275 315 355 262 Q400 175 445 262 C525 315 630 410 630 585 C630 635 540 655 400 655 C260 655 170 635 170 585 Z",
    extra: () =>
      [[300, 360], [345, 330], [455, 330], [500, 360], [400, 320]]
        .map(([x, y]) => `<path d="M400 250 Q${(x + 400) / 2 + (x < 400 ? -12 : x > 400 ? 12 : 0)} ${(y + 250) / 2} ${x} ${y}" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`)
        .join("") +
      `<path d="M380 210 Q400 160 420 210" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`,
    eyes: [345, 470, 455, 470],
    mouth: 560,
    oMouth: true,
  },
  "shumai-shorty": {
    body: "M225 340 C225 300 575 300 575 340 L598 585 C598 645 202 645 202 585 Z",
    extra: (c, alt) => `
      <ellipse cx="400" cy="330" rx="175" ry="42" fill="${alt}" stroke="${INK}" stroke-width="14"/>
      <path d="M225 340 q22 26 44 0 q22 26 44 0 q22 26 44 0 q22 26 44 0 q22 26 44 0 q22 26 44 0 q22 26 44 0 q22 26 44 0" fill="none" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>
      <circle cx="400" cy="318" r="14" fill="${INK}"/>`,
    eyes: [345, 460, 455, 460],
    brows: true,
    mouth: 545,
  },
};

const variantColors = {
  classic: { "bao-bandit": "#FFF1D6", "gyoza-goblin": "#F7D58B", "xiao-long-boo": "#FFFFFF" },
  electric: "#7B2CFF",
  neon: "#C1FF00",
};
const altFill = (c) => (c === "#7B2CFF" ? "#C1FF00" : "#7B2CFF");

function face(shape, view) {
  const [lx, ly, rx, ry] = shape.eyes;
  const eye = (x, y, closed) =>
    closed
      ? `<path d="M${x - 22} ${y + 4} q22 -26 44 0" fill="none" stroke="${shape.maskEyes ? "#fff" : INK}" stroke-width="12" stroke-linecap="round"/>`
      : `<ellipse cx="${x}" cy="${y}" rx="19" ry="25" fill="${shape.maskEyes ? "#fff" : INK}"/><circle cx="${x + 6}" cy="${y - 8}" r="7" fill="${shape.maskEyes ? INK : "#fff"}"/>`;
  let s = "";
  if (view === 2) s += eye(lx, ly, true) + eye(rx, ry, true);
  else if (view === 3) s += eye(lx, ly, false) + eye(rx, ry, true);
  else s += eye(lx, ly, false) + eye(rx, ry, false);
  if (shape.brows && view !== 2)
    s += `<path d="M${lx - 30} ${ly - 52} L${lx + 18} ${ly - 36} M${rx + 30} ${ry - 52} L${rx - 18} ${ry - 36}" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`;
  s += `<ellipse cx="${lx - 52}" cy="${ly + 52}" rx="26" ry="14" fill="#FF8FB1" opacity=".7"/><ellipse cx="${rx + 52}" cy="${ry + 52}" rx="26" ry="14" fill="#FF8FB1" opacity=".7"/>`;
  const m = shape.mouth;
  if (shape.oMouth && view !== 2) s += `<ellipse cx="400" cy="${m}" rx="22" ry="28" fill="${INK}"/>`;
  else
    s += `<path d="M352 ${m - 12} Q400 ${m + 40} 448 ${m - 18}" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M420 ${m + 1} l6 22 l14 -10" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  return s;
}

function svg(slug, color, view) {
  const shape = shapes[slug];
  const t =
    view === 2
      ? `translate(400 650) scale(1.16 0.8) translate(-400 -650)`
      : view === 3
        ? `rotate(-9 400 460)`
        : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" role="img" aria-label="Placeholder illustration">
  <ellipse cx="400" cy="676" rx="${view === 2 ? 290 : 240}" ry="26" fill="${INK}" opacity=".18"/>
  <g transform="${t}">
    <path d="${shape.body}" fill="${color}" stroke="${INK}" stroke-width="14" stroke-linejoin="round"/>
    <ellipse cx="270" cy="${slug === "shumai-shorty" ? 430 : 380}" rx="34" ry="54" transform="rotate(28 270 380)" fill="#fff" opacity=".55"/>
    ${shape.extra(color, altFill(color))}
    ${face(shape, view)}
  </g>
  <text x="400" y="770" text-anchor="middle" font-family="monospace" font-size="18" fill="${INK}" opacity=".35">PLACEHOLDER ART — REPLACE WITH PHOTO</text>
</svg>`;
}

const plan = {
  "bao-bandit": ["classic", "electric", "neon"],
  "gyoza-goblin": ["classic", "electric"],
  "xiao-long-boo": ["classic", "neon"],
  "shumai-shorty": ["electric", "neon"],
};

let n = 0;
for (const [slug, variants] of Object.entries(plan)) {
  for (const v of variants) {
    const c = typeof variantColors[v] === "string" ? variantColors[v] : variantColors[v][slug];
    for (const view of [1, 2, 3]) {
      const file = join(root, slug, `${v}-${view}.svg`);
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, svg(slug, c, view));
      n++;
    }
  }
}
console.log(`Wrote ${n} placeholder images to ${root}`);
