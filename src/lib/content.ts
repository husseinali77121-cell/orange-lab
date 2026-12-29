/** Static content for the lab: tests, questions, preparation and quoted reviews. */

export type FastingRule = "none" | "recommended" | "required" | "doctor";

export type TestItem = {
  id: number;
  slug: string;
  nameAr: string;
  nameEn: string;
  category: string;
  icon: string;
  fasting: FastingRule;
  fastingNote: string;
  sample: string;
  turnaround: string;
  preparation: string;
  popular: boolean;
  /** No fasting, but the patient still has something to do first (timing, cup, medicine). */
  needsPrep?: true;
  keywords: string;
  sortOrder: number;
};

export type TestSeed = Omit<TestItem, "id">;

export const TEST_SEED: TestSeed[] = [
  {
    slug: "cbc",
    nameAr: "صورة دم كاملة",
    nameEn: "CBC – Complete Blood Count",
    category: "دم",
    icon: "🩸",
    fasting: "none",
    fastingNote: "لا يحتاج صيام",
    sample: "دم (أنبوبة EDTA)",
    turnaround: "نفس اليوم",
    preparation: "لا يحتاج صيام. بلّغنا لو بتاخد أدوية أو مكملات، ولو عندك حرارة أو برد حديث.",
    popular: true,
    keywords: "صورة دم كاملة cbc blood picture دم هيموجلوبين صفائح كرات بيضاء hb hgb haemoglobin hemoglobin wbc rbc platelets plt انيميا هيموغلوبين",
    sortOrder: 1,
  },
  {
    slug: "hba1c",
    nameAr: "السكر التراكمي",
    nameEn: "HbA1c",
    category: "سكر",
    icon: "🍬",
    fasting: "none",
    fastingNote: "لا يحتاج صيام",
    sample: "دم",
    turnaround: "نفس اليوم",
    preparation: "لا يحتاج صيام – تقدر تعمله في أي وقت من مواعيد المعمل. بيوضح متوسط السكر في آخر 2–3 شهور.",
    popular: true,
    keywords: "السكر التراكمي hba1c a1c سكر تراكمي ضبط السكر hb a1c تراكمى",
    sortOrder: 2,
  },
  {
    slug: "thyroid",
    nameAr: "وظائف الغدة الدرقية",
    nameEn: "TSH · FT4 · FT3",
    category: "هرمونات",
    icon: "🦋",
    fasting: "none",
    fastingNote: "لا يحتاج صيام",
    sample: "دم",
    turnaround: "نفس اليوم – اليوم التالي",
    preparation: "لا يحتاج صيام. يفضل السحب صباحاً. لو بتاخد علاج الغدة: اسحب العينة قبل جرعة اليوم وخدها بعد السحب على طول، وما توقفش العلاج من نفسك. لو بتاخد بيوتين بلّغنا.",
    popular: true,
    needsPrep: true,
    keywords: "الغدة الدرقية thyroid tsh ft4 ft3 هرمونات غدة t3 t4 free t3 free t4 غده درقيه خمول نشاط",
    sortOrder: 3,
  },
  {
    slug: "vitamin-d",
    nameAr: "فيتامين د",
    nameEn: "25-OH Vitamin D",
    category: "فيتامينات",
    icon: "☀️",
    fasting: "none",
    fastingNote: "لا يحتاج صيام",
    sample: "دم",
    turnaround: "نفس اليوم – اليوم التالي",
    preparation: "لا يحتاج صيام.",
    popular: true,
    keywords: "فيتامين د د3 دال vitamin d vit d d3 عظام دي vitd 25oh 25 oh فايتامين",
    sortOrder: 4,
  },
  {
    slug: "liver-function",
    nameAr: "وظائف الكبد",
    nameEn: "ALT · AST · ALP · Bilirubin · Albumin",
    category: "وظائف أعضاء",
    icon: "🫀",
    fasting: "none",
    fastingNote: "لا يحتاج صيام عادةً",
    sample: "دم",
    turnaround: "نفس اليوم",
    preparation: "لا يحتاج صيام عادةً، ولو طبيبك طلب صيام التزم بتعليماته.",
    popular: true,
    keywords: "وظائف الكبد liver alt ast bilirubin albumin كبد sgpt sgot gpt got alp انزيمات صفرا الصفراء بيليروبين البومين lft",
    sortOrder: 5,
  },
  {
    slug: "kidney-function",
    nameAr: "وظائف الكلى",
    nameEn: "Creatinine · Urea · Uric acid · eGFR",
    category: "وظائف أعضاء",
    icon: "🫘",
    fasting: "none",
    fastingNote: "لا يحتاج صيام غالباً",
    sample: "دم",
    turnaround: "نفس اليوم",
    preparation: "لا يحتاج صيام غالباً. اشرب مياه قبل السحب إلا لو طبيبك منع.",
    popular: true,
    keywords: "وظائف الكلى kidney creatinine urea uric egfr كلى كرياتينين كرياتنين يوريا بولينا يوريك حمض اليوريك نقرس gfr kft",
    sortOrder: 6,
  },
  {
    slug: "lipid-profile",
    nameAr: "صورة الدهون",
    nameEn: "Lipid profile",
    category: "دهون",
    icon: "🧈",
    fasting: "recommended",
    fastingNote: "صيام 10–12 ساعة يفضل",
    sample: "دم",
    turnaround: "نفس اليوم",
    preparation:
      "يفضل صيام 10–12 ساعة (مياه بس)، أو من غير صيام لو طبيبك سمح. أدويتك المعتادة عادي، إلا الأنسولين وأدوية السكر: اسأل طبيبك عنها الأول. تجنب الوجبات الدسمة جداً اليوم اللي قبل التحليل.",
    popular: true,
    keywords: "صورة الدهون lipid cholesterol hdl ldl triglycerides كوليسترول دهون ثلاثية كولسترول كوليستيرول ليبيد دهنيات تراي جليسريد tg chol",
    sortOrder: 7,
  },
  {
    slug: "urine-culture",
    nameAr: "مزرعة البول والحساسية",
    nameEn: "Urine culture & sensitivity",
    category: "مزارع",
    icon: "🦠",
    fasting: "none",
    fastingNote: "لا يحتاج صيام",
    sample: "بول – أول بول في الصباح (وسط البول)",
    turnaround: "2–3 أيام",
    preparation:
      "لا يحتاج صيام. اجمع أول بول في الصباح من وسط البول في كوب معقم، قبل بدء المضاد الحيوي. سلّمها للمعمل خلال ساعة – ولو هتتأخر حطها في التلاجة (مش الفريزر) وسلّمها في نفس اليوم وبلّغنا بميعاد أخدها.",
    popular: true,
    needsPrep: true,
    keywords: "مزرعة بول urine culture sensitivity حساسية ميكروب التهابات مسالك c/s مزارع",
    sortOrder: 8,
  },
  {
    slug: "fbs-ppbs",
    nameAr: "سكر صائم وفاطر",
    nameEn: "FBS · PPBS",
    category: "سكر",
    icon: "🧪",
    fasting: "required",
    fastingNote: "يحتاج صيام 8–10 ساعات للصائم",
    sample: "دم",
    turnaround: "نفس اليوم",
    preparation:
      "صيام 8–10 ساعات (مياه فقط) للسكر الصائم. السكر الفاطر بيتسحب بعد الأكل بساعتين من أول لقمة.",
    popular: false,
    keywords: "سكر صائم فاطر fbs ppbs fasting sugar جلوكوز صايم فطار glucose pp",
    sortOrder: 9,
  },
  {
    slug: "iron-ferritin",
    nameAr: "صورة حديد ومخزون حديد",
    nameEn: "Iron · Ferritin",
    category: "دم",
    icon: "🧲",
    fasting: "recommended",
    fastingNote: "الحديد: صيام وسحب صباحي يفضل · الفيريتين: لا يحتاج صيام",
    sample: "دم",
    turnaround: "نفس اليوم – اليوم التالي",
    preparation: "يفضل سحب صباحي وصيام للحديد. بلّغنا لو بتاخد مكملات حديد.",
    popular: false,
    keywords: "حديد ferritin iron مخزون حديد انيميا فيريتين فرتين فيرتين fe مخزون الحديد",
    sortOrder: 10,
  },
  {
    slug: "female-hormones",
    nameAr: "هرمونات أنثوية",
    nameEn: "FSH · LH · Prolactin",
    category: "هرمونات",
    icon: "🌸",
    fasting: "doctor",
    fastingNote: "حسب يوم الدورة الذي يحدده الطبيب",
    sample: "دم",
    turnaround: "نفس اليوم – اليوم التالي",
    preparation: "التوقيت حسب يوم الدورة اللي يحدده طبيبك. لا يحتاج صيام غالباً – اسألنا وقت الحجز.",
    popular: false,
    keywords: "هرمونات انثوية fsh lh prolactin برولاكتين دورة تبويض هرمون اللبن الحليب خصوبة",
    sortOrder: 11,
  },
  {
    slug: "insulin-homa",
    nameAr: "أنسولين صائم ومقاومة الأنسولين",
    nameEn: "Insulin · HOMA-IR",
    category: "سكر",
    icon: "💉",
    fasting: "required",
    fastingNote: "صيام 8–10 ساعات",
    sample: "دم",
    turnaround: "نفس اليوم – اليوم التالي",
    preparation: "صيام 8–10 ساعات (مياه فقط).",
    popular: false,
    keywords: "انسولين مقاومة الانسولين insulin homa-ir تكيس homa ir انسولين صايم",
    sortOrder: 12,
  },
  {
    slug: "vitamin-b12",
    nameAr: "فيتامين ب12",
    nameEn: "Vitamin B12",
    category: "فيتامينات",
    icon: "💊",
    fasting: "none",
    fastingNote: "لا يحتاج صيام",
    sample: "دم",
    turnaround: "نفس اليوم – اليوم التالي",
    preparation: "لا يحتاج صيام. لو بتاخد حقن أو مكملات ب12 بلّغنا.",
    popular: false,
    keywords: "فيتامين ب12 vitamin b12 اعصاب b 12 بي 12 cobalamin فايتامين",
    sortOrder: 13,
  },
  {
    slug: "esr-crp",
    nameAr: "سرعة ترسيب وبروتين سي التفاعلي",
    nameEn: "ESR · CRP",
    category: "مناعة والتهابات",
    icon: "🔥",
    fasting: "none",
    fastingNote: "لا يحتاج صيام",
    sample: "دم",
    turnaround: "نفس اليوم",
    preparation: "لا يحتاج صيام.",
    popular: false,
    keywords: "سرعة ترسيب بروتين سي crp esr التهابات مناعة سي ار بي",
    sortOrder: 14,
  },
  {
    slug: "urine-analysis",
    nameAr: "تحليل بول كامل",
    nameEn: "Urine analysis",
    category: "بول وبراز",
    icon: "🚽",
    fasting: "none",
    fastingNote: "لا يحتاج صيام",
    sample: "بول – أول بول في الصباح",
    turnaround: "نفس اليوم",
    preparation: "أول بول في الصباح – من وسط البول – في علبة نظيفة، وسلّمه للمعمل خلال ساعة.",
    popular: false,
    needsPrep: true,
    keywords: "تحليل بول urine analysis صديد زلال بول كامل املاح urinalysis",
    sortOrder: 15,
  },
  {
    slug: "stool-analysis",
    nameAr: "تحليل براز",
    nameEn: "Stool analysis",
    category: "بول وبراز",
    icon: "🧫",
    fasting: "none",
    fastingNote: "لا يحتاج صيام",
    sample: "براز – عينة حديثة",
    turnaround: "نفس اليوم – اليوم التالي",
    preparation:
      "عينة حديثة في علبة نظيفة. بلّغنا لو بتاخد مضاد حيوي أو علاج ديدان (طفيليات) في آخر أسبوعين.",
    popular: false,
    needsPrep: true,
    keywords: "تحليل براز stool analysis طفيليات ديدان براز كامل",
    sortOrder: 16,
  },
  {
    slug: "hepatitis",
    nameAr: "فيروسات الكبد",
    nameEn: "HBsAg · HCV Ab",
    category: "مناعة والتهابات",
    icon: "🦠",
    fasting: "none",
    fastingNote: "لا يحتاج صيام",
    sample: "دم",
    turnaround: "نفس اليوم – اليوم التالي",
    preparation: "لا يحتاج صيام.",
    popular: false,
    keywords: "فيروسات الكبد hepatitis hbsag hcv ab بي وسي فيروس سي فيروس بي virus c b hbs",
    sortOrder: 17,
  },
  {
    slug: "blood-culture",
    nameAr: "مزرعة دم وحساسية",
    nameEn: "Blood culture",
    category: "مزارع",
    icon: "🌡️",
    fasting: "none",
    fastingNote: "قبل المضاد الحيوي",
    sample: "دم",
    turnaround: "3–5 أيام",
    preparation: "الأفضل السحب قبل بداية المضاد الحيوي. بلّغنا لو عندك حرارة وقت الحجز.",
    popular: false,
    needsPrep: true,
    keywords: "مزرعة دم blood culture حساسية حمى تيفود تسمم الدم",
    sortOrder: 18,
  },
  {
    slug: "calcium",
    nameAr: "الكالسيوم",
    nameEn: "Calcium",
    category: "وظائف أعضاء",
    icon: "🦴",
    fasting: "recommended",
    fastingNote: "يفضل صيام",
    sample: "دم",
    turnaround: "نفس اليوم",
    preparation: "يفضل صيام. بلّغنا لو بتاخد فيتامين د أو كالسيوم.",
    popular: false,
    keywords: "الكالسيوم calcium عظام كالسيوم ca",
    sortOrder: 19,
  },
  {
    slug: "electrolytes",
    nameAr: "الكهارل",
    nameEn: "Na · K · Cl",
    category: "وظائف أعضاء",
    icon: "🧂",
    fasting: "none",
    fastingNote: "لا يحتاج صيام",
    sample: "دم",
    turnaround: "نفس اليوم",
    preparation: "لا يحتاج صيام.",
    popular: false,
    keywords: "الكهارل صوديوم بوتاسيوم كلوريد electrolytes na k cl املاح الدم ملح sodium potassium chloride",
    sortOrder: 20,
  },
];

