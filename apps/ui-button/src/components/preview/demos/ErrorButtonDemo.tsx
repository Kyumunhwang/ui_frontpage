import { useEffect, useRef, useState } from 'react';
import { AlertCircle, Check } from 'lucide-react';

interface ErrorButtonDemoProps {
  onLog: (event: string, detail?: string) => void;
  resetSignal: number;
}

export function ErrorButtonDemo({ onLog, resetSignal }: ErrorButtonDemoProps) {
  const [shaking, setShaking] = useState(false);
  const [recovered, setRecovered] = useState(false);
  const [willSucceedOnRetry, setWillSucceedOnRetry] = useState(false);
  const timerRef = useRef<number | null>(null);

  const clearPendingTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    clearPendingTimer();
    setShaking(false);
    setRecovered(false);
    setWillSucceedOnRetry(false);
    return clearPendingTimer;
  }, [resetSignal]);

  const handleClick = () => {
    if (recovered) {
      setRecovered(false);
      onLog('reset', '오류 상태 다시 테스트');
      return;
    }

    if (willSucceedOnRetry) {
      setRecovered(true);
      onLog('retry-success', '재시도 성공 → 복구 완료');
      return;
    }

    setShaking(false);
    window.requestAnimationFrame(() => {
      setShaking(true);
    });
    clearPendingTimer();
    timerRef.current = window.setTimeout(() => setShaking(false), 380);
    onLog('error-shake', '요청 실패 → #F04452 + 360ms 수평 흔들림 피드백');
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <button
        type="button"
        onClick={handleClick}
        aria-describedby="error-demo-caption"
        className={`inline-flex min-h-[44px] min-w-[132px] items-center justify-center gap-1.5 rounded-xl px-6 py-2.5 text-[15px] font-semibold tracking-[-0.01em] text-white transition-all duration-150 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
          shaking ? 'animate-button-shake' : ''
        } ${
          recovered
            ? 'bg-[#00B36B] shadow-[0_4px_12px_rgba(0,179,107,0.28)] hover:bg-[#009E5E] focus-visible:ring-[#00B36B]'
            : 'bg-[#F04452] shadow-[0_4px_12px_rgba(240,68,82,0.24)] hover:bg-[#D93341] focus-visible:ring-[#F04452]'
        }`}
      >
        {recovered ? (
          <>
            <Check className="h-4 w-4 stroke-[2.75]" aria-hidden="true" />
            <span>복구 완료</span>
          </>
        ) : (
          <span>다시 시도</span>
        )}
      </button>

      <p
        id="error-demo-caption"
        role="alert"
        className={`inline-flex items-center gap-1.5 text-xs font-medium ${
          recovered ? 'text-[#00B36B]' : 'text-[#F04452]'
        }`}
      >
        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
        <span>
          {recovered
            ? '재시도 요청이 정상 처리되었습니다. 클릭하면 오류 상태로 돌아갑니다.'
            : '네트워크 연결이 불안정해요. 클릭 시 흔들림 모션을 확인할 수 있습니다.'}
        </span>
      </p>

      <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E5E8EB] bg-white px-3.5 py-1.5 text-xs font-medium text-[#4E5968] shadow-sm">
        <input
          type="checkbox"
          checked={willSucceedOnRetry}
          onChange={(e) => {
            setWillSucceedOnRetry(e.target.checked);
            setRecovered(false);
            onLog(
              'retry-policy',
              e.target.checked ? '재시도 시 복구 성공 시뮬레이션' : '재시도 시 오류 흔들림 반복 모드'
            );
          }}
          className="h-3.5 w-3.5 rounded accent-[#F04452]"
        />
        <span>다음 클릭 시 복구 성공 시뮬레이션</span>
      </label>
    </div>
  );
}
