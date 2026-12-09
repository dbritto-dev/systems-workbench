// Accessibility check: axe (WCAG 2.2 A/AA rules) on lessons in English and Spanish, light and dark, at 1100 and 390 px.
// Serve the built site first (pnpm build && pnpm preview), then:
//   CHROMIUM_PATH=/opt/pw-browsers/chromium node tools/axe-check.cjs [baseUrl] [slug ...]   (slugs: separate or a,b,c)
// With no slug it checks every lesson; "--index" checks the two collection pages instead. Each page is loaded, the
// machine scrolled into view (its live code starts there), every <details> opened, and axe run on the whole document.
// Prints each violation with up to three of its nodes; exits 1 if there is any.
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const lessons = require("../workbench/collection/lessons.json");

const AXE = fs.readFileSync(path.join(__dirname, "../node_modules/axe-core/axe.min.js"), "utf8");
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const isUrl = (a) => /^https?:\/\//.test(a);
const args = process.argv.slice(2);
const BASE = (args.find(isUrl) || "http://localhost:4321/").replace(/\/?$/, "/");
const names = args.filter((a) => !isUrl(a)).flatMap((a) => a.split(",")).filter(Boolean);
const known = new Set(lessons.map((l) => l.slug));
const unknown = names.filter((s) => s !== "--index" && !known.has(s));
if (unknown.length) { console.error(`unknown lesson(s): ${unknown.join(", ")}`); process.exit(1); }
const pages = names.includes("--index") ? ["", "es/"]
  : (names.length ? names : [...known]).flatMap((s) => [`lessons/${s}/`, `es/lessons/${s}/`]);

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  let bad = 0, runs = 0;
  for (const scheme of ["light", "dark"]) for (const width of [1100, 390]) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    for (const p of pages) {
      const res = await page.goto(BASE + p, { waitUntil: "load" });
      if (!res || !res.ok()) { bad++; console.log(`✗ /${p} ${scheme} ${width}: HTTP ${res ? res.status() : "no response"}`); continue; }
      await page.evaluate(() => document.querySelector(".iso-stage")?.scrollIntoView());
      await page.waitForTimeout(700);
      await page.evaluate(() => document.querySelectorAll("details").forEach((d) => (d.open = true)));
      await page.addScriptTag({ content: AXE });
      const r = await page.evaluate((values) => window.axe.run(document, { runOnly: { type: "tag", values } }), TAGS);
      runs++;
      for (const v of r.violations) {
        bad++;
        console.log(`✗ /${p} ${scheme} ${width}: ${v.id} — ${v.help}`);
        for (const node of v.nodes.slice(0, 3)) console.log(`    ${node.target.join(" ")}`);
      }
    }
    await ctx.close();
  }
  await browser.close();
  console.log(`\n${runs} page runs (${pages.length} pages × light, dark × 1100, 390 px)`);
  console.log(bad ? `${bad} violation(s)` : "no violations");
  process.exit(bad ? 1 : 0);
})();
