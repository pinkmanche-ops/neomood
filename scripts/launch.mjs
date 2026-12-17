// Cross-platform launcher used by the "Start NEOMOOD" files.
// Installs dependencies on first run, finds a free port, starts the site,
// waits until it actually responds, then opens the browser.
import { spawn, spawnSync } from "node:child_process";
import { existsSync, copyFileSync } from "node:fs";
import { createServer } from "node:net";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
process.chdir(root);
const isWin = process.platform === "win32";
const npm = isWin ? "npm.cmd" : "npm";

function fail(msg) {
  console.error(`\n✖ ${msg}\n`);
  process.exit(1);
}

// 1. Node version (Next.js 16 needs 20.9+)
const [maj, min] = process.versions.node.split(".").map(Number);
if (maj < 20 || (maj === 20 && min < 9)) {
  fail(`Node.js ${process.versions.node} is too old. Install the LTS version from https://nodejs.org and try again.`);
}

// 2. Env file + dependencies
if (!existsSync(".env.local") && existsSync(".env.example")) copyFileSync(".env.example", ".env.local");
if (!existsSync(join("node_modules", "next"))) {
  console.log("First run: installing (this takes a minute or two)…\n");
  const r = spawnSync(npm, ["install", "--no-audit", "--no-fund"], { stdio: "inherit", shell: isWin });
  if (r.status !== 0) fail("Installing failed (see the messages above). Check your internet connection and try again.");
}

// 3. Free port
const isFree = (port) =>
  new Promise((res) => {
    const s = createServer().once("error", () => res(false)).once("listening", () => s.close(() => res(true)));
    s.listen(port, "127.0.0.1");
  });
let port = 3000;
while (!(await isFree(port))) port++;
if (port > 3020) fail("Couldn't find a free port between 3000 and 3020.");
const url = `http://localhost:${port}`;

// 4. Start the site
console.log(`Starting NEOMOOD on ${url} …\n`);
const child = spawn(npm, ["run", "dev", "--", "-p", String(port), "-H", "localhost"], { stdio: "inherit", shell: isWin });
child.on("exit", (code) => {
  if (code) fail(`The site stopped (code ${code}). See the messages above.`);
  process.exit(0);
});
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => child.kill(sig));

// 5. Wait until it answers, then open the browser
const deadline = Date.now() + 180_000;
while (Date.now() < deadline) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(20_000) });
    if (res.status < 500) break;
  } catch {}
  await new Promise((r) => setTimeout(r, 1000));
}
const opener = isWin ? ["cmd", ["/c", "start", "", url]] : process.platform === "darwin" ? ["open", [url]] : ["xdg-open", [url]];
spawn(opener[0], opener[1], { stdio: "ignore", detached: true }).on("error", () => {}).unref();
console.log(`\n────────────────────────────────────────────\n  NEOMOOD is running:  ${url}\n  Keep this window open. Close it to stop.\n────────────────────────────────────────────\n`);
