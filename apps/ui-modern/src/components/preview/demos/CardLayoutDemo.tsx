import React from 'react';
import { DemoProps } from './types';

export const CardLayoutDemo: React.FC<DemoProps> = ({ mode, compact = false }) => {
  const isAfter = mode === 'after';

  if (compact) {
    return (
      <div className="w-full max-w-[168px] space-y-2">
        <div
          className={`transition-all duration-500 ${
            isAfter
              ? 'rounded-xl bg-white p-2.5 shadow-sm border border-black/[0.04]'
              : 'p-1 bg-transparent'
          }`}
        >
          <div className="h-2 w-12 rounded-full bg-[#191F28] mb-1.5" />
          <div className="h-1.5 w-full rounded-full bg-[#D1D6DB]" />
        </div>
        <div
          className={`transition-all duration-500 ${
            isAfter
              ? 'rounded-xl bg-white p-2.5 shadow-sm border border-black/[0.04]'
              : 'p-1 bg-transparent'
          }`}
        >
          <div className="h-2 w-14 rounded-full bg-[#191F28] mb-1.5" />
          <div className="h-1.5 w-4/5 rounded-full bg-[#D1D6DB]" />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`w-full max-w-[360px] rounded-[24px] p-4 transition-all duration-500 ${
        isAfter ? 'bg-[#E9ECF0]/70 space-y-3' : 'bg-white border border-[#E5E8EB] space-y-3'
      }`}
    >
      <div
        className={`transition-all duration-500 ${
          isAfter
            ? 'rounded-[20px] bg-white p-5 shadow-[0_2px_12px_rgba(25,31,40,0.04)]'
            : 'p-2 bg-transparent'
        }`}
      >
        <p className="text-xs font-semibold text-[#8B95A1]">입출금 통장</p>
        <p className="mt-1 text-xl font-bold text-[#191F28]">3,420,500원</p>
      </div>

      <div
        className={`transition-all duration-500 ${
          isAfter
            ? 'rounded-[20px] bg-white p-5 shadow-[0_2px_12px_rgba(25,31,40,0.04)]'
            : 'p-2 bg-transparent'
        }`}
      >
        <p className="text-xs font-semibold text-[#8B95A1]">적립 포인트</p>
        <div className="mt-1 flex items-center justify-between">
          <p className="text-xl font-bold text-[#3182F6]">12,400 P</p>
          <span
            className={`px-3 py-1.5 text-xs font-semibold transition-all duration-500 ${
              isAfter ? 'rounded-lg bg-[#F2F4F6] text-[#4E5968]' : 'text-[#4E5968] underline'
            }`}
          >
            출금하기
          </span>
        </div>
      </div>
    </div>
  );
};