/** The text the test search looks in, the same in the catalogue and in the booking. */
export function testSearchText(test: Pick<TestItem, "nameAr" | "nameEn" | "keywords" | "category">) {
  return `${test.nameAr} ${test.nameEn} ${test.keywords} ${test.category}`;
}

/** Fasting tests: the ones that show the diabetes warning and suit a morning draw. */
export function isFastingTest(test: Pick<TestItem, "fasting">) {
  return test.fasting === "required" || test.fasting === "recommended";
}

export type FaqItem = { id: number; question: string; answer: string; sortOrder: number };
export type FaqSeed = Omit<FaqItem, "id">;

export const FAQ_SEED: FaqSeed[] = [
  {
    question: "مواعيد المعمل إيه؟",
    answer:
      "من السبت للأربعاء من 9 الصبح لـ 10 بالليل، والخميس والجمعة مغلق. السحب المنزلي بالحجز.",
    sortOrder: 1,
  },
  {
    question: "المعمل فين بالظبط؟",
    answer:
      "في لاسيتيه مول على المحور المركزي بالحصري – بجوار خير زمان وصيدلية العزبي، أعلى تاكي والراضي للمكسرات، ومدخل العمارة خلف الراضي في الممر أول يمين.",
    sortOrder: 2,
  },
  {
    question: "أحجز السحب المنزلي إزاي؟",
    answer:
      "من صفحة السحب المنزلي أو صفحة الحجز هنا في الموقع، أو ابعت على واتساب 01032847185 اسم التحاليل والعنوان والميعاد المناسب، وهنأكد لك الميعاد والتعليمات.",
    sortOrder: 3,
  },
  {
    question: "بتوصلوا لأنهي مناطق؟",
    answer:
      "مدينة 6 أكتوبر بأحيائها والكمبوندات، ومنها المتميز وغرب سوميد، وكمان الحصري والشيخ زايد. لو منطقتك مش واضحة ابعت لنا ونأكد لك.",
    sortOrder: 4,
  },
  {
    question: "أعرف الأسعار منين؟",
    answer: "ابعت لنا اسم التحاليل أو صورة الروشتة على واتساب وهنرد عليك بالسعر.",
    sortOrder: 5,
  },
  {
    question: "هل لازم أصوم؟",
    answer:
      "حسب التحليل: السكر الصائم محتاج صيام 8–10 ساعات، وصورة الدهون يفضل لها صيام 10–12 ساعة أو حسب طلب الطبيب، والسكر التراكمي والغدة وفيتامين د وصورة الدم مش محتاجين. الصيام يعني مياه بس. ولو بتاخد أنسولين أو دوا سكر: اسأل طبيبك عن الجرعة قبل ما تصوم، واحجز أول ميعاد الصبح. شوف صفحة تعليمات قبل التحليل.",
    sortOrder: 6,
  },
  {
    question: "النتيجة بتطلع امتى؟",
    answer:
      "بتختلف حسب التحليل – أغلب التحاليل الروتينية بتطلع في نفس اليوم أو اليوم التالي، والمزارع بتاخد وقت أطول. اسألنا عن تحليلك بالظبط.",
    sortOrder: 7,
  },
  {
    question: "أستلم النتيجة إزاي؟",
    answer:
      "النتيجة ممكن تتبعت إلكترونياً بالطريقة المتاحة في المعمل، وممكن تستلم نسخة من الفرع.",
    sortOrder: 8,
  },
  {
    question: "بتعملوا تحاليل للأطفال وكبار السن؟",
    answer: "أيوه، في الفرع أو بالسحب المنزلي. بلغنا بعمر المريض وحالته وقت الحجز.",
    sortOrder: 9,
  },
  {
    question: "بتفسروا النتيجة؟",
    answer:
      "أخصائي المعمل بيوضح أسماء التحاليل والمصطلحات المعملية، أما تشخيص الحالة وقرار العلاج فبيكونوا مع طبيبك المعالج.",
    sortOrder: 10,
  },
];

