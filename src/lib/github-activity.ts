const DAY_MS = 86_400_000;

export interface ContributionDay {
  date: string;
  count: number;
}

export function readActivity(data: {
  contributions?: ContributionDay[];
  total?: { lastYear?: number };
}) {
  const days = data.contributions;
  if (!Array.isArray(days) || !days.length) throw new Error("Missing calendar");

  let sum = 0;
  let streak = 0;
  let longestStreak = 0;
  let previous: number | undefined;
  for (const day of days) {
    const time = Date.parse(day.date);
    if (
      !Number.isFinite(time) ||
      new Date(time).toISOString().slice(0, 10) !== day.date ||
      (previous !== undefined && time - previous !== DAY_MS) ||
      !Number.isSafeInteger(day.count) ||
      day.count < 0
    ) {
      throw new Error("Invalid calendar day");
    }
    sum += day.count;
    streak = day.count ? streak + 1 : 0;
    longestStreak = Math.max(longestStreak, streak);
    previous = time;
  }

  const total = data.total?.lastYear ?? sum;
  return {
    days,
    total: Number.isSafeInteger(total) && total >= 0 ? total : sum,
    longestStreak,
  };
}

// Fixed bands keep small contributions visible even on a 100+ contribution day.
export const BLOCK_MINIMUMS = [0, 1, 3, 10, 50];

export function blockLevel(count: number) {
  return BLOCK_MINIMUMS.findLastIndex((minimum) => count >= minimum);
}

export function calendarPage(days: ContributionDay[], page: number, weeksPerPage: number) {
  // Start each column on Monday. Only the two outside weeks can be incomplete.
  const offset = (new Date(days[0].date).getUTCDay() + 6) % 7;
  const weeks = Math.ceil((days.length + offset) / 7);
  const end = weeks - page * weeksPerPage;
  // A leap year can touch 54 calendar weeks. Keep both extras on the oldest page.
  const start = end <= weeksPerPage + 2 ? 0 : end - weeksPerPage;
  const first = Math.max(0, start * 7 - offset);
  const visible = days.slice(first, end * 7 - offset);
  return {
    days: visible,
    offset: start === 0 ? offset : 0,
    columns: Math.max(weeksPerPage, end - start),
    hasEarlier: start > 0,
    peak: visible.reduce((best, day, i) => (day.count >= visible[best].count ? i : best), 0),
  };
}
