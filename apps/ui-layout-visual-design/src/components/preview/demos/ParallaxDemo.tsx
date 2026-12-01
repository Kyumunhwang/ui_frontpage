import { useEffect, useState } from 'react';
import { Layers, Mouse } from 'lucide-react';
import type { DemoProps } from '../../../data/homepageEffects';

export function ParallaxDemo({
  replayKey,
  speed,
  scrollContainerRef,
}: DemoProps) {
  const [scrollTop, setScrollTop] = useState(0);

  useEffect(() => {
    const scroller = scrollContainerRef.current;
    if (!scroller) return;

    scroller.scrollTo({ top: 0, behavior: 'auto' });
    setScrollTop(0);

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setScrollTop(scroller.scrollTop);
      });
    };

    scroller.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      scroller.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [replayKey, scrollContainerRef]);

  const factor = Math.min(Math.max(speed, 0.5), 2);

  return (
    <div className="relative h-[680px] overflow-hidden bg-gradient-to-b from-[#DCEBFF] via-[#EEF5FF] to-[#F2F4F6]">
      {/* Sticky scroll HUD */}
      <div className="sticky top-3 z-30 mx-4 flex items-center justify-between rounded-full border border-[#3182F6]/20 bg-white/90 px-4 py-2 text-xs shadow-sm backdrop-blur-md">
        <span className="inline-flex items-center gap-1.5 font-bold text-[#191F28]">
          <Layers className="h-3.5 w-3.5 text-[#3182F6]" />
          깊이감 패럴랙스 (스크롤해 보세요)
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#3182F6]">
          <Mouse className="h-3 w-3" />
          scrollY: {Math.round(scrollTop)}px
        </span>
      </div>

      {/* Far background sun & clouds */}
      <div
        style={{
          transform: `translate3d(0, ${scrollTop * 0.42 * factor}px, 0)`,
        }}
        className="pointer-events-none absolute right-10 top-14 h-20 w-20 rounded-full bg-[#FFD233] shadow-[0_0_40px_rgba(255,210,51,0.6)] will-change-transform"
      />
      <div
        style={{
          transform: `translate3d(${scrollTop * 0.12}px, ${
            scrollTop * 0.25 * factor
          }px, 0)`,
        }}
        className="pointer-events-none absolute left-10 top-20 h-8 w-28 rounded-full bg-white/80 blur-[0.5px] will-change-transform"
      />

      {/* Midground mountain layers */}
      <svg
        viewBox="0 0 800 260"
        preserveAspectRatio="none"
        style={{
          transform: `translate3d(0, ${scrollTop * 0.28 * factor}px, 0)`,
        }}
        className="pointer-events-none absolute inset-x-0 top-24 h-56 w-full will-change-transform"
      >
        <path
          d="M0,260 L0,160 L160,70 L340,175 L520,55 L700,150 L800,110 L800,260 Z"
          fill="#9EC5FE"
        />
        <path
          d="M0,260 L0,195 L190,125 L390,205 L610,115 L800,190 L800,260 Z"
          fill="#5B9BF8"
        />
      </svg>

      {/* Hero Title */}
      <div
        style={{
          transform: `translate3d(0, ${scrollTop * 0.34 * factor}px, 0)`,
        }}
        className="relative z-10 px-7 pt-7 will-change-transform"
      >
        <h2 className="text-4xl font-black tracking-tight text-white drop-shadow-[0_2px_10px_rgba(49,130,246,0.45)]">
          Explore
        </h2>
        <p className="mt-1 text-xs font-semibold text-[#191F28]/70">
          배경 · 중간 산맥 · 전경 카드가 서로 다른 속도로 이동합니다
        </p>
      </div>

      {/* Foreground cards moving faster upwards */}
      <div className="relative z-20 mx-auto mt-16 max-w-md space-y-5 px-6">
        <div
          style={{
            transform: `translate3d(0, ${-scrollTop * 0.14 * factor}px, 0)`,
          }}
          className="rounded-2xl border-2 border-[#191F28] bg-white p-5 shadow-[0_8px_0_#191F28] will-change-transform"
        >
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[#E8F3FF] px-2.5 py-0.5 text-[11px] font-bold text-[#3182F6]">
              LAYER 01 · 속도 -0.14x
            </span>
            <span className="text-xs font-semibold text-[#8B95A1]">전경</span>
          </div>
          <h3 className="mt-3 text-base font-extrabold text-[#191F28]">
            화이트 플로팅 카드
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[#4E5968]">
            스크롤할수록 배경 산맥보다 빠르게 위로 올라오며 입체감을 형성합니다.
          </p>
        </div>

        <div
          style={{
            transform: `translate3d(0, ${-scrollTop * 0.26 * factor}px, 0)`,
          }}
          className="rounded-2xl border-2 border-[#191F28] bg-[#FFD233] p-5 shadow-[0_8px_0_#191F28] will-change-transform"
        >
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[#191F28] px-2.5 py-0.5 text-[11px] font-bold text-white">
              LAYER 02 · 속도 -0.26x
            </span>
            <span className="text-xs font-bold text-[#191F28]">근경</span>
          </div>
          <h3 className="mt-3 text-base font-extrabold text-[#191F28]">
            하이라이트 액센트 카드
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[#191F28]/80">
            가장 가까운 레이어로 설정되어 스크롤 반응 속도가 가장 빠릅니다.
          </p>
        </div>

        <div className="rounded-2xl border border-[#E5E8EB] bg-white/95 p-5 text-center shadow-sm">
          <p className="text-xs font-semibold text-[#4E5968]">
            다시 위로 스크롤하면 모든 레이어가 원래 자리로 복귀합니다.
          </p>
        </div>
      </div>
    </div>
  );
}
