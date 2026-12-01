import React from 'react';
import { DemoProps } from './types';

export const NeutralGraysDemo: React.FC<DemoProps> = ({ mode, compact = false }) => {
  const isAfter = mode === 'after';

  if (compact) {
    return (
      <div className="w-full max-w-[168px] space-y-2 px-2">
        <div
          className={`h-2.5 w-20 rounded-full transition-colors duration-500 ${
            isAfter ? 'bg-[#191F28]' : 'bg-[#000000]'
          }`}
        />
        <div
          className={`h-2 w-full rounded-full transition-colors duration-500 ${
            isAfter ? 'bg-[#4E5968]' : 'bg-[#000000]'
          }`}
        />
        <div
          className={`h-2 w-5/6 rounded-full transition-colors duration-500 ${
            isAfter ? 'bg-[#8B95A1]' : 'bg-[#000000]'
          }`}
        />
        <div
          className={`h-2 w-3/5 rounded-full transition-colors duration-500 ${
            isAfter ? 'bg-[#B0B8C1]' : 'bg-[#000000]'
          }`}
        />
      </div>
    );
  }

  return (
    <div className="w-full max-w-[360px] rounded-[24px] bg-white p-6 shadow-[0_6px_24px_rgba(25,31,40,0.06)] border border-black/[0.04]">
      <div className="flex items-center justify-between">
        <span
          className={`text-xs font-medium transition-colors duration-500 ${
            isAfter ? 'text-[#8B95A1]' : 'text-[#000000]'
          }`}
        >
          방금 전 · 카드 승인
        </span>
        <span
          className={`text-xs font-medium transition-colors duration-500 ${
            isAfter ? 'text-[#8B95A1]' : 'text-[#000000]'
          }`}
        >
          일시불
        </span>
      </div>

      <h3
        className={`mt-2 text-[22px] font-bold tracking-[-0.02em] transition-colors duration-500 ${
          isAfter ? 'text-[#191F28]' : 'text-[#000000]'
        }`}
      >
        스타벅스 강남역점
      </h3>

      <p
        className={`mt-1.5 text-[15px] leading-relaxed transition-colors duration-500 ${
          isAfter ? 'text-[#4E5968]' : 'text-[#000000]'
        }`}
      >
        아이스 아메리카노 외 1건 · 9,500원 결제가 정상 처리되었어요.
      </p>

      <p
        className={`mt-4 text-xs transition-colors duration-500 ${
          isAfter ? 'text-[#8B95A1]' : 'text-[#000000]'
        }`}
      >
        잔여 한도 2,450,000원
      </p>
    </div>
  );
};
