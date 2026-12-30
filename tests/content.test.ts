import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { FASTING_META, matchesSearch } from "../src/lib/booking.ts";
import { FAQ_SEED, HOME_VISIT_TIPS, PREP_SEED, TEST_SEED, isFastingTest, testSearchText } from "../src/lib/content.ts";
import { DIABETES_FASTING, DIABETES_FASTING_SHORT, GENERAL_PREP_RULES, SITE, telLink, waLink } from "../src/lib/site.ts";
import { TEST_PAGES } from "../src/lib/test-pages.ts";

const find = (query: string) =>
  TEST_SEED.filter((item) => matchesSearch(testSearchText(item), query)).map((item) => item.slug);

test("search: the everyday names find their test", () => {
  const expected: [string, string][] = [
    ["فيتامين دي", "vitamin-d"], ["vit d", "vitamin-d"], ["د3", "vitamin-d"], ["d3", "vitamin-d"],
    ["كرياتينين", "kidney-function"], ["يوريا", "kidney-function"], ["يوريك", "kidney-function"], ["نقرس", "kidney-function"],
    ["SGPT", "liver-function"], ["SGOT", "liver-function"], ["GPT", "liver-function"], ["ALT", "liver-function"],
    ["AST", "liver-function"], ["بيليروبين", "liver-function"], ["صفرا", "liver-function"],
    ["كولسترول", "lipid-profile"], ["كوليسترول", "lipid-profile"], ["ليبيد", "lipid-profile"], ["lipid", "lipid-profile"],
    ["فيريتين", "iron-ferritin"], ["ferritin", "iron-ferritin"], ["ب 12", "vitamin-b12"], ["B12", "vitamin-b12"], ["b-12", "vitamin-b12"],
    ["فيتامين ب۱۲", "vitamin-b12"], ["سكر صايم", "fbs-ppbs"], ["سكر فاطر", "fbs-ppbs"], ["التراكمي", "hba1c"], ["T4", "thyroid"],
    ["فيروس سي", "hepatitis"], ["HCV", "hepatitis"], ["صورة دم", "cbc"], ["هيموجلوبين", "cbc"], ["CRP", "esr-crp"],
    ["صوديوم", "electrolytes"], ["هرمون اللبن", "female-hormones"], ["HOMA-IR", "insulin-homa"], ["Uric acid", "kidney-function"],
  ];
  for (const [query, slug] of expected) assert.ok(find(query).includes(slug), `${query} -> ${find(query)}`);
  assert.deepEqual(find("املاح").sort(), ["electrolytes", "urine-analysis"]);
});

test("search: short codes do not land inside other words", () => {
  assert.deepEqual(find("AST"), ["liver-function"]); // not fASTing
  assert.deepEqual(find("ALT"), ["liver-function"]);
  assert.deepEqual(find("ANA"), []); // not ANAlysis
  for (const query of ["PSA", "PT", "SMA", "ASMA", "vitamin c", "beta hcg"]) assert.deepEqual(find(query), [], query);
  assert.deepEqual(find("فيتامين د"), ["vitamin-d"]);
});

test("fasting: which tests need it, and for how long", () => {
  const rule = Object.fromEntries(TEST_SEED.map((item) => [item.slug, item.fasting]));
  assert.deepEqual(
    Object.keys(rule).filter((slug) => rule[slug] === "required").sort(),
    ["fbs-ppbs", "insulin-homa"],
  );
  assert.deepEqual(
    Object.keys(rule).filter((slug) => rule[slug] === "recommended").sort(),
    ["calcium", "iron-ferritin", "lipid-profile"],
  );
  assert.equal(rule["female-hormones"], "doctor");
  for (const item of TEST_SEED) {
    if (item.fasting === "none") assert.doesNotMatch(item.preparation, /^(يفضل )?صيام/, item.slug);
    assert.equal(FASTING_META[item.fasting].warn, item.fasting !== "none");
  }
  const seed = (slug: string) => TEST_SEED.find((item) => item.slug === slug)!;
  const prep = (en: string) => PREP_SEED.find((item) => item.testNameEn.startsWith(en))!.instruction;
  for (const text of [seed("fbs-ppbs").preparation, seed("insulin-homa").preparation, prep("FBS"), prep("Insulin"), TEST_PAGES.hba1c.prepare.join()]) {
    assert.match(text, /صيام 8–12 ساعة/);
  }
  for (const slug of ["fbs-ppbs", "insulin-homa"]) assert.match(seed(slug).fastingNote, /صيام 8–12 ساعة/);
  for (const text of [seed("lipid-profile").preparation, seed("lipid-profile").fastingNote, prep("Lipid"), TEST_PAGES["lipid-profile"].prepare.join()]) {
    assert.match(text, /9–12 ساعة/);
  }
  // One figure per test everywhere, the same as the price list app
  const all = JSON.stringify([TEST_SEED, PREP_SEED, FAQ_SEED, TEST_PAGES, GENERAL_PREP_RULES, HOME_VISIT_TIPS]);
  assert.deepEqual([...new Set(all.match(/\d+–\d+ (?:ساعة|ساعات)/g))].sort(), ["8–12 ساعة", "9–12 ساعة"]);
  assert.match(prep("PPBS"), /ساعتين من أول لقمة/);
});

