import { sharing } from "@/lib/sharing";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { HoursTable } from "@/components/HoursTable";
import { PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/Icons";
import { MapCard } from "@/components/MapCard";
import { BOOKING_URL, DIRECTIONS, GALLERY, SHORT_ADDRESS, SITE, WA, asset, telLink, waLink } from "@/lib/site";


const pageTitle = "معمل تحاليل الحصري – فرع لاسيتيه مول";
const pageDescription = "فرع معمل أورانج في لاسيتيه مول، المحور المركزي، الحصري، 6 أكتوبر – بجوار خير زمان وصيدلية العزبي، أعلى تاكي والراضي للمكسرات، الدور الأول. مواعيد العمل: السبت–الأربعاء 9 ص–10 م.";
export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  ...sharing("/branch", pageTitle, pageDescription),
};

export default function BranchPage() {
  return (
    <>
      <section className="hero-bg border-b border-line">
        <div className="wrap py-10 lg:py-12">
          <nav aria-label="مسار التنقل" className="text-[13px] font-semibold text-muted">
            <Link href="/" className="hover:text-brand-dark">
              الرئيسية
            </Link>
            <span className="mx-2">‹</span>
            <span className="text-ink">الفرع</span>
          </nav>
          <p className="eyebrow mt-4">فرع لاسيتيه مول</p>
          <h1 className="sec-title mt-1">معمل تحاليل الحصري – لاسيتيه مول</h1>
          <p className="lead">{SITE.shortPitch}</p>

          <div className="card mt-6 space-y-2 text-[14.5px]">
            <p className="flex items-start gap-2">
              <PinIcon className="mt-1 size-4 shrink-0 text-brand" />
              <span>{SHORT_ADDRESS}</span>
            </p>
            <p className="text-muted">
              {SITE.branch.landmarks} – {SITE.branch.entrance} – {SITE.branch.floor}.
            </p>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-bold">
              <span>📞 واتساب واتصال:</span>
              <a href={telLink()} className="text-brand-dark hover:underline" dir="ltr">
                {SITE.phoneDisplay}
              </a>
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <a href={BOOKING_URL} className="btn btn-primary btn-sm">
                احجز موعد
              </a>
              <a
                href={waLink(WA.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa btn-sm"
              >
                <WhatsAppIcon className="size-5" />
                واتساب
              </a>
              <a href={telLink()} className="btn btn-light btn-sm">
                <PhoneIcon className="size-4" />
                اتصال
              </a>
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
              >
                🗺️ الاتجاهات
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap grid gap-8 py-12 lg:grid-cols-2 lg:items-start">
        <div>
          <p className="eyebrow">الوصول</p>
          <h2 className="sec-title">الوصف التفصيلي للمدخل</h2>
          <ol className="mt-5 space-y-3">
            {DIRECTIONS.map((step, index) => (
              <li key={step.text} className="flex gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand/12 text-[13px] font-extrabold text-brand-dark">
                  {index + 1}
                </span>
                <span className="text-[15px] leading-relaxed">{step.text}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 rounded-xl border border-line bg-white px-4 py-3 text-[13.5px] font-semibold text-muted">
            🏠 السحب المنزلي متاح بالحجز المسبق – حتى في أيام إجازة الفرع.{" "}
            <Link href="/home-visit" className="font-bold text-brand-dark underline">
              تفاصيل الخدمة
            </Link>
          </p>
        </div>

        <div className="space-y-5">
          <MapCard />
          <div>
            <h2 className="sec-title text-[1.4rem]">مواعيد العمل</h2>
            <HoursTable className="mt-4" />
          </div>
        </div>
      </section>

      <section className="band py-12">
        <div className="wrap">
          <p className="eyebrow">صور الطريق والمعمل</p>
          <h2 className="sec-title">شوف المعمل قبل ما تيجي</h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY.map((shot, index) => (
              <figure
                key={shot.src}
                className={`overflow-hidden rounded-card border border-line bg-white ${index === 0 ? "sm:col-span-2 lg:col-span-1" : ""}`}
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={asset(shot.src)}
                    alt={shot.alt}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 340px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-4 py-2.5 text-[13.5px] font-bold">{shot.caption}</figcaption>
              </figure>
            ))}

            <figure className="overflow-hidden rounded-card border border-line bg-white sm:col-span-2 lg:col-span-3">
              <video
                controls
                playsInline
                preload="none"
                poster={asset("/img/lab-tour-poster.webp")}
                className="aspect-video w-full bg-black object-cover"
              >
                <source src={asset("/img/lab-tour.mp4")} type="video/mp4" />
                متصفحك مش بيدعم تشغيل الفيديو –{" "}
                <a href={asset("/img/lab-tour.mp4")}>حمّل جولة المعمل</a>.
              </video>
              <figcaption className="px-4 py-2.5 text-[13.5px] font-bold">
                جولة سريعة جوه معمل أورانج – لاسيتيه مول
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}
