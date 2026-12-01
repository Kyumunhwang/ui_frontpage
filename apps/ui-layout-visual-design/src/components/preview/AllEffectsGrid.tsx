import {
  ArrowUp,
  ArrowDown,
  Pin,
  Magnet,
  Infinity as InfinityIcon,
  Keyboard,
  AlignJustify,
  Play,
  MoreHorizontal,
  Waves,
  MousePointer,
} from 'lucide-react';
import {
  HOMEPAGE_EFFECTS,
  TRIGGER_BADGE_STYLES,
  type EffectSlug,
  type TriggerType,
} from '../../data/homepageEffects';

interface AllEffectsGridProps {
  selectedSlug: EffectSlug;
  triggerFilter: TriggerType | '전체';
  onSelectEffect: (slug: EffectSlug) => void;
}

function ThumbnailVisual({ slug }: { slug: EffectSlug }) {
  switch (slug) {
    case 'fade-in':
      return (
        <div className="flex h-full flex-col justify-center px-4 py-3">
          <p className="text-lg font-black text-[#191F28]">Hello.</p>
          <div className="mt-2 space-y-1.5">
            <div className="h-2 w-4/5 rounded-full bg-[#E5E8EB]" />
            <div className="h-2 w-3/5 rounded-full bg-[#E5E8EB]" />
          </div>
          <span className="mt-3 inline-flex w-fit rounded-full bg-[#7FA7EE] px-3 py-1 text-[10px] font-bold text-white shadow-sm">
            시작하기
          </span>
        </div>
      );
    case 'slide-up':
      return (
        <div className="flex h-full flex-col justify-between px-4 py-3">
          <p className="text-sm font-black leading-tight text-[#191F28]">
            New
            <br />
            Collection
          </p>
          <div className="grid grid-cols-3 gap-2">
            <div className="h-9 rounded-lg border-2 border-[#191F28] bg-[#FFD233]" />
            <div className="h-9 rounded-lg border-2 border-[#191F28] bg-[#CFE2FF]" />
            <div className="h-9 rounded-lg border-2 border-[#191F28] bg-[#FFD9DF]" />
          </div>
        </div>
      );
    case 'stagger':
      return (
        <div className="grid h-full grid-cols-3 gap-2 p-3.5">
          {[
            'bg-[#FFD233]',
            'bg-[#CFE2FF]',
            'bg-[#FFD9DF]',
            'bg-[#CFF5E7]',
            'bg-[#E3DCFF]',
            'bg-[#FFF0CC]',
          ].map((color, idx) => (
            <div
              key={idx}
              className={`rounded-lg border-2 border-[#191F28] p-1.5 ${color}`}
            >
              <span className="block h-1.5 w-3.5 rounded-full bg-[#191F28]" />
            </div>
          ))}
        </div>
      );
    case 'parallax':
      return (
        <div className="relative flex h-full flex-col justify-end overflow-hidden bg-gradient-to-b from-[#9EC5FE] to-[#5B9BF8] p-3">
          <span className="absolute left-3 top-1.5 text-sm font-black text-white/95">
            Explore
          </span>
          <span className="absolute right-4 top-2 h-6 w-6 rounded-full border-2 border-[#191F28] bg-[#FFD233]" />
          <div className="relative z-10 space-y-1.5">
            <div className="h-6 rounded-lg border-2 border-[#191F28] bg-white" />
            <div className="h-6 rounded-lg border-2 border-[#191F28] bg-[#FFD233]" />
          </div>
        </div>
      );
    case 'scroll-reveal':
      return (
        <div className="flex h-full flex-col justify-center gap-2.5 p-3.5">
          <div className="rounded-lg border-2 border-[#191F28] bg-[#FFD233] px-3 py-2 text-xs font-extrabold text-[#191F28]">
            Section 1
          </div>
          <div className="rounded-lg border-2 border-[#191F28] bg-[#CFE2FF] px-3 py-2 text-xs font-extrabold text-[#191F28]">
            Section 2
          </div>
        </div>
      );
    case 'sticky':
      return (
        <div className="flex h-full flex-col">
          <div className="bg-[#191F28] px-3 py-1 text-[9px] font-bold text-white">
            MENU · 메뉴
          </div>
          <div className="grid flex-1 grid-cols-12 gap-2.5 p-3">
            <div className="col-span-5 rounded-lg border-2 border-[#191F28] bg-[#FF4D4D] p-2 text-[10px] font-black text-white">
              STICKY
            </div>
            <div className="col-span-7 flex flex-col justify-center gap-1.5">
              <div className="h-2 rounded-full bg-[#E5E8EB]" />
              <div className="h-2 rounded-full bg-[#E5E8EB]" />
              <div className="h-2 rounded-full bg-[#E5E8EB]" />
              <div className="h-2 w-2/3 rounded-full bg-[#E5E8EB]" />
            </div>
          </div>
        </div>
      );
    case 'hover-lift':
      return (
        <div className="relative flex h-full items-center justify-center gap-2 px-3.5 py-3">
          <div className="h-16 flex-1 rounded-lg border-2 border-[#191F28] bg-[#CFE2FF] p-1.5">
            <div className="h-5 rounded border border-[#191F28]/30 bg-white" />
          </div>
          <div className="-translate-y-2 h-16 flex-1 rounded-lg border-2 border-[#191F28] bg-[#FFD233] p-1.5 shadow-[0_6px_0_rgba(25,31,40,0.16)]">
            <div className="h-5 rounded border border-[#191F28]/30 bg-white" />
          </div>
          <div className="h-16 flex-1 rounded-lg border-2 border-[#191F28] bg-[#FFD9DF] p-1.5">
            <div className="h-5 rounded border border-[#191F28]/30 bg-white" />
          </div>
          <MousePointer className="absolute bottom-2 left-[41%] h-4 w-4 fill-white text-[#191F28]" />
        </div>
      );
    case 'magnetic-button':
      return (
        <div className="relative flex h-full items-center justify-center">
          <span className="rounded-full border-2 border-[#191F28] bg-[#1F51FF] px-5 py-2 text-xs font-extrabold text-white shadow-[0_6px_14px_rgba(31,81,255,0.35)]">
            구매하기
          </span>
          <MousePointer className="absolute bottom-6 left-[31%] h-4 w-4 fill-white text-[#191F28]" />
        </div>
      );
    case 'marquee':
      return (
        <div className="flex h-full flex-col justify-between overflow-hidden py-3">
          <p className="px-3.5 text-[11px] font-extrabold text-[#191F28]">
            함께하는 브랜드
          </p>
          <div className="space-y-1.5">
            <div className="flex gap-1.5 -ml-2">
              {['ORBIT', 'PIXEL', 'ZEN'].map((b) => (
                <span
                  key={b}
                  className="rounded bg-[#191F28] px-2.5 py-1 text-[9px] font-extrabold text-white"
                >
                  {b}
                </span>
              ))}
            </div>
            <div className="flex gap-1.5 -ml-1">
              {['SOL', 'BOLT', 'MINT', 'CUBE'].map((b) => (
                <span
                  key={b}
                  className="rounded bg-[#1F51FF] px-2 py-1 text-[9px] font-extrabold text-white"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      );
    case 'count-up':
      return (
        <div className="grid h-full grid-cols-12 gap-2 p-3">
          <div className="col-span-7 flex flex-col justify-center rounded-xl border-2 border-[#191F28] bg-[#CFE2FF] p-2.5">
            <span className="text-[9px] font-bold text-[#191F28]/75">
              누적 고객
            </span>
            <span className="mt-1 text-base font-black text-[#191F28] tabular-nums">
              12,480명
            </span>
          </div>
          <div className="col-span-5 flex flex-col justify-center rounded-xl border-2 border-[#191F28] bg-[#FFD233] p-2.5">
            <span className="text-[9px] font-bold text-[#191F28]/75">
              만족도
            </span>
            <span className="mt-1 text-base font-black text-[#191F28] tabular-nums">
              98%
            </span>
          </div>
        </div>
      );
    case 'typewriter':
      return (
        <div className="flex h-full items-center px-4">
          <p className="text-sm font-black leading-snug text-[#191F28]">
            AI가 만든
            <br />
            홈페이지 맞아요?
            <span className="ml-0.5 inline-block h-4 w-[2px] bg-[#3182F6] align-middle" />
          </p>
        </div>
      );
    case 'mask-reveal':
      return (
        <div className="flex h-full flex-col justify-center px-4">
          <div className="overflow-hidden border-b border-dashed border-[#CBD5E1]">
            <p className="translate-y-1.5 text-lg font-black tracking-tight text-[#191F28]">
              Make
            </p>
          </div>
          <p className="mt-1.5 text-[10px] font-semibold text-[#8B95A1]">
            마스크 경계선 커튼 등장
          </p>
        </div>
      );
  }
}

function CardCornerBadge({ slug }: { slug: EffectSlug }) {
  const iconClass = 'h-3.5 w-3.5 text-white';
  let content: React.ReactNode = <Play className={iconClass} />;
  switch (slug) {
    case 'fade-in':
      content = <Play className={iconClass} />;
      break;
    case 'slide-up':
      content = <ArrowUp className={iconClass} />;
      break;
    case 'stagger':
      content = <MoreHorizontal className={iconClass} />;
      break;
    case 'parallax':
      content = <Waves className={iconClass} />;
      break;
    case 'scroll-reveal':
      content = <ArrowDown className={iconClass} />;
      break;
    case 'sticky':
      content = <Pin className={iconClass} />;
      break;
    case 'hover-lift':
      content = <ArrowUp className={iconClass} />;
      break;
    case 'magnetic-button':
      content = <Magnet className={iconClass} />;
      break;
    case 'marquee':
      content = <InfinityIcon className={iconClass} />;
      break;
    case 'count-up':
      content = <span className="font-mono text-[10px] font-black text-white">123</span>;
      break;
    case 'typewriter':
      content = <Keyboard className={iconClass} />;
      break;
    case 'mask-reveal':
      content = <AlignJustify className={iconClass} />;
      break;
  }
  return (
    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#191F28] shadow-sm">
      {content}
    </span>
  );
}

export function AllEffectsGrid({
  selectedSlug,
  triggerFilter,
  onSelectEffect,
}: AllEffectsGridProps) {
  const visibleEffects =
    triggerFilter === '전체'
      ? HOMEPAGE_EFFECTS
      : HOMEPAGE_EFFECTS.filter((item) => item.triggerType === triggerFilter);

  return (
    <section className="bg-dot-canvas custom-scrollbar flex-1 overflow-y-auto px-6 py-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="inline-block rounded-full bg-[#E8F3FF] px-3 py-1 text-xs font-bold text-[#3182F6]">
              12 INTERACTIVE PATTERNS
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#191F28]">
              홈페이지 모션 패턴 전체 12종 한눈에 보기
            </h2>
            <p className="mt-1 text-sm text-[#4E5968]">
              카드를 클릭하면 라이브 스테이지와 React / HTML 복사용 코드가 즉시 열립니다.
            </p>
          </div>
          <span className="rounded-full border border-[#E5E8EB] bg-white px-3.5 py-1.5 text-xs font-bold text-[#4E5968]">
            표시 중: {visibleEffects.length}개 패턴
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visibleEffects.map((effect) => {
            const isSelected = selectedSlug === effect.slug;
            const badge = TRIGGER_BADGE_STYLES[effect.triggerType];

            return (
              <button
                key={effect.id}
                type="button"
                onClick={() => onSelectEffect(effect.slug)}
                className={`group flex flex-col overflow-hidden rounded-2xl border-2 bg-white text-left transition-all duration-200 hover:-translate-y-1.5 hover:shadow-[0_18px_34px_-14px_rgba(25,31,40,0.24)] ${
                  isSelected
                    ? 'border-[#3182F6] ring-4 ring-[#3182F6]/15'
                    : 'border-[#191F28]'
                }`}
              >
                {/* Mini macOS Chrome Header */}
                <div className="flex items-center justify-between border-b border-[#E5E8EB] bg-[#F8FAFC] px-3 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${badge.bg} ${badge.text}`}
                  >
                    {effect.triggerType}
                  </span>
                </div>

                {/* Miniature Stage Preview */}
                <div className="relative h-32 w-full border-b border-[#E5E8EB] bg-white">
                  <div className="absolute right-2.5 top-2.5 z-20">
                    <CardCornerBadge slug={effect.slug} />
                  </div>
                  <ThumbnailVisual slug={effect.slug} />
                </div>

                {/* Card Footer */}
                <div className="px-4 py-3">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-mono text-base font-black text-[#1F51FF]">
                      {effect.id}
                    </span>
                    <span className="text-base font-extrabold text-[#191F28] group-hover:text-[#3182F6]">
                      {effect.title}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-[#8B95A1]">
                    {effect.englishTitle} ·{' '}
                    <span className="font-bold text-[#FF4D4D]">
                      {effect.keyword}
                    </span>
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
