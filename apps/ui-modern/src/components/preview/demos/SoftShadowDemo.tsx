import React from 'react';
import { DemoProps } from './types';

export const SoftShadowDemo: React.FC<DemoProps> = ({ mode, compact = false }) => {
  const isAfter = mode === 'after';

  if (compact) {
    return (
      <div
        className={`w-full max-w-[164px] rounded-2xl bg-white p-3.5 transition-all duration-500 ${
          isAfter
            ? 'border border-black/[0.04] shadow-[0_8px_24px_rgba(25,31,40,0.07)]'
            : 'border-2 border-[#191F28] shadow-[4px_4px_0px_#191F28]'
        }`}
      >
        <div className="h-2.5 w-14 rounded-full bg-[#191F28] mb-2" />
        <div className="h-2 w-full rounded-full bg-[#D1D6DB] mb-1.5" />
        <div className="h-2 w-2/3 rounded-full bg-[#E5E8EB]" />
      </div>
    );
  }

  return (
    <div
      className={`w-full max-w-[360px] rounded-[22px] bg-white p-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isAfter
          ? 'border border-black/[0.04] shadow-[0_10px_30px_rgba(25,31,40,0.07)]'
          : 'border-2 border-[#111111] shadow-[6px_6px_0px_#111111]'
      }`}
    >
      <div className="flex items-center gap-3.5">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-2xl text-lg font-bold transition-all duration-500 ${
            isAfter
              ? 'bg-[#E8F3FF] text-[#3182F6]'
              : 'bg-[#F3F4F6] text-[#111111] border-2 border-[#111111]'
          }`}
        >
          ₩
        </div>
        <div>
          <p className="text-xs font-medium text-[#8B95A1]">이번 달 내 소비</p>
          <p className="text-xl font-bold tracking-[-0.02em] text-[#191F28]">1,284,000원</p>
        </div>
      </div>

      <div
        className={`mt-4 rounded-xl px-4 py-3 text-xs transition-all duration-500 ${
          isAfter
            ? 'bg-[#F8FAFC] text-[#4E5968]'
            : 'bg-white border border-[#111111] text-[#111111]'
        }`}
      >
        지난달 같은 기간보다{' '}
        <span className="font-semibold text-[#3182F6]">82,000원 덜 썼어요</span>
      </div>
    </div>
  );
};
