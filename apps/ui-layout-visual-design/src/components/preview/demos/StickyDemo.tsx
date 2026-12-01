import { useEffect, useState } from 'react';
import { Pin } from 'lucide-react';
import type { DemoProps } from '../../../data/homepageEffects';

const STORY_STEPS = [
  {
    num: '01',
    title: '고정된 내비게이션 & 핵심 요약',
    desc: '스크롤을 내려도 좌측 STICKY 카드가 제자리를 지켜 현재 보고 있는 주제의 맥락을 유지합니다.',
  },
  {
    num: '02',
    title: '시선 분산 없는 2단 집중 구조',
    desc: '핵심 비주얼은 왼쪽에 고정하고, 상세 설명과 스펙 카드만 오른쪽에서 자연스럽게 흘려보냅니다.',
  },
  {
    num: '03',
    title: 'CSS position: sticky 원리',
    desc: '조상 요소에 overflow: hidden 대신 overflow-x: clip을 사용하면 JavaScript 없이도 매끄럽게 동작합니다.',
  },
  {
    num: '04',
    title: '섹션 종료 시 자연스러운 해제',
    desc: '부모 그리드 영역의 끝에 도달하면 고정 카드가 다음 섹션으로 자연스럽게 밀려 올라갑니다.',
  },
];

export function StickyDemo({ replayKey, scrollContainerRef }: DemoProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const scroller = scrollContainerRef.current;
    if (!scroller) return;

    scroller.scrollTo({ top: 0, behavior: 'auto' });
    setActiveIndex(0);

    const onScroll = () => {
      const ratio = scroller.scrollTop / Math.max(scroller.scrollHeight - scroller.clientHeight, 1);
      const next = Math.min(
        STORY_STEPS.length - 1,
        Math.floor(ratio * STORY_STEPS.length),
      );
      setActiveIndex(next);
    };

    scroller.addEventListener('scroll', onScroll, { passive: true });
    return () => scroller.removeEventListener('scroll', onScroll);
  }, [replayKey, scrollContainerRef]);

  return (
    <div className="min-h-[760px] bg-white">
      {/* Sticky Top Menu Bar */}
      <header className="sticky top-0 z-20 flex items-center justify-between bg-[#191F28] px-5 py-3 text-white">
        <span className="text-xs font-extrabold tracking-wider">MENU · 메뉴</span>
        <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold">
          STEP 0{activeIndex + 1} / 04
        </span>
      </header>

      <div className="grid grid-cols-12 gap-5 p-6">
        {/* Left Sticky Column */}
        <div className="col-span-5">
          <div className="sticky top-14 rounded-2xl border-2 border-[#191F28] bg-[#FF4D4D] p-5 text-white shadow-[0_6px_0_#191F28]">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-black/20 px-2.5 py-0.5 text-[10px] font-bold tracking-wider">
                PINNED
              </span>
              <Pin className="h-4 w-4 rotate-45" />
            </div>
            <h3 className="mt-4 text-2xl font-black tracking-tight">STICKY</h3>
            <p className="mt-2 text-xs leading-relaxed text-white/90">
              우측 카드를 아래로 스크롤해도 이 영역은 화면 상단에 고정되어
              집중도를 유지합니다.
            </p>
            <div className="mt-5 rounded-xl bg-white/15 px-3 py-2 text-[11px] font-bold">
              현재 단계: {STORY_STEPS[activeIndex].num}
            </div>
          </div>
        </div>

        {/* Right Scrolling Column */}
        <div className="col-span-7 space-y-4 pb-10">
          {STORY_STEPS.map((step, idx) => (
            <article
              key={step.num}
              className={`rounded-2xl border p-5 transition-colors ${
                activeIndex === idx
                  ? 'border-[#3182F6] bg-[#E8F3FF]/60'
                  : 'border-[#E5E8EB] bg-[#F2F4F6]'
              }`}
            >
              <span className="inline-block rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#3182F6]">
                STEP {step.num}
              </span>
              <h4 className="mt-2.5 text-sm font-extrabold text-[#191F28]">
                {step.title}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4E5968]">
                {step.desc}
              </p>
              <div className="mt-4 space-y-2">
                <div className="h-2 w-full rounded-full bg-black/5" />
                <div className="h-2 w-3/4 rounded-full bg-black/5" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
