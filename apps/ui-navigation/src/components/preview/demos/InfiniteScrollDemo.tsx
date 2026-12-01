import { ArrowDown, Loader2, RotateCcw } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

interface DemoProps {
  compact?: boolean;
}

const MAX_ITEMS = 18;

export function InfiniteScrollDemo({ compact = false }: DemoProps) {
  const [count, setCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const loadMore = useCallback(() => {
    if (loading || count >= MAX_ITEMS) return;
    setLoading(true);
    setTimeout(() => {
      setCount((prev) => Math.min(MAX_ITEMS, prev + 4));
      setLoading(false);
    }, 550);
  }, [loading, count]);

  useEffect(() => {
    const root = containerRef.current;
    const target = sentinelRef.current;
    if (!root || !target || count >= MAX_ITEMS) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          loadMore();
        }
      },
      { root, threshold: 0.25 },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [count, loadMore]);

  const handleReset = () => {
    setCount(5);
    setLoading(false);
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
  };

  return (
    <div
      className={`mx-auto flex w-full max-w-[320px] flex-col overflow-hidden rounded-2xl border border-[#191F28]/15 bg-white shadow-xs ${
        compact ? 'h-[195px]' : 'h-[250px]'
      }`}
    >
      <div className="flex shrink-0 items-center justify-between border-b border-[#F2F4F6] px-3.5 py-2 text-[11px]">
        <span className="flex items-center gap-1 font-bold text-[#3182F6]">
          <ArrowDown className="h-3 w-3" />
          아래로 스크롤 ({count}/{MAX_ITEMS})
        </span>
        {count > 5 && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 font-semibold text-[#8B95A1] hover:text-[#191F28]"
          >
            <RotateCcw className="h-3 w-3" />
            <span>처음으로</span>
          </button>
        )}
      </div>

      <div
        ref={containerRef}
        role="feed"
        aria-busy={loading}
        className="flex-1 space-y-2 overflow-y-auto p-3"
      >
        {Array.from({ length: count }, (_, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between rounded-xl bg-[#F9FAFB] px-3 py-2 text-[12px]"
          >
            <span className="font-medium text-[#191F28]">피드 카드 #{idx + 1}</span>
            <span className="text-[10.5px] text-[#8B95A1]">자동 로드됨</span>
          </div>
        ))}

        <div ref={sentinelRef} className="flex flex-col items-center gap-1.5 py-3 text-center">
          {count >= MAX_ITEMS ? (
            <span className="rounded-full bg-[#F2F4F6] px-3 py-1 text-[11px] font-semibold text-[#4E5968]">
              모든 항목({MAX_ITEMS}건)을 불러왔습니다
            </span>
          ) : (
            <>
              <Loader2 className={`h-5 w-5 text-[#3182F6] ${loading ? 'animate-spin' : ''}`} />
              <button
                type="button"
                onClick={loadMore}
                className="text-[11px] font-semibold text-[#8B95A1] hover:text-[#3182F6]"
              >
                {loading ? '다음 목록 불러오는 중...' : '바닥에 닿으면 자동으로 이어집니다'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
