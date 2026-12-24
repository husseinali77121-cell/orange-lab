import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { FASTING_META } from "@/lib/booking";
import { TEST_SEED } from "@/lib/content";
import { sharing } from "@/lib/sharing";
import { BOOKING_URL, WA, telLink, waLink } from "@/lib/site";
import { TEST_PAGES } from "@/lib/test-pages";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(TEST_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = TEST_PAGES[slug];
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    ...sharing(`/tests/${slug}`, page.title, page.description),
  };
}

export default async function TestPage({ params }: Props) {
  const { slug } = await params;
  const page = TEST_PAGES[slug];
  const test = TEST_SEED.find((item) => item.slug === slug);
  if (!page || !test) notFound();
  const others = TEST_SEED.filter((item) => item.slug in TEST_PAGES && item.slug !== slug);

  return (
    <>
      <section className="band border-b border-line py-10">
        <div className="wrap">
          <nav aria-label="مسار التنقل" className="text-[13px] font-semibold text-muted">
            <Link href="/" className="hover:text-brand-dark">
              الرئيسية
            </Link>
            <span className="mx-2">‹</span>
            <Link href="/tests" className="hover:text-brand-dark">
              التحاليل
            </Link>
            <span className="mx-2">‹</span>
            <span className="text-ink">{test.nameAr}</span>
          </nav>
          <h1 className="sec-title mt-4">
            <span aria-hidden="true">{test.icon}</span> تحليل {test.nameAr}
          </h1>
          <p className="mt-1 text-[14px] font-semibold text-muted">
            <bdi>{test.nameEn}</bdi>
          </p>
          <p className="lead">{page.intro}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            <span className={`chip border ${FASTING_META[test.fasting].classes}`}>{test.fastingNote}</span>
            <span className="chip">🧫 {page.sample}</span>
            <span className="chip">⏱️ {test.turnaround}</span>
            <span className="chip">🏠 في الفرع أو سحب منزلي</span>
          </div>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <a href={`${BOOKING_URL}?type=lab&tests=${slug}`} className="btn btn-primary btn-sm">
              احجز التحليل
            </a>
            <a
              href={waLink(`${WA.price}${test.nameAr}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa btn-sm"
            >
              <WhatsAppIcon className="size-5" />
              اسأل عن السعر
            </a>
            <a href={telLink()} className="btn btn-light btn-sm">
              <PhoneIcon className="size-4" />
              اتصال
            </a>
          </div>
        </div>
      </section>

      <section className="wrap grid gap-5 py-10 lg:grid-cols-2 lg:items-start">
        {[
          { title: "إزاي تجهز له؟", items: page.prepare },
          { title: "مين يحتاج التحليل ده؟", items: page.who },
        ].map((block) => (
          <div key={block.title} className="card space-y-3">
            <h2 className="text-lg font-extrabold">{block.title}</h2>
            <ul className="space-y-2.5 text-[14.5px]">
              {block.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-0.5 text-wa" aria-hidden="true">
                    ✔
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="text-[12.5px] leading-relaxed text-muted lg:col-span-2">
          الطبيب المعالج هو اللي بيحدد التحاليل المناسبة لحالتك ويفسر النتيجة. القيم الطبيعية بتختلف
          حسب الطريقة والمعمل، وميعاد النتيجة تقديري وبيتأكد معاك وقت الحجز.
        </p>
      </section>

      <section className="wrap pb-12">
        <h2 className="sec-title text-[1.4rem]">تحاليل تانية</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {others.map((item) => (
            <Link key={item.slug} href={`/tests/${item.slug}`} className="chip hover:border-brand">
              {item.icon} {item.nameAr}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
