import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';

interface SuccessButtonDemoProps {
  onLog: (event: string, detail?: string) => void;
  resetSignal: number;
}

export function SuccessButtonDemo({ onLog, resetSignal }: SuccessButtonDemoProps) {
  const [isSuccess, setIsSuccess] = useState(true);
  const [autoRevert, setAutoRevert] = useState(false);
  const timerRef = useRef<number | null>(null);

  const clearPendingTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    clearPendingTimer();
    setIsSuccess(true);
    setAutoRevert(false);
    return clearPendingTimer;
  }, [resetSignal]);

  const handleClick = () => {
    if (isSuccess && autoRevert) return;
    if (!isSuccess) {
      setIsSuccess(true);
      onLog('success', '저장 완료 → #00B36B & 체크 아이콘 전환 (aria-live="polite")');
      if (autoRevert) {
        clearPendingTimer();
        timerRef.current = window.setTimeout(() => {
          setIsSuccess(false);
          onLog('reset', '2.0초 유지 후 재사용을 위해 기본 상태로 복귀');
        }, 2000);
      }
    } else {
      setIsSuccess(false);
      onLog('idle', '기본("저장하기") 상태로 전환');
    }
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <button
        type="button"
        onClick={handleClick}
        aria-live="polite"
        className={`inline-flex min-h-[44px] min-w-[132px] items-center justify-center gap-1.5 rounded-xl px-6 py-2.5 text-[15px] font-semibold tracking-[-0.01em] text-white transition-all duration-200 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
          isSuccess
            ? 'bg-[#00B36B] shadow-[0_4px_12px_rgba(0,179,107,0.28)] hover:bg-[#009E5E] focus-visible:ring-[#00B36B]'
            : 'bg-[#3182F6] shadow-[0_4px_12px_rgba(49,130,246,0.24)] hover:bg-[#1B64DA] focus-visible:ring-[#3182F6]'
        }`}
      >
        {isSuccess ? (
          <span className="inline-flex animate-pop-in items-center gap-1.5">
            <Check className="h-4 w-4 stroke-[2.75]" aria-hidden="true" />
            <span>저장됨</span>
          </span>
        ) : (
          <span>저장하기</span>
        )}
      </button>

      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E5E8EB] bg-white px-3.5 py-1.5 text-xs font-medium text-[#4E5968] shadow-sm">
          <input
            type="checkbox"
            checked={autoRevert}
            onChange={(e) => {
              const checked = e.target.checked;
              setAutoRevert(checked);
              clearPendingTimer();
              setIsSuccess(!checked);
              onLog(
                'mode',
                checked ? '클릭 시 성공 전환 → 2초 후 자동 복귀 모드' : '성공 상태 고정 비교 모드'
              );
            }}
            className="h-3.5 w-3.5 rounded accent-[#00B36B]"
          />
          <span>클릭 후 2초 뒤 자동 복귀</span>
        </label>
      </div>
    </div>
  );
}
