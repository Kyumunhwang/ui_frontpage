import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import type { DemoComponentProps } from './types';

interface SlotItem {
  time: string;
  available: boolean;
}

const SLOTS: SlotItem[] = [
  { time: '10:00', available: true },
  { time: '10:30', available: true },
  { time: '11:00', available: false },
  { time: '11:30', available: true },
  { time: '14:00', available: true },
  { time: '14:30', available: true },
  { time: '15:00', available: true },
  { time: '16:00', available: false },
  { time: '16:30', available: true },
];

export function TimeSlotsDemo({ onValueChange }: DemoComponentProps) {
  const [selectedTime, setSelectedTime] = useState('14:00');

  useEffect(() => {
    onValueChange?.(`2026-12-18 ${selectedTime}`);
  }, [selectedTime, onValueChange]);

  const periodLabel = Number(selectedTime.split(':')[0]) < 12 ? '오전' : '오후';

  return (
    <div className="w-full max-w-[332px] rounded-2xl border border-[#E5E8EB] bg-white p-5 shadow-[0_4px_20px_rgba(25,31,40,0.04)]">
      <div className="mb-3.5 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-sm font-bold text-[#191F28]">
          <Clock className="h-4 w-4 text-[#3182F6]" />
          <span>상담 시간 선택</span>
        </div>
        <span className="rounded-full bg-[#E8F3FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#3182F6]">
          예약 가능 7건
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {SLOTS.map(({ time, available }) => {
          const active = selectedTime === time;
          return (
            <button
              key={time}
              type="button"
              disabled={!available}
              onClick={() => setSelectedTime(time)}
              className={[
                'flex h-12 flex-col items-center justify-center rounded-xl border text-sm font-semibold transition-all',
                !available
                  ? 'cursor-not-allowed border-[#F2F4F6] bg-[#F9FAFB] text-[#B0B8C1] line-through'
                  : active
                    ? 'border-[#3182F6] bg-[#3182F6] text-white shadow-[0_4px_12px_rgba(49,130,246,0.3)]'
                    : 'border-[#E5E8EB] bg-white text-[#333D4B] hover:border-[#3182F6]/50 hover:bg-[#F9FAFB] active:scale-95',
              ].join(' ')}
            >
              <span>{time}</span>
              {!available && <span className="text-[10px] font-normal no-underline">마감</span>}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl bg-[#F9FAFB] px-3.5 py-2.5 text-xs">
        <span className="text-[#8B95A1]">선택된 시간</span>
        <span className="font-bold text-[#191F28]">
          12월 18일 {periodLabel} {selectedTime}
        </span>
      </div>
    </div>
  );
}
