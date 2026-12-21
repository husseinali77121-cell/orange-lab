import { sharing } from "@/lib/sharing";
import type { Metadata } from "next";
import Link from "next/link";

import { WhatsAppIcon } from "@/components/Icons";
import { TestsExplorerWithParams } from "@/components/TestsExplorerWithParams";
import { getTests } from "@/lib/data";
import { BOOKING_URL, WA, waLink } from "@/lib/site";


const pageTitle = "دليل التحاليل الطبية في 6 أكتوبر";
const pageDescription = "ابحث عن التحليل واعرف نوع العينة وهل يحتاج صيام ولا لأ: صورة دم كاملة، السكر التراكمي، الغدة الدرقية، فيتامين د، وظائف الكبد والكلى، صورة الدهون، ومزارع البول. معمل أورانج – الحصري، 6 أكتوبر.";
export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  ...sharing("/tests", pageTitle, pageDescription),
};

export default async function TestsPage() {
  const tests = await getTests();

  return (
    <>
      <section className="band border-b border-line py-10">
        <div className="wrap">
          <nav aria-label="مسار التنقل" className="text-[13px] font-semibold text-muted">
            <Link href="/" className="hover:text-brand-dark">
              الرئيسية
            </Link>
            <span className="mx-2">‹</span>
            <span className="text-ink">التحاليل</span>
          </nav>
          <p className="eyebrow mt-4">دليل التحاليل</p>
          <h1 className="sec-title mt-1">ابحث عن تحليلك واعرف التحضير المطلوب</h1>
          <p className="lead">
            ابحث بالعربي أو الإنجليزي، واعرف نوع العينة وهل التحليل يحتاج صيام ولا لأ. للأسعار
            والمواعيد اسألنا على واتساب أو احجز من الموقع.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <a href={BOOKING_URL} className="btn btn-primary btn-sm">
              احجز موعد
            </a>
            <Link href="/preparation" className="btn btn-light btn-sm">
              جدول التعليمات قبل التحليل
            </Link>
            <a
              href={waLink(WA.price)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa btn-sm"
            >
              <WhatsAppIcon className="size-5" />
              اسأل عن الأسعار
            </a>
          </div>
        </div>
      </section>

      <section className="wrap py-10">
        <TestsExplorerWithParams tests={tests} />

        <div className="card mt-8 flex flex-col items-start gap-4 border-brand/25 bg-brand-soft/60 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-extrabold">مش لاقي التحليل؟ أو عندك روشتة؟</h2>
            <p className="mt-1 text-[14px] text-ink/85">
              ابعت صورة الروشتة أو اسم التحليل على واتساب، وهنأكد لك التوفر والسعر وتعليمات التحضير
              قبل الحجز.
            </p>
          </div>
          <a
            href={waLink(WA.ask)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa btn-sm shrink-0"
          >
            <WhatsAppIcon className="size-5" />
            اسألنا على واتساب
          </a>
        </div>

        <p className="mt-6 text-[12.5px] leading-relaxed text-muted">
          المعلومات دي للتوعية فقط، وميعاد النتيجة تقديري وبيتأكد معاك وقت الحجز. تفسير النتيجة وقرار
          العلاج بيكونوا مع طبيبك المعالج.
        </p>
      </section>
    </>
  );
}
