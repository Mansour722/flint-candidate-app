/**
 * Free continuing-education (CE) courses that rotate on the 1st of every month.
 *
 * Rules for this list (Flint):
 *  - Must be FREE.
 *  - Must give nursing CE / CNE / contact hours.
 *  - Must NOT be state-specific: open to nurses in every state.
 *
 * Each entry was checked on the provider's official page on Dec 8, 2026.
 * Add an `expires` date when the provider lists one: expired courses are
 * skipped automatically. Review this list every few months.
 */
export type CeCourse = {
  id: string;
  title: string;
  provider: string;
  url: string;
  summary: string;
  hours?: string;
  expires?: string; // YYYY-MM-DD, last day the course gives credit
};

export const CE_COURSES: CeCourse[] = [
  {
    id: 'cdc-steadi',
    title: 'Preventing falls in older adults (STEADI)',
    provider: 'CDC',
    url: 'https://www.cdc.gov/steadi/hcp/training/index.html',
    summary: 'Learn how to screen, assess and lower fall risk for older patients and residents.',
  },
  {
    id: 'cdc-antibiotic-stewardship',
    title: 'Antibiotic stewardship',
    provider: 'CDC',
    url: 'https://www.cdc.gov/antibiotic-use/hcp/training/index.html',
    summary: 'Learn how nurses help make sure antibiotics are used safely and only when needed.',
  },
  {
    id: 'cdc-coca',
    title: 'CDC clinician webinars (COCA)',
    provider: 'CDC',
    url: 'https://www.cdc.gov/coca/hcp/trainings/index.html',
    summary: 'Short webinars on the newest health threats and guidance. Pick any topic that interests you.',
  },
  {
    id: 'cdc-nursing-home-ip',
    title: 'Nursing home infection prevention',
    provider: 'CDC',
    url: 'https://www.cdc.gov/long-term-care-facilities/hcp/training/index.html',
    summary: 'Infection prevention and control for nursing homes. 23 short modules you can do in any order.',
  },
  {
    id: 'hhs-behavioral-health',
    title: 'Cultural competency in behavioral health',
    provider: 'U.S. Dept. of Health and Human Services',
    url: 'https://thinkculturalhealth.hhs.gov/education/behavioral-health',
    summary: "Learn to respect and respond to each patient's culture, language and needs in mental health care.",
    hours: '5 contact hours',
    expires: '2027-03-31',
  },
];

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/** The course for the month that contains `date`. Changes on the 1st. */
export function courseOfTheMonth(date = new Date()): { course: CeCourse; monthName: string; startsOn: Date } | null {
  const startsOn = new Date(date.getFullYear(), date.getMonth(), 1);
  const monthEnd = new Date(date.getFullYear(), date.getMonth() + 1, 0);
  // Only courses still giving credit through the end of this month.
  const active = CE_COURSES.filter((c) => !c.expires || new Date(`${c.expires}T23:59:59`) >= monthEnd);
  if (active.length === 0) return null;
  const monthNumber = date.getFullYear() * 12 + date.getMonth();
  return { course: active[monthNumber % active.length], monthName: MONTHS[date.getMonth()], startsOn };
}
