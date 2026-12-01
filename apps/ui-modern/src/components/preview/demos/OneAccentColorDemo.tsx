import React, { useState } from 'react';
import { DemoProps } from './types';

const AMOUNTS = ['1만원', '3만원', '5만원', '10만원'];
const BEFORE_CHIP_COLORS = [
  'bg-[#EF4444] text-white',
  'bg-[#F59E0B] text-white',
  'bg-[#10B981] text-white',
  'bg-[#8B5CF6] text-white',
];

export const OneAccentColorDemo: React.FC<DemoProps> = ({ mode, compact = false }) => {
  const isAfter = mode === 'after';
  const [selected, setSelected] = useState('5만원');

  if (compact) {
    return (
      <div className="w-full max-w-[168px] space-y-2.5">
        <div className="grid grid-cols-4 gap-1.5">
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className={`h-4 rounded-md transition-colors duration-500 ${
                isAfter
                  ? 'bg-[#E5E8EB]'
                  : [
                      'bg-[#EF4444]',
                      'bg-[#F59E0B]',
                      'bg-[#10B981]',
                      'bg-[#8B5CF6]',
                    ][idx]
              }`}
            />
          ))}
        </div>
        <div
          className={`h-6 w-full rounded-lg transition-colors duration-500 ${
            isAfter ? 'bg-[#3182F6]' : 'bg-[#EC4899]'
          }`}
        />
      </div>
    );
  }

  return (
    <div className="w-full max-w-[360px] rounded-[24px] bg-white p-6 shadow-[0_6px_24px_rgba(25,31,40,0.06)] border border-black/[0.04]">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-[#191F28]">얼마를 보낼까요?</h3>
        <span
          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors duration-500 ${
            isAfter ? 'bg-[#F2F4F6] text-[#4E5968]' : 'bg-[#FEF3C7] text-[#D97706]'
          }`}
        >
          수수료 무료
        </span>
      </div>
      <p className="mt-1 text-sm text-[#6B7684]">원하는 금액을 선택해 바로 송금하세요</p>

      <div className="mt-5 grid grid-cols-4 gap-2">
        {AMOUNTS.map((item, idx) => {
          const isActive = item === selected;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setSelected(item)}
              className={`rounded-xl py-2.5 text-sm font-semibold transition-all duration-300 ${
                isAfter
                  ? isActive
                    ? 'bg-[#E8F3FF] text-[#3182F6] ring-1 ring-[#3182F6]/30'
                    : 'bg-[#F2F4F6] text-[#4E5968] hover:bg-[#E5E8EB]'
                  : `${BEFORE_CHIP_COLORS[idx]} ${isActive ? 'ring-2 ring-black/40 scale-[1.03]' : 'opacity-90'}`
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex gap-2">
        {!isAfter && (
          <button
            type="button"
            className="w-1/3 rounded-xl bg-[#10B981] py-3.5 text-[14px] font-semibold text-white transition-all duration-300"
          >
            예약하기
          </button>
        )}
        <button
          type="button"
          className={`flex-1 rounded-xl py-3.5 text-[15px] font-semibold text-white transition-all duration-500 ${
            isAfter ? 'bg-[#3182F6] hover:bg-[#1B64DA]' : 'bg-[#EC4899] hover:bg-[#DB2777]'
          }`}
        >
          {selected} 보내기
        </button>
      </div>
    </div>
  );
};
