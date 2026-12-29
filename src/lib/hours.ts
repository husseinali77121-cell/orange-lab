/** Working-hours logic. Branch: Sat–Wed 9:00–22:00 (Africa/Cairo), Thu & Fri closed. */

export const OPEN_DAYS = [6, 0, 1, 2, 3];
export const OPEN_HOUR = 9;
export const CLOSE_HOUR = 22;

/**
 * Days the branch is closed on top of Thursday and Friday (Eid, a public
 * holiday…): "YYYY-MM-DD": "the reason, as the visitor reads it". The live
 * hours and the booking form both read it.
 * Example: "2027-01-25": "إجازة 25 يناير".
 */
export const CLOSED_DATES: Record<string, string> = {};

/** YYYY-MM-DD of a local Date. */
export function dateKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

const DAY_NAMES: Record<number, string> = {
  0: "الأحد",
  1: "الاثنين",
  2: "الثلاثاء",
  3: "الأربعاء",
  4: "الخميس",
  5: "الجمعة",
  6: "السبت",
};

/** Week ordered like the original site: Saturday → Friday. */
export const WEEK_SCHEDULE = [6, 0, 1, 2, 3, 4, 5].map((day) => ({
  day,
  label: DAY_NAMES[day],
  open: OPEN_DAYS.includes(day),
  hours: OPEN_DAYS.includes(day) ? "9 ص – 10 م" : "مغلق",
}));

/** Current wall-clock in Cairo, expressed as a local Date for easy day/hour math. */
export function cairoNow(now: Date = new Date()): Date {
  return new Date(now.toLocaleString("en-US", { timeZone: "Africa/Cairo" }));
}

export function dayLabel(day: number) {
  return DAY_NAMES[day] ?? "";
}

export type OpenState = {
  isOpen: boolean;
  today: number;
  todayLabel: string;
  todayHours: string;
  short: string;
  detail: string;
};

export function getOpenState(now: Date = new Date(), closedDates = CLOSED_DATES): OpenState {
  const local = cairoNow(now);
  const today = local.getDay();
  const minutes = local.getHours() * 60 + local.getMinutes();
  const isOpenDay = (offset: number) => {
    const date = new Date(local.getFullYear(), local.getMonth(), local.getDate() + offset);
    return OPEN_DAYS.includes(date.getDay()) && !(dateKey(date) in closedDates);
  };
  const openToday = isOpenDay(0);
  const isOpen = openToday && minutes >= OPEN_HOUR * 60 && minutes < CLOSE_HOUR * 60;
  const todayLabel = DAY_NAMES[today];
  const todayHours = openToday ? "9 ص – 10 م" : "مغلق";

  let short: string;
  let detail: string;

  if (isOpen) {
    short = "مفتوح الآن";
    detail = "المعمل مفتوح الآن لحد 10 بالليل – السحب المنزلي بالحجز.";
  } else if (openToday && minutes < OPEN_HOUR * 60) {
    short = "هيفتح 9 ص";
    detail = "المعمل هيفتح النهارده الساعة 9 الصبح.";
  } else {
    // find the next open day
    let ahead = 1;
    while (ahead < 30 && !isOpenDay(ahead)) ahead += 1;
    short =
      ahead === 1
        ? "مغلق – هيفتح بكرة 9 ص"
        : ahead < 7
          ? `مغلق – هيفتح ${DAY_NAMES[(today + ahead) % 7]} 9 ص`
          : "مغلق حالياً";
    detail =
      "المعمل مغلق حالياً. السحب المنزلي متاح بالحجز المسبق – ابعت لنا على واتساب.";
  }

  return { isOpen, today, todayLabel, todayHours, short, detail };
}
