"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

import { WhatsAppIcon } from "@/components/Icons";
import {
  ANY_SLOT,
  FASTING_META,
  buildBookingWhatsAppMessage,
  SERVICE_LABEL,
  dateProblem,
  isLateForFasting,
  matchesSearch,
  normalizePhone,
  slotProblem,
  slotsFor,
  testsLine,
  type BookingInput,
  type ServiceType,
} from "@/lib/booking";
import { isFastingTest, testSearchText, type TestItem } from "@/lib/content";
import { cairoDateInputValue } from "@/lib/format";
import { cairoNow } from "@/lib/hours";
import { AREAS, DIABETES_FASTING_SHORT, WA, waLink } from "@/lib/site";

type BookingResult = { booking: BookingInput; message: string };

/** What a fasting test asks of the visitor: shown while choosing and again before sending. */
function FastingReminder({ tests, slot }: { tests: TestItem[]; slot: string }) {
  const fasting = tests.filter(isFastingTest);
  if (fasting.length === 0) return null;
  return (
    <div className="space-y-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-start text-[13px] font-semibold text-amber-900">
      <p>⚠️ قبل السحب:</p>
      <ul className="space-y-1">
        {fasting.map((test) => (
          <li key={test.slug}>
            {test.nameAr}: {test.fastingNote}
          </li>
        ))}
      </ul>
      <p>
        {isLateForFasting(slot)
          ? "الميعاد اللي اخترته متأخر على الصيام – الصباحي أريح لك."
          : "الأفضل تيجي بدري الصبح وانت صايم من بالليل."}
      </p>
      <p>{DIABETES_FASTING_SHORT}</p>
    </div>
  );
}

