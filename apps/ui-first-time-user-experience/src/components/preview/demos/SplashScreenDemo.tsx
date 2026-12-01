import { useEffect, useState } from 'react';
import { RotateCcw, Sparkles, CheckCircle2 } from 'lucide-react';

interface SplashScreenDemoProps {
  onNextPattern?: () => void;
}

export function SplashScreenDemo({ onNextPattern }: SplashScreenDemoProps) {
  const [phase, setPhase] = useState<'loading' | 'ready'>('loading');
  const [progress, setProgress] = useState(0);
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    setPhase('loading');
    setProgress(12);

    const step1 = window.setTimeout(() => setProgress(58), 420);
    const step2 = window.setTimeout(() => setProgress(92), 950);
    const complete = window.setTimeout(() => {
      setProgress(100);
      setPhase('ready');
    }, 1550);

    return () => {
      window.clearTimeout(step1);
      window.clearTimeout(step2);
      window.clearTimeout(complete);
    };
  }, [runId]);

  if (phase === 'ready') {
    return (
      <div className="flex h-full flex-col justify-between bg-white p-6 animate-popIn">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-[#E8F3FF] px-2.5 py-1 text-[11px] font-bold text-[#3182F6]">
            초기화 완료 (1.5s)
          </span>
          <button
            type="button"
            onClick={() => setRunId((r) => r + 1)}
            className="inline-flex items-center gap-1 rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-semibold text-[#4E5968] transition hover:bg-[#E5E8EB]"
          >
            <RotateCcw className="h-3 w-3" />
            스플래시 다시 보기
          </button>
        </div>

        <div className="my-auto text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8F3FF] text-[#3182F6]">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h3 className="mt-4 text-lg font-bold text-[#191F28]">첫 화면 진입 준비 끝</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[#4E5968]">
            세션 토큰 검증과 원격 설정 로드가 끝나
            <br />
            자연스럽게 온보딩 화면으로 전환됩니다.
          </p>
        </div>

        <div className="space-y-2">
          {onNextPattern && (
            <button
              type="button"
              onClick={onNextPattern}
              className="w-full rounded-2xl bg-[#3182F6] py-3 text-sm font-bold text-white transition hover:bg-[#1B64DA]"
            >
              다음 단계(02 온보딩)로 이어서 보기
            </button>
          )}
          <button
            type="button"
            onClick={() => setRunId((r) => r + 1)}
            className="w-full rounded-2xl bg-[#F2F4F6] py-2.5 text-xs font-semibold text-[#4E5968] transition hover:bg-[#E5E8EB]"
          >
            애니메이션 다시 재생
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full flex-col items-center justify-between bg-[#F9FAFB] p-6">
      <div className="flex w-full items-center justify-between">
        <span className="text-xs font-medium text-[#8B95A1]">앱을 여는 순간</span>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#3182F6]">
          <Sparkles className="h-3 w-3" />
          초기화 중
        </span>
      </div>

      <div className="flex flex-col items-center">
        <div className="relative flex items-center justify-center">
          <span className="absolute h-24 w-24 rounded-[28px] bg-[#3182F6]/20 animate-pulseRing" />
          <div className="relative flex h-20 w-20 items-center justify-center rounded-[24px] bg-[#3182F6] shadow-lg shadow-[#3182F6]/30 animate-popIn">
            <div className="h-8 w-8 rounded-full border-[5px] border-white" />
          </div>
        </div>
        <p className="mt-6 text-sm font-bold tracking-tight text-[#191F28]">FirstFlow</p>
        <p className="mt-1 text-xs text-[#8B95A1]">안전한 환경을 준비하고 있어요</p>
      </div>

      <div className="w-full space-y-2 pb-2">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E5E8EB]">
          <div
            className="h-full rounded-full bg-[#3182F6] transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-center text-[11px] font-medium text-[#8B95A1]">
          백그라운드 설정 확인 ({progress}%)
        </p>
      </div>
    </div>
  );
}
