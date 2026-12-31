"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { ChevronIcon } from "@/components/Icons";
import { FASTING_META, matchesSearch } from "@/lib/booking";
import { isFastingTest, testSearchText, type TestItem } from "@/lib/content";
import { TEST_PAGES } from "@/lib/test-pages";
import { BOOKING_URL, DIABETES_FASTING_SHORT, WA, waLink } from "@/lib/site";

type FastingFilter = "all" | "none" | "prep";

export function TestsExplorer({
  tests,
  initialQuery = "",
  initialCategory = "",
}: {
  tests: TestItem[];
  initialQuery?: string;
  initialCategory?: string;
}) {
  const categories = useMemo(() => {
    const unique: string[] = [];
    for (const test of tests) if (!unique.includes(test.category)) unique.push(test.category);
    return ["الكل", ...unique];
  }, [tests]);

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(
    initialCategory && categories.includes(initialCategory) ? initialCategory : "الكل",
  );
  const [fastingFilter, setFastingFilter] = useState<FastingFilter>("all");

  const filtered = useMemo(() => {
    return tests.filter((test) => {
      if (category !== "الكل" && test.category !== category) return false;
      if (fastingFilter === "none" && test.fasting !== "none") return false;
      if (fastingFilter === "prep" && (test.fasting === "none" || test.fasting === "ask") && !test.needsPrep) return false;
      return matchesSearch(testSearchText(test), query);
    });
  }, [tests, query, category, fastingFilter]);

  const fastingFilters: { key: FastingFilter; label: string }[] = [
    { key: "all", label: "كل التحاليل" },
    { key: "none", label: "لا يحتاج صيام" },
    { key: "prep", label: "يحتاج تحضير" },
  ];

  return (
    <div className="space-y-5">
      <div className="card space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <label className="sr-only" htmlFor="tests-search">
              ابحث عن تحليل
            </label>
            <input
              id="tests-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="field"
              placeholder="اكتب اسم التحليل بالعربي أو الإنجليزي… (CBC، سكر، غدة، فيتامين د)"
              autoComplete="off"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute inset-y-0 end-3 my-auto h-7 rounded-lg px-2 text-[12.5px] font-bold text-muted hover:text-brand-dark"
              >
                مسح
              </button>
            )}
          </div>
          <p className="flex items-center whitespace-nowrap text-[13.5px] font-bold text-muted sm:px-1">
            {filtered.length} من {tests.length} تحليل
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="تصنيف التحاليل">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={`rounded-full border px-3 py-1.5 text-[13px] font-bold transition ${
                category === item
                  ? "border-brand bg-brand-soft text-brand-deep"
                  : "border-line bg-white text-ink hover:border-brand/60"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="فلترة الصيام">
          {fastingFilters.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setFastingFilter(item.key)}
              aria-pressed={fastingFilter === item.key}
              className={`rounded-full border px-3 py-1.5 text-[12.5px] font-bold transition ${
                fastingFilter === item.key
                  ? "border-wa bg-green-50 text-wa"
                  : "border-line bg-white text-muted hover:border-wa/50"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card space-y-3 text-center">
          <p className="text-lg font-extrabold">مش لاقي التحليل اللي بتدور عليه؟</p>
          <p className="text-[14.5px] text-muted">
            ابعت لنا اسم التحليل أو صورة الروشتة على واتساب وهنقولك لو موجود وتكلفته وتعليمات التحضير.
          </p>
          <a
            href={waLink(`${WA.ask}${query || "مش لاقي التحليل في الموقع"}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa"
          >
            اسألنا على واتساب
          </a>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((test) => {
            const meta = FASTING_META[test.fasting];
            return (
              <article key={test.slug} className="card flex h-full flex-col gap-3">
                <div className="flex items-start gap-3">
                  <span
                    className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-soft text-2xl"
                    aria-hidden="true"
                  >
                    {test.icon}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[1.05rem] font-extrabold leading-snug">
                      {test.slug in TEST_PAGES ? (
                        <Link href={`/tests/${test.slug}`} className="hover:text-brand-dark hover:underline">
                          {test.nameAr}
                        </Link>
                      ) : (
                        test.nameAr
                      )}
                    </h3>
                    <p className="text-[13px] font-semibold text-muted" dir="ltr">
                      {test.nameEn}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  <span className={`chip border ${meta.classes}`}>{meta.label}</span>
                  <span className="chip">🧫 {test.sample}</span>
                  <span className="chip">⏱️ {test.turnaround}</span>
                  <span className="chip">🏷️ {test.category}</span>
                </div>

                <details className="group rounded-xl border border-line bg-cream/70 px-3 py-2">
                  <summary className="flex list-none items-center justify-between gap-2 text-[13.5px] font-bold text-brand-dark">
                    التعليمات والتفاصيل
                    <ChevronIcon className="size-4 transition group-open:-rotate-90" />
                  </summary>
                  <div className="space-y-1.5 pt-2 text-[13.5px] text-ink/85">
                    <p>
                      <b>التحضير:</b> {test.preparation}
                    </p>
                    <p>
                      <b>نوع العينة:</b> {test.sample} · <b>ميعاد النتيجة:</b> {test.turnaround}
                    </p>
                    <p className="text-muted">{test.fastingNote}</p>
                    {isFastingTest(test) && (
                      <p className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 font-semibold text-amber-900">
                        ⚠️ {DIABETES_FASTING_SHORT}
                      </p>
                    )}
                    <p className="text-[12.5px] text-muted">
                      السعر بيتأكد على واتساب حسب التحليل والروشتة – من غير أي التزام.
                    </p>
                  </div>
                </details>

                <div className="mt-auto flex flex-wrap gap-2">
                  <a href={`${BOOKING_URL}?type=lab&tests=${test.slug}`} className="btn btn-primary btn-sm">
                    احجز التحليل
                  </a>
                  <a
                    href={waLink(`${WA.price}${test.nameAr}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-light btn-sm"
                  >
                    اسأل عن السعر
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
