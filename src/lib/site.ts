/**
 * Orange Lab — single source of truth for the brand identity, NAP data,
 * working hours and contact links. Everything below is copied from the
 * original site so the identity stays 100% consistent.
 */

export const SITE = {
  nameEn: "Orange Lab",
  nameAr: "معمل أورانج للتحاليل الطبية",
  slogan: "ماتشيلش هم… راحتك أهم 🧡",
  shortPitch: "معمل تحاليل طبي في الحصري – لاسيتيه مول، 6 أكتوبر، مع سحب عينات منزلي بالحجز.",
  phoneDisplay: "010 3284 7185",
  phoneIntl: "+201032847185",
  whatsapp: "201032847185",
  facebookUrl: "https://www.facebook.com/profile.php?id=61570778338409",
  mapsUrl: "https://maps.app.goo.gl/XR1kcfeN1XJ36i3J7",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=29.972847,30.939309&z=17&hl=ar&output=embed",
  geo: { lat: 29.972847, lng: 30.939309 },
  branch: {
    name: "فرع لاسيتيه مول",
    mall: "لاسيتيه مول",
    street: "المحور المركزي",
    district: "الحصري",
    city: "قسم أول 6 أكتوبر",
    governorate: "الجيزة",
    postalCode: "12564",
    floor: "الدور الأول",
    landmarks: "بجوار خير زمان وصيدلية العزبي، أعلى تاكي والراضي للمكسرات",
    entrance: "مدخل العمارة خلف الراضي (الممر أول يمين) – فيه أسانسير",
  },
  doctor: {
    name: "د. حسين علي",
    role: "أخصائي التحاليل الطبية – Medical Laboratory Specialist",
  },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://husseinali77121-cell.github.io/orange-lab",
} as const;

/**
 * GitHub Pages serves this project site under /orange-lab, so every path that
 * next/link and next/image do not generate has to carry the subpath itself:
 * files in public/, the video and its poster, and the CSS font URLs.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "/orange-lab";

/** Prefix a path under public/ with the deployment subpath. */
export function asset(path: string) {
  return `${BASE_PATH}${path}`;
}

/**
 * The booking page as a plain URL, subpath included. Next's <Link> only
 * changes the address once the RSC payload arrives, so on a slow phone a tap
 * can look dead; a real anchor lets the browser start the navigation and show
 * its own loading state straight away.
 */
export const BOOKING_URL = asset("/booking/");

export const FULL_ADDRESS =
  "معمل أورانج للتحاليل الطبية – الحصري – المحور المركزي – لاسيتيه مول – بجوار خير زمان وصيدلية العزبي – أعلى تاكي والراضي للمكسرات – مدخل العمارة خلف الراضي (في الممر أول يمين) – الدور الأول";

export const SHORT_ADDRESS =
  "لاسيتيه مول، المحور المركزي، الحصري، قسم أول 6 أكتوبر، الجيزة 12564";

export const NAV_LINKS = [
  { href: "/", label: "الرئيسية" },
  { href: "/tests", label: "التحاليل" },
  { href: "/home-visit", label: "السحب المنزلي" },
  { href: "/preparation", label: "قبل التحليل" },
  { href: "/branch", label: "الفرع" },
  { href: "/reviews", label: "التقييمات" },
  { href: "/faq", label: "أسئلة شائعة" },
];

