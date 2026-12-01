import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { DemoProps } from '../../../data/homepageEffects';

const COLLECTION_CARDS = [
  {
    badge: 'SIGNATURE',
    title: '스마트 결제 모듈',
    subtitle: '원클릭 전환율 34% 개선',
    bg: 'bg-[#FFD233]',
    pill: 'bg-[#191F28] text-white',
  },
  {
    badge: 'CLOUD',
    title: '실시간 데이터 허브',
    subtitle: '지연 없는 60fps 대시보드',
    bg: 'bg-[#CFE2FF]',
    pill: 'bg-[#3182F6] text-white',
  },
  {
    badge: 'DESIGN',
    title: '라이트 컴포넌트',
    subtitle: '복사 즉시 적용 가능한 UI',
    bg: 'bg-[#FFD9DF]',
    pill: 'bg-white text-[#191F28]',
  },
];

export function SlideUpDemo({ replayKey, speed }: DemoProps) {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    setEntered(false);
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setEntered(true));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [replayKey]);

  const durationMs = Math.round(680 / speed);

  return (
    <div className="flex min-h-[390px] flex-col justify-center bg-white p-7">
      <div
        style={{
          transitionDuration: `${durationMs}ms`,
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className={`transition-all ${
          entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'
        }`}
      >
        <span className="inline-block rounded-full bg-[#F2F4F6] px-3 py-1 text-[11px] font-bold text-[#4E5968]">
          2026 PRODUCT LINEUP
        </span>
        <h2 className="mt-2.5 text-3xl font-extrabold leading-tight tracking-tight text-[#191F28]">
          New
          <br />
          Collection
        </h2>
        <p className="mt-1.5 text-sm text-[#4E5968]">
          아래에서 위로 부드럽게 떠오르며 첫 화면의 시선을 집중시킵니다.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
        {COLLECTION_CARDS.map((card, index) => (
          <div
            key={card.title}
            style={{
              transitionDuration: `${durationMs}ms`,
              transitionDelay: `${Math.round((110 + index * 95) / speed)}ms`,
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            className={`group rounded-2xl border border-[#191F28]/10 p-4 shadow-[0_6px_0_rgba(25,31,40,0.08)] transition-all ${card.bg} ${
              entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-9'
            }`}
          >
            <div className="flex items-center justify-between">
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wide ${card.pill}`}
              >
                {card.badge}
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#191F28]/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
            <h3 className="mt-6 text-sm font-extrabold text-[#191F28]">
              {card.title}
            </h3>
            <p className="mt-1 text-xs font-medium text-[#191F28]/75">
              {card.subtitle}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
