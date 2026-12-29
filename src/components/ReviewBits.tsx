import { StarIcon } from "@/components/Icons";
import type { RatingSummary } from "@/lib/data";
import type { ReviewItem } from "@/lib/content";
import { formatDate, initials } from "@/lib/format";

export function Stars({ rating, className = "size-4" }: { rating: number; className?: string }) {
  const rounded = Math.round(rating);
  return (
    <span
      className="inline-flex items-center gap-0.5"
      role="img"
      aria-label={`${rating} من 5 نجوم`}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <StarIcon key={n} className={`${className} ${n <= rounded ? "text-brand" : "text-line"}`} />
      ))}
    </span>
  );
}

export function ReviewSummary({
  summary,
  compact = false,
}: {
  summary: RatingSummary;
  compact?: boolean;
}) {
  const max = Math.max(1, ...summary.distribution.map((item) => item.count));
  return (
    <div className={compact ? "flex flex-wrap items-center gap-x-4 gap-y-1" : "space-y-4"}>
      <div className="flex items-center gap-3">
        <span className="text-4xl font-extrabold leading-none text-brand-dark">
          {summary.average.toFixed(1)}
        </span>
        <span className="block">
          <Stars rating={summary.average} className="size-4" />
          <span className="mt-0.5 block text-[13px] font-semibold text-muted">
            {summary.count} تقييم
            {summary.googleCount > 0
              ? summary.googleCount === summary.count
                ? " على Google"
                : ` (${summary.googleCount} على Google)`
              : ""}
          </span>
          {summary.readOn && (
            <span className="block text-[12px] text-muted">الرقم بتاريخ {formatDate(`${summary.readOn}T12:00:00Z`)}</span>
          )}
        </span>
      </div>

      {!compact && summary.distribution.length > 0 && (
        <ul className="space-y-1.5">
          {summary.distribution.map((item) => (
            <li key={item.stars} className="flex items-center gap-2 text-[13px] font-semibold text-muted">
              <span className="w-8 shrink-0">{item.stars} ★</span>
              <span className="h-2 flex-1 overflow-hidden rounded-full bg-brand-soft">
                <span
                  className="block h-full rounded-full bg-brand"
                  style={{ width: `${Math.round((item.count / max) * 100)}%` }}
                />
              </span>
              <span className="w-6 shrink-0 text-end">{item.count}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function ReviewCard({ review, clamp = false }: { review: ReviewItem; clamp?: boolean }) {
  return (
    <article className="card flex h-full flex-col gap-3">
      <header className="flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-full bg-brand-soft text-lg font-extrabold text-brand-deep">
          {initials(review.name)}
        </span>
        <span className="min-w-0">
          <span className="block truncate font-bold">{review.name}</span>
          <span className="block text-[12px] font-semibold text-muted">
            {review.source === "google" ? "تقييم على Google Maps" : "تقييم من الموقع"}
            {review.area ? ` · ${review.area}` : ""}
          </span>
        </span>
        <span className="ms-auto shrink-0">
          <Stars rating={review.rating} />
        </span>
      </header>
      <p className={`text-[15px] text-ink/90 ${clamp ? "line-clamp-4" : ""}`}>{review.comment}</p>
      {review.source === "site" && (
        <footer className="mt-auto text-[12px] font-semibold text-muted">
          {formatDate(review.createdAt)}
        </footer>
      )}
    </article>
  );
}
