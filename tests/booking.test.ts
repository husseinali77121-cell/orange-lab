import assert from "node:assert/strict";
import { test } from "node:test";

import {
  ANY_SLOT, EARLY_SLOT, TIME_SLOTS, buildBookingWhatsAppMessage, dateProblem, isLateForFasting, matchesSearch,
  normalizeEgyptPhone, normalizePhone, slotProblem, slotsFor, type BookingInput,
} from "../src/lib/booking.ts";
import { CLOSED_DATES, CLOSE_HOUR, OPEN_DAYS, OPEN_HOUR, getOpenState } from "../src/lib/hours.ts";

const BOOKING: BookingInput = {
  patientName: "مثال", phone: "01012345678", serviceType: "lab", tests: [], area: "", address: "",
  preferredDate: "", preferredSlot: "", notes: "",
};

test("phones: Arabic digits, country code, spaces", () => {
  for (const raw of ["01012345678", "٠١٠١٢٣٤٥٦٧٨", "+20 101 234 5678", "0020-1012345678", "1012345678"]) {
    assert.equal(normalizeEgyptPhone(raw), "01012345678", raw);
  }
  assert.equal(normalizeEgyptPhone("۰۱۰۱۲۳۴۵۶۷۸"), "01012345678"); // Persian digits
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
  const text = buildBookingWhatsAppMessage(BOOKING);
  assert.match(text, /أسماء التحاليل: هنحددها على واتساب/);
});

test("opening hours in Cairo", () => {
  assert.equal(getOpenState(new Date("2026-12-26T08:00:00Z")).isOpen, true); // Saturday 10:00
  assert.equal(getOpenState(new Date("2026-12-26T20:00:00Z")).isOpen, false); // 22:00
  assert.equal(getOpenState(new Date("2026-12-24T10:00:00Z")).isOpen, false); // Thursday
  assert.match(getOpenState(new Date("2026-12-23T21:00:00Z")).short, /السبت/);
});

test("phones: numbers from abroad need their country code", () => {
  assert.equal(normalizePhone("01012345678"), "01012345678");
  assert.equal(normalizePhone("+20 101 234 5678"), "01012345678");
  assert.equal(normalizePhone("+966 50 123 4567"), "+966501234567");
  assert.equal(normalizePhone("00971501234567"), "+971501234567");
  for (const raw of ["0501234567", "966501234567", "+20238123456", "+123", ""]) assert.equal(normalizePhone(raw), null, raw);
});

test("a slot of today that is over is refused", () => {
  const today = "2026-12-26";
  const [morning, noon, evening] = TIME_SLOTS;
  assert.equal(slotProblem(today, morning, today, 11), null);
  assert.match(slotProblem(today, morning, today, 12) ?? "", /فات/);
  assert.match(slotProblem(today, EARLY_SLOT, today, 9) ?? "", /فات/);
  assert.equal(slotProblem(today, noon, today, 15), null);
  assert.match(slotProblem(today, noon, today, 16) ?? "", /فات/);
  assert.equal(slotProblem(today, evening, today, 21), null);
  assert.match(slotProblem(today, evening, today, 22) ?? "", /فات/);
  assert.equal(slotProblem(today, ANY_SLOT, today, 23), null);
  assert.equal(slotProblem("2026-12-27", morning, today, 20), null);
  assert.equal(slotProblem("", morning, today, 20), null);
});

test("the slot before the branch opens is for home visits", () => {
  assert.ok(!slotsFor("lab").includes(EARLY_SLOT));
  assert.equal(slotsFor("home")[0], EARLY_SLOT);
  assert.deepEqual(slotsFor("lab").filter(isLateForFasting), [TIME_SLOTS[1], TIME_SLOTS[2]]);
});

test("the message carries everything the visitor typed", () => {
  const text = buildBookingWhatsAppMessage({
    ...BOOKING, serviceType: "home", area: "الحصري", address: "فيلا 12", preferredDate: "2026-12-27",
    preferredSlot: EARLY_SLOT, notes: "مريض سكر", otherTest: "ANA", tests: [{ slug: "cbc", nameAr: "صورة دم كاملة" }],
  });
  for (const part of [
    "سحب عينات منزلي", "أسماء التحاليل: صورة دم كاملة، ANA", "الاسم: مثال", "الموبايل: 01012345678", "المنطقة: الحصري",
    "العنوان: فيلا 12", "التاريخ المناسب: 2026-12-27", EARLY_SLOT, "ملاحظات: مريض سكر",
  ]) assert.ok(text.includes(part), part);
  const lab = buildBookingWhatsAppMessage({ ...BOOKING, notes: "سونار" });
  assert.match(lab, /زيارة المعمل/);
  assert.match(lab, /مكتوبة في الملاحظات/);
  assert.doesNotMatch(lab, /العنوان|المنطقة|التاريخ/);
});

test("hours: Saturday to Wednesday, 9 to 22", () => {
  assert.deepEqual([...OPEN_DAYS].sort(), [0, 1, 2, 3, 6]);
  assert.deepEqual([OPEN_HOUR, CLOSE_HOUR], [9, 22]);
  assert.equal(getOpenState(new Date("2026-12-26T06:59:00Z")).isOpen, false); // 08:59
  assert.equal(getOpenState(new Date("2026-12-26T07:00:00Z")).isOpen, true); // 09:00
  assert.equal(getOpenState(new Date("2026-12-26T19:59:00Z")).isOpen, true); // 21:59
});

test("an extra day off closes the branch and its booking", () => {
  const closed = { "2026-12-26": "إجازة", "2026-12-27": "إجازة" };
  const state = getOpenState(new Date("2026-12-26T08:00:00Z"), closed);
  assert.equal(state.isOpen, false);
  assert.match(state.short, /الاثنين/);
  const check = (type: "lab" | "home") => dateProblem("2026-12-27", type, "2026-12-26", "2027-02-22", 10, closed);
  assert.match(check("lab") ?? "", /مغلق اليوم ده/);
  assert.equal(check("home"), null);
  for (const day of Object.keys(CLOSED_DATES)) assert.match(day, /^\d{4}-\d{2}-\d{2}$/);
});
