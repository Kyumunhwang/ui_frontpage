import { useState } from 'react';
import { Home, Search, Sparkles, User, RotateCcw } from 'lucide-react';

interface CoachMarkDemoProps {
  onNextPattern?: () => void;
}

const COACH_STEPS = [
  {
    target: 'tab-2' as const,
    title: '중요한 건 여기에',
    description: '자주 쓰는 핵심 기능을 아래 세 번째 탭에 모아뒀어요.',
  },
  {
    target: 'search' as const,
    title: '궁금한 건 바로 검색해요',
    description: '상단 검색 버튼으로 원하는 메뉴와 혜택을 즉시 찾을 수 있어요.',
  },
  {
    target: 'card' as const,
    title: '오늘의 추천 카드',
    description: '내 활동에 맞춰 매일 새로운 요약 카드가 업데이트됩니다.',
  },
];

export function CoachMarkDemo({ onNextPattern }: CoachMarkDemoProps) {
  const [step, setStep] = useState(0);
  const isActive = step < COACH_STEPS.length;
  const current = COACH_STEPS[step];

  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden bg-white p-5">
      {/* Top App Bar */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-[#8B95A1]">처음 한 번 짚어 줘요</span>
        <button
          type="button"
          onClick={() => isActive && current.target === 'search' && setStep((s) => s + 1)}
          className={`relative flex h-8 w-8 items-center justify-center rounded-full transition ${
            isActive && current.target === 'search'
              ? 'z-30 bg-white text-[#3182F6] ring-4 ring-white/40 shadow-lg'
              : 'bg-[#F2F4F6] text-[#4E5968]'
          }`}
          aria-label="검색"
        >
          <Search className="h-4 w-4" />
        </button>
      </div>

      {/* App Body */}
      <div className="my-3 flex-1 space-y-2.5">
        <div
          className={`relative rounded-2xl p-4 transition ${
            isActive && current.target === 'card'
              ? 'z-30 bg-white ring-4 ring-white/40 shadow-xl'
              : 'bg-[#F2F4F6]'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#191F28]">이번 주 요약</span>
            <span className="rounded-full bg-[#E8F3FF] px-2 py-0.5 text-[10px] font-bold text-[#3182F6]">
              NEW
            </span>
          </div>
          <p className="mt-1.5 text-xs text-[#4E5968]">첫 설정을 마치면 맞춤 리포트가 열려요.</p>
        </div>

        <div className="h-16 rounded-2xl bg-[#F9FAFB] p-3">
          <div className="h-2.5 w-24 rounded-full bg-[#E5E8EB]" />
          <div className="mt-2 h-2.5 w-40 rounded-full bg-[#EEF1F4]" />
        </div>

        {!isActive && (
          <div className="rounded-2xl border border-[#E8F3FF] bg-[#F5F9FF] p-3.5 text-center animate-popIn">
            <p className="text-xs font-bold text-[#191F28]">코치마크 투어를 완료했어요!</p>
            <div className="mt-2.5 flex justify-center gap-2">
              <button
                type="button"
                onClick={() => setStep(0)}
                className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-1.5 text-[11px] font-semibold text-[#4E5968] ring-1 ring-[#E5E8EB]"
              >
                <RotateCcw className="h-3 w-3" />
                다시 보기
              </button>
              {onNextPattern && (
                <button
                  type="button"
                  onClick={onNextPattern}
                  className="rounded-xl bg-[#3182F6] px-3 py-1.5 text-[11px] font-bold text-white"
                >
                  다음 패턴
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Tab Bar */}
      <div className="grid grid-cols-4 gap-2.5 rounded-2xl bg-[#F2F4F6] p-2">
        {[
          { icon: Home, label: '홈' },
          { icon: Search, label: '탐색' },
          { icon: Sparkles, label: '핵심' },
          { icon: User, label: '마이' },
        ].map((tab, idx) => {
          const Icon = tab.icon;
          const isTarget = isActive && current.target === 'tab-2' && idx === 2;
          return (
            <button
              key={tab.label}
              type="button"
              onClick={() => isTarget && setStep((s) => s + 1)}
              className={`relative flex h-11 flex-col items-center justify-center rounded-xl transition ${
                isTarget
                  ? 'z-30 bg-white text-[#3182F6] ring-4 ring-white/40 shadow-xl'
                  : 'bg-[#E5E8EB]/60 text-[#8B95A1]'
              }`}
            >
              <Icon className={`h-4 w-4 ${idx === 2 ? 'text-[#3182F6]' : ''}`} />
            </button>
          );
        })}
      </div>

      {/* Dimmed Spotlight Overlay + Floating Tooltip */}
      {isActive && (
        <div className="absolute inset-0 z-20 bg-[#191F28]/55 backdrop-blur-[1px] transition-opacity">
          <div
            key={step}
            className={`absolute left-5 right-5 rounded-2xl bg-white p-4 shadow-2xl animate-popIn ${
              current.target === 'tab-2'
                ? 'bottom-20'
                : current.target === 'search'
                  ? 'top-16'
                  : 'bottom-24'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="rounded-md bg-[#E8F3FF] px-2 py-0.5 text-[10px] font-bold text-[#3182F6]">
                {step + 1} / {COACH_STEPS.length}
              </span>
              <button
                type="button"
                onClick={() => setStep(COACH_STEPS.length)}
                className="text-[11px] font-semibold text-[#8B95A1] hover:text-[#4E5968]"
              >
                건너뛰기
              </button>
            </div>
            <h4 className="mt-2 text-sm font-bold text-[#191F28]">{current.title}</h4>
            <p className="mt-1 text-xs leading-relaxed text-[#4E5968]">{current.description}</p>
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={() => setStep((s) => s + 1)}
                className="rounded-xl bg-[#3182F6] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#1B64DA]"
              >
                {step === COACH_STEPS.length - 1 ? '확인했어요' : '다음'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
