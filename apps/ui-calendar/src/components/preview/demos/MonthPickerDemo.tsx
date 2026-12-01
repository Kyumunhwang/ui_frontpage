import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { DemoComponentProps } from './types';

const MONTHS = Array.from({ length: 12 }, (_, idx) => idx + 1);

export function MonthPickerDemo({ onValueChange }: DemoComponentProps) {
  const [year, setYear] = useState(2026);
  const [selectedYear, setSelectedYear] = useState(2026);
  const [selectedMonth, setSelectedMonth] = useState(10);

  useEffect(() => {
    onValueChange?.(`${selectedYear}년 ${selectedMonth}월`);
  }, [selectedYear, selectedMonth, onValueChange]);

  const estimatedAmount = ((selectedMonth * 137 + selectedYear) % 85) * 10000 + 425000;

  return (
    <div className="w-full max-w-[332px] rounded-2xl border border-[#E5E8EB] bg-white p-5 shadow-[0_4px_20px_rgba(25,31,40,0.04)]">
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setYear((prev) => prev - 1)}
          className="flex h-8 w-8 items-center justify-center rounded-xl text-[#4E5968] transition hover:bg-[#F2F4F6] active:scale-95"
          aria-label="이전 연도"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="text-[15px] font-bold text-[#191F28]">{year}년</span>
        <button
          type="button"
          onClick={() => setYear((prev) => prev + 1)}
          className="flex h-8 w-8 items-center justify-center rounded-xl text-[#4E5968] transition hover:bg-[#F2F4F6] active:scale-95"
          aria-label="다음 연도"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-4 gap-2.5">
        {MONTHS.map((m) => {
          const isSelected = year === selectedYear && m === selectedMonth;
          const isCurrentSystemMonth = year === 2026 && m === 11;

          return (
            <button
              key={m}
              type="button"
              onClick={() => {
                setSelectedYear(year);
                setSelectedMonth(m);
              }}
              className={[
                'relative flex h-12 flex-col items-center justify-center rounded-xl text-sm font-semibold transition-all active:scale-95',
                isSelected
                  ? 'bg-[#3182F6] text-white shadow-[0_4px_12px_rgba(49,130,246,0.3)]'
                  : 'bg-[#F2F4F6] text-[#333D4B] hover:bg-[#E5E8EB]',
              ].join(' ')}
            >
              <span>{m}월</span>
              {isCurrentSystemMonth && !isSelected && (
                <span className="mt-0.5 h-1 w-1 rounded-full bg-[#3182F6]" />
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl bg-[#F9FAFB] px-3.5 py-2.5 text-xs">
        <span className="text-[#8B95A1]">
          {selectedYear}년 {selectedMonth}월 청구 금액
        </span>
        <span className="font-bold text-[#191F28]">
          {estimatedAmount.toLocaleString('ko-KR')}원
        </span>
      </div>
    </div>
  );
}
