/** Small formatting helpers shared by server and client components. */

const AR_DATE = new Intl.DateTimeFormat("ar-EG", {
  timeZone: "Africa/Cairo",
  calendar: "gregory",
  numberingSystem: "latn",
  day: "numeric",
  month: "long",
  year: "numeric",
});

const AR_DATE_TIME = new Intl.DateTimeFormat("ar-EG", {
  timeZone: "Africa/Cairo",
  calendar: "gregory",
  numberingSystem: "latn",
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
});

export function formatDate(value: Date | string) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return AR_DATE.format(date);
}

export function formatDateTime(value: Date | string) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return AR_DATE_TIME.format(date);
}

/** YYYY-MM-DD in Cairo time – used as `min` for the booking date input. */
export function cairoDateInputValue(offsetDays = 0) {
  const now = new Date();
  const cairo = new Date(now.toLocaleString("en-US", { timeZone: "Africa/Cairo" }));
  cairo.setDate(cairo.getDate() + offsetDays);
  const y = cairo.getFullYear();
  const m = String(cairo.getMonth() + 1).padStart(2, "0");
  const d = String(cairo.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function initials(name: string) {
  const trimmed = String(name ?? "").trim();
  return trimmed ? trimmed.charAt(0).toUpperCase() : "؟";
}
