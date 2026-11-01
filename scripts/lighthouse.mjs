// Median mobile Lighthouse over several runs: one run varies too much to trust.
// Usage, after `npm run build`: npm run lh [runs] [outDir]
import { execFileSync, spawn } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const RUNS = Number(process.argv[2] ?? 3);
const OUT = resolve(process.argv[3] ?? "test-results/lighthouse");
const PORT = 4190;
const PAGES = { home: "", shop: "shop/", category: "category/toys/", checkout: "checkout/", "home-en": "en/", "shop-en": "en/shop/" };
const median = (values) => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];

mkdirSync(OUT, { recursive: true });
const server = spawn(process.execPath, ["tests/e2e/static-server.mjs", String(PORT)], { stdio: "ignore" });
await new Promise((r) => setTimeout(r, 1500));

const rows = [];
try {
  for (const [name, path] of Object.entries(PAGES)) {
    const runs = [];
    for (let i = 0; i < RUNS; i++) {
      const file = join(OUT, `${name}-${i}.json`);
      try {
        execFileSync(
          "npx",
          [
            "-y", "lighthouse@12", `http://127.0.0.1:${PORT}/${path}`, "--quiet", "--form-factor=mobile",
            "--only-categories=performance,accessibility,best-practices,seo", "--output=json", `--output-path=${file}`,
            "--chrome-flags=--headless=new --no-sandbox",
          ],
          { stdio: "ignore", shell: process.platform === "win32" },
        );
      } catch {
        // Chrome's temp folder cleanup fails on Windows after the report is written.
      }
      runs.push(JSON.parse(readFileSync(file, "utf8")));
    }
    const num = (id) => median(runs.map((r) => r.audits[id].numericValue));
    const score = (id) => median(runs.map((r) => Math.round((r.categories[id].score ?? 0) * 100)));
    rows.push({
      page: name,
      perf: score("performance"),
      perfAll: runs.map((r) => Math.round((r.categories.performance.score ?? 0) * 100)).join("/"),
      a11y: score("accessibility"),
      seo: score("seo"),
      fcp: `${(num("first-contentful-paint") / 1000).toFixed(1)}s`,
      lcp: `${(num("largest-contentful-paint") / 1000).toFixed(1)}s`,
      tbt: `${Math.round(num("total-blocking-time"))}ms`,
      cls: num("cumulative-layout-shift").toFixed(3),
      kib: Math.round(num("total-byte-weight") / 1024),
    });
  }
} finally {
  server.kill();
}
console.table(rows);
