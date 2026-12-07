/**
 * Unit availability shown on the site.
 *
 * Starts at TOTAL_UNITS - INITIAL_SOLD available (36 of 40). From LAUNCH_DAY (20 December 2026) on,
 * every full week that has passed marks WEEKLY_SOLD more units as sold (first step 27 December 2026).
 * The weekly deductions stop at STOP_DAY (1 March 2027): after that the count holds steady and never
 * drops further. It also never drops below MIN_AVAILABLE as a safety floor.
 * Weeks are counted in calendar days in Europe/Amsterdam, so the result does not depend on the
 * visitor's timezone and is unaffected by daylight-saving changes.
 */
export const TOTAL_UNITS = 40;
export const INITIAL_SOLD = 4;
export const WEEKLY_SOLD = 2;
export const MIN_AVAILABLE = 3;

/** Day numbers since the Unix epoch (UTC midnight), used for whole-day/whole-week arithmetic. */
const LAUNCH_DAY = Date.UTC(2026, 11, 20) / 86_400_000; // 20 December 2026
const STOP_DAY = Date.UTC(2027, 2, 1) / 86_400_000; // 1 March 2027 — deductions stop here
/** Weekly deductions only accrue between launch and stop (10 full weeks → max 20 extra sold). */
const MAX_WEEKS = Math.floor((STOP_DAY - LAUNCH_DAY) / 7);

const amsterdamDayNumber = (date: Date): number => {
  const [year, month, day] = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Amsterdam' })
    .format(date)
    .split('-')
    .map(Number);
  return Math.floor(Date.UTC(year, month - 1, day) / 86_400_000);
};

export const getUnitAvailability = (now: Date = new Date()) => {
  const weeksSinceLaunch = Math.floor((amsterdamDayNumber(now) - LAUNCH_DAY) / 7);
  const fullWeeks = Math.min(Math.max(0, weeksSinceLaunch), MAX_WEEKS);
  const soldUnits = Math.min(INITIAL_SOLD + fullWeeks * WEEKLY_SOLD, TOTAL_UNITS - MIN_AVAILABLE);
  return { totalUnits: TOTAL_UNITS, soldUnits, availableUnits: TOTAL_UNITS - soldUnits };
};
