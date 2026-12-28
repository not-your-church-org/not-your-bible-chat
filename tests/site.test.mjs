import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");

test("no AI, Stripe, or sync Netlify backend functions remain", () => {
  const funcs = fs.readdirSync(path.join(ROOT, "netlify/functions")).filter((f) => !f.startsWith("."));
  const libs = fs.readdirSync(path.join(ROOT, "lib")).filter((f) => !f.startsWith("."));
  assert.deepEqual(funcs, []);
  assert.deepEqual(libs, []);
});

test("no public Admin Studio in www/index.html or mobile/index.html", () => {
  for (const rel of ["www/index.html", "mobile/index.html"]) {
    const html = read(rel);
    assert.doesNotMatch(html, /id="view-admin"/);
    assert.doesNotMatch(html, /data-tab="admin"/);
    assert.doesNotMatch(html, /netlify\.app|generativelanguage\.googleapis\.com/i);
  }
});

test("legal docs are synced, have no TODO_LAUNCH, and match local-only free model", () => {
  const priv = read("shared/privacy.html");
  const terms = read("shared/terms.html");
  for (const rel of ["public/privacy.html", "www/privacy.html", "mobile/privacy.html"]) {
    assert.equal(read(rel), priv, `${rel} must match shared/privacy.html`);
    assert.doesNotMatch(read(rel), /TODO_LAUNCH|Anthropic|Stripe|Netlify Blobs|Resend/i);
    assert.match(read(rel), /11constantindan@gmail\.com/);
  }
  for (const rel of ["public/terms.html", "www/terms.html", "mobile/terms.html"]) {
    assert.equal(read(rel), terms, `${rel} must match shared/terms.html`);
    assert.doesNotMatch(read(rel), /TODO_LAUNCH|Anthropic|Stripe|Netlify Blobs|Resend/i);
    assert.match(read(rel), /11constantindan@gmail\.com/);
  }
});

test("landing page is English-only with simplified 988 safety notice and no Start free copy", () => {
  const html = read("www/index.html");
  assert.match(html, /<html lang="en">/);
  assert.match(html, /This is not a therapy session\. In acute crisis call 988 \(US\/CA\)/);
  assert.doesNotMatch(html, /Start free/i);
});
