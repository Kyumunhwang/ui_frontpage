import { useEffect, useState } from 'react';
import { TrendingUp, Users, Award } from 'lucide-react';
import type { DemoProps } from '../../../data/homepageEffects';

function useAnimatedNumber(target: number, durationMs: number, replayKey: number) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    setCurrent(0);
    let startTime: number | null = null;
    let rafId = 0;

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const progress = Math.min((now - startTime) / durationMs, 1);
      // easeOutQuart
      const eased = 1 - Math.pow(1 - progress, 4);
      setCurrent(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, durationMs, replayKey]);

  return current;
}

export function CountUpDemo({ replayKey, speed }: DemoProps) {
  const customers = useAnimatedNumber(12480, Math.round(1500 / speed), replayKey);
  const satisfaction = useAnimatedNumber(98, Math.round(1250 / speed), replayKey);
  const retention = useAnimatedNumber(94, Math.round(1350 / speed), replayKey);

  return (
    <div className="flex min-h-[390px] flex-col justify-between bg-white p-7">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-[#3182F6]">PROOF BY NUMBERS</p>
          <h3 className="text-xl font-extrabold text-[#191F28]">
            숫자로 증명하는 서비스 신뢰도
          </h3>
        </div>
        <span className="rounded-full bg-[#191F28] px-3 py-1 font-mono text-xs font-bold text-white">
          123
        </span>
      </div>

      <div className="my-5 grid grid-cols-1 gap-4 sm:grid-cols-12">
        <div className="rounded-3xl border-2 border-[#191F28] bg-[#CFE2FF] p-6 shadow-[0_6px_0_#191F28] sm:col-span-7">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#191F28]/75">누적 고객</span>
            <Users className="h-4 w-4 text-[#191F28]" />
          </div>
          <p className="mt-4 text-4xl font-black tracking-tight text-[#191F28] tabular-nums">
            {customers.toLocaleString('ko-KR')}
            <span className="ml-1 text-xl font-extrabold">명</span>
          </p>
          <p className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-bold text-[#1B64DA]">
            <TrendingUp className="h-3 w-3" /> 전년 대비 +142% 성장
          </p>
        </div>

        <div className="rounded-3xl border-2 border-[#191F28] bg-[#FFD233] p-6 shadow-[0_6px_0_#191F28] sm:col-span-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#191F28]/75">만족도</span>
            <Award className="h-4 w-4 text-[#191F28]" />
          </div>
          <p className="mt-4 text-4xl font-black tracking-tight text-[#191F28] tabular-nums">
            {satisfaction}
            <span className="ml-0.5 text-2xl font-extrabold">%</span>
          </p>
          <p className="mt-2 text-[11px] font-bold text-[#191F28]/75">
            재사용 의향 {retention}%
          </p>
        </div>
      </div>

      <p className="rounded-xl bg-[#F2F4F6] px-4 py-2.5 text-center text-xs text-[#4E5968]">
        <code className="font-mono text-[#3182F6]">tabular-nums</code> 속성을
        적용해 카운트업 도중 자릿수 폭이 흔들리지 않습니다.
      </p>
    </div>
  );
}