export type PrepItem = { id: number; testName: string; testNameEn: string; instruction: string; sortOrder: number };
export type PrepSeed = Omit<PrepItem, "id">;

export const PREP_SEED: PrepSeed[] = [
  { testName: "سكر صائم", testNameEn: "FBS", instruction: "صيام 8–10 ساعات (ماء فقط)", sortOrder: 1 },
  {
    testName: "سكر فاطر",
    testNameEn: "PPBS",
    instruction: "بعد الأكل بساعتين من أول لقمة",
    sortOrder: 1,
  },
  { testName: "سكر تراكمي", testNameEn: "HbA1c", instruction: "لا يحتاج صيام", sortOrder: 2 },
  {
    testName: "صورة دهون",
    testNameEn: "Lipid profile",
    instruction: "يفضل صيام 10–12 ساعة (مياه بس) – أو من غير صيام لو طبيبك سمح. أدوية السكر والأنسولين: اسأل طبيبك الأول",
    sortOrder: 3,
  },
  { testName: "أنسولين صائم", testNameEn: "Insulin / HOMA-IR", instruction: "صيام 8–10 ساعات (ماء فقط)", sortOrder: 4 },
  { testName: "وظائف الغدة الدرقية", testNameEn: "TSH · FT4 · FT3", instruction: "لا يحتاج صيام – يفضل صباحاً وقبل جرعة علاج الغدة", sortOrder: 5 },
  { testName: "فيتامين د", testNameEn: "25-OH Vitamin D", instruction: "لا يحتاج صيام", sortOrder: 6 },
  { testName: "فيتامين ب12", testNameEn: "Vitamin B12", instruction: "لا يحتاج صيام", sortOrder: 7 },
  { testName: "صورة الدم الكاملة", testNameEn: "CBC", instruction: "لا يحتاج صيام", sortOrder: 8 },
  {
    testName: "صورة حديد",
    testNameEn: "Iron · Ferritin",
    instruction: "الحديد: صيام وسحب صباحي يفضل · الفيريتين: لا يحتاج صيام",
    sortOrder: 9,
  },
  {
    testName: "هرمونات أنثوية",
    testNameEn: "FSH · LH · Prolactin",
    instruction: "حسب يوم الدورة الذي يحدده الطبيب",
    sortOrder: 10,
  },
  {
    testName: "الكالسيوم",
    testNameEn: "Calcium",
    instruction: "يفضل صيام – وبلّغنا لو بتاخد فيتامين د أو كالسيوم",
    sortOrder: 11,
  },
  {
    testName: "وظائف الكلى",
    testNameEn: "Creatinine · Urea · Uric acid",
    instruction: "لا يحتاج صيام غالباً – اشرب مياه قبل السحب",
    sortOrder: 12,
  },
  {
    testName: "مزرعة البول",
    testNameEn: "Urine culture",
    instruction: "لا يحتاج صيام – أول بول في الصباح، وسط البول، علبة معقمة",
    sortOrder: 13,
  },
  {
    testName: "مزرعة الدم",
    testNameEn: "Blood culture",
    instruction: "الأفضل قبل بداية المضاد الحيوي – بلّغنا لو عندك حرارة",
    sortOrder: 14,
  },
  {
    testName: "تحليل بول كامل",
    testNameEn: "Urine analysis",
    instruction: "لا يحتاج صيام – أول بول في الصباح، وسط البول، علبة نظيفة، ويوصل المعمل خلال ساعة",
    sortOrder: 15,
  },
  {
    testName: "تحليل براز",
    testNameEn: "Stool analysis",
    instruction: "لا يحتاج صيام – عينة حديثة في علبة نظيفة. بلّغنا لو أخدت مضاد حيوي أو علاج ديدان في آخر أسبوعين",
    sortOrder: 16,
  },
  {
    testName: "وظائف الكبد",
    testNameEn: "ALT · AST · ALP · Bilirubin · Albumin",
    instruction: "لا يحتاج صيام عادةً – ولو طبيبك طلب صيام التزم بتعليماته",
    sortOrder: 17,
  },
  { testName: "الكهارل", testNameEn: "Na · K · Cl", instruction: "لا يحتاج صيام", sortOrder: 18 },
  { testName: "سرعة الترسيب وبروتين سي", testNameEn: "ESR · CRP", instruction: "لا يحتاج صيام", sortOrder: 19 },
  { testName: "فيروسات الكبد", testNameEn: "HBsAg · HCV Ab", instruction: "لا يحتاج صيام", sortOrder: 20 },
];

