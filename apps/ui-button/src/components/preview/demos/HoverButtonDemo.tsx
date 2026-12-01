import { useEffect, useState } from 'react';
import { MousePointer2 } from 'lucide-react';

interface HoverButtonDemoProps {
  onLog: (event: string, detail?: string) => void;
  resetSignal: number;
}

export function HoverButtonDemo({ onLog, resetSignal }: HoverButtonDemoProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [forceHover, setForceHover] = useState(true);

  useEffect(() => {
    setIsHovered(false);
    setForceHover(true);
  }, [resetSignal]);

  const activeHover = forceHover || isHovered;

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative flex items-center justify-center py-2">
        <button
          type="button"
          onMouseEnter={() => {
            setIsHovered(true);
            onLog('mouseenter', '포인터 진입 → #1B64DA / translateY(-1px) / 그림자 확장');
          }}
          onMouseLeave={() => {
            setIsHovered(false);
            onLog('mouseleave', '포인터 이탈 → 기본 상태로 복귀');
          }}
          onClick={() => onLog('click', '호버 상태에서 클릭 실행됨')}
          className={`inline-flex min-h-[44px] min-w-[116px] items-center justify-center rounded-xl px-6 py-2.5 text-[15px] font-semibold tracking-[-0.01em] text-white transition-all duration-150 ease-out active:translate-y-0 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3182F6] focus-visible:ring-offset-2 ${
            activeHover
              ? '-translate-y-0.5 bg-[#1B64DA] shadow-[0_8px_18px_rgba(27,100,218,0.3)]'
              : 'bg-[#3182F6] shadow-[0_4px_12px_rgba(49,130,246,0.24)]'
          }`}
        >
          확인
        </button>

        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -bottom-2 -right-3 flex items-center justify-center transition-all duration-200 ${
            activeHover ? 'translate-x-0 translate-y-0 opacity-100' : 'translate-x-2 translate-y-2 opacity-0'
          }`}
        >
          <MousePointer2 className="h-5 w-5 fill-[#191F28] text-white drop-shadow-sm" />
        </span>
      </div>

      <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E5E8EB] bg-white px-3.5 py-1.5 text-xs font-medium text-[#4E5968] shadow-sm">
        <input
          type="checkbox"
          checked={forceHover}
          onChange={(e) => {
            setForceHover(e.target.checked);
            onLog(
              'preview-toggle',
              e.target.checked ? '호버 상태 고정 미리보기 켜짐' : '실제 마우스 호버 감지 모드'
            );
          }}
          className="h-3.5 w-3.5 rounded accent-[#3182F6]"
        />
        <span>호버 상태 고정 미리보기</span>
      </label>
    </div>
  );
}
