import { useEffect, useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import type { DemoProps } from '../../../data/homepageEffects';

export function FadeInDemo({ replayKey, speed }: DemoProps) {
  const [visible, setVisible] = useState(false);
  const [useBlur, setUseBlur] = useState(true);

  useEffect(() => {
    setVisible(false);
    let innerFrame = 0;
    const outerFrame = requestAnimationFrame(() => {
      innerFrame = requestAnimationFrame(() => {
        setVisible(true);
      });
    });
    return () => {
      cancelAnimationFrame(outerFrame);
      cancelAnimationFrame(innerFrame);
    };
  }, [replayKey]);

  const durationMs = Math.round(700 / speed);

  return (
    <div className="flex min-h-[390px] flex-col justify-between bg-gradient-to-b from-white via-[#F9FBFF] to-[#F2F4F6] p-7">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F3FF] px-3 py-1 text-xs font-semibold text-[#3182F6]">
          <Sparkles className="h-3.5 w-3.5" />
          01 · 은은한 진입 모션
        </span>
        <button
          type="button"
          onClick={() => setUseBlur((prev) => !prev)}
          className="rounded-full border border-[#E5E8EB] bg-white px-3 py-1 text-xs font-medium text-[#4E5968] transition-colors hover:border-[#3182F6] hover:text-[#3182F6]"
        >
          블러 전환: {useBlur ? 'ON' : 'OFF'}
        </button>
      </div>

      <div
        style={{
          transitionDuration: `${durationMs}ms`,
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className={`my-auto rounded-3xl border border-[#E5E8EB] bg-white p-8 shadow-[0_12px_32px_-16px_rgba(25,31,40,0.14)] transition-all ${
          visible
            ? 'opacity-100 scale-100 blur-0'
            : `opacity-0 scale-[0.97] ${useBlur ? 'blur-[4px]' : 'blur-0'}`
        }`}
      >
        <p className="text-xs font-bold uppercase tracking-wider text-[#3182F6]">
          Minimal Product Launch
        </p>
        <h2 className="mt-2 text-4xl font-extrabold tracking-tight text-[#191F28]">
          Hello.
        </h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-[#4E5968]">
          과한 움직임 대신 투명도와 3%의 미세 스케일만으로 브랜드의 신뢰감과
          정돈된 첫인상을 전달합니다.
        </p>

        <div className="mt-5 space-y-2">
          <div className="h-2.5 w-4/5 rounded-full bg-[#F2F4F6]" />
          <div className="h-2.5 w-3/5 rounded-full bg-[#F2F4F6]" />
        </div>

        <div className="mt-7 flex items-center gap-3">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full bg-[#3182F6] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_20px_-6px_rgba(49,130,246,0.55)] transition-colors hover:bg-[#1B64DA]"
          >
            시작하기
            <ArrowRight className="h-4 w-4" />
          </button>
          <span className="text-xs font-medium text-[#8B95A1]">
            {durationMs}ms 전환
          </span>
        </div>
      </div>

      <p className="text-center text-xs text-[#8B95A1]">
        상단의 &lsquo;다시 재생&rsquo; 버튼을 눌러 진입 모션을 반복 확인할 수 있습니다.
      </p>
    </div>
  );
}
