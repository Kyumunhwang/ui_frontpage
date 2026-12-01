import { useEffect, useState } from 'react';
import type { DemoProps } from '../../../data/homepageEffects';

const STAGGER_ITEMS = [
  { title: '모션 토큰', metric: '60fps', bg: 'bg-[#FFD233]' },
  { title: '경량 번들', metric: '0KB 의존성', bg: 'bg-[#CFE2FF]' },
  { title: '접근성 준수', metric: 'A11y Ready', bg: 'bg-[#FFD9DF]' },
  { title: '반응형 그리드', metric: 'Mobile First', bg: 'bg-[#CFF5E7]' },
  { title: '다크 스니펫', metric: '복사 지원', bg: 'bg-[#E3DCFF]' },
  { title: '실무 UX 팁', metric: '12 패턴', bg: 'bg-[#FFF0CC]' },
];

export function StaggerDemo({ replayKey, speed }: DemoProps) {
  const [active, setActive] = useState(false);
  const [stepDelay, setStepDelay] = useState<number>(80);

  useEffect(() => {
    setActive(false);
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setActive(true));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [replayKey, stepDelay]);

  const durationMs = Math.round(520 / speed);

  return (
    <div className="flex min-h-[390px] flex-col justify-between bg-white p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-extrabold text-[#191F28]">
            순차 등장 Bento 그리드
          </h3>
          <p className="text-xs text-[#4E5968]">
            카드마다 일정한 시간차를 두어 경쾌한 리듬감을 만듭니다.
          </p>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-[#F2F4F6] p-1">
          {[50, 80, 130].map((ms) => (
            <button
              key={ms}
              type="button"
              onClick={() => setStepDelay(ms)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                stepDelay === ms
                  ? 'bg-white text-[#3182F6] shadow-sm'
                  : 'text-[#4E5968] hover:text-[#191F28]'
              }`}
            >
              +{ms}ms
            </button>
          ))}
        </div>
      </div>

      <div className="my-5 grid grid-cols-2 gap-3.5 sm:grid-cols-3">
        {STAGGER_ITEMS.map((item, idx) => (
          <div
            key={item.title}
            style={{
              transitionDuration: `${durationMs}ms`,
              transitionDelay: `${Math.round((idx * stepDelay) / speed)}ms`,
              transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className={`rounded-2xl border border-[#191F28]/10 p-4 shadow-[0_5px_0_rgba(25,31,40,0.08)] transition-all ${item.bg} ${
              active
                ? 'opacity-100 translate-y-0 scale-100'
                : 'opacity-0 translate-y-5 scale-95'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="h-2 w-7 rounded-full bg-[#191F28]" />
              <span className="text-[10px] font-bold text-[#191F28]/60">
                0{idx + 1}
              </span>
            </div>
            <p className="mt-5 text-sm font-extrabold text-[#191F28]">
              {item.title}
            </p>
            <p className="mt-0.5 text-xs font-semibold text-[#191F28]/70">
              {item.metric}
            </p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between rounded-xl bg-[#F2F4F6] px-4 py-2.5 text-xs text-[#4E5968]">
        <span>현재 인터벌: 카드당 {Math.round(stepDelay / speed)}ms</span>
        <span className="font-semibold text-[#3182F6]">
          총 완료: {Math.round((stepDelay * 5 + 520) / speed)}ms
        </span>
      </div>
    </div>
  );
}
