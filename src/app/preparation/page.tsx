import { sharing } from "@/lib/sharing";
import type { Metadata } from "next";
import Link from "next/link";

import { WhatsAppIcon } from "@/components/Icons";
import { getPrepGuides } from "@/lib/data";
import { BOOKING_URL, DIABETES_FASTING, GENERAL_PREP_RULES, WA, waLink } from "@/lib/site";


const pageTitle = "تعليمات قبل التحليل: هل يحتاج صيام؟";
const pageDescription = "جدول التحضير قبل التحاليل: السكر الصائم، صورة الدهون، الأنسولين، الغدة الدرقية، فيتامين د، والكهارل. اعرف محتاج صيام كام ساعة قبل زيارة المعمل أو السحب المنزلي.";
export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  ...sharing("/preparation", pageTitle, pageDescription),
};

export default async function PreparationPage() {
  const guides = await getPrepGuides();

  return (
    <>
      <section className="band border-b border-line py-10">
        <div className="wrap">
          <nav aria-label="مسار التنقل" className="text-[13px] font-semibold text-muted">
            <Link href="/" className="hover:text-brand-dark">
              الرئيسية
            </Link>
            <span className="mx-2">‹</span>
            <span className="text-ink">تعليمات قبل التحليل</span>
          </nav>
          <p className="eyebrow mt-4">قبل التحليل</p>
          <h1 className="sec-title mt-1">التحضير الصح بيخلي النتيجة أدق</h1>
          <p className="lead">
            اعرف محتاج صيام كام ساعة وإزاي تجهز لكل تحليل – قبل زيارة المعمل أو الزيارة المنزلية.
          </p>
        </div>
      </section>

      <section className="wrap grid gap-8 py-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div className="card space-y-3 border-brand/25 bg-brand-soft/50">
          <h2 className="text-lg font-extrabold">قواعد عامة</h2>
          <ul className="space-y-2.5 text-[14.5px]">
            {GENERAL_PREP_RULES.map((rule) => (
              <li key={rule} className="flex gap-2">
                <span className="mt-0.5 text-brand-dark" aria-hidden="true">
                  •
                </span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
          <div className="space-y-2 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-amber-900">
            <h3 className="font-extrabold">⚠️ مريض سكر وهتصوم؟</h3>
            <ul className="space-y-2 text-[14px] font-semibold">
              {DIABETES_FASTING.map((rule) => (
                <li key={rule} className="flex gap-2">
                  <span aria-hidden="true">•</span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
          <a
            href={waLink(`${WA.ask}محتاج أعرف تعليمات التحضير`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa btn-sm w-full"
          >
            <WhatsAppIcon className="size-5" />
            اسأل عن تعليمات تحليلك
          </a>
        </div>

        <div>
          <h2 className="sec-title text-[1.5rem]">جدول التحضير</h2>
          <p className="lead">الجدول ده إرشادي – لو طبيبك طلب تعليمات مختلفة، التزم بتعليمات طبيبك.</p>

          <div className="mt-5 overflow-hidden rounded-card border border-line bg-white">
            <table className="w-full text-start text-[14.5px]">
              <caption className="sr-only">جدول تعليمات التحضير قبل التحاليل</caption>
              <thead className="bg-brand-soft/70 text-[13px] font-extrabold text-brand-deep">
                <tr>
                  <th scope="col" className="px-4 py-3 text-start">
                    التحليل
                  </th>
                  <th scope="col" className="px-4 py-3 text-start">
                    التحضير
                  </th>
                </tr>
              </thead>
              <tbody>
                {guides.map((guide) => (
                  <tr key={guide.id} className="border-b border-line/70 align-top last:border-0">
                    <th scope="row" className="px-4 py-3 text-start font-bold">
                      {guide.testName}
                      <span className="mt-0.5 block text-[11.5px] font-semibold text-muted" dir="ltr">
                        {guide.testNameEn}
                      </span>
                    </th>
                    <td className="px-4 py-3 text-ink/85">{guide.instruction}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <a href={BOOKING_URL} className="btn btn-primary btn-sm">
              احجز موعد بعد ما تعرف التحضير
            </a>
            <Link href="/tests" className="btn btn-light btn-sm">
              دليل التحاليل ←
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
