import React from 'react';
import { DemoProps } from './types';

export const DarkModeDemo: React.FC<DemoProps> = ({ mode, compact = false }) => {
  const isAfter = mode === 'after';

  if (compact) {
    return (
      <div
        className={`w-full max-w-[168px] rounded-2xl p-3.5 transition-all duration-500 ${
          isAfter
            ? 'bg-[#1B1C22] border border-white/10 shadow-[0_8px_20px_rgba(0,0,0,0.35)]'
            : 'bg-white border border-black/[0.04] shadow-sm'
        }`}
      >
        <div
          className={`h-2.5 w-14 rounded-full mb-2 transition-colors duration-500 ${
            isAfter ? 'bg-[#F2F4F6]' : 'bg-[#191F28]'
          }`}
        />
        <div
          className={`h-2 w-full rounded-full mb-3 transition-colors duration-500 ${
            isAfter ? 'bg-[#6B7280]' : 'bg-[#D1D6DB]'
          }`}
        />
        <div
          className={`h-5 w-full rounded-lg transition-colors duration-500 ${
            isAfter ? 'bg-[#4593FC]' : 'bg-[#3182F6]'
          }`}
        />
      </div>
    );
  }

  return (
    <div
      className={`w-full max-w-[380px] rounded-[24px] p-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isAfter ? 'bg-[#101014]' : 'bg-[#FFFFFF] border border-[#E5E8EB]'
      }`}
    >
      <div
        className={`rounded-[20px] p-5 transition-all duration-500 ${
          isAfter
            ? 'bg-[#1B1C22] border border-white/[0.08]'
            : 'bg-[#F9FAFB] border border-[#E5E8EB]'
        }`}
      >
        <div className="flex items-center justify-between">
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors duration-500 ${
              isAfter
                ? 'bg-[#3182F6]/20 text-[#5B9DFF]'
                : 'bg-[#E8F3FF] text-[#3182F6]'
            }`}
          >
            {isAfter ? '야간 안전 모드' : '라이트 기본 모드'}
          </span>
          <span
            className={`text-xs transition-colors duration-500 ${
              isAfter ? 'text-[#8E95A2]' : 'text-[#8B95A1]'
            }`}
          >
            {isAfter ? 'OLED 최적화' : '주간 화면'}
          </span>
        </div>

        <h3
          className={`mt-4 text-[19px] font-bold tracking-[-0.02em] transition-colors duration-500 ${
            isAfter ? 'text-[#F2F4F6]' : 'text-[#191F28]'
          }`}
        >
          눈이 편안한 다크 인터페이스
        </h3>

        <p
          className={`mt-2 text-sm leading-relaxed transition-colors duration-500 ${
            isAfter ? 'text-[#A1A7B3]' : 'text-[#4E5968]'
          }`}
        >
          순수 검정(#000) 대신 깊이 있는 슬레이트 톤과 반투명 보더로 계층 구조를 유지합니다.
        </p>

        <button
          type="button"
          className={`mt-5 w-full rounded-xl py-3 text-sm font-semibold text-white transition-colors duration-500 ${
            isAfter ? 'bg-[#4593FC] hover:bg-[#3182F6]' : 'bg-[#3182F6] hover:bg-[#1B64DA]'
          }`}
        >
          다크 테마 적용하기
        </button>
      </div>
    </div>
  );
};
