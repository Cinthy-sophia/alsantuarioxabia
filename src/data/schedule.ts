import type { Localized } from '../i18n/lang';

export interface ScheduleRow {
  days: Localized;
  hours: string[] | 'closed';
}

export interface MonthSchedule {
  months: number[];
  /** Si se indica, el bloque solo se aplica ese año. */
  year?: number;
  /** Si se indica, el bloque solo se aplica a partir de ese día del mes. */
  fromDay?: number;
  rows: ScheduleRow[];
}

const regularHours = ['13:00 - 15:00', '19:00 - 22:00'];

export const monthSchedules: MonthSchedule[] = [
  {
    months: [7],
    rows: [
      { days: { es: 'Lunes', en: 'Monday' }, hours: 'closed' },
      { days: { es: 'Martes - Domingo', en: 'Tuesday - Sunday' }, hours: ['19:00 - 22:30'] },
    ],
  },
  {
    months: [8],
    rows: [{ days: { es: 'Lunes - Domingo', en: 'Monday - Sunday' }, hours: ['19:00 - 22:30'] }],
  },
  {
    months: [12],
    year: 2026,
    rows: [
      { days: { es: 'Lunes - Miércoles', en: 'Monday - Wednesday' }, hours: 'closed' },
      { days: { es: 'Jueves - Domingo', en: 'Thursday - Sunday' }, hours: regularHours },
    ],
  },
  {
    months: [1],
    year: 2027,
    fromDay: 5,
    rows: [{ days: { es: 'Hasta marzo de 2027', en: 'Until March 2027' }, hours: 'closed' }],
  },
  {
    months: [1],
    year: 2027,
    rows: [
      { days: { es: '1 - 3 de enero', en: 'January 1 - 3' }, hours: regularHours },
      { days: { es: '4 de enero', en: 'January 4' }, hours: 'closed' },
    ],
  },
  {
    months: [2],
    year: 2027,
    rows: [{ days: { es: 'Hasta marzo de 2027', en: 'Until March 2027' }, hours: 'closed' }],
  },
];

export const defaultSchedule: MonthSchedule = {
  months: [],
  rows: [
    { days: { es: 'Lunes - Miércoles', en: 'Monday - Wednesday' }, hours: 'closed' },
    { days: { es: 'Jueves - Domingo', en: 'Thursday - Sunday' }, hours: regularHours },
  ],
};

export function getScheduleForDate(date: Date): MonthSchedule {
  const month = date.getMonth() + 1;
  const year = date.getFullYear();
  const day = date.getDate();
  return (
    monthSchedules.find(
      (schedule) =>
        schedule.months.includes(month) &&
        (schedule.year === undefined || schedule.year === year) &&
        (schedule.fromDay === undefined || day >= schedule.fromDay),
    ) ?? defaultSchedule
  );
}
