import React from 'react';
import { DemoProps } from './types';

export const RoundedCornersDemo: React.FC<DemoProps> = ({ mode, compact = false }) => {
  const isAfter = mode === 'after';

  if (compact) {
    return (
      <div
        className={`w-full max-w-[168px] bg-white p-3.5 shadow-sm border border-black/[0.04] transition-all duration-500 ${
          isAfter ? 'rounded-[18px]' : 'rounded-none'
        }`}
      >
        <div
          className={`h-2.5 w-16 bg-[#191F28] mb-2 transition-all duration-500 ${
            isAfter ? 'rounded-full' : 'rounded-none'
          }`}
        />
        <div
          className={`h-2 w-full bg-[#E5E8EB] mb-3 transition-all duration-500 ${
            isAfter ? 'rounded-full' : 'rounded-none'
          }`}
        />
        <div
          className={`h-6 w-full bg-[#3182F6] transition-all duration-500 ${
            isAfter ? 'rounded-full' : 'rounded-none'
          }`}
        />
      </div>
    );
  }

  return (
    <div
      className={`w-full max-w-[360px] bg-white p-5 shadow-[0_6px_24px_rgba(25,31,40,0.06)] border border-black/[0.04] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isAfter ? 'rounded-[24px]' : 'rounded-none'
      }`}
    >
      <div
        className={`bg-[#F2F4F6] p-4 mb-4 transition-all duration-500 ${
          isAfter ? 'rounded-[16px]' : 'rounded-none'
        }`}
      >
        <div className="flex items-center justify-between">
          <span
            className={`bg-white px-3 py-1 text-xs font-semibold text-[#3182F6] shadow-sm transition-all duration-500 ${
              isAfter ? 'rounded-full' : 'rounded-none'
            }`}
          >
            추천 요금제
          </span>
          <span className="text-xs font-medium text-[#8B95A1]">연간 결제 20% 할인</span>
        </div>
        <div className="mt-3 text-[18px] font-bold text-[#191F28]">프로 워크스페이스</div>
        <div className="mt-1 text-sm text-[#4E5968]">월 19,000원 · 팀원 무제한 초대</div>
      </div>

      <button
        type="button"
        className={`w-full bg-[#3182F6] py-3.5 text-[15px] font-semibold text-white transition-all duration-500 hover:bg-[#1B64DA] ${
          isAfter ? 'rounded-[14px]' : 'rounded-none'
        }`}
      >
        무료로 시작하기
      </button>
    </div>
  );
};
