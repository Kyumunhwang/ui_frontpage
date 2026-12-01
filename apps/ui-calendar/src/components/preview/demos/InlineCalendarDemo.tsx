import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  WEEKDAYS_KO,
  buildMonthGrid,
  formatKoreanDate,
  isSameDay,
} from '../../../utils/dateUtils';
import type { DemoComponentProps } from './types';

export function InlineCalendarDemo({ onValueChange }: DemoComponentProps) {
  const [viewDate, setViewDate] = useState(() => new Date(2026, 11, 1));
  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date(2026, 11, 18));
  const today = new Date(2026, 10, 26);

  useEffect(() => {
    onValueChange?.(formatKoreanDate(selectedDate));
  }, [selectedDate, onValueChange]);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const cells = buildMonthGrid(year, month);

  const goPrevMonth = () => setViewDate(new Date(year, month - 1, 1));
  const goNextMonth = () => setViewDate(new Date(year, month + 1, 1));
  const goToday = () => {
    setViewDate(new Date(today.getFullYear(), today.getMonth(), 1));
    setSelectedDate(today);
  };

  return (
    <div className="w-full max-w-[332px] rounded-2xl border border-[#E5E8EB] bg-white p-5 shadow-[0_4px_20px_rgba(25,31,40,0.04)]">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={goPrevMonth}
            className="flex h-8 w-8 items-center justify-center rounded-xl text-[#4E5968] transition hover:bg-[#F2F4F6] active:scale-95"
            aria-label="이전 달"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="px-1.5 text-[15px] font-bold tracking-tight text-[#191F28]">
            {year}년 {month + 1}월
          </span>
          <button
            type="button"
            onClick={goNextMonth}
            className="flex h-8 w-8 items-center justify-center rounded-xl text-[#4E5968] transition hover:bg-[#F2F4F6] active:scale-95"
            aria-label="다음 달"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={goToday}
          className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-xs font-semibold text-[#4E5968] transition hover:bg-[#E5E8EB]"
        >
          오늘
        </button>
      </div>

      <div className="mb-1.5 grid grid-cols-7 text-center">
        {WEEKDAYS_KO.map((day, idx) => (
          <div
            key={day}
            className={[
              'py-1 text-xs font-medium',
              idx === 0 ? 'text-[#F04452]' : idx === 6 ? 'text-[#3182F6]' : 'text-[#8B95A1]',
            ].join(' ')}
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-1 text-center">
        {cells.map((cell) => {
          const isSelected = isSameDay(cell.date, selectedDate);
          const isToday = isSameDay(cell.date, today);
          const dayOfWeek = cell.date.getDay();

          return (
            <button
              key={cell.iso}
              type="button"
              onClick={() => {
                setSelectedDate(cell.date);
                if (!cell.isCurrentMonth) {
                  setViewDate(new Date(cell.year, cell.month, 1));
                }
              }}
              className={[
                'relative mx-auto flex h-9 w-9 items-center justify-center rounded-xl text-[13px] font-medium transition-all duration-150 active:scale-95',
                isSelected
                  ? 'bg-[#3182F6] font-bold text-white shadow-[0_4px_12px_rgba(49,130,246,0.35)]'
                  : !cell.isCurrentMonth
                    ? 'text-[#B0B8C1] hover:bg-[#F2F4F6]'
                    : dayOfWeek === 0
                      ? 'text-[#F04452] hover:bg-[#FFF0F1]'
                      : dayOfWeek === 6
                        ? 'text-[#3182F6] hover:bg-[#E8F3FF]'
                        : 'text-[#191F28] hover:bg-[#F2F4F6]',
              ].join(' ')}
            >
              {cell.day}
              {isToday && !isSelected && (
                <span className="absolute bottom-1 h-1 w-1 rounded-full bg-[#3182F6]" />
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl bg-[#F9FAFB] px-3.5 py-2.5 text-xs">
        <span className="text-[#8B95A1]">선택한 날짜</span>
        <span className="font-semibold text-[#191F28]">{formatKoreanDate(selectedDate)}</span>
      </div>
    </div>
  );
}
