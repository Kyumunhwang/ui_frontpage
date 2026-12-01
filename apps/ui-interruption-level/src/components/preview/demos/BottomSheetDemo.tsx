import { useState } from 'react';
import { MoreHorizontal, Share2, Pencil, Trash2 } from 'lucide-react';

export function BottomSheetDemo() {
  const [open, setOpen] = useState(true);
  const [lastAction, setLastAction] = useState<string | null>(null);

  const handleSelect = (actionName: string) => {
    setLastAction(actionName);
    setOpen(false);
  };

  return (
    <div className="relative flex h-[300px] flex-col justify-between p-5">
      {/* Background Page */}
      <div>
        <div className="flex items-center justify-between rounded-2xl border border-[#EEF0F3] bg-white p-4 shadow-sm">
          <div>
            <p className="text-sm font-bold text-[#191F28]">
              김우디_포트폴리오_v3.pdf
            </p>
            <p className="mt-0.5 text-[11px] text-[#8B95A1]">
              4.2 MB · 방금 수정됨
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="문서 옵션 열기"
            className="rounded-lg bg-[#F2F4F6] p-2 text-[#4E5968] transition hover:bg-[#E5E8EB]"
          >
            <MoreHorizontal className="h-4 w-4" />
          </button>
        </div>

        {lastAction && (
          <div className="mt-3 rounded-xl bg-[#E8F3FF] px-3.5 py-2.5 text-xs font-semibold text-[#1B64DA]">
            선택한 액션: {lastAction}
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => setOpen(true)}
        className="w-full rounded-xl border border-[#E5E8EB] bg-white py-2.5 text-xs font-semibold text-[#4E5968] transition hover:bg-[#F2F4F6]"
      >
        바텀시트 열기
      </button>

      {/* Bottom Sheet Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="animate-fade-in absolute inset-0 z-30 flex items-end bg-[#191F28]/40"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-sheet-up w-full rounded-t-[22px] bg-white px-4 pb-5 pt-2.5 shadow-2xl"
          >
            <div className="mx-auto mb-3 h-1 w-9 rounded-full bg-[#D1D6DB]" />
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => handleSelect('공유하기')}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-[#191F28] transition hover:bg-[#F2F4F6]"
              >
                <Share2 className="h-4 w-4 text-[#4E5968]" />
                <span>공유하기</span>
              </button>
              <button
                type="button"
                onClick={() => handleSelect('이름 바꾸기')}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-[#191F28] transition hover:bg-[#F2F4F6]"
              >
                <Pencil className="h-4 w-4 text-[#4E5968]" />
                <span>이름 바꾸기</span>
              </button>
              <button
                type="button"
                onClick={() => handleSelect('삭제하기')}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-[#F04452] transition hover:bg-[#FFEBEE]"
              >
                <Trash2 className="h-4 w-4 text-[#F04452]" />
                <span>삭제하기</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
