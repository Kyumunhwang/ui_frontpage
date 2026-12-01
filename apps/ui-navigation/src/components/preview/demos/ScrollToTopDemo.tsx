import { ArrowUp } from 'lucide-react';
import { useRef, useState } from 'react';

interface DemoProps {
  compact?: boolean;
}

export function ScrollToTopDemo({ compact = false }: DemoProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [scrollTop, setScrollTop] = useState(0);
  const showButton = scrollTop > 70;

  const handleScroll = () => {
    setScrollTop(scrollRef.current?.scrollTop ?? 0);
  };

  const handleScrollTop = () => {
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickJumpDown = () => {
    scrollRef.current?.scrollTo({ top: 320, behavior: 'smooth' });
  };

  return (
    <div
      className={`relative mx-auto flex w-full max-w-[320px] flex-col overflow-hidden rounded-2xl border border-[#191F28]/15 bg-white shadow-xs ${
        compact ? 'h-[195px]' : 'h-[250px]'
      }`}
    >
      <div className="flex shrink-0 items-center justify-between border-b border-[#F2F4F6] px-3.5 py-2 text-[11px]">
        <span className="font-bold text-[#4E5968]">
          스크롤 위치: <strong className="tabular-nums text-[#3182F6]">{Math.round(scrollTop)}px</strong>
        </span>
        {!showButton && (
          <button
            type="button"
            onClick={handleQuickJumpDown}
            className="font-bold text-[#3182F6] hover:underline"
          >
            아래로 내리기 ↓
          </button>
        )}
      </div>

      <div ref={scrollRef} onScroll={handleScroll} className="flex-1 space-y-2 overflow-y-auto p-3">
        {Array.from({ length: 16 }, (_, idx) => (
          <div
            key={idx}
            className="rounded-xl bg-[#F9FAFB] px-3 py-2 text-[12px] font-medium text-[#4E5968]"
          >
            긴 문서 / 목록 섹션 #{idx + 1}
          </div>
        ))}
      </div>

      {/* Circular ↑ Button matching navigation.png */}
      <button
        type="button"
        onClick={handleScrollTop}
        aria-label="맨 위로 올라가기"
        aria-hidden={!showButton}
        className={`absolute bottom-3.5 right-3.5 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#191F28] bg-white text-[#191F28] shadow-md transition-all duration-200 hover:border-[#3182F6] hover:text-[#3182F6] ${
          showButton
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-2 opacity-0'
        }`}
      >
        <ArrowUp className="h-4.5 w-4.5" />
      </button>
    </div>
  );
}
