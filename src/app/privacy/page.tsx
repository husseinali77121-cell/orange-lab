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
    title: "الموقع نفسه بيحفظ إيه؟",
    body: [
      "ولا حاجة. الموقع صفحات تعريفية، ومفيهوش قاعدة بيانات ولا حسابات ولا كوكيز إعلانات.",
      "اللي بتكتبه في صفحة الحجز بيفضل على جهازك، وبيتحول لرسالة واتساب جاهزة. مش بيوصل للمعمل غير لما تضغط «إرسال» بنفسك من واتساب.",
    ],
  },
  {
    title: "لما تبعت لنا على واتساب أو تتصل",
    body: [
      "رسالتك بتوصل لرقم المعمل عن طريق واتساب، وبتخضع لسياسة واتساب.",
      "بنستخدم بياناتك لتأكيد الميعاد وترتيب الزيارة وتنفيذ التحاليل وتسليم النتيجة فقط، ومش بتُباع ولا بتتشارك لأغراض تسويقية.",
      "تقدر تطلب تعديل أو حذف بيانات تواصلك في أي وقت على نفس الرقم.",
    ],
  },
  {
    title: "تسليم النتايج",
    body: [
      "النتيجة بتتسلم للمريض نفسه أو لشخص بيفوّضه.",
      "نتايج التحاليل الخاصة بتتسلم للمريض نفسه فقط، حتى لو حد تاني هو اللي حجز أو دفع.",
    ],
  },
  {
    title: "خدمات خارجية",
    body: [
      "الخريطة بتتحمل من Google Maps، فجوجل ممكن تستقبل بيانات تقنية زي أي موقع بيستخدم خرائطها.",
      "الموقع مستضاف على GitHub Pages، وGitHub ممكن تسجل بيانات تقنية زي عنوان الـ IP لأسباب أمنية.",
    ],
  },
  {
    title: "التقييمات",
    body: [
      "التقييمات المعروضة منقولة من Google Maps. من فضلك ما تكتبش بياناتك الطبية أو نتيجتك في أي تقييم أو تعليق عام.",
    ],
  },
  {
    title: "الحدود الطبية",
    body: [
      "المعلومات في الموقع للتوعية والتحضير فقط، ولا تغني عن استشارة الطبيب. الموقع لا يقدم تشخيصاً ولا يصف علاجاً.",
      "ما توقفش أي دواء قبل التحليل إلا بتوجيه من طبيبك.",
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
