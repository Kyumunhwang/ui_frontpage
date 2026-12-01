import { useEffect, useMemo, useRef, useState } from 'react';
import { getDaysInMonth } from '../../../utils/dateUtils';
import type { DemoComponentProps } from './types';

const ITEM_HEIGHT = 38;
const YEARS = Array.from({ length: 61 }, (_, i) => 1965 + i);
const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);

interface WheelColumnProps {
  items: number[];
  value: number;
  suffix: string;
  onChange: (next: number) => void;
}

function WheelColumn({ items, value, suffix, onChange }: WheelColumnProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isProgrammaticScroll = useRef(false);

  useEffect(() => {
    const idx = items.indexOf(value);
    if (containerRef.current && idx >= 0) {
      isProgrammaticScroll.current = true;
      containerRef.current.scrollTo({
        top: idx * ITEM_HEIGHT,
        behavior: 'smooth',
      });
      const timer = window.setTimeout(() => {
        isProgrammaticScroll.current = false;
      }, 220);
      return () => window.clearTimeout(timer);
    }
  }, [value, items]);

  const handleScroll = () => {
    if (!containerRef.current || isProgrammaticScroll.current) return;
    const idx = Math.round(containerRef.current.scrollTop / ITEM_HEIGHT);
    const clamped = Math.max(0, Math.min(items.length - 1, idx));
    const target = items[clamped];
    if (target !== undefined && target !== value) {
      onChange(target);
    }
  };

  return (
    <div
      ref={containerRef}
      onScroll={handleScroll}
      className="no-scrollbar h-[190px] flex-1 snap-y snap-mandatory overflow-y-auto py-[76px]"
    >
      {items.map((item) => {
        const active = item === value;
        return (
          <button
            key={item}
            type="button"
            onClick={() => onChange(item)}
            className={[
              'flex h-[38px] w-full snap-center items-center justify-center text-[15px] transition-all',
              active
                ? 'scale-105 font-bold text-[#191F28]'
                : 'font-medium text-[#8B95A1] hover:text-[#4E5968]',
            ].join(' ')}
          >
            {item}
            {suffix}
          </button>
        );
      })}
    </div>
  );
}

export function WheelPickerDemo({ onValueChange }: DemoComponentProps) {
  const [year, setYear] = useState(1987);
  const [month, setMonth] = useState(8);
  const [day, setDay] = useState(15);

  const maxDay = getDaysInMonth(year, month - 1);
  const days = useMemo(() => Array.from({ length: maxDay }, (_, i) => i + 1), [maxDay]);
  const safeDay = Math.min(day, maxDay);

  useEffect(() => {
    if (day > maxDay) setDay(maxDay);
  }, [day, maxDay]);

  useEffect(() => {
    onValueChange?.(`${year}년 ${month}월 ${safeDay}일`);
  }, [year, month, safeDay, onValueChange]);

  return (
    <div className="w-full max-w-[332px] rounded-2xl border border-[#E5E8EB] bg-white p-4 shadow-[0_4px_20px_rgba(25,31,40,0.04)]">
      <div className="relative overflow-hidden rounded-xl">
        {/* Center selection highlight band */}
        <div className="pointer-events-none absolute inset-x-1 top-1/2 z-0 h-[38px] -translate-y-1/2 rounded-lg border-y border-[#3182F6]/35 bg-[#E8F3FF]/65" />

        {/* Top & bottom gradient masks */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-14 bg-gradient-to-b from-white via-white/80 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-14 bg-gradient-to-t from-white via-white/80 to-transparent" />

        <div className="relative z-10 flex items-center">
          <WheelColumn items={YEARS} value={year} suffix="" onChange={setYear} />
          <WheelColumn items={MONTHS} value={month} suffix="월" onChange={setMonth} />
          <WheelColumn items={days} value={safeDay} suffix="일" onChange={setDay} />
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between rounded-xl bg-[#F9FAFB] px-3.5 py-2.5 text-xs">
        <span className="text-[#8B95A1]">스크롤 또는 항목 클릭</span>
        <span className="font-bold text-[#3182F6]">
          {year}.{String(month).padStart(2, '0')}.{String(safeDay).padStart(2, '0')}
        </span>
      </div>
    </div>
  );
}
