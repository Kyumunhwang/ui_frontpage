import React from 'react';
import { DemoProps } from './types';

export const WhiteSpaceDemo: React.FC<DemoProps> = ({ mode, compact = false }) => {
  const isAfter = mode === 'after';

  if (compact) {
    return (
      <div
        className={`w-full max-w-[168px] bg-white rounded-2xl shadow-sm border border-black/[0.04] transition-all duration-500 ease-out ${
          isAfter ? 'p-4 space-y-3' : 'p-1.5 space-y-1'
        }`}
      >
        <div
          className={`h-2.5 w-14 rounded-full bg-[#191F28] transition-all duration-500 ${
            isAfter ? 'mb-2' : 'mb-0.5'
          }`}
        />
        <div className="space-y-1.5">
          <div className="h-2 w-full rounded-full bg-[#D1D6DB]" />
          <div className="h-2 w-4/5 rounded-full bg-[#E5E8EB]" />
        </div>
        <div
          className={`w-full rounded-lg bg-[#3182F6] transition-all duration-500 ${
            isAfter ? 'h-6 mt-3' : 'h-4 mt-1'
          }`}
        />
      </div>
    );
  }

  return (
    <div
      className={`w-full max-w-[360px] bg-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isAfter
          ? 'rounded-[24px] p-7 shadow-[0_6px_24px_rgba(25,31,40,0.06)] border border-black/[0.04]'
          : 'rounded-lg p-2.5 shadow-sm border border-[#D1D6DB]'
      }`}
    >
      <div className={`transition-all duration-500 ${isAfter ? 'space-y-3' : 'space-y-1'}`}>
        <span
          className={`inline-block rounded-full bg-[#E8F3FF] font-semibold text-[#3182F6] transition-all duration-500 ${
            isAfter ? 'px-3 py-1 text-xs' : 'px-1.5 py-0.5 text-[11px]'
          }`}
        >
          정산 안내
        </span>
        <h3
          className={`font-bold text-[#191F28] transition-all duration-500 ${
            isAfter ? 'text-[19px] tracking-[-0.02em]' : 'text-[15px] leading-tight'
          }`}
        >
          이번 달 수익 정산이 완료됐어요
        </h3>
        <p
          className={`text-[#4E5968] transition-all duration-500 ${
            isAfter ? 'text-[14px] leading-[1.65]' : 'text-[12px] leading-[1.25]'
          }`}
        >
          등록하신 계좌로 영업일 기준 1일 이내에 입금됩니다. 내역서에서 상세 공제 항목을 확인하세요.
        </p>
      </div>

      <button
        type="button"
        className={`w-full bg-[#3182F6] font-semibold text-white transition-all duration-500 hover:bg-[#1B64DA] ${
          isAfter ? 'mt-6 rounded-[14px] py-3.5 text-[15px]' : 'mt-2 rounded py-1.5 text-[12px]'
        }`}
      >
        정산 내역 확인하기
      </button>
    </div>
  );
};
