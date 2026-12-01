import { useEffect, useState } from 'react';
import { CheckCircle2, Copy, Heart, Sparkles } from 'lucide-react';

const PRESETS = [
  { label: '저장하기', message: '저장했어요' },
  { label: '링크 복사', message: '클립보드에 복사했어요' },
  { label: '관심 등록', message: '관심 목록에 담았어요' },
];

export function ToastDemo() {
  const [toastMessage, setToastMessage] = useState<string | null>('저장했어요');
  const [triggerCount, setTriggerCount] = useState(1);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => {
      setToastMessage(null);
    }, 2400);
    return () => clearTimeout(timer);
  }, [toastMessage, triggerCount]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTriggerCount((c) => c + 1);
  };

  return (
    <div className="relative flex h-full flex-col justify-between bg-[#F7F8FA] p-5">
      <div className="space-y-4">
        {/* Skeleton-style content card matching reference image */}
        <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#E5E8EB]/70">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-bold text-[#3182F6]">내 문서 편집</span>
            <span className="text-[11px] text-[#8B95A1]">자동 저장 지원</span>
          </div>
          <div className="space-y-2.5">
            <div className="h-3 w-4/5 rounded-full bg-[#E5E8EB]" />
            <div className="h-3 w-full rounded-full bg-[#F2F4F6]" />
            <div className="h-3 w-2/3 rounded-full bg-[#F2F4F6]" />
          </div>
        </div>

        <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#E5E8EB]/70">
          <p className="mb-3 text-xs font-semibold text-[#4E5968]">
            버튼을 눌러 2.4초 뒤 사라지는 토스트를 체험해 보세요
          </p>
          <div className="grid grid-cols-1 gap-2">
            {PRESETS.map((preset, idx) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => showToast(preset.message)}
                className="flex items-center justify-between rounded-xl bg-[#F2F4F6] px-3.5 py-2.5 text-xs font-semibold text-[#191F28] transition hover:bg-[#E8F3FF] hover:text-[#3182F6] active:scale-[0.98]"
              >
                <span className="flex items-center gap-2">
                  {idx === 0 && <CheckCircle2 className="h-4 w-4 text-[#3182F6]" />}
                  {idx === 1 && <Copy className="h-4 w-4 text-[#3182F6]" />}
                  {idx === 2 && <Heart className="h-4 w-4 text-[#3182F6]" />}
                  {preset.label}
                </span>
                <span className="text-[11px] text-[#8B95A1]">탭하기</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-[#E8F3FF]/70 px-3.5 py-2.5 text-[11px] font-medium text-[#1B64DA]">
        <Sparkles className="mr-1 inline h-3.5 w-3.5" />
        조작을 막지 않고 2.4초 후 자동으로 사라집니다.
      </div>

      {/* Floating Toast Pill */}
      {toastMessage && (
        <div
          key={triggerCount}
          role="status"
          aria-live="polite"
          className="animate-popIn absolute bottom-14 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#1E2532] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_12px_28px_rgba(25,31,40,0.28)]"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
