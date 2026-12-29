/** Reads the exported pages in out/ before they are published: links, tags and the safety text. */
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const OUT = "out";
const BASE = "/orange-lab";
const pages = readdirSync(OUT, { recursive: true }).map(String).filter((file) => file.endsWith(".html"));
const read = (file) => readFileSync(join(OUT, file), "utf8");
// Next puts the same text again in its inline data, so only the visible markup counts
const visible = (file) => read(file).replace(/<script[\s\S]*?<\/script>/g, "");

assert.ok(pages.length >= 18, `only ${pages.length} pages`);

for (const page of pages) {
  const html = visible(page);
  const missingPage = /^(404|_not-found)/.test(page);
  assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, `${page}: h1`);
  const robots = html.match(/<meta name="robots"[^>]*>/g) ?? [];
  const canonical = html.match(/<link rel="canonical"[^>]*>/g) ?? [];
  if (missingPage) {
    assert.equal(robots.length, 1, `${page}: ${robots}`);
    assert.match(robots[0], /noindex/, page);
    assert.equal(canonical.length, 0, `${page}: ${canonical}`);
  } else {
    assert.ok(robots.every((tag) => !tag.includes("noindex")), `${page}: ${robots}`);
    assert.equal(canonical.length, 1, `${page}: canonical`);
  }
  for (const [, link] of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    assert.ok(link.startsWith(BASE), `${page}: ${link} is outside ${BASE}`);
    const path = join(OUT, decodeURIComponent(link.slice(BASE.length)));
    const found = existsSync(path) && (statSync(path).isFile() || existsSync(join(path, "index.html")));
    assert.ok(found, `${page}: ${link} does not exist`);
  }
}

for (const page of ["preparation", "faq", "home-visit", "tests", "tests/lipid-profile", "tests/hba1c"]) {
  assert.match(visible(`${page}/index.html`), /اسأل طبيبك/, `${page}: the diabetes warning`);
}
assert.match(visible("preparation/index.html"), /أقل من 70/);
assert.match(visible("reviews/index.html"), /الرقم بتاريخ/);
assert.match(visible("booking/index.html"), /ابعت على واتساب/);

console.log(`${pages.length} pages checked`);