export type ReviewItem = {
  id: number;
  name: string;
  area: string | null;
  rating: number;
  comment: string;
  source: "google" | "site";
  createdAt: Date;
};

export type ReviewSeed = {
  name: string;
  area: string | null;
  rating: number;
  comment: string;
  source: "google" | "site";
};

export const REVIEW_SEED: ReviewSeed[] = [
  {
    name: "Aya M.",
    area: null,
    rating: 5,
    comment: "طلبت خدمه منزليه وهايلين بجد والدكتور اللي سحب التحليل ايده خفيفه جدا وسريعين جدا",
    source: "google",
  },
  {
    name: "Emanda E.",
    area: null,
    rating: 5,
    comment:
      "دائما بطلب من دكتور حسين الزيارة المنزلية و الحقيقه عمره ما اتأخر عن أي حد في أفراد عائلتي و النتيجه بتتبعت لي في خلال ساعات قليله و التزام تام في المواعيد",
    source: "google",
  },
  {
    name: "Mariam Y.",
    area: null,
    rating: 5,
    comment: "المكان جميل والنتيجه بانت بسرعه ف نفس اليوم",
    source: "google",
  },
  {
    name: "Melissa V.",
    area: null,
    rating: 5,
    comment: "المركز نضيف جداا والنتيجه بتطلع سريع مافي تأخير ..مرحبين جداا استقبالهم للمرضى ممتاز",
    source: "google",
  },
  {
    name: "yasmeen a.",
    area: null,
    rating: 5,
    comment: "❤️بجد ماشاء الله تعامل تحفة و نفسيات مريحة و المكان نضيف جداً ومعقم و ان شاء الله هتعامل معاهم على طول ❤️",
    source: "google",
  },
  {
    name: "Neven E.",
    area: null,
    rating: 5,
    comment: "ناس قمه في الزوق و الاحترام ومعمل نظيف جدا و منتهى الدقه والأسعار ممتازه",
    source: "google",
  },
];

