import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

export function DimDemo() {
  const [open, setOpen] = useState(true);
  const [allowBackdropClose, setAllowBackdropClose] = useState(true);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open && allowBackdropClose) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, allowBackdropClose]);

  return (
    <div className="space-y-3 p-4">
      <div className="flex items-center justify-between">
        <label className="flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold text-[#4E5968]">
          <input
            type="checkbox"
            checked={allowBackdropClose}
            onChange={(e) => setAllowBackdropClose(e.target.checked)}
            className="h-3.5 w-3.5 rounded accent-[#3182F6]"
          />
          배경(딤) 클릭 닫기 허용
        </label>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-lg bg-[#3182F6] px-2.5 py-1 text-[11px] font-bold text-white"
        >
          팝업 띄우기
        </button>
      </div>

      <div className="relative h-64 overflow-hidden rounded-2xl border border-[#E5E8EB] bg-white p-4">
        <div className="space-y-2.5">
          <div className="h-4 w-28 rounded bg-[#E5E8EB]" />
          <div className="h-3 w-full rounded bg-[#F2F4F6]" />
          <div className="h-3 w-5/6 rounded bg-[#F2F4F6]" />
          <div className="mt-4 rounded-xl border border-[#E5E8EB] p-3">
            <p className="text-xs font-bold text-[#191F28]">QA마켓 티셔츠 · 18,000원</p>
            <p className="mt-1 text-[11px] text-[#8B95A1]">배경 화면 콘텐츠 (딤 활성화 시 조작 차단)</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="w-full rounded-xl bg-[#E8F3FF] py-2 text-xs font-bold text-[#3182F6]"
          >
            주문 확인 팝업 열기
          </button>
        </div>

        {open && (
          <div
            role="dialog"
            aria-modal="true"
            onClick={() => {
              if (allowBackdropClose) setOpen(false);
            }}
            className="absolute inset-0 z-20 flex items-center justify-center bg-[#191F28]/55 p-4 backdrop-blur-[1px] transition-opacity"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[220px] rounded-2xl bg-white p-4 text-center shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="닫기"
                className="absolute right-3 top-3 rounded-full p-1 text-[#8B95A1] hover:bg-[#F2F4F6]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
              <p className="mt-1 text-sm font-extrabold text-[#191F28]">팝업</p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-[#4E5968]">
                어두운 딤 막이 시선을 전경 팝업에 집중시킵니다.
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="mt-3.5 w-full rounded-xl bg-[#3182F6] py-2 text-xs font-bold text-white hover:bg-[#1B64DA]"
              >
                확인
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