test("fasting means water only", () => {
  const rule = GENERAL_PREP_RULES[0];
  for (const word of ["مياه بس", "شاي", "قهوة", "حتى من غير سكر", "لبان", "سجاير"]) assert.match(rule, new RegExp(word));
});

test("diabetes: no page tells a fasting patient to take the medicine as usual", () => {
  const lipid = TEST_SEED.find((item) => item.slug === "lipid-profile")!;
  const places = [
    lipid.preparation,
    PREP_SEED.find((item) => item.testNameEn === "Lipid profile")!.instruction,
    TEST_PAGES["lipid-profile"].prepare.join(" "),
    TEST_PAGES.hba1c.prepare.join(" "),
    FAQ_SEED.find((item) => item.question.includes("أصوم"))!.answer,
    HOME_VISIT_TIPS.join(" "),
    DIABETES_FASTING.join(" "),
    DIABETES_FASTING_SHORT,
  ];
  for (const text of places) {
    assert.match(text, /سكر/, text);
    assert.match(text, /اسأل طبيبك/, text);
    assert.doesNotMatch(text, /أدويتك( المعتادة)? فقط/, text);
  }
  assert.match(DIABETES_FASTING.join(" "), /أقل من 70/);
  assert.match(DIABETES_FASTING.join(" "), /أول ميعاد/);
  // The booking and the catalogue show it with every fasting test
  assert.deepEqual(TEST_SEED.filter(isFastingTest).length, 5);
  for (const file of ["BookingForm", "TestsExplorer"]) {
    assert.match(readFileSync(new URL(`../src/components/${file}.tsx`, import.meta.url), "utf8"), /\{DIABETES_FASTING_SHORT\}/);
  }
});

test("other instructions that change a result", () => {
  const thyroid = TEST_SEED.find((item) => item.slug === "thyroid")!;
  assert.match(thyroid.preparation, /قبل جرعة اليوم/);
  assert.match(TEST_PAGES.thyroid.prepare.join(), /قبل جرعة اليوم/);
  assert.match(GENERAL_PREP_RULES.join(), /بيوتين/);
  for (const slug of ["urine-culture", "blood-culture"]) {
    assert.match(TEST_SEED.find((item) => item.slug === slug)!.preparation, /قبل (بدء|بداية) المضاد الحيوي/);
  }
  assert.match(TEST_SEED.find((item) => item.slug === "urine-culture")!.preparation, /معقم/);
});

test("the preparation table covers every test of the catalogue", () => {
  const table = PREP_SEED.map((item) => item.testNameEn).join(" · ").toLowerCase();
  for (const item of TEST_SEED) {
    const first = item.nameEn.split(/\s*[·–&]\s*/)[0].toLowerCase().replace(/^25-oh /, "");
    assert.ok(table.includes(first), `${item.slug}: ${first}`);
  }
  assert.equal(new Set(PREP_SEED.map((item) => item.testNameEn)).size, PREP_SEED.length);
});

test("tests with something to do first are in the preparation filter", () => {
  for (const slug of ["urine-culture", "urine-analysis", "stool-analysis", "blood-culture", "thyroid"]) {
    assert.ok(TEST_SEED.find((item) => item.slug === slug)!.needsPrep, slug);
  }
});

test("every test page belongs to a test, and slugs are unique", () => {
  const slugs = TEST_SEED.map((item) => item.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const slug of Object.keys(TEST_PAGES)) assert.ok(slugs.includes(slug), slug);
});

test("the lab's number, everywhere it is used", () => {
  assert.equal(SITE.whatsapp, "201032847185");
  assert.equal(telLink(), "tel:+201032847185");
  assert.equal(SITE.phoneDisplay.replace(/\s/g, ""), "01032847185");
  assert.equal(waLink("أ ب"), `https://wa.me/201032847185?text=${encodeURIComponent("أ ب")}`);
  assert.match(FAQ_SEED.map((item) => item.answer).join(), /01032847185/);
});