export const HOME_VISIT_STEPS = [
  { title: "ابعت على واتساب", text: "اسم التحاليل (أو صورة الروشتة)، العنوان، والميعاد المناسب." },
  { title: "نأكد الميعاد والتعليمات", text: "هنقولك لو التحليل محتاج صيام أو تحضير معين." },
  { title: "الزيارة والسحب", text: "أدوات معقمة مرة واحدة الاستخدام ونقل العينة بالطريقة الصحيحة للمعمل." },
  { title: "استلم نتيجتك", text: "نبلغك أول ما النتيجة تجهز ونرد على أسئلتك." },
];

export const HOME_VISIT_AUDIENCE = [
  { icon: "👵", title: "كبار السن", text: "من غير مشوار ولا انتظار." },
  { icon: "👶", title: "الأطفال", text: "في جو البيت المريح." },
  { icon: "🤰", title: "الحوامل", text: "متابعة التحاليل وانتي مرتاحة." },
  { icon: "💼", title: "المشغولين", text: "ميعاد صباحي قبل الشغل." },
];

export const HOME_VISIT_DETAILS = [
  {
    title: "مناطق التغطية",
    text: "مدينة 6 أكتوبر بأحيائها والكمبوندات، ومنها المتميز وغرب سوميد، وكمان الحصري والشيخ زايد. لو منطقتك مش واضحة ابعت لنا ونأكد لك.",
  },
  {
    title: "مواعيد الخدمة",
    text: "بالحجز المسبق حسب ترتيب الزيارات، حتى في أيام إجازة الفرع (الخميس والجمعة).",
  },
  {
    title: "رسوم الزيارة",
    text: "بتختلف حسب المنطقة. ابعت موقعك على واتساب وهنأكد لك الرسوم والميعاد قبل الحجز.",
  },
  {
    title: "الموعد المتوقع",
    text: "بنأكده معاك وقت الحجز. لو محتاج زيارة في نفس اليوم ابعت لنا وهنقولك المتاح.",
  },
  { title: "طرق الدفع", text: "بنأكد لك طرق الدفع المتاحة وقت الحجز." },
  {
    title: "استلام النتيجة",
    text: "بنبلغك لما النتيجة تجهز، وممكن تتبعت إلكترونياً بالطريقة المتاحة في المعمل، وممكن تستلم نسخة من الفرع.",
  },
  {
    title: "حالات خاصة",
    text: "الأطفال وكبار السن والحوامل، أو التحاليل اللي محتاجة تجهيز: بلغنا وقت الحجز ونرتب معاك.",
  },
];

