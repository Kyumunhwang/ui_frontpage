import { useEffect, useState } from 'react';

interface DefaultButtonDemoProps {
  onLog: (event: string, detail?: string) => void;
  resetSignal: number;
}

type ButtonSize = 'sm' | 'md' | 'lg';

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[38px] min-w-[92px] px-4 py-2 text-sm rounded-[10px]',
  md: 'min-h-[44px] min-w-[116px] px-6 py-2.5 text-[15px] rounded-xl',
  lg: 'min-h-[52px] min-w-[148px] px-7 py-3 text-base rounded-[14px]',
};

export function DefaultButtonDemo({ onLog, resetSignal }: DefaultButtonDemoProps) {
  const [size, setSize] = useState<ButtonSize>('md');
  const [clickCount, setClickCount] = useState(0);

  useEffect(() => {
    setSize('md');
    setClickCount(0);
  }, [resetSignal]);

  const handleClick = () => {
    const next = clickCount + 1;
    setClickCount(next);
    onLog('click', `기본 버튼("확인") 클릭됨 · 누적 ${next}회`);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-center gap-1.5 rounded-full border border-[#E5E8EB] bg-white p-1 shadow-sm">
        {(['sm', 'md', 'lg'] as ButtonSize[]).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => {
              setSize(item);
              onLog('variant', `크기 프리셋 변경 → ${item.toUpperCase()}`);
            }}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
              size === item
                ? 'bg-[#3182F6] text-white'
                : 'text-[#6B7684] hover:bg-[#F2F4F6] hover:text-[#191F28]'
            }`}
          >
            {item === 'sm' ? '작게 (38px)' : item === 'md' ? '기본 (44px)' : '크게 (52px)'}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={handleClick}
        className={`inline-flex items-center justify-center bg-[#3182F6] font-semibold tracking-[-0.01em] text-white shadow-[0_4px_12px_rgba(49,130,246,0.24)] transition-all duration-150 ease-out hover:bg-[#1B64DA] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3182F6] focus-visible:ring-offset-2 ${SIZE_CLASSES[size]}`}
      >
        확인
      </button>

      <p className="text-xs font-medium text-[#8B95A1]">
        클릭 횟수: <span className="font-semibold text-[#3182F6]">{clickCount}회</span> · 안정적인
        초기 대기 상태
      </p>
    </div>
  );
}
