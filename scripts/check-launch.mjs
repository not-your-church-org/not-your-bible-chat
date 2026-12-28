#!/usr/bin/env node
// Launch-readiness verification for local-only, free Not Your Bible Chat.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
let failCount = 0;
const pass = (m) => console.log(`  [PASS] ${m}`);
const fail = (m) => { failCount++; console.error(`  [FAIL] ${m}`); };

for (const rel of ["www/privacy.html", "www/terms.html", "mobile/privacy.html", "mobile/terms.html"]) {
  const txt = fs.readFileSync(path.join(ROOT, rel), "utf8");
  if (/TODO_LAUNCH/i.test(txt)) fail(`${rel} still contains TODO_LAUNCH`);
  else pass(`${rel} has no TODO_LAUNCH placeholders`);
  if (/\b(Anthropic|Stripe|Netlify Blobs)\b/i.test(txt)) fail(`${rel} still mentions removed AI/payment provider`);
  else pass(`${rel} has no removed AI/payment providers`);
}

for (const rel of ["www/index.html", "mobile/index.html"]) {
  const html = fs.readFileSync(path.join(ROOT, rel), "utf8");
  if (!html.includes("Content-Security-Policy")) fail(`${rel} missing CSP`);
  else pass(`${rel} has a Content-Security-Policy`);
  if (/id="view-admin"|data-tab="admin"/.test(html)) fail(`${rel} still exposes public Admin Studio`);
  else pass(`${rel} has no public Admin Studio`);
  if (/netlify\.app|generativelanguage\.googleapis\.com/i.test(html)) fail(`${rel} CSP still references removed AI/Netlify host`);
  else pass(`${rel} CSP has no removed AI/Netlify hosts`);
}

if (failCount > 0) {
  console.error(`\nLaunch check failed (${failCount} issue(s)).`);
  process.exit(1);
}
console.log("\nAll local-only launch checks passed.");
