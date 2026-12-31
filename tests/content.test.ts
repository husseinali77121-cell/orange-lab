import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { FASTING_META, fastingTimeNote, matchesSearch, slotsFor } from "../src/lib/booking.ts";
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
  for (const query of ["SMA", "ASMA", "vitamin c", "CMV"]) assert.deepEqual(find(query), [], query);
  // These joined the guide on 31 Dec 2026: each finds its own test and nothing else
  assert.equal(find("PT")[0], "coagulation"); // the start of PTH too, after it
  for (const [query, slug] of [["PSA", "psa"], ["beta hcg", "pregnancy"], ["RF", "rheumatoid"], ["AFP", "tumor-markers"]]) {
    assert.deepEqual(find(query), [slug], query);
  }
  assert.deepEqual(find("فيتامين د"), ["vitamin-d"]);
});

test("fasting: which tests need it, and for how long", () => {
  const rule = Object.fromEntries(TEST_SEED.map((item) => [item.slug, item.fasting]));
  assert.deepEqual(
    Object.keys(rule).filter((slug) => rule[slug] === "required").sort(),
    ["fbs-ppbs", "glucose-tolerance", "insulin-homa"],
  );
  assert.deepEqual(
    Object.keys(rule).filter((slug) => rule[slug] === "recommended").sort(),
    ["calcium", "iron-ferritin", "lipid-profile"],
  );
  assert.equal(rule["female-hormones"], "doctor");
  for (const item of TEST_SEED) {
    if (item.fasting === "none") assert.doesNotMatch(item.preparation, /^(يفضل )?صيام/, item.slug);
    assert.equal(FASTING_META[item.fasting].warn, item.fasting !== "none" && item.fasting !== "ask");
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
  assert.deepEqual(TEST_SEED.filter(isFastingTest).length, 6);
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

test("the preparation table covers every test that has an instruction, and says what to do about the others", () => {
  const table = PREP_SEED.map((item) => item.testNameEn).join(" · ").toLowerCase();
  assert.ok(PREP_SEED.some((item) => item.testName === "أي تحليل تاني" && /كلّمنا/.test(item.instruction)));
  for (const item of TEST_SEED) {
    if (item.fasting === "ask" && !item.needsPrep) continue;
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

test("guide: the tests people ask for most are in it", () => {
  const expected: [string, string][] = [
    ["حمل", "pregnancy"], ["تحليل حمل رقمي", "pregnancy"], ["جرثومة المعدة", "h-pylori"], ["جرثومه المعده", "h-pylori"], ["H pylori", "h-pylori"],
    ["PSA", "psa"], ["البروستاتا", "psa"], ["فصيلة دم", "blood-group"], ["فصيله الدم", "blood-group"], ["سيولة", "coagulation"], ["d-dimer", "coagulation"],
    ["السائل المنوي", "semen"], ["روماتويد", "rheumatoid"], ["ايدز", "hiv"], ["دلالات اورام", "tumor-markers"], ["مخزون المبيض", "amh"],
    ["تيفود", "typhoid-brucella"], ["انيميا الفول", "g6pd"], ["كورتيزول", "cortisol"], ["زنك", "magnesium-zinc"], ["قطط", "toxoplasma"],
    ["منحنى السكر", "glucose-tolerance"], ["دم خفي", "occult-blood"], ["حساسية القمح", "celiac"], ["مزرعة حلق", "other-cultures"],
  ];
  for (const [query, slug] of expected) assert.ok(find(query).includes(slug), `${query} -> ${find(query)}`);
  // The everyday searches of the first twenty are not crowded by the new ones
  assert.deepEqual(find("فيتامين د"), ["vitamin-d"]);
  assert.deepEqual(find("cbc"), ["cbc"]);
  assert.equal(find("الغدة الدرقية")[0], "thyroid"); // the parathyroid is another gland, and comes after it
});

test("guide: a test the lab wrote no instruction for never says it needs no fasting", () => {
  const asked = TEST_SEED.filter((item) => item.fasting === "ask");
  // Dr. Hussein's answer of 31 Dec 2026: 17 need no fasting, and these stay confirmed at booking
  assert.deepEqual(asked.map((item) => item.slug).sort(), [
    "cortisol", "h-pylori", "magnesium-zinc", "occult-blood", "pancreas", "psa", "pth", "testosterone",
  ]);
  for (const item of asked) {
    assert.doesNotMatch(item.preparation + item.fastingNote, /لا يحتاج|مش محتاج/, item.slug);
    if (!item.needsPrep) assert.match(item.preparation, /بنأكد لك/, item.slug);
  }
  assert.doesNotMatch(FASTING_META.ask.label, /لا يحتاج/);
});

test("guide: the 17 tests that need no fasting say so everywhere, and still ask about medicines", () => {
  const free = [
    "pregnancy", "tumor-markers", "blood-group", "coagulation", "g6pd", "hb-electrophoresis", "rheumatoid", "asot",
    "typhoid-brucella", "hiv", "syphilis", "toxoplasma", "ige", "celiac", "amh", "microalbumin", "calprotectin",
  ];
  assert.equal(new Set(free).size, 17);
  for (const slug of free) {
    const item = TEST_SEED.find((test) => test.slug === slug)!;
    assert.equal(item.fasting, "none", slug);
    assert.equal(item.fastingNote, "لا يحتاج صيام", slug);
    assert.match(item.preparation, /^لا يحتاج صيام\. بلّغنا بأدويتك المعتادة/, slug);
    assert.ok(!isFastingTest(item), slug);
    const row = PREP_SEED.find((line) => line.testNameEn.split(" · ").includes(item.nameEn.split(" · ")[0]));
    assert.match(row?.instruction ?? "", /^لا يحتاج صيام/, slug);
  }
  for (const slug of ["microalbumin", "calprotectin"]) {
    assert.match(TEST_SEED.find((test) => test.slug === slug)!.preparation, /طريقة أخد العينة وقت الحجز/);
  }
});

test("the fasting reminder speaks of the visit that was chosen", () => {
  const [morning, afternoon] = [slotsFor("home")[0], slotsFor("home")[2]];
  assert.match(fastingTimeNote("lab", morning), /تيجي/);
  assert.doesNotMatch(fastingTimeNote("home", morning), /تيجي/);
  assert.match(fastingTimeNote("home", morning), /زيارة/);
  for (const type of ["lab", "home"] as const) assert.match(fastingTimeNote(type, afternoon), /متأخر على الصيام/);
  const form = readFileSync(new URL("../src/components/BookingForm.tsx", import.meta.url), "utf8");
  assert.equal(form.match(/<FastingReminder [^>]*type=/g)!.length, 2);
});
