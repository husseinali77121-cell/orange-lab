import { sharing } from "@/lib/sharing";
import type { Metadata } from "next";
import Link from "next/link";

import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import {
  HOME_VISIT_AUDIENCE,
  HOME_VISIT_DETAILS,
  HOME_VISIT_STEPS,
  HOME_VISIT_TIPS,
} from "@/lib/content";
import { BOOKING_URL, SITE, WA, telLink, waLink } from "@/lib/site";


const pageTitle = "سحب عينات منزلي في 6 أكتوبر والمتميز وغرب سوميد";
const pageDescription = "خدمة سحب عينات منزلي من معمل أورانج في 6 أكتوبر والمتميز وغرب سوميد والحصري والشيخ زايد. أدوات معقمة مرة واحدة الاستخدام، وحجز سهل من الموقع أو على واتساب.";
export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  ...sharing("/home-visit", pageTitle, pageDescription),
};

const MESSAGE = `السلام عليكم، أرغب في حجز خدمة من معمل أورانج.
نوع الخدمة: سحب منزلي
أسماء التحاليل:
المنطقة:
الموعد المناسب:`;

export default function HomeVisitPage() {
  return (
    <>
      <section className="hero-bg border-b border-line">
        <div className="wrap py-10 lg:py-12">
          <nav aria-label="مسار التنقل" className="text-[13px] font-semibold text-muted">
            <Link href="/" className="hover:text-brand-dark">
              الرئيسية
            </Link>
            <span className="mx-2">‹</span>
            <span className="text-ink">السحب المنزلي</span>
          </nav>
          <p className="eyebrow mt-4">خدمة السحب المنزلي</p>
          <h1 className="sec-title mt-1">سحب عينات منزلي في 6 أكتوبر والشيخ زايد</h1>
          <p className="lead">
            بدل المشوار والانتظار – نزورك في البيت أو الشغل في الميعاد اللي يناسبك ونسحب عينة
            التحاليل بأمان. أدوات معقمة مرة واحدة الاستخدام ونقل العينة بالطريقة الصحيحة للمعمل.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <a href={`${BOOKING_URL}?type=home`} className="btn btn-primary">
              🏠 احجز السحب المنزلي
            </a>
            <a
              href={waLink(WA.homeVisit)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa"
            >
              <WhatsAppIcon className="size-5" />
              واتساب
            </a>
            <a href={telLink()} className="btn btn-light">
              <PhoneIcon className="size-5" />
              اتصال
            </a>
          </div>
        </div>
      </section>

      <section className="wrap py-12">
        <p className="eyebrow">إزاي الخدمة بتشتغل؟</p>
        <h2 className="sec-title">4 خطوات بسيطة</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_VISIT_STEPS.map((step, index) => (
            <li key={step.title} className="card">
              <span className="grid size-9 place-items-center rounded-full bg-brand-dark text-base font-extrabold text-white">
                {index + 1}
              </span>
              <h3 className="mt-3 text-[1.02rem] font-extrabold">{step.title}</h3>
              <p className="mt-1 text-[14px] text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="band py-12">
        <div className="wrap">
          <p className="eyebrow">مناسبة لمين؟</p>
          <h2 className="sec-title">راحتك أهم… في البيت</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_VISIT_AUDIENCE.map((item) => (
              <div key={item.title} className="card">
                <span className="text-2xl" aria-hidden="true">
                  {item.icon}
                </span>
                <h3 className="mt-2 font-extrabold">{item.title}</h3>
                <p className="mt-1 text-[14px] text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-12">
        <p className="eyebrow">تفاصيل الخدمة والتكلفة</p>
        <h2 className="sec-title">كل اللي محتاج تعرفه قبل الحجز</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {HOME_VISIT_DETAILS.map((item) => (
            <div key={item.title} className="card">
              <h3 className="font-extrabold text-brand-dark">{item.title}</h3>
              <p className="mt-1 text-[14.5px] text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="band py-12">
        <div className="wrap grid gap-8 lg:grid-cols-2">
          <div>
            <p className="eyebrow">المناطق</p>
            <h2 className="sec-title">بنغطي فين؟</h2>
            <p className="lead">
              مدينة 6 أكتوبر بأحيائها والكمبوندات، ومنها المتميز وغرب سوميد، وكمان الحصري والشيخ
              زايد. لو منطقتك مش واضحة ابعت لنا ونأكد لك.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {["الحصري", "مدينة 6 أكتوبر", "المتميز", "غرب سوميد", "الشيخ زايد", "الكمبوندات"].map(
                (area) => (
                  <li key={area} className="chip">
                    📍 {area}
                  </li>
                ),
              )}
            </ul>

            <div className="card mt-6 space-y-3 border-brand/25 bg-brand-soft/60">
              <h3 className="font-extrabold">ابعت لنا الرسالة دي على واتساب</h3>
              <pre className="whitespace-pre-wrap rounded-xl bg-white p-3 text-start font-sans text-[13.5px] leading-relaxed text-ink/85">
                {MESSAGE}
              </pre>
              <a
                href={waLink(MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa btn-sm"
              >
                <WhatsAppIcon className="size-5" />
                افتح الرسالة على واتساب
              </a>
              <p className="text-[13px] text-muted">
                أو احجز من الموقع مباشرة:{" "}
                <a href={`${BOOKING_URL}?type=home`} className="font-bold text-brand-dark underline">
                  نموذج الحجز المنزلي
                </a>
              </p>
            </div>
          </div>

          <div>
            <p className="eyebrow">نصايح قبل الزيارة</p>
            <h2 className="sec-title">جهّز نفسك كده</h2>
            <ul className="mt-5 space-y-2.5">
              {HOME_VISIT_TIPS.map((tip) => (
                <li key={tip} className="flex gap-2 text-[15px]">
                  <span className="mt-0.5 text-wa" aria-hidden="true">
                    ✔
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>

            <div className="card mt-6 space-y-3">
              <h3 className="font-extrabold">الحجز على واتساب</h3>
              <p className="text-[14.5px] text-muted">
                ابعت على واتساب {SITE.phoneDisplay}: اسم التحاليل أو صورة الروشتة، العنوان بالتفصيل،
                والميعاد اللي يناسبك. هنأكد لك الميعاد والتعليمات، ولو التحليل محتاج صيام أو تحضير
                هنقولك قبل الزيارة.
              </p>
              <Link href="/preparation" className="btn btn-light btn-sm">
                اقرأ تعليمات التحضير لكل تحليل ←
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap pb-16 pt-2">
        <div className="rounded-card bg-linear-to-l from-brand-deep to-brand-dark p-7 text-center text-white sm:p-9">
          <h2 className="text-2xl font-extrabold">محتاج زيارة في نفس اليوم؟</h2>
          <p className="mx-auto mt-2 max-w-[560px] text-[15px] text-white/90">
            ابعت لنا وهنقولك المواعيد المتاحة – الخدمة متاحة بالحجز المسبق حتى في أيام إجازة الفرع.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <a href={`${BOOKING_URL}?type=home`} className="btn bg-white text-brand-deep hover:bg-brand-soft">
              احجز من الموقع
            </a>
            <a
              href={waLink(WA.homeVisit)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn border-white/50 text-white hover:bg-white/10"
            >
              <WhatsAppIcon className="size-5" />
              واتساب
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
