import { useState } from 'react';
import { MousePointerClick, ArrowUpRight } from 'lucide-react';
import type { DemoProps } from '../../../data/homepageEffects';

const LIFT_CARDS = [
  {
    id: 'starter',
    title: '스타터',
    price: '무료',
    desc: '개인 프로젝트 & 프로토타입에 적합',
    bg: 'bg-[#CFE2FF]',
  },
  {
    id: 'growth',
    title: '그로스',
    price: '₩29,000',
    desc: '성장하는 제품 팀의 인기 선택',
    bg: 'bg-[#FFD233]',
  },
  {
    id: 'enterprise',
    title: '엔터프라이즈',
    price: '맞춤 견적',
    desc: '전담 보안과 SLA 보장 제공',
    bg: 'bg-[#FFD9DF]',
  },
];

export function HoverLiftDemo({ speed }: DemoProps) {
  const [selectedId, setSelectedId] = useState<string>('growth');
  const durationMs = Math.round(280 / speed);

  return (
    <div className="flex min-h-[390px] flex-col justify-between bg-white p-7">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-extrabold text-[#191F28]">
            카드에 마우스를 올려보세요
          </h3>
          <p className="text-xs text-[#4E5968]">
            부드러운 상승과 그림자 확장으로 클릭 가능성을 직관적으로 암시합니다.
          </p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#F2F4F6] px-3 py-1 text-xs font-semibold text-[#4E5968]">
          <MousePointerClick className="h-3.5 w-3.5 text-[#3182F6]" />
          Hover &amp; Click
        </span>
      </div>

      <div className="my-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {LIFT_CARDS.map((card) => {
          const isSelected = selectedId === card.id;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => setSelectedId(card.id)}
              style={{
                transitionDuration: `${durationMs}ms`,
                transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className={`group relative rounded-2xl border-2 p-4 text-left transition-all hover:-translate-y-3 hover:shadow-[0_22px_36px_-14px_rgba(25,31,40,0.28)] active:translate-y-0 active:scale-[0.98] ${
                card.bg
              } ${
                isSelected
                  ? 'border-[#191F28] ring-2 ring-[#3182F6]/30'
                  : 'border-[#191F28]/20'
              }`}
            >
              <div className="flex h-16 items-start justify-between rounded-xl border border-[#191F28]/15 bg-white/90 p-3 transition-transform duration-300 group-hover:scale-[1.03]">
                <span className="text-[11px] font-bold text-[#3182F6]">
                  {isSelected ? '선택됨' : '살펴보기'}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#191F28] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>

              <p className="mt-4 text-xs font-bold text-[#191F28]/70">
                {card.title}
              </p>
              <p className="mt-0.5 text-lg font-black text-[#191F28]">
                {card.price}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-[#191F28]/75">
                {card.desc}
              </p>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl bg-[#F2F4F6] px-4 py-2.5 text-center text-xs text-[#4E5968]">
        선택된 플랜:{' '}
        <strong className="text-[#191F28]">
          {LIFT_CARDS.find((c) => c.id === selectedId)?.title}
        </strong>{' '}
        (클릭 시 <code className="font-mono text-[#3182F6]">active:scale-98</code>{' '}
        눌림 피드백 적용)
      </div>
    </div>
  );
}
