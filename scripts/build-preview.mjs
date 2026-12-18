// Builds a no-server version of the site into /preview:
// a folder you can open by double-clicking index.html (no Node needed to view it).
// Cart, pages, gallery and countdown work; checkout, signups and discount codes
// need the full Next.js site and show a notice instead.
import { build } from "esbuild";
import { execSync } from "node:child_process";
import { cpSync, mkdirSync, rmSync, writeFileSync, readdirSync, statSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "preview");
const shim = (f) => join(root, "scripts/preview", f);
const mode = process.env.NEXT_PUBLIC_STORE_MODE ?? "";

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

await build({
  entryPoints: [shim("main.tsx")],
  bundle: true,
  minify: true,
  format: "iife", // classic script: works from file:// where ES modules are blocked
  target: ["es2020"],
  outfile: join(out, "app.js"),
  jsx: "automatic",
  tsconfig: join(root, "tsconfig.json"),
  alias: {
    "next/link": shim("next-link.tsx"),
    "next/image": shim("next-image.tsx"),
    "next/navigation": shim("next-navigation.ts"),
    "server-only": shim("empty.ts"),
  },
  define: {
    "process.env.NODE_ENV": '"production"',
    "process.env.NEXT_PUBLIC_STORE_MODE": JSON.stringify(mode),
    "process.env.NEXT_PUBLIC_STATIC_PREVIEW": '"1"',
  },
  logOverride: { "unsupported-directive": "silent" },
  logLevel: "warning",
});

execSync(`npx @tailwindcss/cli -i src/app/globals.css -o preview/app.css --minify`, { cwd: root, stdio: "inherit" });

// Images used by the live products and the hero
cpSync(join(root, "public/brand"), join(out, "brand"), { recursive: true, filter: (s) => !s.endsWith(".txt") });
// Copy only folders that real products point to (literal "/products/<folder>/" paths in the catalog files)
const catalogText = ["src/data/products.ts"].map((f) => readFileSync(join(root, f), "utf8")).join("\n");
const usedDirs = new Set([...catalogText.matchAll(/["']\/products\/([\w-]+)\//g)].map((m) => m[1]));
const productsDir = join(root, "public/products");
for (const dir of readdirSync(productsDir)) {
  if (!statSync(join(productsDir, dir)).isDirectory() || !usedDirs.has(dir)) continue;
  cpSync(join(productsDir, dir), join(out, "products", dir), { recursive: true });
}

writeFileSync(
  join(out, "index.html"),
  `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>NEOMOOD — Squeeze Your Mood.</title>
<meta name="description" content="NEOMOOD squishy toys. Meet the Dumpling Gang: Side-Eye Dumpling, Petty Pink, Cheeky Peach, Spicy Red, Blue Mood, Shook Bun and Golden Flex. Squeeze Your Mood.">
<meta name="keywords" content="NEOMOOD, neomood, squishy, squishies, dumpling squishy, bao squishy, squishy toys, Dumpling Gang">
<meta property="og:title" content="NEOMOOD — Squeeze Your Mood.">
<meta property="og:description" content="Collectible squishy toys. Meet the Dumpling Gang.">
<meta property="og:type" content="website">
<meta name="claude:search" content="Preview of the NEOMOOD online store for collectible squishy toys. Browse the dumpling squishy, view the product gallery, fill a cart and see the drop countdown. Bold purple, neon lime and black streetwear-style design.">
<meta name="theme-color" content="#151515">
<link rel="icon" href="brand/icon-64.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&family=Unbounded:wght@500;700;900&display=swap">
<link rel="stylesheet" href="app.css">
<style>:root{--font-unbounded:"Unbounded";--font-nunito:"Nunito"}</style>
</head>
<body>
<div id="root"><p style="font:700 18px system-ui;padding:40px;text-align:center">Loading NEOMOOD…</p></div>
<noscript><p style="padding:40px;text-align:center">Please enable JavaScript to view the NEOMOOD preview.</p></noscript>
<script src="app.js"></script>
</body>
</html>
`,
);
console.log("Preview built → preview/index.html");
