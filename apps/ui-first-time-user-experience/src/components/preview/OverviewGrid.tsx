import { ArrowUpRight, Check } from 'lucide-react';
import type { OnboardingPattern, PatternId } from '../../data/onboardingPatterns';

interface OverviewGridProps {
  patterns: OnboardingPattern[];
  activeId: PatternId;
  onSelectPattern: (id: PatternId) => void;
}

function MiniatureVisual({ id }: { id: PatternId }) {
  switch (id) {
    case 'splash':
      return (
        <div className="relative flex h-40 items-center justify-center rounded-2xl bg-[#F9FAFB]">
          <span className="absolute left-3.5 top-3 text-[10px] font-medium text-[#8B95A1]">
            앱을 여는 순간
          </span>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#3182F6] shadow-md shadow-[#3182F6]/25">
            <div className="h-5 w-5 rounded-full border-[3.5px] border-white" />
          </div>
        </div>
      );

    case 'onboarding':
      return (
        <div className="relative flex h-40 flex-col items-center justify-between rounded-2xl bg-[#F9FAFB] px-4 pb-3 pt-7">
          <span className="absolute left-3.5 top-3 text-[10px] font-medium text-[#8B95A1]">
            앱 소개
          </span>
          <div className="flex w-full flex-col items-center justify-center rounded-xl bg-[#FFF3D6] py-5">
            <div className="h-6 w-6 rounded-full bg-[#FF9F0A]" />
            <span className="mt-2 text-[11px] font-bold text-[#191F28]">바로 시작해요</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D1D6DB]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#D1D6DB]" />
            <span className="h-1.5 w-3.5 rounded-full bg-[#3182F6]" />
          </div>
        </div>
      );

    case 'permission':
      return (
        <div className="relative flex h-40 items-center justify-center rounded-2xl bg-[#F2F4F6] px-4">
          <span className="absolute left-3.5 top-3 text-[10px] font-medium text-[#8B95A1]">
            처음 한 번만 물어요
          </span>
          <div className="w-full rounded-xl bg-white p-3 text-center shadow-sm">
            <p className="text-[11px] font-bold text-[#191F28]">위치를 써도 될까요?</p>
            <div className="mt-2.5 grid grid-cols-2 gap-1.5">
              <span className="rounded-lg bg-[#F2F4F6] py-1.5 text-[10px] font-semibold text-[#4E5968]">
                나중에
              </span>
              <span className="rounded-lg bg-[#3182F6] py-1.5 text-[10px] font-bold text-white">
                허용
              </span>
            </div>
          </div>
        </div>
      );

    case 'coach-mark':
      return (
        <div className="relative flex h-40 flex-col justify-end overflow-hidden rounded-2xl bg-[#8B95A1]/65 p-3">
          <span className="absolute left-3.5 top-3 text-[10px] font-medium text-white/90">
            처음 한 번 짚어 줘요
          </span>
          <div className="mb-2 ml-auto rounded-xl bg-white px-2.5 py-1.5 text-[10px] font-bold text-[#191F28] shadow">
            중요한 건 여기에
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className={`flex h-8 items-center justify-center rounded-lg ${
                  idx === 2 ? 'bg-white ring-2 ring-white/50 shadow' : 'bg-white/25'
                }`}
              >
                <div
                  className={`h-3.5 w-3.5 rounded ${idx === 2 ? 'bg-[#3182F6]' : 'bg-[#8B95A1]/50'}`}
                />
              </div>
            ))}
          </div>
        </div>
      );

    case 'social-login':
      return (
        <div className="relative flex h-40 flex-col items-center justify-center gap-2 rounded-2xl bg-[#F9FAFB] px-5 pt-4">
          <span className="absolute left-3.5 top-3 text-[10px] font-medium text-[#8B95A1]">
            버튼 한 번으로 가입
          </span>
          <div className="w-full rounded-xl bg-[#191F28] py-2 text-center text-[11px] font-bold text-white">
            간편 로그인
          </div>
          <div className="w-full rounded-xl border border-[#E5E8EB] bg-white py-2 text-center text-[11px] font-semibold text-[#191F28]">
            이메일로 시작
          </div>
        </div>
      );

    case 'terms':
      return (
        <div className="flex h-40 flex-col justify-between rounded-2xl bg-[#F9FAFB] p-3.5">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="flex h-4 w-4 items-center justify-center rounded bg-[#3182F6] text-white">
                <Check className="h-2.5 w-2.5 stroke-[3]" />
              </span>
              <span className="text-[11px] font-bold text-[#191F28]">전체 동의</span>
            </div>
            {[0, 1].map((row) => (
              <div key={row} className="flex items-center gap-2">
                <span className="flex h-4 w-4 items-center justify-center rounded bg-[#3182F6] text-white">
                  <Check className="h-2.5 w-2.5 stroke-[3]" />
                </span>
                <span className="h-2 w-24 rounded-full bg-[#D1D6DB]" />
              </div>
            ))}
          </div>
          <div className="w-full rounded-xl bg-[#3182F6] py-1.5 text-center text-[10px] font-bold text-white">
            동의하고 시작
          </div>
        </div>
      );

    case 'profile':
      return (
        <div className="flex h-40 flex-col items-center justify-center rounded-2xl bg-[#F9FAFB] px-5">
          <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#E8F3FF]">
            <div className="h-5 w-5 rounded-full bg-[#3182F6]" />
            <span className="absolute bottom-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-[#3182F6] text-[10px] font-bold text-white ring-2 ring-white">
              +
            </span>
          </div>
          <div className="mt-4 w-full border-b-2 border-[#3182F6] pb-1 text-center text-[11px] font-bold text-[#191F28]">
            디자인하는우디<span className="text-[#3182F6]">|</span>
          </div>
        </div>
      );

    case 'skeleton':
      return (
        <div className="relative flex h-40 flex-col justify-center gap-2.5 rounded-2xl bg-[#F9FAFB] px-4 pt-4">
          <span className="absolute left-3.5 top-3 text-[10px] font-medium text-[#8B95A1]">
            불러오는 중
          </span>
          {[0, 1].map((row) => (
            <div key={row} className="flex items-center gap-2.5">
              <div className="skeleton-shimmer h-9 w-9 shrink-0 rounded-lg" />
              <div className="flex-1 space-y-1.5">
                <div className="skeleton-shimmer h-2.5 w-4/5 rounded-full" />
                <div className="skeleton-shimmer h-2 w-3/5 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      );

    case 'welcome':
      return (
        <div className="relative flex h-40 flex-col items-center justify-center overflow-hidden rounded-2xl bg-[#F9FAFB] px-5">
          <span className="absolute left-5 top-5 h-2 w-2 rounded-full bg-[#FF5A5F]" />
          <span className="absolute right-6 top-6 h-2 w-2 rounded-sm bg-[#3182F6]" />
          <span className="absolute left-8 bottom-7 h-2 w-2 rounded-sm bg-[#00B87C]" />
          <span className="absolute right-8 bottom-8 h-2 w-2 rounded-full bg-[#FFB400]" />
          <p className="text-base font-extrabold text-[#191F28]">환영해요!</p>
          <div className="mt-4 w-28 rounded-xl bg-[#3182F6] py-1.5 text-center text-[10px] font-bold text-white">
            시작하기
          </div>
        </div>
      );
  }
}

export function OverviewGrid({ patterns, activeId, onSelectPattern }: OverviewGridProps) {
  return (
    <div className="mx-auto max-w-5xl py-2">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center rounded-full bg-[#E8F3FF] px-2.5 py-1 text-[11px] font-bold text-[#3182F6]">
            FTUE 9 Patterns Gallery
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#191F28]">
            첫 화면 & 온보딩 흐름 한눈에 보기
          </h2>
          <p className="mt-1 text-xs text-[#4E5968]">
            카드를 클릭하면 인터랙티브 모바일 데모와 복사 가능한 React · HTML 코드 패널이 열립니다.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {patterns.map((pattern) => {
          const isSelected = pattern.id === activeId;
          return (
            <button
              key={pattern.id}
              type="button"
              onClick={() => onSelectPattern(pattern.id)}
              className={`group flex flex-col rounded-[26px] bg-white p-3.5 text-left transition duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
                isSelected
                  ? 'ring-2 ring-[#3182F6] shadow-md shadow-[#3182F6]/10'
                  : 'ring-1 ring-[#E5E8EB]/80 shadow-sm'
              }`}
            >
              <MiniatureVisual id={pattern.id} />

              <div className="mt-3.5 flex items-end justify-between px-1 pb-1">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-base font-extrabold text-[#3182F6]">
                      {pattern.number}
                    </span>
                    <span className="text-base font-extrabold tracking-tight text-[#191F28]">
                      {pattern.title}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-[#8B95A1]">
                    {pattern.englishTitle}
                  </p>
                </div>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F2F4F6] text-[#4E5968] transition group-hover:bg-[#3182F6] group-hover:text-white">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
