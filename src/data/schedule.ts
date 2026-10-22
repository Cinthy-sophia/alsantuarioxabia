import type { Localized } from '../i18n/lang';

export interface ScheduleRow {
  days: Localized;
  hours: string[] | 'closed';
}

export interface MonthSchedule {
  months: number[];
  rows: ScheduleRow[];
}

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
];

export const defaultSchedule: MonthSchedule = {
  months: [],
  rows: [
    { days: { es: 'Lunes y Martes', en: 'Monday and Tuesday' }, hours: 'closed' },
    { days: { es: 'Miércoles', en: 'Wednesday' }, hours: ['19:00 - 22:00'] },
    { days: { es: 'Jueves - Domingo', en: 'Thursday - Sunday' }, hours: ['13:00 - 15:00', '19:00 - 22:00'] },
  ],
};

export function getScheduleForDate(date: Date): MonthSchedule {
  const month = date.getMonth() + 1;
  return monthSchedules.find((schedule) => schedule.months.includes(month)) ?? defaultSchedule;
}
