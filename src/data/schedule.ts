export interface ScheduleRow {
  days: string;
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
      { days: 'Lunes', hours: 'closed' },
      { days: 'Martes - Domingo', hours: ['19:00 - 22:30'] },
    ],
  },
  {
    months: [8],
    rows: [{ days: 'Lunes - Domingo', hours: ['19:00 - 22:30'] }],
  },
];

export const defaultSchedule: MonthSchedule = {
  months: [],
  rows: [
    { days: 'Lunes y Martes', hours: 'closed' },
    { days: 'Miércoles', hours: ['19:00 - 22:00'] },
    { days: 'Jueves - Domingo', hours: ['13:00 - 15:00', '19:00 - 22:00'] },
  ],
};

export function getScheduleForDate(date: Date): MonthSchedule {
  const month = date.getMonth() + 1;
  return monthSchedules.find((schedule) => schedule.months.includes(month)) ?? defaultSchedule;
}
