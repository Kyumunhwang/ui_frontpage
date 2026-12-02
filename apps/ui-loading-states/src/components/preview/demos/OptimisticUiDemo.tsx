import { useRef, useState } from 'react';
import type { DemoComponentProps } from './SpinnerDemo';

export function OptimisticUiDemo({ networkSpeed, forceError, onLog }: DemoComponentProps) {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(12);
  const [syncState, setSyncState] = useState<'idle' | 'saving' | 'saved' | 'rolled-back'>('idle');
  const lockRef = useRef(false);

  const delayMs = networkSpeed === 'fast' ? 850 : 2300;

  const toggleLike = async () => {
    if (lockRef.current) {
      onLog('서버 동기화 중 연속 클릭 차단됨 (경쟁 상태 방지)', 'warn');
      return;
    }

    lockRef.current = true;
    const snapshot = { liked, count };
    const nextLiked = !snapshot.liked;
    const nextCount = nextLiked ? snapshot.count + 1 : snapshot.count - 1;

    // 1. Optimistic immediate update
    setLiked(nextLiked);
    setCount(nextCount);
    setSyncState('saving');
    onLog(`낙관적 선반영: 좋아요 ${snapshot.count} → ${nextCount} (저장 중...)`, 'info');

    try {
      await new Promise<void>((resolve, reject) => {
        window.setTimeout(() => {
          if (forceError) reject(new Error('서버 반영 실패 (500)'));
          else resolve();
        }, delayMs);
      });
      setSyncState('saved');
      onLog(`서버 확정 완료 (좋아요 ${nextCount})`, 'success');
    } catch (err) {
      // 2. Rollback to snapshot on error
      setLiked(snapshot.liked);
      setCount(snapshot.count);
      setSyncState('rolled-back');
      onLog(`${(err as Error).message} → 스냅샷(${snapshot.count})으로 정확히 롤백 완료`, 'error');
    } finally {
      lockRef.current = false;
    }
  };

  return (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-[#E5E8EB] bg-white p-6 text-center">
        <button
          type="button"
          onClick={() => void toggleLike()}
          className={`flex h-20 w-20 items-center justify-center rounded-full transition-all duration-200 active:scale-90 ${
            liked
              ? 'bg-[#E8F3FF] text-[#3182F6] shadow-md shadow-[#3182F6]/20'
              : 'bg-[#F2F4F6] text-[#8B95A1] hover:bg-[#E5E8EB]'
          }`}
          aria-label="좋아요 버튼"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-10 w-10 fill-current transition-transform duration-200"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </button>

        <p className="mt-4 text-lg font-extrabold text-[#191F28] tabular-nums">좋아요 {count}</p>

        <div className="mt-2 min-h-[24px]">
          {syncState === 'saving' && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3182F6]">
              <span className="h-3 w-3 animate-spin rounded-full border-2 border-[#E8F3FF] border-t-[#3182F6]" />
              저장 중...
            </span>
          )}
          {syncState === 'saved' && (
            <span className="text-xs font-semibold text-[#03B26C]">서버에 안전하게 반영되었습니다.</span>
          )}
          {syncState === 'rolled-back' && (
            <span className="rounded-lg bg-[#FFF0F1] px-2.5 py-1 text-xs font-bold text-[#F04452]">
              저장 실패 · 이전 값({count})으로 롤백됨
            </span>
          )}
          {syncState === 'idle' && (
            <span className="text-xs text-[#8B95A1]">하트를 눌러 즉시 반영과 롤백을 확인하세요</span>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={() => void toggleLike()}
        className="mt-3 w-full rounded-xl bg-[#3182F6] py-3 text-xs font-bold text-white hover:bg-[#1B64DA]"
      >
        좋아요 토글 실행
      </button>
    </div>
  );
}
