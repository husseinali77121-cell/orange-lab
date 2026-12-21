import Image from "next/image";
import Link from "next/link";

import { ChevronIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/Icons";
import { HoursTable } from "@/components/HoursTable";
import { MapCard } from "@/components/MapCard";
import { QuickSearch } from "@/components/QuickSearch";
import { ReviewCard, ReviewSummary, Stars } from "@/components/ReviewBits";
import { FASTING_META } from "@/lib/booking";
import { HOME_VISIT_STEPS, WHY_US } from "@/lib/content";
import { getReviews, getTests, getFaqs, profileRatingSummary } from "@/lib/data";
import { getOpenState } from "@/lib/hours";
import { DIRECTIONS, REVIEWS_NOTE, SITE, WA, asset, telLink, waLink } from "@/lib/site";


export default async function HomePage() {
  const [tests, allReviews, faqList] = await Promise.all([getTests(), getReviews(200), getFaqs()]);
  const summary = profileRatingSummary();
  const popularTests = [
    ...tests.filter((test) => test.popular),
    ...tests.filter((test) => !test.popular),
  ].slice(0, 8);
  const latestReviews = allReviews.slice(0, 3);
  const openState = getOpenState();

  return (
    <>
      {/* ------------------------------------------------------------- hero */}
      <section className="hero-bg relative overflow-hidden">
        <div className="wrap grid items-center gap-10 pb-12 pt-9 lg:grid-cols-[1.08fr_0.92fr] lg:pb-16 lg:pt-14">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-1 text-[13px] font-bold text-brand-dark">
              <PinIcon className="size-4" />
              الحصري – لاسيتيه مول – 6 أكتوبر
            </span>
            <p className="mt-4 text-lg font-extrabold text-brand sm:text-xl">{SITE.slogan}</p>
            <h1 className="mt-2 text-[clamp(1.85rem,5vw,3rem)] font-extrabold leading-[1.3]">
              معمل تحاليل في الحصري… <span className="block text-brand">وسحب عينات في بيتك</span>
            </h1>
            <p className="mt-3 max-w-[560px] text-[1.05rem] text-muted">
              معمل أورانج للتحاليل الطبية: تحاليل دم وسكر وهرمونات وفيتامينات ومزارع، مع سحب عينات
              منزلي بالحجز في 6 أكتوبر والشيخ زايد. احجز موعدك من الموقع في دقيقة، اعرف تعليمات
              التحليل قبل الزيارة، ونتايجك بتتراجع بواسطة أخصائي المعمل قبل ما تتبعت.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link href="/booking?type=home" className="btn btn-primary">
                🏠 احجز سحب منزلي
              </Link>
              <Link href="/booking" className="btn btn-light">
                احجز موعد في المعمل
              </Link>
              <a
                href={waLink(WA.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa"
              >
                <WhatsAppIcon className="size-5" />
                واتساب
              </a>
            </div>

            <ul className="mt-5 flex flex-wrap gap-2 text-[13px]">
              {[
                "📍 الحصري، لاسيتيه مول",
                "🏠 سحب منزلي بالحجز",
                "💻 نتائج إلكترونية",
                "👨‍🔬 مراجعة أخصائي المعمل",
              ].map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-4 text-[13.5px] text-muted">
              {SITE.branch.landmarks} · {SITE.branch.entrance} · {SITE.branch.floor} ·{" "}
              <Link href="/branch" className="font-bold text-brand-dark underline decoration-brand/40">
                تفاصيل الوصول والخريطة
              </Link>
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[460px] px-3 sm:px-0">
            <div
              className="absolute -inset-3 rounded-[42%_58%_55%_45%/45%_40%_60%_55%] bg-linear-to-br from-brand to-[#FFA45C] opacity-20 blur-2xl"
              aria-hidden="true"
            />
            <figure className="relative overflow-hidden rounded-[28px] border border-white bg-white p-2 shadow-[0_34px_70px_-45px_rgba(201,80,12,0.85)]">
              <Image
                src={asset("/img/reception.webp")}
                alt="استقبال معمل أورانج للتحاليل الطبية – فرع لاسيتيه مول"
                width={1000}
                height={806}
                priority
                sizes="(max-width: 1024px) 92vw, 440px"
                className="h-auto w-full rounded-[22px] object-cover"
              />
            </figure>

            <span className="floaty absolute -top-3 start-0 hidden rounded-2xl border border-line bg-white/95 px-3 py-1.5 text-[13px] font-extrabold shadow-lg sm:block">
              🩸 CBC
            </span>
            <span
              className="floaty absolute top-1/2 -end-1 rounded-2xl border border-line bg-white/95 px-3 py-1.5 text-[13px] font-extrabold shadow-lg sm:-end-4"
              style={{ animationDelay: "1.2s" }}
            >
              🍬 HbA1c
            </span>
            <span
              className="floaty absolute bottom-24 -start-1 hidden rounded-2xl border border-line bg-white/95 px-3 py-1.5 text-[13px] font-extrabold shadow-lg sm:block sm:-start-4"
              style={{ animationDelay: "2.1s" }}
            >
              ☀️ Vit D
            </span>

            <div className="absolute -bottom-6 end-2 w-[210px] rounded-2xl border border-line bg-white/95 p-3 text-center shadow-[0_20px_45px_-30px_rgba(31,35,40,0.7)] backdrop-blur">
              <div className="flex items-center justify-center gap-2">
                <span className="text-2xl font-extrabold text-brand-dark">{summary.average.toFixed(1)}</span>
                <Stars rating={summary.average} />
              </div>
              <p className="mt-0.5 text-[11.5px] font-semibold text-muted">
                {summary.googleCount === summary.count
                  ? `${summary.count} تقييم على Google`
                  : `${summary.count} تقييم عملاء · منهم ${summary.googleCount} على Google`}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- quick search */}
      <section className="wrap pt-16 sm:pt-14">
        <div className="grid gap-6 lg:grid-cols-[1fr_320px] lg:items-start">
          <div>
            <p className="eyebrow">دليل التحاليل</p>
            <h2 className="sec-title">دوّر على تحليلك</h2>
            <p className="lead">اكتب اسم التحليل بالعربي أو الإنجليزي واعرف محتاج صيام ولا لأ، ونوع العينة، وميعاد النتيجة المتوقع.</p>
            <div className="mt-5">
              <QuickSearch />
            </div>
          </div>
          <aside className="card space-y-3 border-brand/25 bg-brand-soft/60">
            <h3 className="text-lg font-extrabold">عايز تعرف السعر؟</h3>
            <p className="text-[14px] text-ink/85">
              ابعت اسم التحليل أو صورة الروشتة على واتساب ونرد عليك بالسعر وتعليمات التحضير قبل ما
              تحجز.
            </p>
            <a
              href={waLink(WA.price)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa btn-sm w-full"
            >
              <WhatsAppIcon className="size-5" />
              اسأل عن السعر
            </a>
          </aside>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {popularTests.map((test) => (
            <Link
              key={test.slug}
              href={`/tests?q=${encodeURIComponent(test.nameAr)}`}
              className="card flex flex-col gap-1.5 transition hover:border-brand hover:shadow-[0_18px_40px_-28px_rgba(242,107,29,0.65)]"
            >
              <span className="text-2xl" aria-hidden="true">
                {test.icon}
              </span>
              <b className="text-[15px] leading-snug">{test.nameAr}</b>
              <small className="font-semibold text-muted" dir="ltr">
                {test.nameEn}
              </small>
              <em
                className={`mt-1 inline-block w-fit rounded-full border px-2 py-0.5 text-[11px] font-bold not-italic ${FASTING_META[test.fasting].classes}`}
              >
                {test.fastingNote}
              </em>
            </Link>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <Link href="/tests" className="btn btn-outline">
            كل التحاليل ({tests.length}) ←
          </Link>
          <Link href="/preparation" className="btn btn-light">
            📋 تعليمات قبل التحليل
          </Link>
        </div>
      </section>

      {/* --------------------------------------------------------- home visit */}
      <section className="band mt-14 py-12">
        <div className="wrap">
          <p className="eyebrow">خدمة السحب المنزلي</p>
          <h2 className="sec-title">السحب المنزلي في 3 خطوات</h2>
          <p className="lead">
            بدل المشوار والانتظار – نزورك في البيت أو الشغل في الميعاد اللي يناسبك. متاح في 6 أكتوبر
            والشيخ زايد بالحجز المسبق.
          </p>

          <ol className="mt-6 grid gap-4 sm:grid-cols-3">
            {HOME_VISIT_STEPS.slice(0, 3).map((step, index) => (
              <li key={step.title} className="card">
                <span className="grid size-9 place-items-center rounded-full bg-brand text-base font-extrabold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-3 text-[1.05rem] font-extrabold">{step.title}</h3>
                <p className="mt-1 text-[14px] text-muted">{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <Link href="/booking?type=home" className="btn btn-primary">
              🏠 احجز سحب منزلي
            </Link>
            <Link href="/home-visit" className="btn btn-outline">
              تفاصيل الخدمة
            </Link>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------- why us */}
      <section className="wrap py-14">
        <p className="eyebrow">ليه معمل أورانج؟</p>
        <h2 className="sec-title">اطمن على تحليلك من أول سحب لآخر نتيجة</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_US.map((item) => (
            <div key={item.title} className="card">
              <span className="text-2xl" aria-hidden="true">
                {item.icon}
              </span>
              <h3 className="mt-2 text-[1.05rem] font-extrabold">{item.title}</h3>
              <p className="mt-1 text-[14px] text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------- doctor */}
      <section className="band py-14">
        <div className="wrap grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <figure className="relative mx-auto w-full max-w-[360px] overflow-hidden rounded-[28px] border border-white bg-white p-2 shadow-[0_30px_60px_-45px_rgba(201,80,12,0.8)]">
            <Image
              src={asset("/img/dr-hussein-ali.webp")}
              alt="د. حسين علي – أخصائي التحاليل الطبية في معمل أورانج، فرع لاسيتيه مول"
              width={900}
              height={744}
              sizes="(max-width: 1024px) 80vw, 360px"
              className="h-auto w-full rounded-[22px] object-cover"
            />
          </figure>
          <div>
            <p className="eyebrow">أخصائي المعمل</p>
            <h2 className="sec-title">{SITE.doctor.name}</h2>
            <p className="mt-1 text-[15px] font-bold text-brand-dark">{SITE.doctor.role}</p>
            <ul className="mt-4 space-y-2 text-[15px]">
              {[
                "متابعة رقابة الجودة اليومية على أجهزة المعمل",
                "مراجعة النتائج قبل تسليمها",
                "الرد على أسئلتك عن التحاليل والتحضير قبلها",
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-0.5 text-wa" aria-hidden="true">
                    ✔
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 rounded-xl border border-line bg-white px-4 py-3 text-[13.5px] font-semibold text-muted">
              تفسير النتيجة وقرار العلاج بيكونوا مع طبيبك المعالج.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={waLink(WA.doctor)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa"
              >
                <WhatsAppIcon className="size-5" />
                اسأل أخصائي المعمل
              </a>
              <Link href="/tests" className="btn btn-light">
                شوف التحاليل المتاحة
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ reviews */}
      <section className="wrap py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">آراء عملائنا</p>
            <h2 className="sec-title">تقييمات حقيقية من عملاء فرع لاسيتيه</h2>
            <p className="lead">
              كلام عملاء فرع لاسيتيه زي ما كتبوه على جوجل ماب – عن السحب المنزلي وسرعة النتيجة
              والنظافة والتعامل. وتقدر تضيف تقييمك من الموقع.
            </p>
          </div>
          <Link href="/reviews" className="btn btn-outline btn-sm">
            كل التقييمات ←
          </Link>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[320px_1fr]">
          <div className="card space-y-4">
            <ReviewSummary summary={summary} />
            <div className="space-y-2">
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-light btn-sm w-full"
              >
                ⭐ اقرأ التقييمات على جوجل
              </a>
              <Link href="/reviews#rate" className="btn btn-primary btn-sm w-full">
                قيّم تجربتك
              </Link>
            </div>
            <p className="text-[12px] leading-relaxed text-muted">{REVIEWS_NOTE}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {latestReviews.map((review) => (
              <ReviewCard key={review.id} review={review} clamp />
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- branch */}
      <section className="band py-14" id="location">
        <div className="wrap">
          <p className="eyebrow">الفرع والمواعيد</p>
          <h2 className="sec-title">إزاي توصل لنا؟</h2>
          <p className="lead">
            {SITE.branch.mall} – {SITE.branch.street} – {SITE.branch.district} – 6 أكتوبر.
          </p>

          <div className="mt-7 grid gap-7 lg:grid-cols-2">
            <div className="space-y-5">
              <ol className="space-y-3">
                {DIRECTIONS.map((step, index) => (
                  <li key={step.text} className="flex gap-3">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand/12 text-[13px] font-extrabold text-brand-dark">
                      {index + 1}
                    </span>
                    <span className="text-[15px] leading-relaxed">{step.text}</span>
                  </li>
                ))}
              </ol>

              <div className="card space-y-2 text-[14.5px]">
                <p className="font-extrabold">العنوان بالتفصيل</p>
                <p className="text-muted">
                  لاسيتيه مول، المحور المركزي، الحصري، قسم أول 6 أكتوبر، الجيزة 12564.
                  <br />
                  {SITE.branch.landmarks} – {SITE.branch.entrance} – {SITE.branch.floor}.
                </p>
                <p className="flex items-center gap-2 font-bold text-brand-dark">
                  <span
                    className={`size-2 rounded-full ${openState.isOpen ? "bg-wa" : "bg-brand"}`}
                    aria-hidden="true"
                  />
                  {openState.short}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={SITE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  🗺️ افتح الاتجاهات
                </a>
                <a href={telLink()} className="btn btn-light btn-sm">
                  <PhoneIcon className="size-4" />
                  اتصل بالمعمل
                </a>
                <Link href="/branch" className="btn btn-outline btn-sm">
                  صور الفرع والطريق
                </Link>
              </div>
            </div>

            <div className="space-y-5">
              <MapCard />
              <HoursTable />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- quick gallery */}
      <section className="wrap py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">جولة سريعة</p>
            <h2 className="sec-title">شوف المعمل قبل ما تيجي</h2>
          </div>
          <Link href="/branch" className="btn btn-outline btn-sm">
            كل صور الفرع ←
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { src: asset("/img/street-sign.webp"), caption: "اليافطة من الشارع" },
            { src: asset("/img/entrance-door.webp"), caption: "باب المعمل" },
            { src: asset("/img/reception.webp"), caption: "الاستقبال" },
            { src: asset("/img/waiting-area.webp"), caption: "منطقة الانتظار" },
          ].map((shot) => (
            <Link
              key={shot.src}
              href="/branch"
              className="group relative block aspect-[4/3] overflow-hidden rounded-card border border-line bg-brand-soft"
            >
              <Image
                src={shot.src}
                alt={shot.caption}
                fill
                sizes="(max-width: 640px) 45vw, 240px"
                className="object-cover transition duration-300 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent px-3 py-2 text-[12.5px] font-bold text-white">
                {shot.caption}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------------- faq */}
      <section className="wrap pb-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">أسئلة شائعة</p>
            <h2 className="sec-title">أكتر الأسئلة اللي بتوصلنا</h2>
          </div>
          <Link href="/faq" className="btn btn-outline btn-sm">
            كل الأسئلة ←
          </Link>
        </div>

        <div className="mt-6 grid gap-3">
          {faqList.slice(0, 5).map((faq) => (
            <details key={faq.id} className="group card">
              <summary className="flex list-none items-center justify-between gap-3 font-extrabold">
                {faq.question}
                <ChevronIcon className="size-4 shrink-0 text-brand-dark transition group-open:-rotate-90" />
              </summary>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------------- cta */}
      <section className="wrap pb-16">
        <div className="rounded-card bg-linear-to-l from-brand-dark to-brand p-7 text-center text-white sm:p-10">
          <h2 className="text-2xl font-extrabold sm:text-3xl">جاهز تحجز؟</h2>
          <p className="mx-auto mt-2 max-w-[560px] text-[15px] text-white/90">
            احجز من الموقع في أقل من دقيقة، أو ابعت لنا على واتساب اسم التحاليل وهنرد عليك
            بالتعليمات والمواعيد. وما تشيلش هم… راحتك أهم.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <Link href="/booking" className="btn bg-white text-brand-dark hover:bg-brand-soft">
              احجز موعد
            </Link>
            <a
              href={waLink(WA.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn border-white/50 text-white hover:bg-white/10"
            >
              <WhatsAppIcon className="size-5" />
              واتساب
            </a>
            <a href={telLink()} className="btn border-white/50 text-white hover:bg-white/10">
              <PhoneIcon className="size-5" />
              اتصال
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
