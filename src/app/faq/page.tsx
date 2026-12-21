import { sharing } from "@/lib/sharing";
import type { Metadata } from "next";
import Link from "next/link";

import { ChevronIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { getFaqs } from "@/lib/data";
import { BOOKING_URL, SITE, WA, telLink, waLink } from "@/lib/site";


const pageTitle = "أسئلة شائعة – مواعيد، أسعار، سحب منزلي";
const pageDescription = "أكتر الأسئلة اللي بتوصل معمل أورانج: مواعيد العمل، مكان الفرع، حجز السحب المنزلي، مناطق التغطية، الأسعار، والصيام قبل التحليل.";
export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  ...sharing("/faq", pageTitle, pageDescription),
};

export default async function FaqPage() {
  const faqs = await getFaqs();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <section className="band border-b border-line py-10">
        <div className="wrap">
          <nav aria-label="مسار التنقل" className="text-[13px] font-semibold text-muted">
            <Link href="/" className="hover:text-brand-dark">
              الرئيسية
            </Link>
            <span className="mx-2">‹</span>
            <span className="text-ink">أسئلة شائعة</span>
          </nav>
          <p className="eyebrow mt-4">أسئلة شائعة</p>
          <h1 className="sec-title mt-1">أكتر الأسئلة اللي بتوصلنا</h1>
          <p className="lead">ولو سؤالك مش هنا، ابعته لنا على واتساب وهنرد عليك.</p>
        </div>
      </section>

      <section className="wrap grid gap-8 py-10 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">
        <div className="grid gap-3">
          {faqs.map((faq) => (
            <details key={faq.id} className="group card">
              <summary className="flex list-none items-center justify-between gap-3 font-extrabold">
                {faq.question}
                <ChevronIcon className="size-4 shrink-0 text-brand-dark transition group-open:-rotate-90" />
              </summary>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>

        <aside className="card space-y-3 border-brand/25 bg-brand-soft/60 lg:sticky lg:top-24">
          <h2 className="text-lg font-extrabold">سؤالك مش موجود؟</h2>
          <p className="text-[14px] text-ink/85">
            ابعت لنا على واتساب {SITE.phoneDisplay} وهنرد عليك في أقرب وقت. لو سؤالك عن تحليل معين،
            اكتب اسم التحليل أو ابعت صورة الروشتة.
          </p>
          <a
            href={waLink(`${WA.ask}عندي سؤال مش موجود في الأسئلة الشائعة`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa btn-sm w-full"
          >
            <WhatsAppIcon className="size-5" />
            اسأل سؤالك على واتساب
          </a>
          <a href={telLink()} className="btn btn-light btn-sm w-full">
            <PhoneIcon className="size-4" />
            اتصل بالمعمل
          </a>
          <a href={BOOKING_URL} className="btn btn-primary btn-sm w-full">
            احجز موعد
          </a>
          <p className="text-[12px] leading-relaxed text-muted">
            المعلومات المنشورة للتوعية فقط ولا تغني عن استشارة الطبيب.
          </p>
        </aside>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
