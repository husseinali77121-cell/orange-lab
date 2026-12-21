import { sharing } from "@/lib/sharing";
import type { Metadata } from "next";
import Link from "next/link";

import { ReviewCard, ReviewSummary } from "@/components/ReviewBits";
import { getReviews, profileRatingSummary } from "@/lib/data";
import { REVIEWS_NOTE, SITE } from "@/lib/site";


const pageTitle = "تقييمات العملاء وآراء المرضى";
const pageDescription = "اقرأ تقييمات عملاء معمل أورانج – فرع لاسيتيه مول، الحصري، 6 أكتوبر، وشاركنا تقييمك لتجربتك في المعمل أو السحب المنزلي.";
export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  ...sharing("/reviews", pageTitle, pageDescription),
};

export default async function ReviewsPage() {
  const reviews = await getReviews(200);
  const summary = profileRatingSummary();
  const siteReviews = reviews.filter((review) => review.source === "site");

  return (
    <>
      <section className="band border-b border-line py-10">
        <div className="wrap">
          <nav aria-label="مسار التنقل" className="text-[13px] font-semibold text-muted">
            <Link href="/" className="hover:text-brand-dark">
              الرئيسية
            </Link>
            <span className="mx-2">‹</span>
            <span className="text-ink">التقييمات</span>
          </nav>
          <p className="eyebrow mt-4">آراء عملائنا</p>
          <h1 className="sec-title mt-1">تقييمات عملاء معمل أورانج</h1>
          <p className="lead">
            كلام عملاء فرع لاسيتيه زي ما كتبوه على جوجل ماب، وتقييمات جديدة من زوار الموقع. رأيك
            بيفرق معانا وبيساعد غيرك يطمن.
          </p>
        </div>
      </section>

      <section className="wrap grid gap-8 py-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
        <div className="space-y-5 lg:sticky lg:top-24">
          <div className="card space-y-4">
            <ReviewSummary summary={summary} />
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-light btn-sm w-full"
            >
              ⭐ اقرأ كل التقييمات على جوجل
            </a>
            <p className="text-[12.5px] leading-relaxed text-muted">{REVIEWS_NOTE}</p>
          </div>
          <div id="rate" className="scroll-mt-28">
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="sec-title text-[1.4rem]">
              {siteReviews.length > 0 ? "تقييمات جديدة من الموقع" : "كن أول واحد يشاركنا رأيه"}
            </h2>
            <p className="lead">
              {siteReviews.length > 0
                ? "آراء زوار الموقع اللي شاركونا تجربتهم."
                : "لسه مفيش تقييمات جديدة من الموقع – كن أول واحد يشاركنا رأيه."}
            </p>
            {siteReviews.length > 0 && (
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {siteReviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            )}
          </div>

          <div>
            <h2 className="sec-title text-[1.4rem]">تقييمات Google Maps</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {reviews
                .filter((review) => review.source === "google")
                .map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