export const HOME_VISIT_TIPS = [
  "لو التحليل محتاج صيام (زي السكر الصائم والدهون) احجز ميعاد صباحي بدري.",
  "جهّز الروشتة أو صورة منها.",
  "اشرب مياه عادي – المياه مش بتكسر الصيام. الشاي والقهوة واللبان والسجاير لأ.",
  "مريض سكر؟ اسأل طبيبك عن جرعة الأنسولين أو الدوا قبل ما تصوم، وجهّز فطارك عشان تاكل بعد السحب على طول.",
  "بلغنا بأدويتك المعتادة.",
];

export const WHY_US = [
  {
    icon: "🧪",
    title: "رقابة جودة يومية",
    text: "نشغّل عينات الكنترول على الأجهزة يومياً قبل نتائج المرضى.",
  },
  {
    icon: "👨‍🔬",
    title: "أخصائي يرد عليك",
    text: "أسئلتك عن التحاليل والتحضير بيرد عليها متخصص.",
  },
  { icon: "📍", title: "قريب منك", text: "في قلب الحصري على المحور المركزي بلاسيتيه مول." },
  {
    icon: "📋",
    title: "تعليمات واضحة",
    text: "هتعرف قبلها محتاج صيام ولا لأ وإزاي تجهز.",
  },
];
