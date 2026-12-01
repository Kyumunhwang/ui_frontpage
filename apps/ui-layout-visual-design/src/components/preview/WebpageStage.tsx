import { useRef, useState } from 'react';
import {
  RotateCcw,
  Gauge,
  Lightbulb,
  Wrench,
  Zap,
  Globe,
} from 'lucide-react';
import {
  TRIGGER_BADGE_STYLES,
  type HomepageEffect,
} from '../../data/homepageEffects';
import { FadeInDemo } from './demos/FadeInDemo';
import { SlideUpDemo } from './demos/SlideUpDemo';
import { StaggerDemo } from './demos/StaggerDemo';
import { ParallaxDemo } from './demos/ParallaxDemo';
import { ScrollRevealDemo } from './demos/ScrollRevealDemo';
import { StickyDemo } from './demos/StickyDemo';
import { HoverLiftDemo } from './demos/HoverLiftDemo';
import { MagneticButtonDemo } from './demos/MagneticButtonDemo';
import { MarqueeDemo } from './demos/MarqueeDemo';
import { CountUpDemo } from './demos/CountUpDemo';
import { TypewriterDemo } from './demos/TypewriterDemo';
import { MaskRevealDemo } from './demos/MaskRevealDemo';

interface WebpageStageProps {
  effect: HomepageEffect;
}

const SPEED_OPTIONS = [0.5, 1, 1.5, 2];

export function WebpageStage({ effect }: WebpageStageProps) {
  const [replayKey, setReplayKey] = useState(0);
  const [speed, setSpeed] = useState(1);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const badge = TRIGGER_BADGE_STYLES[effect.triggerType];

  const renderDemo = () => {
    const props = { replayKey, speed, scrollContainerRef };
    switch (effect.slug) {
      case 'fade-in':
        return <FadeInDemo {...props} />;
      case 'slide-up':
        return <SlideUpDemo {...props} />;
      case 'stagger':
        return <StaggerDemo {...props} />;
      case 'parallax':
        return <ParallaxDemo {...props} />;
      case 'scroll-reveal':
        return <ScrollRevealDemo {...props} />;
      case 'sticky':
        return <StickyDemo {...props} />;
      case 'hover-lift':
        return <HoverLiftDemo {...props} />;
      case 'magnetic-button':
        return <MagneticButtonDemo {...props} />;
      case 'marquee':
        return <MarqueeDemo {...props} />;
      case 'count-up':
        return <CountUpDemo {...props} />;
      case 'typewriter':
        return <TypewriterDemo {...props} />;
      case 'mask-reveal':
        return <MaskRevealDemo {...props} />;
    }
  };

  return (
    <section className="bg-dot-canvas custom-scrollbar flex h-full flex-1 flex-col overflow-y-auto px-5 py-5 lg:px-7">
      {/* Effect Title & Controls Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-[#191F28] px-2.5 py-1 font-mono text-xs font-bold text-white">
              {effect.id}
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#191F28]">
              {effect.title}
            </h2>
            <span className="text-sm font-semibold text-[#8B95A1]">
              {effect.englishTitle} · {effect.keyword}
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${badge.bg} ${badge.text}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${badge.dot}`} />
              {effect.triggerType} 트리거
            </span>
          </div>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4E5968]">
            {effect.summary}
          </p>
        </div>

        {/* Replay & Speed Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-full border border-[#E5E8EB] bg-white px-2 py-1 shadow-sm">
            <Gauge className="ml-1.5 h-3.5 w-3.5 text-[#8B95A1]" />
            {SPEED_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setSpeed(opt);
                  setReplayKey((k) => k + 1);
                }}
                className={`rounded-full px-2.5 py-1 text-xs font-bold transition-colors ${
                  speed === opt
                    ? 'bg-[#3182F6] text-white'
                    : 'text-[#4E5968] hover:bg-[#F2F4F6]'
                }`}
              >
                {opt}x
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setReplayKey((k) => k + 1)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#191F28] px-4 py-2 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#3182F6] active:scale-95"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            다시 재생
          </button>
        </div>
      </div>

      {/* Mini Web Browser Mockup Container */}
      <div className="mt-5 overflow-hidden rounded-3xl border-2 border-[#191F28] bg-white shadow-[0_14px_36px_-18px_rgba(25,31,40,0.28)]">
        {/* Browser Chrome Bar */}
        <div className="flex items-center justify-between border-b border-[#E5E8EB] bg-[#F8FAFC] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#FF5F56]" />
            <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
            <span className="h-3 w-3 rounded-full bg-[#27C93F]" />
          </div>

          <div className="mx-3 flex max-w-sm flex-1 items-center justify-center gap-1.5 rounded-full border border-[#E5E8EB] bg-white px-3 py-1 text-[11px] font-medium text-[#4E5968]">
            <Globe className="h-3 w-3 text-[#3182F6]" />
            <span className="truncate font-mono">
              https://motion.kr/effects/{effect.id}-{effect.slug}
            </span>
          </div>

          <span className="hidden rounded-md bg-[#E8F3FF] px-2 py-0.5 font-mono text-[10px] font-bold text-[#3182F6] sm:inline-block">
            {speed}x 속도
          </span>
        </div>

        {/* Independent Scrollable Viewport */}
        <div
          ref={scrollContainerRef}
          className="custom-scrollbar h-[410px] overflow-y-auto overflow-x-clip bg-white"
        >
          {renderDemo()}
        </div>
      </div>

      {/* UX Guide & Performance Cards */}
      <div className="mt-5 grid grid-cols-1 gap-3.5 xl:grid-cols-3">
        <div className="rounded-2xl border border-[#E5E8EB] bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-extrabold text-[#191F28]">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#E8F3FF] text-[#3182F6]">
              <Lightbulb className="h-3.5 w-3.5" />
            </span>
            적용 추천 상황
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#4E5968]">
            {effect.uxGuide.whenToUse}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E5E8EB] bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-extrabold text-[#191F28]">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
              <Wrench className="h-3.5 w-3.5" />
            </span>
            실무 디테일 팁
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#4E5968]">
            {effect.uxGuide.bestPractice}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E5E8EB] bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-extrabold text-[#191F28]">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <Zap className="h-3.5 w-3.5" />
            </span>
            60fps 성능 &amp; 권장 타이밍
          </div>
          <p className="mt-1.5 font-mono text-[11px] font-semibold text-[#3182F6]">
            {effect.recommendedTiming}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#4E5968]">
            {effect.uxGuide.performanceTip}
          </p>
        </div>
      </div>
    </section>
  );
}
