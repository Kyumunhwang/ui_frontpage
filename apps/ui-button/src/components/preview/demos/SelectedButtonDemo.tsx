import { useEffect, useState } from 'react';
import { Check, Plus } from 'lucide-react';

interface SelectedButtonDemoProps {
  onLog: (event: string, detail?: string) => void;
  resetSignal: number;
}

const FILTER_CHIPS = ['전체', '카드', '계좌', '투자'];

export function SelectedButtonDemo({ onLog, resetSignal }: SelectedButtonDemoProps) {
  const [isFollowing, setIsFollowing] = useState(true);
  const [activeChip, setActiveChip] = useState('카드');

  useEffect(() => {
    setIsFollowing(true);
    setActiveChip('카드');
  }, [resetSignal]);

  const handleToggleFollow = () => {
    const next = !isFollowing;
    setIsFollowing(next);
    onLog(
      'aria-pressed',
      `팔로우 토글 → aria-pressed="${String(next)}" (${next ? '✓ 팔로잉' : '+ 팔로우'})`
    );
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <button
        type="button"
        aria-pressed={isFollowing}
        onClick={handleToggleFollow}
        className={`inline-flex min-h-[44px] min-w-[128px] items-center justify-center gap-1.5 rounded-xl px-5 py-2.5 text-[15px] font-semibold tracking-[-0.01em] transition-all duration-150 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3182F6] focus-visible:ring-offset-2 ${
          isFollowing
            ? 'bg-[#3182F6] text-white shadow-[0_4px_12px_rgba(49,130,246,0.24)] hover:bg-[#1B64DA]'
            : 'bg-[#E8F3FF] text-[#1B64DA] hover:bg-[#D4E7FF]'
        }`}
      >
        {isFollowing ? (
          <>
            <Check className="h-4 w-4 stroke-[2.75]" aria-hidden="true" />
            <span>팔로잉</span>
          </>
        ) : (
          <>
            <Plus className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
            <span>팔로우</span>
          </>
        )}
      </button>

      <div className="flex flex-col items-center gap-2">
        <span className="text-[11px] font-medium text-[#8B95A1]">
          단일 선택 필터 칩 예시 (aria-pressed=&quot;{String(isFollowing)}&quot;)
        </span>
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {FILTER_CHIPS.map((chip) => {
            const selected = activeChip === chip;
            return (
              <button
                key={chip}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setActiveChip(chip);
                  onLog('chip-select', `필터 칩 "${chip}" 선택됨`);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all active:scale-[0.96] ${
                  selected
                    ? 'bg-[#3182F6] text-white shadow-sm'
                    : 'border border-[#E5E8EB] bg-white text-[#4E5968] hover:bg-[#F2F4F6]'
                }`}
              >
                {chip}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
