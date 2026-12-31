/** Pure helpers for bookings, phone numbers and Arabic search. */
import { CLOSED_DATES, CLOSE_HOUR, OPEN_DAYS } from "./hours.ts";

export const SERVICE_TYPES = ["lab", "home"] as const;
export type ServiceType = (typeof SERVICE_TYPES)[number];

export const SERVICE_LABEL: Record<ServiceType, string> = {
  lab: "زيارة المعمل – لاسيتيه مول",
  home: "سحب عينات منزلي",
};

export const EARLY_SLOT = "صباحي بدري (قبل 9 ص)";
const MORNING_SLOT = "صباحي (9 ص – 12 م)";
export const ANY_SLOT = "أي وقت مناسب";
export const TIME_SLOTS = [MORNING_SLOT, "بعد الظهر (12 م – 4 م)", "مسائي (4 م – 10 م)", ANY_SLOT];

/** Home visits go out before the branch opens, by booking. */
export function slotsFor(serviceType: ServiceType): string[] {
  return serviceType === "home" ? [EARLY_SLOT, ...TIME_SLOTS] : TIME_SLOTS;
}

/** The hour each slot is over, Cairo time. */
const SLOT_END: Record<string, number> = {
  [EARLY_SLOT]: 9,
  [MORNING_SLOT]: 12,
  [TIME_SLOTS[1]]: 16,
  [TIME_SLOTS[2]]: 22,
};

/** A slot of today that is already over, or null. */
export function slotProblem(date: string, slot: string, today: string, cairoHour: number): string | null {
  if (!date || date !== today || !(slot in SLOT_END) || cairoHour < SLOT_END[slot]) return null;
  return "الوقت ده فات النهارده – اختار وقت بعده أو يوم تاني.";
}

/** A fasting test booked for the afternoon or the evening means a much longer fast. */
export function isLateForFasting(slot: string): boolean {
  return slot === TIME_SLOTS[1] || slot === TIME_SLOTS[2];
}

/** What the fasting reminder says about the time: a home visit is not told to come to the branch. */
export function fastingTimeNote(serviceType: ServiceType, slot: string): string {
  if (isLateForFasting(slot)) return "الميعاد اللي اخترته متأخر على الصيام – الصباحي أريح لك.";
  return serviceType === "home"
    ? "الأفضل تختار زيارة الصبح بدري وتكون صايم من بالليل."
    : "الأفضل تيجي بدري الصبح وانت صايم من بالليل.";
}

export type BookingTestRef = { slug: string; nameAr: string };

export type BookingInput = {
  patientName: string;
  phone: string;
  serviceType: ServiceType;
  tests: BookingTestRef[];
  area: string;
  address: string;
  preferredDate: string;
  preferredSlot: string;
  notes: string;
  /** A test typed in the search box that the list does not have. */
  otherTest?: string;
};

/** Arabic (٠١٢) and Persian (۰۱۲) digits as 012. */
function latinDigits(value: string) {
  return value
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0));
}

/** Normalizes an Egyptian mobile number into 01xxxxxxxxx, or returns null. */
export function normalizeEgyptPhone(raw: string): string | null {
  // Egyptian keyboards often type Arabic digits: ٠١٠… is the same number
  let digits = latinDigits(String(raw ?? "")).replace(/[^\d]/g, "");
  if (digits.startsWith("0020")) digits = digits.slice(4);
  else if (digits.startsWith("20") && digits.length >= 12) digits = digits.slice(2);
  if (digits.length === 10 && digits.startsWith("1")) digits = `0${digits}`;
  return /^01[0125]\d{8}$/.test(digits) ? digits : null;
}

/** An Egyptian mobile as 01xxxxxxxxx, or a foreign number written with + or 00 as +xxxxxxxx; else null. */
export function normalizePhone(raw: string): string | null {
  const egyptian = normalizeEgyptPhone(raw);
  if (egyptian) return egyptian;
  const typed = latinDigits(String(raw ?? "")).trim();
  if (!/^(\+|00)/.test(typed)) return null;
  const digits = typed.replace(/[^\d]/g, "").replace(/^00/, "");
  return /^[1-9]\d{7,14}$/.test(digits) && !digits.startsWith("20") ? `+${digits}` : null;
}

