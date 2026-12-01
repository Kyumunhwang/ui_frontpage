import { ChevronLeft, ChevronRight, Mountain } from 'lucide-react';
import { useState } from 'react';

interface DemoProps {
  compact?: boolean;
}

const CARDS = [
  { title: '시즌 베스트 룩북', subtitle: '오버핏 코튼 라인업', tag: '1 / 4' },
  { title: '디자인 QA 리포트', subtitle: '모바일 탐색 패턴 12종', tag: '2 / 4' },
  { title: '신규 멤버십 혜택', subtitle: '첫 주문 무료 배송 쿠폰', tag: '3 / 4' },
  { title: '위클리 큐레이션', subtitle: '에디터 추천 데일리 아이템', tag: '4 / 4' },
];

export function CarouselDemo({ compact = false }: DemoProps) {
  const [activeIndex, setActiveIndex] = useState(1);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + CARDS.length) % CARDS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % CARDS.length);
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="추천 카드 캐러셀"
      className={`mx-auto flex w-full max-w-[320px] flex-col justify-between overflow-hidden rounded-2xl border border-[#191F28]/15 bg-white p-3.5 shadow-xs ${
        compact ? 'h-[195px]' : 'h-[245px]'
      }`}
    >
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-bold text-[#191F28]">큐레이션 배너</span>
        <span className="rounded-full bg-[#EEF5FF] px-2 py-0.5 font-bold tabular-nums text-[#3182F6]">
          {CARDS[activeIndex].tag}
        </span>
      </div>

      {/* Carousel Viewport matching navigation.png */}
      <div className="relative my-auto overflow-hidden rounded-xl py-1">
        <div
          className="flex transition-transform duration-300 ease-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {CARDS.map((card, idx) => {
            const isCenter = idx === activeIndex;
            return (
              <div key={card.title} className="w-full shrink-0 px-4">
                <div
                  className={`flex flex-col items-center justify-center rounded-xl border p-3.5 text-center transition-all ${
                    isCenter
                      ? 'border-[#3182F6]/30 bg-[#EEF5FF]'
                      : 'border-[#E5E8EB] bg-[#F9FAFB]'
                  } ${compact ? 'h-[100px]' : 'h-[126px]'}`}
                >
                  <div className="mb-1.5 flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-xs">
                    <Mountain className="h-5 w-5 text-[#3182F6]" />
                  </div>
                  <p className="text-[13px] font-bold text-[#191F28]">{card.title}</p>
                  <p className="mt-0.5 text-[11px] text-[#4E5968]">{card.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handlePrev}
          aria-label="이전 슬라이드"
          className="absolute left-0.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5E8EB] bg-white/95 text-[#191F28] shadow-xs hover:text-[#3182F6]"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="다음 슬라이드"
          className="absolute right-0.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5E8EB] bg-white/95 text-[#191F28] shadow-xs hover:text-[#3182F6]"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Pagination Dots */}
      <div className="flex items-center justify-center gap-1.5 pt-1">
        {CARDS.map((card, idx) => (
          <button
            key={card.title}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`${idx + 1}번 카드로 이동`}
            aria-current={activeIndex === idx ? 'true' : undefined}
            className={`h-2 rounded-full transition-all ${
              activeIndex === idx ? 'w-5 bg-[#3182F6]' : 'w-2 bg-[#D1D6DB] hover:bg-[#8B95A1]'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
