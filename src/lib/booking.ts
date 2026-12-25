/** Pure helpers for bookings, phone numbers and Arabic search. */
import { CLOSE_HOUR, OPEN_DAYS } from "./hours.ts";

export const SERVICE_TYPES = ["lab", "home"] as const;
export type ServiceType = (typeof SERVICE_TYPES)[number];

export const SERVICE_LABEL: Record<ServiceType, string> = {
  lab: "زيارة المعمل – لاسيتيه مول",
  home: "سحب عينات منزلي",
};

export const TIME_SLOTS = [
  "صباحي (9 ص – 12 م)",
  "بعد الظهر (12 م – 4 م)",
  "مسائي (4 م – 10 م)",
  "أي وقت مناسب",
];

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
};

/** Normalizes an Egyptian mobile number into 01xxxxxxxxx, or returns null. */
export function normalizeEgyptPhone(raw: string): string | null {
  // Egyptian keyboards often type Arabic digits: ٠١٠… is the same number
  let digits = String(raw ?? "")
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .replace(/[^\d]/g, "");
  if (digits.startsWith("0020")) digits = digits.slice(4);
  else if (digits.startsWith("20") && digits.length >= 12) digits = digits.slice(2);
  if (digits.length === 10 && digits.startsWith("1")) digits = `0${digits}`;
  return /^01[0125]\d{8}$/.test(digits) ? digits : null;
}

export function normalizeArabic(value: string) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))) // ب١٢ is ب12
    .replace(/[أإآٱ]/g, "ا")
    .replace(/[ىئ]/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const SKIP_WORDS = new Set(["تحليل", "تحاليل", "اختبار", "فحص", "test"]);

/** Every word typed must be in the text, in any order: "تحليل الغدة" finds "وظائف الغدة الدرقية". */
export function matchesSearch(text: string, query: string): boolean {
  const haystack = normalizeArabic(text);
  const words = normalizeArabic(query)
    .split(/[\s,،]+/)
    .filter((word) => word && !SKIP_WORDS.has(word))
    .map((word) => (word.length > 3 && word.startsWith("ال") ? word.slice(2) : word));
  return words.every((word) => haystack.includes(word));
}

/** Why a chosen date cannot be used, or null. `noValidate` turns off the browser's own min/max check. */
export function dateProblem(
  date: string,
  serviceType: ServiceType,
  min: string,
  max: string,
  cairoHour = 0,
): string | null {
  if (!date) return null;
  if (date < min) return "التاريخ ده فات – اختار تاريخ من النهارده.";
  if (date > max) return "التاريخ بعيد شوية – اختار ميعاد خلال شهرين.";
  const day = new Date(`${date}T12:00:00Z`).getUTCDay();
  if (serviceType === "lab" && !OPEN_DAYS.includes(day)) {
    return "الفرع مغلق الخميس والجمعة – اختار يوم تاني، أو اختار سحب منزلي.";
  }
  if (serviceType === "lab" && date === min && cairoHour >= CLOSE_HOUR) {
    return "الفرع قفل النهارده الساعة 10 – اختار يوم تاني.";
  }
  return null;
}

export function buildBookingWhatsAppMessage(
  booking: BookingInput,
  reference = "",
) {
  const lines = [
    "السلام عليكم، أرغب في حجز خدمة من معمل أورانج.",
    ...(reference ? [`رقم الطلب: ${reference}`] : []),
    `نوع الخدمة: ${SERVICE_LABEL[booking.serviceType]}`,
    `أسماء التحاليل: ${booking.tests.map((test) => test.nameAr).join("، ") || (booking.notes ? "مكتوبة في الملاحظات" : "هنحددها على واتساب")}`,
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
  "none" | "recommended" | "required" | "doctor",
  { label: string; classes: string; warn: boolean }
> = {
  none: { label: "لا يحتاج صيام", classes: "bg-green-50 text-wa border-green-200", warn: false },
  recommended: { label: "يفضل صيام", classes: "bg-amber-50 text-amber-800 border-amber-200", warn: true },
  required: { label: "يحتاج صيام", classes: "bg-orange-50 text-brand-dark border-brand/30", warn: true },
  doctor: { label: "حسب تعليمات الطبيب", classes: "bg-blue-50 text-blue-700 border-blue-200", warn: true },
};
