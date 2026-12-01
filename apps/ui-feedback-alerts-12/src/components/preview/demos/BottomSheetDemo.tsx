import { useState } from 'react';
import { Flag, MoreHorizontal, Share2 } from 'lucide-react';

export function BottomSheetDemo() {
  const [open, setOpen] = useState(true);
  const [selectedAction, setSelectedAction] = useState<string | null>(null);

  const handleSelect = (action: string) => {
    setSelectedAction(action);
    setOpen(false);
  };

  return (
    <div className="relative flex h-full flex-col justify-between bg-[#F7F8FA] p-5">
      <div className="space-y-3">
        <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#E5E8EB]/70">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-full bg-[#E8F3FF]" />
              <div>
                <p className="text-xs font-bold text-[#191F28]">디자인 시스템 인사이트</p>
                <p className="text-[11px] text-[#8B95A1]">방금 전 · 커뮤니티</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="더보기 옵션 열기"
              className="rounded-full p-1.5 text-[#4E5968] transition hover:bg-[#F2F4F6]"
            >
              <MoreHorizontal className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-3 space-y-2">
            <div className="h-2.5 w-full rounded-full bg-[#F2F4F6]" />
            <div className="h-2.5 w-3/4 rounded-full bg-[#F2F4F6]" />
          </div>
        </div>

        {selectedAction && (
          <div className="rounded-2xl bg-[#E8F3FF] px-4 py-3 text-xs font-semibold text-[#1B64DA]">
            ‘{selectedAction}’ 액션을 선택했어요.
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => setOpen(true)}
        className="w-full rounded-2xl bg-[#3182F6] py-3.5 text-xs font-bold text-white transition hover:bg-[#1B64DA] active:scale-[0.98]"
      >
        바텀시트 올리기
      </button>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="absolute inset-0 z-20 flex items-end bg-[#191F28]/45 backdrop-blur-[1px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="게시글 옵션"
            className="animate-sheetUp w-full rounded-t-[26px] bg-white px-4 pb-6 pt-3 shadow-[0_-10px_30px_rgba(0,0,0,0.16)]"
          >
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[#D1D6DB]" />
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => handleSelect('공유하기')}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold text-[#191F28] transition hover:bg-[#F2F4F6]"
              >
                <Share2 className="h-4 w-4 text-[#4E5968]" />
                공유하기
              </button>
              <button
                type="button"
                onClick={() => handleSelect('신고하기')}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold text-[#F04452] transition hover:bg-[#FFF5F6]"
              >
                <Flag className="h-4 w-4" />
                신고하기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