export function normalizeArabic(value: string) {
  return latinDigits(String(value ?? "")) // ب١٢ is ب12
    .toLowerCase()
    .replace(/ی/g, "ي") // Persian keyboard letters
    .replace(/ک/g, "ك")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/[ىئ]/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const SKIP_WORDS = new Set(["تحليل", "تحاليل", "اختبار", "فحص", "نسبه", "قياس", "مستوي", "test", "tests"]);

/** English words that name nothing by themselves: "ANA" must not find "Urine ANAlysis". */
const GENERIC_WORDS = new Set(["analysis", "profile", "function", "complete", "count"]);

const words = (value: string) => normalizeArabic(value).split(/[^\p{L}\p{N}]+/u).filter(Boolean);

function wordMatches(token: string, word: string): boolean {
  if (/^[a-z0-9]+$/.test(word)) {
    // AST is not inside "fASTing": a Latin word has to start the word it finds
    if (GENERIC_WORDS.has(token)) return token === word;
    return word.length === 1 ? token === word : token.startsWith(word);
  }
  const bare = token.replace(/^(?:وال|بال|ال|و)(?=..)/, "");
  if (word.length === 1) return token === word || bare === word;
  if (word.length === 2) return token.startsWith(word) || bare.startsWith(word);
  return token.includes(word);
}

/** Every word typed must be in the text, in any order: "تحليل الغدة" finds "وظائف الغدة الدرقية". */
export function matchesSearch(text: string, query: string): boolean {
  // "ب12" is also found as "ب 12", and "d3" as "d 3"
  const tokens = words(text).flatMap((token) => {
    const parts = token.match(/^(\p{L}+)(\d+)$/u);
    return parts ? [token, parts[1], parts[2]] : [token];
  });
  return words(query)
    .filter((word) => !SKIP_WORDS.has(word))
    .map((word) => (word.length > 3 && word.startsWith("ال") ? word.slice(2) : word))
    .every((word) => tokens.some((token) => wordMatches(token, word)));
}

/** Why a chosen date cannot be used, or null. `noValidate` turns off the browser's own min/max check. */
export function dateProblem(
  date: string,
  serviceType: ServiceType,
  min: string,
  max: string,
  cairoHour = 0,
  closedDates = CLOSED_DATES,
): string | null {
  if (!date) return null;
  if (date < min) return "التاريخ ده فات – اختار تاريخ من النهارده.";
  if (date > max) return "التاريخ بعيد شوية – اختار ميعاد خلال شهرين.";
  const day = new Date(`${date}T12:00:00Z`).getUTCDay();
  if (serviceType === "lab" && !OPEN_DAYS.includes(day)) {
    return "الفرع مغلق الخميس والجمعة – اختار يوم تاني، أو اختار سحب منزلي.";
  }
  if (serviceType === "lab" && date in closedDates) {
    return `الفرع مغلق اليوم ده (${closedDates[date]}) – اختار يوم تاني، أو اختار سحب منزلي.`;
  }
  if (serviceType === "lab" && date === min && cairoHour >= CLOSE_HOUR) {
    return "الفرع قفل النهارده الساعة 10 – اختار يوم تاني.";
  }
  return null;
}

/** The tests as one line, the same on the review step and in the message. */
export function testsLine(booking: Pick<BookingInput, "tests" | "notes" | "otherTest">): string {
  const names = booking.tests.map((test) => test.nameAr);
  if (booking.otherTest) names.push(`${booking.otherTest} (مش في قائمة الموقع)`);
  return names.join("، ") || (booking.notes ? "مكتوبة في الملاحظات" : "هنحددها على واتساب");
}

export function buildBookingWhatsAppMessage(
  booking: BookingInput,
  reference = "",
) {
  const lines = [
    "السلام عليكم، أرغب في حجز خدمة من معمل أورانج.",
    ...(reference ? [`رقم الطلب: ${reference}`] : []),
    `نوع الخدمة: ${SERVICE_LABEL[booking.serviceType]}`,
    `أسماء التحاليل: ${testsLine(booking)}`,
    `الاسم: ${booking.patientName}`,
    `الموبايل: ${booking.phone}`,
  ];
  if (booking.serviceType === "home") {
    lines.push(`المنطقة: ${booking.area}`);
    lines.push(`العنوان: ${booking.address}`);
  }
  if (booking.preferredDate) lines.push(`التاريخ المناسب: ${booking.preferredDate}`);
  if (booking.preferredSlot) lines.push(`الوقت المناسب: ${booking.preferredSlot}`);
  if (booking.notes) lines.push(`ملاحظات: ${booking.notes}`);
  return lines.join("\n");
}

export const FASTING_META: Record<
  "none" | "recommended" | "required" | "doctor" | "ask",
  { label: string; classes: string; warn: boolean }
> = {
  none: { label: "لا يحتاج صيام", classes: "bg-green-50 text-wa border-green-200", warn: false },
  recommended: { label: "يفضل صيام", classes: "bg-amber-50 text-amber-800 border-amber-200", warn: true },
  required: { label: "يحتاج صيام", classes: "bg-orange-50 text-brand-deep border-brand/30", warn: true },
  ask: { label: "التحضير بنأكده معاك", classes: "bg-slate-50 text-slate-700 border-slate-200", warn: false },
  doctor: { label: "حسب تعليمات الطبيب", classes: "bg-blue-50 text-blue-700 border-blue-200", warn: true },
};
