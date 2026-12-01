import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import {
  WEEKDAYS_KO,
  buildMonthGrid,
  diffDays,
  formatShortMonthDay,
  isDateInRange,
  isSameDay,
  startOfDay,
} from '../../../utils/dateUtils';
import type { DemoComponentProps } from './types';

export function DateRangeDemo({ onValueChange }: DemoComponentProps) {
  const [viewDate, setViewDate] = useState(() => new Date(2026, 11, 1));
  const [startDate, setStartDate] = useState<Date | null>(() => new Date(2026, 11, 19));
  const [endDate, setEndDate] = useState<Date | null>(() => new Date(2026, 11, 24));
  const [hoverDate, setHoverDate] = useState<Date | null>(null);

  const nights = startDate && endDate ? diffDays(startDate, endDate) : null;

  useEffect(() => {
    if (startDate && endDate) {
      onValueChange?.(
        `${formatShortMonthDay(startDate)} ~ ${formatShortMonthDay(endDate)} (${nights}박 ${
          (nights ?? 0) + 1
        }일)`
      );
    } else if (startDate) {
      onValueChange?.(`${formatShortMonthDay(startDate)} ~ 종료일 선택 중`);
    } else {
      onValueChange?.('기간 미선택');
    }
  }, [startDate, endDate, nights, onValueChange]);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const cells = buildMonthGrid(year, month);

  const handleSelectDate = (date: Date) => {
    if (!startDate || (startDate && endDate)) {
      setStartDate(date);
      setEndDate(null);
      return;
    }

    if (startOfDay(date).getTime() < startOfDay(startDate).getTime()) {
      setEndDate(startDate);
      setStartDate(date);
    } else {
      setEndDate(date);
    }
  };

  const previewEnd = startDate && !endDate ? hoverDate : endDate;

  return (
    <div className="w-full max-w-[332px] rounded-2xl border border-[#E5E8EB] bg-white p-5 shadow-[0_4px_20px_rgba(25,31,40,0.04)]">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setViewDate(new Date(year, month - 1, 1))}
            className="flex h-8 w-8 items-center justify-center rounded-xl text-[#4E5968] hover:bg-[#F2F4F6]"
            aria-label="이전 달"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="px-1 text-[15px] font-bold text-[#191F28]">
            {year}년 {month + 1}월
          </span>
          <button
            type="button"
            onClick={() => setViewDate(new Date(year, month + 1, 1))}
            className="flex h-8 w-8 items-center justify-center rounded-xl text-[#4E5968] hover:bg-[#F2F4F6]"
            aria-label="다음 달"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setStartDate(null);
            setEndDate(null);
            setHoverDate(null);
          }}
          className="flex items-center gap-1 rounded-lg bg-[#F2F4F6] px-2 py-1 text-[11px] font-semibold text-[#4E5968] hover:bg-[#E5E8EB]"
        >
          <RotateCcw className="h-3 w-3" />
          초기화
        </button>
      </div>

      <div className="mb-1.5 grid grid-cols-7 text-center text-xs font-medium text-[#8B95A1]">
        {WEEKDAYS_KO.map((w) => (
          <div key={w} className="py-1">
            {w}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-1 text-center">
        {cells.map((cell) => {
          const isStart = isSameDay(cell.date, startDate);
          const isEnd = isSameDay(cell.date, endDate);
          const inRange = isDateInRange(cell.date, startDate, previewEnd);

          const effectiveEnd = previewEnd ?? endDate;
          const hasSpan = Boolean(startDate && effectiveEnd && !isSameDay(startDate, effectiveEnd));
          const isLeftEdge =
            hasSpan &&
            ((startDate && effectiveEnd && startDate <= effectiveEnd && isStart) ||
              (startDate && effectiveEnd && effectiveEnd < startDate && isSameDay(cell.date, effectiveEnd)));
          const isRightEdge =
            hasSpan &&
            ((startDate && effectiveEnd && startDate <= effectiveEnd && isSameDay(cell.date, effectiveEnd)) ||
              (startDate && effectiveEnd && effectiveEnd < startDate && isStart));

          return (
            <div
              key={cell.iso}
              className={[
                'relative flex h-9 items-center justify-center',
                inRange ? 'bg-[#E8F3FF]' : '',
                isLeftEdge ? 'rounded-l-xl bg-[#E8F3FF]' : '',
                isRightEdge ? 'rounded-r-xl bg-[#E8F3FF]' : '',
              ].join(' ')}
            >
              <button
                type="button"
                onMouseEnter={() => {
                  if (startDate && !endDate) setHoverDate(cell.date);
                }}
                onMouseLeave={() => {
                  if (hoverDate) setHoverDate(null);
                }}
                onClick={() => handleSelectDate(cell.date)}
                className={[
                  'relative z-10 flex h-9 w-9 items-center justify-center rounded-xl text-[13px] font-medium transition',
                  isStart || isEnd
                    ? 'bg-[#3182F6] font-bold text-white shadow-[0_4px_12px_rgba(49,130,246,0.3)]'
                    : inRange
                      ? 'font-semibold text-[#1B64DA]'
                      : cell.isCurrentMonth
                        ? 'text-[#191F28] hover:bg-[#F2F4F6]'
                        : 'text-[#B0B8C1] hover:bg-[#F2F4F6]',
                ].join(' ')}
              >
                {cell.day}
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl bg-[#F9FAFB] px-3.5 py-2.5 text-xs">
        <span className="text-[#8B95A1]">
          {startDate && endDate
            ? `${formatShortMonthDay(startDate)} ~ ${formatShortMonthDay(endDate)}`
            : startDate
              ? `${formatShortMonthDay(startDate)} ~ 종료일 선택`
              : '체크인 날짜 선택'}
        </span>
        <span className="font-bold text-[#3182F6]">
          {nights !== null ? `${nights}박 ${nights + 1}일` : '-'}
        </span>
      </div>
    </div>
  );
}
