import { useEffect, useRef, useState } from 'react';
import { ArrowDown, CheckCircle2 } from 'lucide-react';
import type { DemoProps } from '../../../data/homepageEffects';

interface SectionItem {
  id: string;
  label: string;
  title: string;
  desc: string;
  bg: string;
  badgeClass: string;
}

const SECTIONS: SectionItem[] = [
  {
    id: 'sec-1',
    label: 'Section 1',
    title: '데이터 기반 첫 화면 설계',
    desc: '사용자가 스크롤을 내리는 시점에 맞춰 핵심 메시지를 하나씩 선명하게 노출합니다.',
    bg: 'bg-[#FFD233]',
    badgeClass: 'bg-[#191F28] text-white',
  },
  {
    id: 'sec-2',
    label: 'Section 2',
    title: '자연스러운 시선 유도',
    desc: 'IntersectionObserver를 활용해 불필요한 스크롤 이벤트 연산 없이 부드럽게 등장합니다.',
    bg: 'bg-[#CFE2FF]',
    badgeClass: 'bg-[#3182F6] text-white',
  },
  {
    id: 'sec-3',
    label: 'Section 3',
    title: '부담 없는 60fps 모션',
    desc: '한 번 화면에 나타난 섹션은 관찰을 해제해 재스크롤 시에도 안정적으로 유지됩니다.',
    bg: 'bg-[#CFF5E7]',
    badgeClass: 'bg-emerald-700 text-white',
  },
  {
    id: 'sec-4',
    label: 'Section 4',
    title: '전환율로 이어지는 몰입감',
    desc: '마지막 CTA 카드까지 이야기가 끊기지 않도록 일관된 모션 곡선을 유지합니다.',
    bg: 'bg-[#E3DCFF]',
    badgeClass: 'bg-violet-700 text-white',
  },
];

function RevealCard({
  item,
  speed,
  replayKey,
  scrollContainerRef,
}: {
  item: SectionItem;
  speed: number;
  replayKey: number;
  scrollContainerRef: DemoProps['scrollContainerRef'];
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    setRevealed(false);
    const el = cardRef.current;
    const root = scrollContainerRef.current;
    if (!el || !root) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.unobserve(el);
        }
      },
      { root, threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [replayKey, scrollContainerRef]);

  const durationMs = Math.round(680 / speed);

  return (
    <div
      ref={cardRef}
      style={{
        transitionDuration: `${durationMs}ms`,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`rounded-2xl border-2 border-[#191F28] p-5 shadow-[0_6px_0_#191F28] transition-all ${item.bg} ${
        revealed ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-[0.97]'
      }`}
    >
      <div className="flex items-center justify-between">
        <span
          className={`rounded-full px-3 py-0.5 text-xs font-bold ${item.badgeClass}`}
        >
          {item.label}
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#191F28]/70">
          <CheckCircle2 className="h-3.5 w-3.5" />
          {revealed ? '노출 완료' : '대기 중'}
        </span>
      </div>
      <h3 className="mt-3.5 text-base font-extrabold text-[#191F28]">
        {item.title}
      </h3>
      <p className="mt-1 text-xs leading-relaxed text-[#191F28]/80">
        {item.desc}
      </p>
    </div>
  );
}

export function ScrollRevealDemo({
  replayKey,
  speed,
  scrollContainerRef,
}: DemoProps) {
  useEffect(() => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [replayKey, scrollContainerRef]);

  const handleAutoScroll = () => {
    const scroller = scrollContainerRef.current;
    if (!scroller) return;
    scroller.scrollTo({ top: scroller.scrollHeight, behavior: 'smooth' });
  };

  return (
    <div className="bg-white p-6">
      <div className="rounded-2xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-6 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F3FF] px-3 py-1 text-xs font-bold text-[#3182F6]">
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          아래로 스크롤하세요
        </span>
        <h2 className="mt-3 text-lg font-extrabold text-[#191F28]">
          IntersectionObserver 기반 섹션 리빌
        </h2>
        <p className="mt-1 text-xs text-[#4E5968]">
          마우스 휠로 내리거나 아래 버튼을 눌러 자동 스크롤을 체험하세요.
        </p>
        <button
          type="button"
          onClick={handleAutoScroll}
          className="mt-4 rounded-full bg-[#191F28] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#3182F6]"
        >
          자동 스크롤 시뮬레이션 ↓
        </button>
      </div>

      <div className="mt-8 space-y-6 pb-8">
        {SECTIONS.map((item) => (
          <RevealCard
            key={`${item.id}-${replayKey}`}
            item={item}
            speed={speed}
            replayKey={replayKey}
            scrollContainerRef={scrollContainerRef}
          />
        ))}
      </div>
    </div>
  );
}
