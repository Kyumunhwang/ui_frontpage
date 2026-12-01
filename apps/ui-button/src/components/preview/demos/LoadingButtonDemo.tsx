import { useEffect, useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingButtonDemoProps {
  onLog: (event: string, detail?: string) => void;
  resetSignal: number;
}

export function LoadingButtonDemo({ onLog, resetSignal }: LoadingButtonDemoProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [keepLoading, setKeepLoading] = useState(true);
  const timerRef = useRef<number | null>(null);

  const clearPendingTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    clearPendingTimer();
    setKeepLoading(true);
    setIsLoading(true);
    return clearPendingTimer;
  }, [resetSignal]);

  const handleStartLoading = () => {
    if (isLoading) return;
    setIsLoading(true);
    onLog('loading-start', '비동기 요청 시작 → aria-busy="true", 중복 클릭 차단');
    clearPendingTimer();
    if (!keepLoading) {
      timerRef.current = window.setTimeout(() => {
        setIsLoading(false);
        onLog('loading-end', '2.0초 후 응답 수신 → 기본 상태로 복귀');
      }, 2000);
    }
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <button
        type="button"
        onClick={handleStartLoading}
        disabled={isLoading}
        aria-busy={isLoading}
        className="inline-flex min-h-[44px] min-w-[132px] items-center justify-center gap-2 rounded-xl bg-[#3182F6] px-6 py-2.5 text-[15px] font-semibold tracking-[-0.01em] text-white shadow-[0_4px_12px_rgba(49,130,246,0.24)] transition-all duration-150 hover:bg-[#1B64DA] active:scale-[0.96] disabled:cursor-wait disabled:bg-[#3182F6]/90"
      >
        {isLoading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>저장 중</span>
          </>
        ) : (
          <span>저장하기</span>
        )}
      </button>

      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E5E8EB] bg-white px-3.5 py-1.5 text-xs font-medium text-[#4E5968] shadow-sm">
          <input
            type="checkbox"
            checked={keepLoading}
            onChange={(e) => {
              const checked = e.target.checked;
              setKeepLoading(checked);
              clearPendingTimer();
              setIsLoading(checked);
              onLog(
                'loading-mode',
                checked ? '로딩 상태 고정 미리보기' : '클릭 시 2초 비동기 시뮬레이션 모드'
              );
            }}
            className="h-3.5 w-3.5 rounded accent-[#3182F6]"
          />
          <span>스피너 상시 미리보기</span>
        </label>

        {!keepLoading && !isLoading && (
          <button
            type="button"
            onClick={handleStartLoading}
            className="rounded-full bg-[#E8F3FF] px-3 py-1.5 text-xs font-semibold text-[#1B64DA] hover:bg-[#D4E7FF]"
          >
            저장 시뮬레이션 실행
          </button>
        )}
      </div>
    </div>
  );
}
