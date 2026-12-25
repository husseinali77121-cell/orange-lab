import assert from "node:assert/strict";
import { test } from "node:test";

import { buildBookingWhatsAppMessage, dateProblem, matchesSearch, normalizeEgyptPhone } from "../src/lib/booking.ts";
import { getOpenState } from "../src/lib/hours.ts";

test("phones: Arabic digits, country code, spaces", () => {
  for (const raw of ["01012345678", "٠١٠١٢٣٤٥٦٧٨", "+20 101 234 5678", "0020-1012345678", "1012345678"]) {
    assert.equal(normalizeEgyptPhone(raw), "01012345678", raw);
  }
  for (const raw of ["0101234567", "01312345678", "", "0238123456"]) assert.equal(normalizeEgyptPhone(raw), null, raw);
});

test("search: any word order, with or without تحليل and ال", () => {
  const thyroid = "وظائف الغدة الدرقية TSH · FT4 · FT3 هرمونات";
  for (const q of ["", "غدة", "الغدة", "تحليل الغدة", "الدرقيه وظائف", "tsh", "TSH، FT4"]) {
    assert.ok(matchesSearch(thyroid, q), q);
  }
  assert.ok(!matchesSearch(thyroid, "سكر"));
  assert.ok(matchesSearch("صورة دم كاملة", "صورة الدم"));
  assert.ok(matchesSearch("فيتامين ب12", "فيتامين ب١٢"));
});

test("dates: past, too far, and the branch's closed days", () => {
  const check = (d: string, t: "lab" | "home") => dateProblem(d, t, "2026-12-24", "2027-02-22");
  assert.equal(check("", "lab"), null);
  assert.match(check("2026-12-20", "home") ?? "", /فات/);
  assert.match(check("2027-06-01", "home") ?? "", /بعيد/);
  assert.match(check("2026-12-24", "lab") ?? "", /مغلق/); // Thursday
  assert.match(check("2026-12-25", "lab") ?? "", /مغلق/); // Friday
  assert.equal(check("2026-12-25", "home"), null);
  assert.equal(check("2026-12-26", "lab"), null);
  assert.match(dateProblem("2026-12-26", "lab", "2026-12-26", "2027-02-22", 22) ?? "", /قفل/);
  assert.equal(dateProblem("2026-12-26", "lab", "2026-12-26", "2027-02-22", 21), null);
  assert.equal(dateProblem("2026-12-26", "home", "2026-12-26", "2027-02-22", 23), null);
});

test("message without chosen tests says so", () => {
  const text = buildBookingWhatsAppMessage({
    patientName: "مثال", phone: "01012345678", serviceType: "lab", tests: [], area: "", address: "",
    preferredDate: "", preferredSlot: "", notes: "",
  });
  assert.match(text, /أسماء التحاليل: هنحددها على واتساب/);
});

test("opening hours in Cairo", () => {
  assert.equal(getOpenState(new Date("2026-12-26T08:00:00Z")).isOpen, true); // Saturday 10:00
  assert.equal(getOpenState(new Date("2026-12-26T20:00:00Z")).isOpen, false); // 22:00
  assert.equal(getOpenState(new Date("2026-12-24T10:00:00Z")).isOpen, false); // Thursday
  assert.match(getOpenState(new Date("2026-12-23T21:00:00Z")).short, /السبت/);
});
