import { useEffect, useRef, useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  WEEKDAYS_KO,
  buildMonthGrid,
  formatIsoDate,
  formatKoreanDate,
  isSameDay,
} from '../../../utils/dateUtils';
import type { DemoComponentProps } from './types';

export function PopoverCalendarDemo({ onValueChange }: DemoComponentProps) {
  const [open, setOpen] = useState(true);
  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date(2026, 11, 18));
  const [viewDate, setViewDate] = useState<Date>(() => new Date(2026, 11, 1));
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    onValueChange?.(formatIsoDate(selectedDate));
  }, [selectedDate, onValueChange]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const cells = buildMonthGrid(year, month);

  return (
    <div className="w-full max-w-[332px] pb-44">
      <div ref={containerRef} className="relative">
        <label className="mb-1.5 block text-xs font-semibold text-[#4E5968]">
          지출 발생일
        </label>
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className={[
            'flex w-full items-center justify-between rounded-xl border bg-white px-4 py-3 text-left transition-all',
            open
              ? 'border-[#3182F6] ring-4 ring-[#3182F6]/12'
              : 'border-[#E5E8EB] hover:border-[#B0B8C1]',
          ].join(' ')}
        >
          <span className="text-[15px] font-semibold tracking-tight text-[#191F28]">
            {formatIsoDate(selectedDate)}
          </span>
          <CalendarIcon className={`h-4 w-4 ${open ? 'text-[#3182F6]' : 'text-[#8B95A1]'}`} />
        </button>

        {open && (
          <div className="animate-popover-in absolute left-0 top-[calc(100%+8px)] z-30 w-full rounded-2xl border border-[#3182F6]/30 bg-white p-4 shadow-[0_14px_34px_rgba(25,31,40,0.12)]">
            <div className="mb-3 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setViewDate(new Date(year, month - 1, 1))}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-[#4E5968] hover:bg-[#F2F4F6]"
                aria-label="이전 달"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-sm font-bold text-[#191F28]">
                {year}년 {month + 1}월
              </span>
              <button
                type="button"
                onClick={() => setViewDate(new Date(year, month + 1, 1))}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-[#4E5968] hover:bg-[#F2F4F6]"
                aria-label="다음 달"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mb-1 grid grid-cols-7 text-center text-[11px] font-medium text-[#8B95A1]">
              {WEEKDAYS_KO.map((w) => (
                <div key={w} className="py-1">
                  {w}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-y-1 text-center">
              {cells.map((cell) => {
                const active = isSameDay(cell.date, selectedDate);
                return (
                  <button
                    key={cell.iso}
                    type="button"
                    onClick={() => {
                      setSelectedDate(cell.date);
                      setViewDate(new Date(cell.year, cell.month, 1));
                      setOpen(false);
                    }}
                    className={[
                      'mx-auto flex h-8 w-8 items-center justify-center rounded-lg text-xs font-medium transition',
                      active
                        ? 'bg-[#3182F6] font-bold text-white shadow-sm'
                        : cell.isCurrentMonth
                          ? 'text-[#191F28] hover:bg-[#F2F4F6]'
                          : 'text-[#B0B8C1] hover:bg-[#F2F4F6]',
                    ].join(' ')}
                  >
                    {cell.day}
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-[#F2F4F6] pt-2.5 text-xs">
              <span className="text-[#8B95A1]">{formatKoreanDate(selectedDate)}</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="font-semibold text-[#3182F6] hover:underline"
              >
                닫기
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
