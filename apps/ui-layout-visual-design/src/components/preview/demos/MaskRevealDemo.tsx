import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import type { DemoProps } from '../../../data/homepageEffects';

const HERO_LINES = [
  { text: 'Make Every', accent: false },
  { text: 'Pixel Count.', accent: true },
  { text: '디테일이 브랜드를 결정합니다', accent: false },
];

export function MaskRevealDemo({ replayKey, speed }: DemoProps) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    setRevealed(false);
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setRevealed(true));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [replayKey]);

  const durationMs = Math.round(760 / speed);

  return (
    <div className="flex min-h-[390px] flex-col justify-between bg-white p-7">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#191F28] px-3 py-1 text-xs font-bold text-white">
          <Sparkles className="h-3.5 w-3.5 text-[#FFD233]" />
          EDITORIAL MASK REVEAL
        </span>
        <span className="font-mono text-[11px] text-[#8B95A1]">
          overflow-hidden + translateY
        </span>
      </div>

      <div className="my-auto py-4">
        <div className="space-y-1.5">
          {HERO_LINES.map((line, index) => (
            <div
              key={line.text}
              className="overflow-hidden border-b border-dashed border-[#E5E8EB] pb-1"
            >
              <p
                style={{
                  transitionDuration: `${durationMs}ms`,
                  transitionDelay: `${Math.round((index * 115) / speed)}ms`,
                  transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className={`text-2xl font-black tracking-tight transition-transform sm:text-3xl ${
                  line.accent ? 'text-[#3182F6]' : 'text-[#191F28]'
                } ${revealed ? 'translate-y-0' : 'translate-y-[120%]'}`}
              >
                {line.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl">
          <div
            style={{
              transitionDuration: `${Math.round(820 / speed)}ms`,
              transitionDelay: `${Math.round(340 / speed)}ms`,
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            className={`flex items-center justify-between rounded-2xl bg-[#F2F4F6] px-5 py-4 transition-all ${
              revealed
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-full'
            }`}
          >
            <div>
              <p className="text-xs font-bold text-[#191F28]">
                커튼이 열리듯 절도 있는 등장
              </p>
              <p className="text-[11px] text-[#4E5968]">
                래퍼의 경계선을 따라 텍스트가 깔끔하게 잘려 나옵니다.
              </p>
            </div>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#3182F6] shadow-sm">
              12 · 고급감
            </span>
          </div>
        </div>
      </div>

      <p className="text-center text-xs text-[#8B95A1]">
        점선 가이드라인이 각 줄의 <code className="font-mono text-[#4E5968]">overflow: hidden</code> 마스크 경계입니다.
      </p>
    </div>
  );
}
