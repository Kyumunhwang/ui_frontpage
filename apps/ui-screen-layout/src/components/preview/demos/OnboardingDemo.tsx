import { useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { LandscapeThumb } from './LandscapeThumb';

interface OnboardingStep {
  title: string;
  desc: string;
  badge: string;
}

const STEPS: OnboardingStep[] = [
  {
    badge: 'STEP 1 / 3',
    title: '관심 상품 저장',
    desc: '마음에 드는 QA마켓 굿즈를 찜해두면 재입고와 할인 소식을 바로 알려드려요.',
  },
  {
    badge: 'STEP 2 / 3',
    title: '실시간 배송 현황',
    desc: '오늘 주문한 상품이 언제 출발해 어디까지 왔는지 한눈에 확인할 수 있어요.',
  },
  {
    badge: 'STEP 3 / 3',
    title: '3초 간편 결제',
    desc: '자주 쓰는 결제 수단을 등록해 두고 복잡한 입력 없이 바로 주문해 보세요.',
  },
];

export function OnboardingDemo() {
  const [step, setStep] = useState(0);
  const [completed, setCompleted] = useState(false);

  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  const handleNext = () => {
    if (isLast) {
      setCompleted(true);
    } else {
      setStep((s) => s + 1);
    }
  };

  const handleReset = () => {
    setStep(0);
    setCompleted(false);
  };

  if (completed) {
    return (
      <div className="flex h-72 flex-col items-center justify-center p-6 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E8F3FF] text-[#3182F6]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h4 className="mt-3 text-sm font-extrabold text-[#191F28]">온보딩 완료!</h4>
        <p className="mt-1 text-xs text-[#4E5968]">
          이제 QA마켓의 모든 기능을 바로 이용하실 수 있습니다.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#F2F4F6] px-3.5 py-2 text-xs font-bold text-[#191F28] hover:bg-[#E5E8EB]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          처음부터 다시 보기
        </button>
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="overflow-hidden rounded-2xl border border-[#E5E8EB] bg-white p-4">
        <div className="flex items-center justify-between">
          <span className="rounded-md bg-[#E8F3FF] px-2 py-0.5 text-[10px] font-bold text-[#3182F6]">
            {current.badge}
          </span>
          <button
            type="button"
            onClick={() => setCompleted(true)}
            className="text-[11px] font-semibold text-[#8B95A1] hover:text-[#191F28]"
          >
            건너뛰기
          </button>
        </div>

        <LandscapeThumb className="mt-3 h-28 w-full" />

        <div className="mt-3.5 text-center">
          <h4 className="text-sm font-extrabold text-[#191F28]">{current.title}</h4>
          <p className="mt-1 min-h-[34px] text-[11px] leading-relaxed text-[#4E5968]">
            {current.desc}
          </p>
        </div>

        {/* Page Indicator Dots */}
        <div className="my-3.5 flex items-center justify-center gap-1.5">
          {STEPS.map((s, idx) => (
            <button
              key={s.title}
              type="button"
              aria-label={`${idx + 1}단계로 이동`}
              onClick={() => setStep(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === step ? 'w-5 bg-[#3182F6]' : 'w-2 bg-[#D1D6DB]'
              }`}
            />
          ))}
        </div>

        <div className="flex gap-2">
          {step > 0 && (
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
              className="rounded-xl bg-[#F2F4F6] px-3.5 py-2.5 text-xs font-bold text-[#4E5968]"
            >
              이전
            </button>
          )}
          <button
            type="button"
            onClick={handleNext}
            className="flex-1 rounded-xl bg-[#3182F6] py-2.5 text-xs font-bold text-white transition hover:bg-[#1B64DA]"
          >
            {isLast ? '시작하기' : '다음'}
          </button>
        </div>
      </div>
    </div>
  );
}
