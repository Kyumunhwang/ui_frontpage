import { useEffect, useRef, useState } from 'react';

interface PressedButtonDemoProps {
  onLog: (event: string, detail?: string) => void;
  resetSignal: number;
}

export function PressedButtonDemo({ onLog, resetSignal }: PressedButtonDemoProps) {
  const [isPressed, setIsPressed] = useState(false);
  const [lockPressed, setLockPressed] = useState(false);
  const [lastDurationMs, setLastDurationMs] = useState<number | null>(null);
  const pressedAtRef = useRef<number | null>(null);

  useEffect(() => {
    setIsPressed(false);
    setLockPressed(false);
    setLastDurationMs(null);
    pressedAtRef.current = null;
  }, [resetSignal]);

  const handlePressStart = (source: string) => {
    pressedAtRef.current = performance.now();
    setIsPressed(true);
    onLog('pointerdown', `${source} 눌림 시작 → scale(0.96) / #195EC8`);
  };

  const handlePressEnd = (source: string) => {
    if (pressedAtRef.current !== null) {
      const elapsed = Math.round(performance.now() - pressedAtRef.current);
      setLastDurationMs(elapsed);
      pressedAtRef.current = null;
      onLog('pointerup', `${source} 뗌 (${elapsed}ms 유지) → 탄성 복원`);
    }
    setIsPressed(false);
  };

  const active = lockPressed || isPressed;

  return (
    <div className="flex flex-col items-center gap-6">
      <button
        type="button"
        onPointerDown={() => handlePressStart('포인터')}
        onPointerUp={() => handlePressEnd('포인터')}
        onPointerLeave={() => {
          if (isPressed) handlePressEnd('영역 이탈');
        }}
        onKeyDown={(e) => {
          if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
            handlePressStart(`키보드(${e.key === ' ' ? 'Space' : 'Enter'})`);
          }
        }}
        onKeyUp={(e) => {
          if (e.key === ' ' || e.key === 'Enter') {
            handlePressEnd(`키보드(${e.key === ' ' ? 'Space' : 'Enter'})`);
          }
        }}
        className={`inline-flex min-h-[44px] min-w-[116px] select-none items-center justify-center rounded-xl px-6 py-2.5 text-[15px] font-semibold tracking-[-0.01em] text-white transition-all duration-100 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3182F6] focus-visible:ring-offset-2 ${
          active
            ? 'scale-[0.96] bg-[#195EC8] shadow-[0_1px_4px_rgba(25,94,200,0.28)]'
            : 'bg-[#3182F6] shadow-[0_4px_12px_rgba(49,130,246,0.24)] hover:bg-[#1B64DA]'
        }`}
      >
        확인
      </button>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E5E8EB] bg-white px-3.5 py-1.5 text-xs font-medium text-[#4E5968]">
          <input
            type="checkbox"
            checked={lockPressed}
            onChange={(e) => {
              setLockPressed(e.target.checked);
              onLog('lock-pressed', e.target.checked ? '눌림 상태(0.96x) 고정' : '눌림 고정 해제');
            }}
            className="h-3.5 w-3.5 rounded accent-[#3182F6]"
          />
          <span>눌림 상태 고정 비교</span>
        </label>

        <span className="rounded-full bg-[#E8F3FF] px-3 py-1 text-xs font-semibold text-[#1B64DA]">
          {lastDurationMs !== null ? `마지막 홀드: ${lastDurationMs}ms` : '길게 눌러서 테스트하세요'}
        </span>
      </div>
    </div>
  );
}
