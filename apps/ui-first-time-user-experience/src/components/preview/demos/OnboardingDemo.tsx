import { useState } from 'react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';

interface OnboardingDemoProps {
  onNextPattern?: () => void;
}

const SLIDES = [
  {
    id: 'start',
    tag: 'STEP 01',
    title: '바로 시작해요',
    subtitle: '복잡한 가입 절차 없이\n30초 만에 첫 화면을 만나보세요.',
    bg: 'bg-[#FFF3D6]',
    orbBg: 'bg-[#FF9F0A]',
    badgeText: 'text-[#B26B00]',
  },
  {
    id: 'curated',
    tag: 'STEP 02',
    title: '딱 맞게 골라드려요',
    subtitle: '내가 자주 쓰는 기능만 모아\n홈 화면을 깔끔하게 정리해 줘요.',
    bg: 'bg-[#E8F3FF]',
    orbBg: 'bg-[#3182F6]',
    badgeText: 'text-[#1B64DA]',
  },
  {
    id: 'safe',
    tag: 'STEP 03',
    title: '중요한 순간만 알려요',
    subtitle: '불필요한 광고 알림 대신\n꼭 필요한 변화만 짚어 드립니다.',
    bg: 'bg-[#E6F9F0]',
    orbBg: 'bg-[#00B87C]',
    badgeText: 'text-[#007A52]',
  },
];

export function OnboardingDemo({ onNextPattern }: OnboardingDemoProps) {
  const [index, setIndex] = useState(0);
  const [completed, setCompleted] = useState(false);

  const slide = SLIDES[index];
  const isLast = index === SLIDES.length - 1;

  if (completed) {
    return (
      <div className="flex h-full flex-col items-center justify-center bg-white p-6 text-center animate-popIn">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E8F3FF] text-[#3182F6]">
          <Check className="h-7 w-7" />
        </div>
        <h3 className="mt-4 text-lg font-bold text-[#191F28]">온보딩을 모두 봤어요!</h3>
        <p className="mt-1.5 text-xs text-[#4E5968]">
          핵심 가치를 확인했으니 이제 권한 요청 단계로 이어집니다.
        </p>
        <div className="mt-6 w-full space-y-2">
          {onNextPattern && (
            <button
              type="button"
              onClick={onNextPattern}
              className="w-full rounded-2xl bg-[#3182F6] py-3 text-sm font-bold text-white transition hover:bg-[#1B64DA]"
            >
              다음 단계(03 권한 요청) 보기
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setCompleted(false);
              setIndex(0);
            }}
            className="w-full rounded-2xl bg-[#F2F4F6] py-2.5 text-xs font-semibold text-[#4E5968] hover:bg-[#E5E8EB]"
          >
            슬라이드 처음부터 다시 보기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between bg-white p-5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-[#8B95A1]">앱 소개</span>
        <button
          type="button"
          onClick={() => setCompleted(true)}
          className="rounded-lg px-2 py-1 text-xs font-semibold text-[#8B95A1] transition hover:bg-[#F2F4F6] hover:text-[#4E5968]"
        >
          건너뛰기
        </button>
      </div>

      <div className="relative my-3 flex-1">
        <div
          key={slide.id}
          className={`flex h-full flex-col items-center justify-center rounded-3xl px-5 py-6 text-center transition-colors duration-300 animate-popIn ${slide.bg}`}
        >
          <div className={`h-14 w-14 rounded-full shadow-md ${slide.orbBg}`} />
          <span className={`mt-4 text-[11px] font-bold tracking-wider ${slide.badgeText}`}>
            {slide.tag}
          </span>
          <h3 className="mt-1.5 text-xl font-extrabold tracking-tight text-[#191F28]">
            {slide.title}
          </h3>
          <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-[#4E5968]">
            {slide.subtitle}
          </p>
        </div>

        <button
          type="button"
          aria-label="이전 슬라이드"
          disabled={index === 0}
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/85 p-1.5 text-[#4E5968] shadow-sm backdrop-blur transition hover:bg-white disabled:opacity-30"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label="다음 슬라이드"
          onClick={() => (isLast ? setCompleted(true) : setIndex((i) => i + 1))}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/85 p-1.5 text-[#4E5968] shadow-sm backdrop-blur transition hover:bg-white"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-3.5 pt-1">
        <div className="flex items-center justify-center gap-1.5">
          {SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              aria-label={`${idx + 1}번 슬라이드로 이동`}
              onClick={() => setIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === index ? 'w-6 bg-[#3182F6]' : 'w-2 bg-[#D1D6DB] hover:bg-[#B0B8C1]'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => (isLast ? setCompleted(true) : setIndex((i) => i + 1))}
          className="w-full rounded-2xl bg-[#3182F6] py-3.5 text-sm font-bold text-white shadow-sm shadow-[#3182F6]/20 transition hover:bg-[#1B64DA] active:scale-[0.99]"
        >
          {isLast ? '바로 시작해요' : '다음'}
        </button>
      </div>
    </div>
  );
}
