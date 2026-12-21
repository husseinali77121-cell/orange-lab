import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

/** Lab test catalogue (searchable on the site). */
export const labTests = pgTable("lab_tests", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  nameAr: text("name_ar").notNull(),
  nameEn: text("name_en").notNull(),
  category: text("category").notNull(),
  icon: text("icon").notNull().default("🧪"),
  fasting: text("fasting").notNull().default("none"),
  fastingNote: text("fasting_note").notNull().default(""),
  sample: text("sample").notNull().default("دم"),
  turnaround: text("turnaround").notNull().default("نفس اليوم"),
  preparation: text("preparation").notNull().default(""),
  popular: boolean("popular").notNull().default(false),
  keywords: text("keywords").notNull().default(""),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Booking requests coming from the site (lab visit or home visit). */
export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  reference: text("reference").notNull().unique(),
  patientName: text("patient_name").notNull(),
  phone: text("phone").notNull(),
  serviceType: text("service_type").notNull().default("lab"), // lab | home
  tests: jsonb("tests")
    .$type<{ slug: string; nameAr: string }[]>()
    .notNull()
    .default([]),
  area: text("area"),
  address: text("address"),
  preferredDate: text("preferred_date"),
  preferredSlot: text("preferred_slot"),
  notes: text("notes"),
  status: text("status").notNull().default("new"), // new | confirmed | completed | cancelled
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Reviews: the original Google Maps reviews + reviews submitted on the site. */
export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  area: text("area"),
  rating: integer("rating").notNull().default(5),
  comment: text("comment").notNull(),
  source: text("source").notNull().default("site"), // google | site
  approved: boolean("approved").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Frequently asked questions (rendered on /faq and on the homepage). */
export const faqs = pgTable("faqs", {
  id: serial("id").primaryKey(),
  question: text("question").notNull().unique(),
  answer: text("answer").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});

/** Preparation table rendered on /preparation. */
export const prepGuides = pgTable("prep_guides", {
  id: serial("id").primaryKey(),
  testName: text("test_name").notNull().unique(),
  testNameEn: text("test_name_en").notNull(),
  instruction: text("instruction").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});

export type TestRow = typeof labTests.$inferSelect;
export type BookingRow = typeof bookings.$inferSelect;
export type ReviewRow = typeof reviews.$inferSelect;
export type BookingStatus = "new" | "confirmed" | "completed" | "cancelled";
