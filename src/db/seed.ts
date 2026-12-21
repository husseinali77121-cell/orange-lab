import { sql } from "drizzle-orm";

import { FAQ_SEED, PREP_SEED, REVIEW_SEED, TEST_SEED } from "../lib/content";
import { db } from "./index";
import { faqs, labTests, prepGuides, reviews } from "./schema";

/**
 * Idempotent seeding: fills the catalogue/FAQ/prep/reviews once and then
 * becomes a no-op. Called lazily by the data layer so a fresh database always
 * gets the Orange Lab content.
 */
let seedPromise: Promise<void> | null = null;

export function ensureSeeded(): Promise<void> {
  if (!seedPromise) {
    seedPromise = runSeed().catch((error) => {
      seedPromise = null;
      throw error;
    });
  }
  return seedPromise;
}

async function countRows(table: typeof labTests | typeof faqs | typeof prepGuides | typeof reviews) {
  const [row] = await db.select({ n: sql<number>`count(*)::int` }).from(table);
  return Number(row?.n ?? 0);
}

async function runSeed(): Promise<void> {
  if ((await countRows(labTests)) === 0) {
    await db.insert(labTests).values(TEST_SEED).onConflictDoNothing();
  }

  if ((await countRows(faqs)) === 0) {
    await db.insert(faqs).values(FAQ_SEED).onConflictDoNothing();
  }

  if ((await countRows(prepGuides)) === 0) {
    await db.insert(prepGuides).values(PREP_SEED).onConflictDoNothing();
  }

  if ((await countRows(reviews)) === 0) {
    const day = 24 * 60 * 60 * 1000;
    await db.insert(reviews).values(
      REVIEW_SEED.map((review, index) => ({
        name: review.name,
        area: review.area,
        rating: review.rating,
        comment: review.comment,
        source: review.source,
        approved: true,
        createdAt: new Date(Date.now() - index * 11 * day),
      })),
    );
  }
}