export function BookingForm({
  tests,
  initialType,
  initialSlugs,
  minDate,
  maxDate,
}: {
  tests: TestItem[];
  initialType: ServiceType;
  initialSlugs: string[];
  minDate: string;
  maxDate: string;
}) {
  const [serviceType, setServiceType] = useState<ServiceType>(initialType);
  const [selected, setSelected] = useState<string[]>(() =>
    initialSlugs.filter((slug) => tests.some((test) => test.slug === slug)),
  );
  const [testQuery, setTestQuery] = useState("");
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [area, setArea] = useState("");
  const [address, setAddress] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredSlot, setPreferredSlot] = useState(ANY_SLOT);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BookingResult | null>(null);
  const reviewTitle = useRef<HTMLHeadingElement>(null);

  // The form is replaced by the review step: take the reader and the screen there
  useEffect(() => {
    if (result) reviewTitle.current?.focus();
  }, [result]);

  const selectedTests = useMemo(
    () => tests.filter((test) => selected.includes(test.slug)),
    [tests, selected],
  );
  // Tests with something to do first that is not fasting: the timing, the cup, the medicine
  const prepWarnings = selectedTests.filter(
    (test) => !isFastingTest(test) && (test.needsPrep || FASTING_META[test.fasting].warn),
  );

  const visibleTests = useMemo(() => {
    return tests.filter((test) =>
      matchesSearch(testSearchText(test), testQuery),
    );
  }, [tests, testQuery]);
  // A name the list does not have goes with the request instead of getting lost
  const otherTest = visibleTests.length === 0 ? testQuery.trim() : "";

  function chooseType(type: ServiceType) {
    setServiceType(type);
    if (!slotsFor(type).includes(preferredSlot)) setPreferredSlot(ANY_SLOT);
  }

  function toggleTest(slug: string) {
    setSelected((current) =>
      current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug],
    );
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (patientName.trim().length < 2) {
      setError("اكتب الاسم بالكامل.");
      return;
    }
    const cleanPhone = normalizePhone(phone);
    if (!cleanPhone) {
      setError("اكتب رقم موبايل صحيح (مثال: 01012345678)، ولو رقم من بره مصر ابدأه بـ + وكود الدولة.");
      return;
    }
    if (serviceType === "home") {
      if (!area) {
        setError("اختار المنطقة عشان نقدر نحدد رسوم الزيارة والميعاد.");
        return;
      }
      if (address.trim().length < 5) {
        setError("اكتب العنوان بالتفصيل (الشارع، رقم العمارة، الدور).");
        return;
      }
    }
    // Counted now, not when the page opened: the tab may have been open since yesterday
    const today = cairoDateInputValue(0);
    const hour = cairoNow().getHours();
    const badDate =
      dateProblem(preferredDate, serviceType, today, cairoDateInputValue(60), hour) ??
      slotProblem(preferredDate, preferredSlot, today, hour);
    if (badDate) {
      setError(badDate);
      return;
    }

    const booking: BookingInput = {
      patientName: patientName.trim(),
      phone: cleanPhone,
      serviceType,
      tests: selectedTests.map((test) => ({ slug: test.slug, nameAr: test.nameAr })),
      area: serviceType === "home" ? area : "",
      address: serviceType === "home" ? address.trim() : "",
      preferredDate,
      preferredSlot,
      notes: notes.trim(),
      otherTest,
    };
    setResult({ booking, message: buildBookingWhatsAppMessage(booking) });
  }

  if (result) {
    const { booking } = result;
    return (
      <div className="card space-y-5 text-center">
        <div className="mx-auto grid size-16 place-items-center rounded-full bg-amber-50 text-3xl">📲</div>
        <div className="space-y-1.5">
          <h2 ref={reviewTitle} tabIndex={-1} className="text-2xl font-extrabold outline-none">
            فاضل خطوة: ابعت الطلب على واتساب
          </h2>
          <p className="text-[15px] text-muted">
            الطلب لسه ماوصلش للمعمل. راجع التفاصيل واضغط الزرار الأخضر، وبعدين «إرسال» جوه واتساب.
          </p>
        </div>

        <div className="rounded-2xl bg-cream p-4 text-start text-[14.5px]">
          <p>
            <b>الخدمة:</b> {SERVICE_LABEL[booking.serviceType]}
          </p>
          <p>
            <b>التحاليل:</b> {testsLine(booking)}
          </p>
          <p>
            <b>الاسم:</b> {booking.patientName} · <b>الموبايل:</b>{" "}
            <span dir="ltr">{booking.phone}</span>
          </p>
          {booking.serviceType === "home" && (
            <p>
              <b>العنوان:</b> {booking.area} – {booking.address}
            </p>
          )}
          <p>
            <b>الموعد المناسب:</b>{" "}
            {booking.preferredDate ? <span dir="ltr">{booking.preferredDate}</span> : "أي يوم"} – {booking.preferredSlot}
          </p>
          {booking.notes && (
            <p className="whitespace-pre-line">
              <b>ملاحظات:</b> {booking.notes}
            </p>
          )}
        </div>

        <FastingReminder tests={selectedTests} slot={booking.preferredSlot} />

        <div className="flex flex-wrap justify-center gap-2.5">
          <a
            href={waLink(result.message)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa"
          >
            <WhatsAppIcon className="size-5" />
            ابعت الطلب على واتساب
          </a>
          <button type="button" onClick={() => setResult(null)} className="btn btn-light">
            تعديل الطلب
          </button>
        </div>
        <p className="text-[13px] text-muted">
          الحجز بيتم تأكيده على واتساب مع المعمل. مفيش بيانات بتتسجل على الموقع نفسه.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
      <div className="space-y-5">
        <section className="card space-y-3">
          <h2 className="text-lg font-extrabold">نوع الخدمة</h2>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {(["lab", "home"] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => chooseType(type)}
                aria-pressed={serviceType === type}
                className={`rounded-2xl border-2 p-3.5 text-start transition ${
                  serviceType === type
                    ? "border-brand bg-brand-soft"
                    : "border-line bg-white hover:border-brand/50"
                }`}
              >
                <span className="block font-extrabold">{type === "lab" ? "🏥 زيارة المعمل" : "🏠 سحب عينات منزلي"}</span>
                <span className="block text-[13px] text-muted">
                  {type === "lab"
                    ? "لاسيتيه مول – الحصري – الدور الأول"
                    : "في بيتك أو شغلك – 6 أكتوبر والشيخ زايد"}
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="card space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-lg font-extrabold">التحاليل المطلوبة</h2>
            <span className="text-[13px] font-semibold text-muted">
              {selectedTests.length > 0 ? `مختار ${selectedTests.length} تحليل` : "تقدر تحددها لاحقاً على واتساب"}
            </span>
          </div>

          {tests.length > 6 && (
            <label className="sr-only" htmlFor="booking-test-search">
              ابحث في التحاليل
            </label>
          )}
          {tests.length > 6 && (
            <input
              id="booking-test-search"
              value={testQuery}
              onChange={(event) => setTestQuery(event.target.value)}
              className="field"
              placeholder="ابحث في قائمة التحاليل…"
              autoComplete="off"
            />
          )}

          <div className="grid max-h-72 gap-1.5 overflow-y-auto rounded-xl border border-line bg-cream/60 p-2 sm:grid-cols-2">
            {visibleTests.map((test) => {
              const active = selected.includes(test.slug);
              return (
                <label
                  key={test.slug}
                  className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2 text-[13.5px] transition ${
                    active ? "border-brand bg-white" : "border-transparent hover:bg-white"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={active}
                    onChange={() => toggleTest(test.slug)}
                    className="size-4 accent-[#C9500C]"
                  />
                  <span className="text-lg leading-none" aria-hidden="true">
                    {test.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-bold">{test.nameAr}</span>
                    <span className="block truncate text-[11.5px] text-muted" dir="ltr">
                      {test.nameEn}
                    </span>
                  </span>
                </label>
              );
            })}
            {visibleTests.length === 0 && (
              <p className="col-span-full p-3 text-center text-[13.5px] text-muted">
                مفيش تحليل بالاسم ده في القائمة – هنبعت «{otherTest}» مع طلبك والمعمل يرد عليك.
              </p>
            )}
          </div>

          {selectedTests.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {selectedTests.map((test) => (
                <button
                  key={test.slug}
                  type="button"
                  onClick={() => toggleTest(test.slug)}
                  className="chip border-brand/40 bg-brand-soft text-brand-deep"
                  aria-label={`شيل ${test.nameAr}`}
                >
                  {test.icon} {test.nameAr} <span aria-hidden="true">✕</span>
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="card grid gap-4 sm:grid-cols-2">
          <h2 className="text-lg font-extrabold sm:col-span-2">بياناتك والموعد</h2>

          <div>
            <label className="label" htmlFor="patientName">
              الاسم بالكامل *
            </label>
            <input
              id="patientName"
              value={patientName}
              onChange={(event) => setPatientName(event.target.value)}
              className="field"
              placeholder="مثال: محمد أحمد"
              autoComplete="name"
              maxLength={80}
            />
          </div>
          <div>
            <label className="label" htmlFor="phone">
              رقم الموبايل (واتساب) *
            </label>
            <input
              id="phone"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              className="field"
              placeholder="01012345678"
              inputMode="tel"
              autoComplete="tel"
              dir="ltr"
              maxLength={20}
            />
          </div>

          {serviceType === "home" && (
            <>
              <div>
                <label className="label" htmlFor="area">
                  المنطقة *
                </label>
                <select
                  id="area"
                  value={area}
                  onChange={(event) => setArea(event.target.value)}
                  className="field"
                >
                  <option value="">اختار المنطقة</option>
                  {AREAS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label" htmlFor="address">
                  العنوان بالتفصيل *
                </label>
                <input
                  id="address"
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                  className="field"
                  placeholder="الشارع / الكمبوند – رقم العمارة – الدور"
                  maxLength={240}
                />
              </div>
            </>
          )}

          <div>
            <label className="label" htmlFor="preferredDate">
              التاريخ المناسب
            </label>
            <input
              id="preferredDate"
              type="date"
              value={preferredDate}
              onChange={(event) => setPreferredDate(event.target.value)}
              min={minDate}
              max={maxDate}
              className="field"
            />
          </div>
          <div>
            <label className="label" htmlFor="preferredSlot">
              الوقت المناسب
            </label>
            <select
              id="preferredSlot"
              value={preferredSlot}
              onChange={(event) => setPreferredSlot(event.target.value)}
              className="field"
            >
              {slotsFor(serviceType).map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="label" htmlFor="notes">
              ملاحظات (تحاليل مش في القائمة، أدوية، سن المريض، حالة خاصة)
            </label>
            <textarea
              id="notes"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              className="field min-h-24"
              placeholder="مثال: عندنا مريض كبير في السن ومحتاج زيارة صباحي بدري."
              maxLength={500}
            />
          </div>
        </section>
      </div>

      <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
        <div className="card space-y-3">
          <h2 className="text-lg font-extrabold">ملخص الطلب</h2>
          <p className="rounded-xl bg-brand-soft/70 px-3 py-2 text-[13.5px] font-bold text-brand-deep">
            {SERVICE_LABEL[serviceType]}
          </p>
          {selectedTests.length > 0 ? (
            <ul className="space-y-1.5 text-[14px]">
              {selectedTests.map((test) => (
                <li key={test.slug} className="flex items-center justify-between gap-2">
                  <span>
                    {test.icon} {test.nameAr}
                  </span>
                  <span
                    className={`shrink-0 rounded-full border px-2 py-0.5 text-[11.5px] font-bold ${FASTING_META[test.fasting].classes}`}
                  >
                    {FASTING_META[test.fasting].label}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[13.5px] text-muted">
              لسه ماختارتش تحاليل – مش مشكلة، هنحددها معاك على واتساب.
            </p>
          )}

          {otherTest && <p className="text-[13.5px]">🔎 {otherTest} (مش في قائمة الموقع)</p>}

          <FastingReminder tests={selectedTests} slot={preferredSlot} />

          {prepWarnings.length > 0 && (
            <p className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[13px] font-semibold text-amber-900">
              ⚠️ فيه تحاليل محتاجة تحضير: {prepWarnings.map((test) => test.nameAr).join("، ")}. راجع صفحة
              تعليمات قبل التحليل.
            </p>
          )}

          {error && (
            <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-[13.5px] font-bold text-red-700">
              {error}
            </p>
          )}

          <button type="submit" className="btn btn-primary w-full">
            التالي: راجع وابعت على واتساب
          </button>

          <a
            href={waLink(WA.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa w-full"
          >
            <WhatsAppIcon className="size-5" />
            أو احجز على واتساب
          </a>

          <p className="text-[12.5px] leading-relaxed text-muted">
            بياناتك بتُستخدم للتأكيد والزيارة فقط. الأسعار ورسوم الزيارة بتتأكد على واتساب قبل الحجز.
          </p>
        </div>

        <div className="card space-y-2 text-[13.5px]">
          <h3 className="font-extrabold">محتاج مساعدة؟</h3>
          <p className="text-muted">
            كلمنا على واتساب وهنساعدك تختار التحاليل المناسبة وتقولك تعليمات التحضير قبل الحجز.
          </p>
          <Link href="/preparation" className="font-bold text-brand-dark hover:underline">
            تعليمات قبل التحليل ←
          </Link>
        </div>
      </aside>
    </form>
  );
}
