/** Pure helpers for bookings, reviews, phone numbers and Arabic search. */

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

export const BOOKING_STATUSES = ["new", "confirmed", "completed", "cancelled"] as const;
export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export const STATUS_META: Record<BookingStatus, { label: string; classes: string; hint: string }> = {
  new: { label: "طلب جديد", classes: "bg-brand-soft text-brand-dark border-brand/30", hint: "وصلنا طلبك وهنأكده على واتساب." },
  confirmed: { label: "تم التأكيد", classes: "bg-blue-50 text-blue-700 border-blue-200", hint: "الميعاد متأكد – مستنيينك." },
  completed: { label: "تمت الخدمة", classes: "bg-green-50 text-wa border-green-200", hint: "تم السحب/الزيارة بنجاح." },
  cancelled: { label: "ملغي", classes: "bg-red-50 text-red-700 border-red-200", hint: "الطلب اتلغى – كلمنا لو محتاج ميعاد تاني." },
};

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

export type ValidationResult<T> = { ok: true; value: T } | { ok: false; error: string };

/** Normalizes an Egyptian mobile number into 01xxxxxxxxx, or returns null. */
export function normalizeEgyptPhone(raw: string): string | null {
  let digits = String(raw ?? "").replace(/[^\d]/g, "");
  if (digits.startsWith("0020")) digits = digits.slice(4);
  else if (digits.startsWith("20") && digits.length >= 12) digits = digits.slice(2);
  if (digits.length === 10 && digits.startsWith("1")) digits = `0${digits}`;
  return /^01[0125]\d{8}$/.test(digits) ? digits : null;
}

export function normalizeArabic(value: string) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/[أإآٱ]/g, "ا")
    .replace(/[ىئ]/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function newReference(): string {
  const now = new Date();
  const stamp = `${String(now.getFullYear()).slice(2)}${String(now.getMonth() + 1).padStart(2, "0")}${String(
    now.getDate(),
  ).padStart(2, "0")}`;
  const bytes = new Uint8Array(3);
  globalThis.crypto.getRandomValues(bytes);
  const tail = Array.from(bytes)
    .map((b) => b.toString(36).padStart(2, "0").toUpperCase())
    .join("")
    .slice(0, 4);
  return `OR-${stamp}-${tail}`;
}

function clean(value: unknown, max: number) {
  return String(value ?? "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, max);
}

export function parseBookingInput(payload: unknown): ValidationResult<BookingInput> {
  const data = (payload ?? {}) as Record<string, unknown>;

  const patientName = clean(data.patientName, 80);
  if (patientName.length < 2) return { ok: false, error: "اكتب الاسم بالكامل (حرفين على الأقل)." };

  const phone = normalizeEgyptPhone(String(data.phone ?? ""));
  if (!phone) return { ok: false, error: "رقم الموبايل لازم يكون رقم مصري صحيح (مثال: 01012345678)." };

  const rawType = String(data.serviceType ?? "lab");
  const serviceType: ServiceType = rawType === "home" ? "home" : "lab";

  const rawTests = Array.isArray(data.tests) ? data.tests : [];
  const tests: BookingTestRef[] = rawTests
    .slice(0, 25)
    .map((item) => {
      const entry = (item ?? {}) as Record<string, unknown>;
      return { slug: clean(entry.slug, 60), nameAr: clean(entry.nameAr, 80) };
    })
    .filter((item) => item.slug.length > 0 && item.nameAr.length > 0);

  const area = clean(data.area, 60);
  const address = clean(data.address, 240);

  if (serviceType === "home") {
    if (!area) return { ok: false, error: "اختار المنطقة عشان نقدر نحدد رسوم الزيارة والميعاد." };
    if (address.length < 8) return { ok: false, error: "اكتب العنوان بالتفصيل (الشارع، رقم العمارة، الدور)." };
  }

  const preferredDateRaw = clean(data.preferredDate, 10);
  const preferredDate = /^\d{4}-\d{2}-\d{2}$/.test(preferredDateRaw) ? preferredDateRaw : "";

  const slotRaw = clean(data.preferredSlot, 40);
  const preferredSlot = TIME_SLOTS.includes(slotRaw) ? slotRaw : "";

  const notes = clean(data.notes, 500);
  if (tests.length === 0 && notes.length < 5) {
    return { ok: false, error: "اختار التحاليل المطلوبة أو اكتبها في الملاحظات." };
  }

  return {
    ok: true,
    value: {
      patientName,
      phone,
      serviceType,
      tests,
      area,
      address,
      preferredDate,
      preferredSlot,
      notes,
    },
  };
}

export type ReviewInput = { name: string; area: string; rating: number; comment: string };

export function parseReviewInput(payload: unknown): ValidationResult<ReviewInput> {
  const data = (payload ?? {}) as Record<string, unknown>;

  // honeypot field: bots fill it, humans never see it
  if (clean(data.website, 40).length > 0) return { ok: false, error: "حصل خطأ في الإرسال، جرّب تاني." };

  const name = clean(data.name, 60);
  if (name.length < 2) return { ok: false, error: "اكتب اسمك (حرفين على الأقل)." };

  const rating = Math.round(Number(data.rating));
  if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
    return { ok: false, error: "اختار تقييم من 1 لـ 5 نجوم." };
  }

  const comment = clean(data.comment, 800);
  if (comment.length < 5) return { ok: false, error: "اكتب رأيك في التجربة (5 حروف على الأقل)." };
  if (/https?:\/\/|www\./i.test(comment)) {
    return { ok: false, error: "من فضلك اكتب رأيك بدون روابط خارجية." };
  }

  return { ok: true, value: { name, area: clean(data.area, 40), rating, comment } };
}

export function buildBookingWhatsAppMessage(
  booking: BookingInput,
  reference = "",
) {
  const lines = [
    "السلام عليكم، أرغب في حجز خدمة من معمل أورانج.",
    ...(reference ? [`رقم الطلب: ${reference}`] : []),
    `نوع الخدمة: ${SERVICE_LABEL[booking.serviceType]}`,
    `أسماء التحاليل: ${booking.tests.map((test) => test.nameAr).join("، ") || "—"}`,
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

export function asBookingStatus(value: string): BookingStatus {
  return (BOOKING_STATUSES as readonly string[]).includes(value) ? (value as BookingStatus) : "new";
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
