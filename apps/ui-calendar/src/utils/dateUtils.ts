/**
 * Pure TypeScript date utilities with zero external dependencies.
 * All date comparisons use local calendar year/month/day values to avoid timezone drift.
 */

export interface CalendarCell {
  date: Date;
  year: number;
  month: number; // 0-indexed (0 = Jan, 11 = Dec)
  day: number;
  isCurrentMonth: boolean;
  iso: string;
}

export const WEEKDAYS_KO = ['일', '월', '화', '수', '목', '금', '토'] as const;

export function formatIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatKoreanDate(date: Date, withWeekday = true): string {
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();
  if (!withWeekday) {
    return `${y}년 ${m}월 ${d}일`;
  }
  const weekday = WEEKDAYS_KO[date.getDay()];
  return `${y}년 ${m}월 ${d}일 (${weekday})`;
}

export function formatShortMonthDay(date: Date): string {
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${m}-${d}`;
}

export function isSameDay(a: Date | null, b: Date | null): boolean {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
  return next;
}

export function getDaysInMonth(year: number, monthIndex: number): number {
  return new Date(year, monthIndex + 1, 0).getDate();
}

export function diffDays(start: Date, end: Date): number {
  const msPerDay = 24 * 60 * 60 * 1000;
  const utcStart = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
  const utcEnd = Date.UTC(end.getFullYear(), end.getMonth(), end.getDate());
  return Math.round((utcEnd - utcStart) / msPerDay);
}

/**
 * Generates a 35 or 42-cell calendar grid starting on Sunday for the given year & month.
 */
export function buildMonthGrid(year: number, monthIndex: number): CalendarCell[] {
  const firstDayOfWeek = new Date(year, monthIndex, 1).getDay();
  const daysInCurrent = getDaysInMonth(year, monthIndex);
  const totalCells = firstDayOfWeek + daysInCurrent > 35 ? 42 : 35;

  const cells: CalendarCell[] = [];
  for (let i = 0; i < totalCells; i++) {
    const dayOffset = i - firstDayOfWeek + 1;
    const cellDate = new Date(year, monthIndex, dayOffset);
    cells.push({
      date: cellDate,
      year: cellDate.getFullYear(),
      month: cellDate.getMonth(),
      day: cellDate.getDate(),
      isCurrentMonth: cellDate.getMonth() === monthIndex,
      iso: formatIsoDate(cellDate),
    });
  }
  return cells;
}

export function isDateInRange(target: Date, start: Date | null, end: Date | null): boolean {
  if (!start || !end) return false;
  const t = startOfDay(target).getTime();
  const s = startOfDay(start).getTime();
  const e = startOfDay(end).getTime();
  return t > Math.min(s, e) && t < Math.max(s, e);
}
