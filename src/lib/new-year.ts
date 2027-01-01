// Seasonal window for the New Year greeting. Dates are Beijing calendar days,
// so a static build does not depend on when it was compiled.

export const NEW_YEAR_TZ = 'Asia/Shanghai';

export type BeijingDate = { year: number; month: number; day: number };

const beijingFormat = new Intl.DateTimeFormat('en-CA', {
  timeZone: NEW_YEAR_TZ,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

/** Calendar date in Beijing, independent of the visitor's own time zone. */
export const beijingDate = (now: Date = new Date()): BeijingDate => {
  const ymd = beijingFormat.format(now);
  return {
    year: Number(ymd.slice(0, 4)),
    month: Number(ymd.slice(5, 7)),
    day: Number(ymd.slice(8, 10)),
  };
};

/** Inclusive window: 31 December through 20 February, Beijing time. */
export const inNewYearSeason = (now: Date = new Date()): boolean => {
  const { month, day } = beijingDate(now);
  if (month === 12 && day === 31) return true;
  if (month === 1) return true;
  if (month === 2 && day <= 20) return true;
  return false;
};

/** The Gregorian year the greeting belongs to: 31 December names the year about to start. */
export const greetingYear = (now: Date = new Date()): number => {
  const { year, month } = beijingDate(now);
  return month === 12 ? year + 1 : year;
};
