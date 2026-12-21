import { sharing } from "@/lib/sharing";
import type { Metadata } from "next";
import Link from "next/link";

import { SITE, telLink, waLink } from "@/lib/site";

const pageTitle = "سياسة الخصوصية";
const pageDescription = "سياسة الخصوصية في موقع معمل أورانج للتحاليل الطبية – لاسيتيه مول، الحصري، 6 أكتوبر.";
export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  ...sharing("/privacy", pageTitle, pageDescription),
};

const SECTIONS = [
  {
    title: "البيانات اللي بنجمعها",
    body: [
      "عند الحجز من الموقع: الاسم، رقم الموبايل، نوع الخدمة (زيارة المعمل أو سحب منزلي)، التحاليل المختارة، العنوان والمنطقة (في حالة السحب المنزلي)، الموعد المناسب، وأي ملاحظات تكتبها.",
      "عند إرسال تقييم: الاسم، المنطقة (اختياري)، عدد النجوم، ونص التقييم.",
      "مفيش حساب مستخدم على الموقع، ومش بنطلب بيانات طبية أو نتيجة تحليل من خلال الموقع.",
    ],
  },
  {
    title: "بنستخدم البيانات في إيه؟",
    body: [
      "تأكيد الموعيد وترتيب الزيارة المنزلية والتواصل معاك على واتساب أو التليفون.",
      "عرض حالة الطلب لك من صفحة «تتبع الحجز» برقم الطلب ورقم الموبايل.",
      "نشر التقييمات اللي بترسلها بعد مراجعتها.",
    ],
  },
  {
    title: "مشاركة البيانات",
    body: [
      "بيانات الحجز بتوصل لفريق المعمل المسؤول عن التواصل والزيارة فقط، ومش بتُباع أو تتشارك لأغراض تسويقية.",
      "لو اخترت إرسال تفاصيل طلبك على واتساب من خلال زر «ابعت الطلب على واتساب»، الرسالة بتتبعت من تطبيق واتساب على جهازك وبتخضع لسياسة واتساب.",
      "الخريطة والفيديو في الموقع ممكن يتحمّلوا من خدمات خارجية (Google Maps) عند الطلب، ودي بتخضع لسياساتهم.",
    ],
  },
  {
    title: "مدة الحفظ",
    body: [
      "بنحفظ بيانات الحجز للمدة اللازمة لمتابعة الطلب والسجل الإداري للمعمل، وبعدها ممكن يتم حذفها أو إخفاء هوية صاحبها.",
    ],
  },
  {
    title: "حقوقك",
    body: [
      "تقدر تطلب تعديل أو حذف بيانات طلبك أو تقييمك، أو الاستفسار عنها، بالتواصل معنا على رقم المعمل أو واتساب.",
    ],
  },
  {
    title: "التقييمات المنشورة",
    body: [
      "التقييمات المنشورة على الموقع ظاهرة للجميع، فمن فضلك ما تكتبش فيها بياناتك الطبية أو نتيجة تحليلك.",
      "إدارة الموقع ممكن تخفي أو تحذف أي تقييم يحتوي على بيانات شخصية أو محتوى غير مناسب.",
    ],
  },
  {
    title: "الكوكيز والتحليلات",
    body: [
      "الموقع بيستخدم كوكيز أساسية فقط لتسجيل دخول فريق المعمل إلى لوحة المتابعة، ومش بيستخدم كوكيز إعلانات.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <section className="band border-b border-line py-10">
        <div className="wrap">
          <nav aria-label="مسار التنقل" className="text-[13px] font-semibold text-muted">
            <Link href="/" className="hover:text-brand-dark">
              الرئيسية
            </Link>
            <span className="mx-2">‹</span>
            <span className="text-ink">سياسة الخصوصية</span>
          </nav>
          <p className="eyebrow mt-4">سياسة الخصوصية</p>
          <h1 className="sec-title mt-1">خصوصيتك وبياناتك عندنا</h1>
          <p className="lead">
            الصفحة دي بتوضح إيه البيانات اللي بتوصلنا من الموقع، وإزاي بنستخدمها، وإزاي تقدر تطلب
            تعديلها أو حذفها.
          </p>
        </div>
      </section>

      <section className="wrap grid gap-4 py-10 lg:max-w-[820px]">
        {SECTIONS.map((section) => (
          <article key={section.title} className="card space-y-2">
            <h2 className="text-lg font-extrabold">{section.title}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph} className="text-[14.5px] leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </article>
        ))}

        <div className="card space-y-2 border-brand/25 bg-brand-soft/60">
          <h2 className="text-lg font-extrabold">للتواصل معنا</h2>
          <p className="text-[14.5px] text-ink/85">
            معمل أورانج للتحاليل الطبية – {SITE.branch.mall}، {SITE.branch.street}، {SITE.branch.district}،
            قسم أول 6 أكتوبر، الجيزة.
          </p>
          <p className="flex flex-wrap gap-x-4 gap-y-1 text-[14.5px] font-bold">
            <a href={telLink()} className="text-brand-dark hover:underline" dir="ltr">
              {SITE.phoneDisplay}
            </a>
            <a
              href={waLink("السلام عليكم، عندي استفسار عن خصوصية بياناتي في الموقع.")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-wa hover:underline"
            >
              واتساب
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
