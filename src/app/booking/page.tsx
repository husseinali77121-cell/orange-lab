"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

import { BookingForm } from "@/components/BookingForm";
import type { ServiceType } from "@/lib/booking";
import { TEST_SEED, type TestItem } from "@/lib/content";
import { cairoDateInputValue } from "@/lib/format";

/* The site is exported as static files, so the page cannot read search params on
   the server; the form's prefill is read in the browser instead. */
const TESTS: TestItem[] = TEST_SEED.map((test, index) => ({ ...test, id: index + 1 })).sort(
  (a, b) => a.sortOrder - b.sortOrder || a.id - b.id,
);

export default function BookingPage() {
  return (
    <Suspense fallback={null}>
      <BookingPageInner />
    </Suspense>
  );
}

function BookingPageInner() {
  const params = useSearchParams();
  const typeParam = params.get("type");
  const testsParam = params.get("tests");

  const initialType: ServiceType = typeParam === "home" ? "home" : "lab";
  const initialSlugs = (testsParam ?? "")
    .split(",")
    .map((slug) => slug.trim())
    .filter(Boolean);

  const tests = TESTS;

  return (
    <>
      <section className="band border-b border-line py-10">
        <div className="wrap">
          <nav aria-label="مسار التنقل" className="text-[13px] font-semibold text-muted">
            <Link href="/" className="hover:text-brand-dark">
              الرئيسية
            </Link>
            <span className="mx-2">‹</span>
            <span className="text-ink">احجز موعد</span>
          </nav>
          <p className="eyebrow mt-4">حجز إلكتروني</p>
          <h1 className="sec-title mt-1">احجز موعدك في المعمل أو سحب منزلي</h1>
          <p className="lead">
            اختار نوع الخدمة والتحاليل والموعد المناسب، وهنرجعلك على واتساب لتأكيد الميعاد
            والتعليمات. الحجز مش ملزم بالسعر – الأسعار بتتأكد قبل الزيارة.
          </p>
        </div>
      </section>

      <section className="wrap py-10">
        <BookingForm
          tests={tests}
          initialType={initialType}
          initialSlugs={initialSlugs}
          minDate={cairoDateInputValue(0)}
          maxDate={cairoDateInputValue(60)}
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { icon: "🕘", title: "مواعيد الفرع", text: "السبت – الأربعاء: 9 ص – 10 م · الخميس والجمعة مغلق." },
            { icon: "🏠", title: "السحب المنزلي", text: "6 أكتوبر والمتميز وغرب سوميد والحصري والشيخ زايد." },
            { icon: "📞", title: "أو كلمنا", text: "010 3284 7185 – واتساب واتصال في نفس الرقم." },
          ].map((item) => (
            <div key={item.title} className="card">
              <span className="text-2xl" aria-hidden="true">
                {item.icon}
              </span>
              <h2 className="mt-2 font-extrabold">{item.title}</h2>
              <p className="mt-1 text-[14px] text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
