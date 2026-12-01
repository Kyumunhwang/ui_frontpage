import React from 'react';
import { DemoProps } from './types';

export const BigTypeDemo: React.FC<DemoProps> = ({ mode, compact = false }) => {
  const isAfter = mode === 'after';

  if (compact) {
    return (
      <div className="w-full max-w-[172px] rounded-2xl bg-white px-4 py-4 shadow-sm border border-black/[0.04]">
        <div
          className={`font-bold text-[#191F28] transition-all duration-500 ${
            isAfter
              ? 'text-[17px] tracking-[-0.02em] leading-tight'
              : 'text-[11px] font-medium leading-snug'
          }`}
        >
          제주 3박 4일
        </div>
        <div
          className={`text-[#6B7684] transition-all duration-500 ${
            isAfter ? 'mt-1.5 text-[10px]' : 'mt-1 text-[10px]'
          }`}
        >
          11.20 - 11.23, 2명
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[360px] rounded-[24px] bg-white p-7 shadow-[0_6px_24px_rgba(25,31,40,0.06)] border border-black/[0.04]">
      <span className="inline-flex items-center rounded-full bg-[#E8F3FF] px-3 py-1 text-xs font-semibold text-[#3182F6]">
        다가오는 일정
      </span>

      <h2
        className={`mt-4 text-[#191F28] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isAfter
            ? 'text-[30px] font-bold leading-[1.2] tracking-[-0.025em]'
            : 'text-[14px] font-medium leading-[1.4] tracking-normal'
        }`}
      >
        제주 3박 4일
      </h2>

      <p
        className={`transition-all duration-500 ${
          isAfter ? 'mt-2 text-[15px] font-medium text-[#6B7684]' : 'mt-1 text-[13px] font-normal text-[#4E5968]'
        }`}
      >
        11.20 - 11.23 · 성인 2명
      </p>

      <div className="mt-6 flex items-center justify-between border-t border-[#F2F4F6] pt-4 text-sm">
        <span className="text-[#8B95A1]">항공 · 숙소 예약 완료</span>
        <span className="font-semibold text-[#3182F6]">일정 보기 →</span>
      </div>
    </div>
  );
};