/** Pre-filled WhatsApp messages (same wording style as the original site). */
export function waLink(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const WA = {
  general:
    "السلام عليكم، أرغب في حجز خدمة من معمل أورانج.\nنوع الخدمة: (زيارة المعمل / سحب منزلي)\nأسماء التحاليل:\nالمنطقة:\nالموعد المناسب:",
  homeVisit:
    "السلام عليكم، أرغب في حجز خدمة من معمل أورانج.\nنوع الخدمة: سحب منزلي\nأسماء التحاليل:\nالمنطقة:\nالموعد المناسب:",
  price:
    "السلام عليكم، عايز أعرف سعر التحاليل دي:\n– ",
  ask:
    "السلام عليكم، عندي سؤال عن تحليل – ",
  doctor:
    "السلام عليكم دكتور حسين، عندي سؤال عن تحليل – (قسم الأخصائي)",
};

export function telLink() {
  return `tel:${SITE.phoneIntl}`;
}

/** Areas covered by the home visit service. */
export const AREAS = [
  "الحصري",
  "مدينة 6 أكتوبر",
  "المتميز",
  "غرب سوميد",
  "الشيخ زايد",
  "منطقة أخرى",
];

/** Step-by-step directions to the branch (same order as the original site). */
export const DIRECTIONS = [
  { text: "ادخل لاسيتيه مول على المحور المركزي بالحصري." },
  { text: "هتلاقي خير زمان وصيدلية العزبي – المعمل جنبهم." },
  { text: "المعمل في الدور اللي فوق تاكي والراضي للمكسرات." },
  { text: "مدخل العمارة خلف الراضي – ادخل الممر وأول يمين." },
  { text: "اطلع الدور الأول (فيه أسانسير) – هتلاقي باب أورانج." },
];

/** Gallery of the branch (photos + short lab tour clip from the original site). */
export const GALLERY = [
  { src: "/img/street-sign.webp", caption: "اليافطة من الشارع", alt: "يافطة معمل أورانج من الشارع – لاسيتيه مول" },
  { src: "/img/sign-first-floor.webp", caption: "عند الأسانسير: الدور الأول", alt: "لافتة المعمل عند الأسانسير – الدور الأول" },
  { src: "/img/entrance-door.webp", caption: "باب المعمل", alt: "باب معمل أورانج للتحاليل الطبية" },
  { src: "/img/reception.webp", caption: "الاستقبال", alt: "استقبال معمل أورانج – فرع لاسيتيه مول" },
  { src: "/img/waiting-area.webp", caption: "منطقة الانتظار", alt: "منطقة انتظار المرضى في معمل أورانج" },
];

/**
 * Fasting with diabetes medicine can drop the blood sugar. The wording follows
 * Diabète Québec (no insulin or tablets while fasting, first appointment, eat and
 * take them right after the draw) and Kaiser Permanente (ask the doctor first;
 * under 70 before leaving means eat and rebook), and CDC on treating a low (juice or sugar, then a meal).
 */
export const DIABETES_FASTING = [
  "اسأل طبيبك قبل يوم التحليل تعمل إيه في الجرعة، وما تاخدش الأنسولين أو دوا السكر وانت صايم إلا لو طبيبك قالك كده.",
  "احجز أول ميعاد الصبح، وهات معاك أكلك ودواك عشان تاكل بعد السحب على طول وتاخد جرعتك زي ما طبيبك قالك.",
  "قيس السكر قبل ما تنزل: لو أقل من 70، أو حسيت برعشة أو عرق أو دوخة، خد عصير أو سكر فوراً وبعدها كُل، وكلّمنا نأجل الميعاد.",
];

/** The same rule in one line, next to every fasting test and in the booking. */
export const DIABETES_FASTING_SHORT =
  "بتاخد أنسولين أو دوا سكر؟ اسأل طبيبك عن الجرعة قبل ما تصوم، واحجز أول ميعاد الصبح. لو حسيت برعشة أو عرق أو دوخة، خد عصير أو سكر فوراً وكلّمنا.";

/** General preparation rules shown on the preparation page. */
export const GENERAL_PREP_RULES = [
  "الصيام يعني مياه بس: من غير أكل ولا عصير، ولا شاي أو قهوة (حتى من غير سكر)، ولا لبان ولا سجاير.",
  "المياه مسموحة أثناء الصيام ولا تكسره.",
  "ما توقفش أي دواء من نفسك – اسأل طبيبك، وبلّغنا بأدويتك. أدوية السكر والأنسولين مع الصيام ليها تعليمات لوحدها تحت.",
  "تجنب المجهود العنيف والوجبات الدسمة جداً في اليوم السابق.",
  "مكملات البيوتين (للشعر) ممكن تأثر على بعض تحاليل الهرمونات – بلّغنا بيها، وغالباً بتتوقف يومين على الأقل قبل التحليل (والجرعات العالية مدة أطول) بعد استشارة طبيبك.",
];

export const DISCLAIMER =
  "المعلومات المنشورة للتوعية فقط ولا تغني عن استشارة الطبيب. نتيجة التحليل وحدها ليست تشخيصاً، وتفسيرها يكون مع طبيبك المعالج.";

export const REVIEWS_NOTE =
  "لو بتقيّمنا على جوجل، من فضلك ما تكتبش بياناتك الطبية أو نتيجة تحليلك في التقييم.";
