import { useCallback, useEffect, useRef, useState } from 'react';
import type { DemoComponentProps } from './SpinnerDemo';

const MAX_PAGES = 3;
const PAGE_SIZE = 4;

export function InfiniteScrollDemo({ networkSpeed, forceError, onLog }: DemoComponentProps) {
  const [items, setItems] = useState<number[]>(() => [1, 2, 3, 4]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [pageError, setPageError] = useState('');
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const lockRef = useRef(false);

  const delayMs = networkSpeed === 'fast' ? 750 : 2200;

  const loadNextPage = useCallback(async () => {
    if (lockRef.current || !hasMore) return;
    lockRef.current = true;
    setLoading(true);
    setPageError('');
    const nextPage = page + 1;
    onLog(`페이지 ${nextPage}/${MAX_PAGES} 요청 시작`, 'info');

    try {
      await new Promise<void>((resolve, reject) => {
        window.setTimeout(() => {
          if (forceError) reject(new Error(`페이지 ${nextPage} 로딩 실패`));
          else resolve();
        }, delayMs);
      });

      setItems((prev) => [
        ...prev,
        ...Array.from({ length: PAGE_SIZE }, (_, idx) => prev.length + idx + 1),
      ]);
      setPage(nextPage);

      if (nextPage >= MAX_PAGES) {
        setHasMore(false);
        onLog(`마지막 페이지(${MAX_PAGES}) 도달 → 추가 API 호출 완전 중단`, 'success');
      } else {
        onLog(`페이지 ${nextPage} 로드 완료`, 'success');
      }
    } catch (err) {
      setPageError((err as Error).message);
      onLog(`${(err as Error).message} → 기존 목록 보존 및 재시도 버튼 노출`, 'error');
    } finally {
      lockRef.current = false;
      setLoading(false);
    }
  }, [delayMs, forceError, hasMore, onLog, page]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || !hasMore || pageError) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void loadNextPage();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, loadNextPage, pageError]);

  const resetList = () => {
    lockRef.current = false;
    setItems([1, 2, 3, 4]);
    setPage(1);
    setHasMore(true);
    setPageError('');
    onLog('목록 1페이지로 초기화됨', 'info');
  };

  return (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-bold text-[#191F28]">
          거래 내역 ({page}/{MAX_PAGES} 페이지)
        </span>
        <span
          className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
            hasMore ? 'bg-[#E8F3FF] text-[#3182F6]' : 'bg-[#E6F9F0] text-[#03B26C]'
          }`}
        >
          {hasMore ? '추가 데이터 있음' : '마지막 페이지 완료'}
        </span>
      </div>

      <div className="h-[230px] space-y-2 overflow-y-auto rounded-2xl border border-[#E5E8EB] bg-white p-3">
        {items.map((id) => (
          <div key={id} className="flex items-center justify-between rounded-xl bg-[#F2F4F6] px-3 py-2.5">
            <span className="text-xs font-semibold text-[#191F28]">주문 내역 #{String(id).padStart(2, '0')}</span>
            <span className="text-[11px] font-medium text-[#8B95A1]">결제 완료</span>
          </div>
        ))}

        <div ref={sentinelRef} className="py-3 text-center">
          {loading && (
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#3182F6]">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#E5E8EB] border-t-[#3182F6]" />
              <span>다음 페이지 불러오는 중...</span>
            </div>
          )}

          {pageError && !loading && (
            <div className="rounded-xl bg-[#FFF0F1] p-2.5 text-center">
              <p className="text-[11px] font-semibold text-[#F04452]">{pageError}</p>
              <button
                type="button"
                onClick={() => void loadNextPage()}
                className="mt-1.5 rounded-lg bg-[#F04452] px-3 py-1 text-[11px] font-bold text-white"
              >
                다시 불러오기
              </button>
            </div>
          )}

          {!hasMore && !loading && (
            <p className="rounded-xl bg-[#F2F4F6] py-2 text-[11px] font-semibold text-[#4E5968]">
              마지막 페이지입니다 · 더 이상 요청하지 않습니다.
            </p>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={resetList}
        className="mt-3 w-full rounded-xl border border-[#E5E8EB] bg-white py-2.5 text-xs font-bold text-[#191F28] hover:bg-[#F9FAFB]"
      >
        1페이지로 초기화
      </button>
    </div>
  );
}
