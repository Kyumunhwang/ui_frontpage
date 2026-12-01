import { useEffect, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';

export function SplashDemo() {
  const [phase, setPhase] = useState<'splash' | 'ready'>('splash');
  const [durationMs, setDurationMs] = useState<number>(1500);

  useEffect(() => {
    if (phase === 'ready') return;
    const timer = window.setTimeout(() => {
      setPhase('ready');
    }, durationMs);
    return () => window.clearTimeout(timer);
  }, [phase, durationMs]);

  return (
    <div className="space-y-3 p-4">
      <div className="flex items-center justify-between">
        <div className="inline-flex rounded-xl bg-[#E5E8EB]/60 p-0.5">
          {[1000, 1500, 2400].map((ms) => (
            <button
              key={ms}
              type="button"
              onClick={() => {
                setDurationMs(ms);
                setPhase('splash');
              }}
              className={`rounded-lg px-2 py-1 text-[11px] font-bold transition ${
                durationMs === ms ? 'bg-white text-[#3182F6] shadow-xs' : 'text-[#4E5968]'
              }`}
            >
              {(ms / 1000).toFixed(1)}초
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setPhase('splash')}
          className="inline-flex items-center gap-1 rounded-lg bg-[#E8F3FF] px-2.5 py-1 text-[11px] font-bold text-[#3182F6]"
        >
          <RotateCcw className="h-3 w-3" />
          다시 재생
        </button>
      </div>

      <div className="relative h-64 overflow-hidden rounded-2xl border border-[#E5E8EB] bg-white">
        {/* Main Home Content after Splash */}
        <div className="flex h-full flex-col items-center justify-center p-5 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8F3FF] text-[#3182F6]">
            <Sparkles className="h-5 w-5" />
          </div>
          <h4 className="mt-3 text-sm font-extrabold text-[#191F28]">QA마켓 홈 화면 진입 완료</h4>
          <p className="mt-1 text-xs text-[#4E5968]">
            초기 세션과 상품 목록 로딩이 끝나 본 화면으로 전환되었습니다.
          </p>
          <button
            type="button"
            onClick={() => setPhase('splash')}
            className="mt-4 rounded-xl bg-[#3182F6] px-4 py-2 text-xs font-bold text-white"
          >
            스플래시 다시 보기
          </button>
        </div>

        {/* Brand Splash Overlay */}
        <div
          className={`absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#1A64F2] text-white transition-all duration-500 ${
            phase === 'ready' ? 'pointer-events-none scale-105 opacity-0' : 'opacity-100'
          }`}
        >
          <span className="text-2xl font-black tracking-tight">QA마켓</span>
          <span className="mt-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium text-white/90">
            앱 데이터 불러오는 중...
          </span>
        </div>
      </div>
    </div>
  );
}
