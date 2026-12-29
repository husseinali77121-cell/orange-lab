import {
  FAQ_SEED,
  PREP_SEED,
  REVIEW_SEED,
  TEST_SEED,
  type FaqItem,
  type PrepItem,
  type ReviewItem,
  type TestItem,
} from "@/lib/content";

/**
 * The content layer for the static site.
 *
 * This version has no database: the catalogue, the FAQ, the preparation table
 * and the reviews are the constants in `src/lib/content.ts`, which is where the
 * server version seeded them from anyway. Everything here is a pure function
 * over that content, so every page can be exported at build time.
 */

export async function getTests(): Promise<TestItem[]> {
  return TEST_SEED.map((test, index) => ({ ...test, id: index + 1 })).sort(
    (a, b) => a.sortOrder - b.sortOrder || a.id - b.id,
  );
}

export async function getFaqs(): Promise<FaqItem[]> {
  return FAQ_SEED.map((faq, index) => ({ ...faq, id: index + 1 })).sort(
    (a, b) => a.sortOrder - b.sortOrder || a.id - b.id,
  );
}

export async function getPrepGuides(): Promise<PrepItem[]> {
  return PREP_SEED.map((item, index) => ({ ...item, id: index + 1 })).sort(
    (a, b) => a.sortOrder - b.sortOrder || a.id - b.id,
  );
}

export async function getReviews(limit = 80): Promise<ReviewItem[]> {
  const day = 24 * 60 * 60 * 1000;
  const fixed = Date.UTC(2026, 11, 20);
  return REVIEW_SEED.slice(0, limit).map((review, index) => ({
    ...review,
    id: index + 1,
    createdAt: new Date(fixed - index * 11 * day),
  }));
}

export type RatingSummary = {
  average: number;
  count: number;
  googleCount: number;
  distribution: { stars: number; count: number }[];
  /** YYYY-MM-DD the rating was read on, for a number that does not update itself. */
  readOn?: string;
};

/**
 * The La Cité profile's own rating on Google Maps, read signed out on
 * 2026-12-21. The reviews quoted on the site are a small sample of it, so the
 * headline rating comes from here and not from their average.
 */
export const GOOGLE_PROFILE_RATING = { average: 4.9, count: 459, readOn: "2026-12-21" } as const;

/** The profile rating, shaped for `ReviewSummary`. */
export function profileRatingSummary(): RatingSummary {
  return {
    average: GOOGLE_PROFILE_RATING.average,
    count: GOOGLE_PROFILE_RATING.count,
    googleCount: GOOGLE_PROFILE_RATING.count,
    distribution: [],
    readOn: GOOGLE_PROFILE_RATING.readOn,
  };
}

/** Average of a set of quoted reviews - a sample, not the profile rating. */
export function summarizeRatings(items: ReviewItem[]): RatingSummary {
  const count = items.length;
  const average = count ? items.reduce((sum, item) => sum + item.rating, 0) / count : 0;
  const distribution = [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    count: items.filter((item) => item.rating === stars).length,
  }));
  return {
    average: Math.round(average * 10) / 10,
    count,
    googleCount: items.filter((item) => item.source === "google").length,
    distribution,
  };
}
