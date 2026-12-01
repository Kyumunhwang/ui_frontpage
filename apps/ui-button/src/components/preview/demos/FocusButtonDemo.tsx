import { useEffect, useRef, useState } from 'react';

interface FocusButtonDemoProps {
  onLog: (event: string, detail?: string) => void;
  resetSignal: number;
}

export function FocusButtonDemo({ onLog, resetSignal }: FocusButtonDemoProps) {
  const [focusedTarget, setFocusedTarget] = useState<'cancel' | 'confirm'>('confirm');
  const cancelRef = useRef<HTMLButtonElement>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setFocusedTarget('confirm');
  }, [resetSignal]);

  const handleSimulateTab = () => {
    const next = focusedTarget === 'confirm' ? 'cancel' : 'confirm';
    setFocusedTarget(next);
    if (next === 'cancel') {
      cancelRef.current?.focus();
    } else {
      confirmRef.current?.focus();
    }
    onLog('tab-focus', `Tab 키 탐색 → "${next === 'cancel' ? '취소' : '확인'}" 포커스 링 이동`);
  };

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="relative flex items-center gap-3 rounded-2xl bg-white/90 px-6 py-5 shadow-sm ring-1 ring-[#E5E8EB]/80">
        <button
          ref={cancelRef}
          type="button"
          onFocus={() => {
            setFocusedTarget('cancel');
            onLog('focus', '"취소" 버튼 포커스 획득');
          }}
          onClick={() => onLog('click', '"취소" 버튼 실행됨')}
          className={`inline-flex min-h-[44px] min-w-[92px] items-center justify-center rounded-xl bg-[#F2F4F6] px-5 py-2.5 text-[15px] font-semibold text-[#4E5968] transition-all duration-150 hover:bg-[#E5E8EB] focus:outline-none ${
            focusedTarget === 'cancel' ? 'ring-2 ring-[#3182F6] ring-offset-2 ring-offset-white' : ''
          }`}
        >
          취소
        </button>

        <button
          ref={confirmRef}
          type="button"
          onFocus={() => {
            setFocusedTarget('confirm');
            onLog('focus', '"확인" 버튼 포커스 획득');
          }}
          onClick={() => onLog('click', '"확인" 버튼 실행됨')}
          className={`inline-flex min-h-[44px] min-w-[92px] items-center justify-center rounded-xl bg-[#3182F6] px-6 py-2.5 text-[15px] font-semibold text-white shadow-[0_4px_12px_rgba(49,130,246,0.24)] transition-all duration-150 hover:bg-[#1B64DA] focus:outline-none ${
            focusedTarget === 'confirm'
              ? 'ring-2 ring-[#3182F6] ring-offset-2 ring-offset-white'
              : ''
          }`}
        >
          확인
        </button>
      </div>

      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={handleSimulateTab}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#D1D6DB] bg-white px-3 py-1.5 text-xs font-semibold text-[#333D4B] shadow-[0_2px_0_#D1D6DB] transition-transform active:translate-y-[1px] active:shadow-none"
        >
          <kbd className="font-mono text-[11px] font-bold text-[#191F28]">Tab</kbd>
          <span className="text-[#6B7684]">포커스 이동 시뮬레이션</span>
        </button>
      </div>
    </div>
  );
}
