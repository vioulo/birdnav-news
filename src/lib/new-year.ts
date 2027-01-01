// Seasonal window for the New Year decorations. Dates are Beijing calendar days,
// so a static build does not depend on when it was compiled.

export const NEW_YEAR_TZ = 'Asia/Shanghai';

export type NewYearPhase = 'new-year' | 'spring-eve' | 'spring' | 'lantern';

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

/**
 * Inclusive window: 31 December through 20 February.
 * 31 Dec–20 Jan: Gregorian New Year. 21 Jan–5 Feb: approaching Spring Festival.
 * 6–19 Feb: Spring Festival. 20 Feb: Lantern Festival. Otherwise off.
 */
export const newYearPhase = (now: Date = new Date()): NewYearPhase | null => {
  const { month, day } = beijingDate(now);
  if (month === 12 && day === 31) return 'new-year';
  if (month === 1 && day <= 20) return 'new-year';
  if (month === 1) return 'spring-eve';
  if (month === 2 && day <= 5) return 'spring-eve';
  if (month === 2 && day <= 19) return 'spring';
  if (month === 2 && day === 20) return 'lantern';
  return null;
};

/** The Gregorian year the greeting belongs to: 31 December names the year about to start. */
export const greetingYear = (now: Date = new Date()): number => {
  const { year, month } = beijingDate(now);
  return month === 12 ? year + 1 : year;
};

/** 2027 is 丁未, the Year of the Goat. Other years keep the generic greeting. */
export const showGoatYear = (now: Date = new Date()): boolean => {
  const phase = newYearPhase(now);
  return (
    greetingYear(now) === 2027 &&
    (phase === 'spring-eve' || phase === 'spring' || phase === 'lantern')
  );
};
