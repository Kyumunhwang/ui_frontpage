import { useEffect, useState } from 'react';
import { Check, FileText } from 'lucide-react';

const TOAST_MESSAGES = [
  '포폴을 저장했어요',
  '지원서 링크를 복사했어요',
  '임시 저장이 완료됐어요',
];

export function ToastDemo() {
  const [open, setOpen] = useState(true);
  const [messageIndex, setMessageIndex] = useState(0);
  const [triggerCount, setTriggerCount] = useState(1);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => {
      setOpen(false);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [open, triggerCount]);

  const handleSave = (nextIdx?: number) => {
    if (typeof nextIdx === 'number') {
      setMessageIndex(nextIdx);
    }
    setOpen(true);
    setTriggerCount((prev) => prev + 1);
  };

  return (
    <div className="relative flex h-[300px] flex-col justify-between p-5">
      {/* Simulated Portfolio Card */}
      <div className="rounded-2xl border border-[#EEF0F3] bg-white p-4 shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E8F3FF] text-[#3182F6]">
            <FileText className="h-4 w-4" />
          </div>
          <div>
            <div className="h-3 w-36 rounded-full bg-[#191F28]" />
            <div className="mt-1.5 h-2.5 w-24 rounded-full bg-[#E5E8EB]" />
          </div>
        </div>

        <div className="mt-4 space-y-2">
          <div className="h-2.5 w-full rounded-full bg-[#F2F4F6]" />
          <div className="h-2.5 w-5/6 rounded-full bg-[#F2F4F6]" />
        </div>

        <button
          type="button"
          onClick={() => handleSave(0)}
          className="mt-5 w-full rounded-xl bg-[#3182F6] py-3 text-sm font-semibold text-white transition hover:bg-[#1B64DA] active:scale-[0.98]"
        >
          저장하기
        </button>

        {/* Quick variant pills */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {TOAST_MESSAGES.map((msg, idx) => (
            <button
              key={msg}
              type="button"
              onClick={() => handleSave(idx)}
              className="rounded-full bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] transition hover:bg-[#E5E8EB]"
            >
              {msg}
            </button>
          ))}
        </div>
      </div>

      {/* Live Toast Pill */}
      {open && (
        <div
          key={triggerCount}
          role="status"
          aria-live="polite"
          className="animate-toast-up absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-[#191F28] px-4 py-2.5 text-[13px] font-medium text-white shadow-[0_10px_24px_rgba(25,31,40,0.22)]"
        >
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#3182F6]">
            <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} />
          </span>
          <span>{TOAST_MESSAGES[messageIndex]}</span>
        </div>
      )}
    </div>
  );
}
