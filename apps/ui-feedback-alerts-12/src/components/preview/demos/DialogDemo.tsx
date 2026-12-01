import { useState } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export function DialogDemo() {
  const [open, setOpen] = useState(true);
  const [result, setResult] = useState<'none' | 'cancelled' | 'deleted'>('none');

  return (
    <div className="relative flex h-full flex-col justify-between bg-[#F7F8FA] p-5">
      <div className="space-y-3">
        <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#E5E8EB]/70">
          <p className="text-xs font-bold text-[#191F28]">프로젝트: 2026 리뉴얼 시안</p>
          <p className="mt-1 text-[11px] text-[#8B95A1]">최근 수정: 방금 전 · 팀원 4명 공유 중</p>
          <div className="mt-4 flex items-center justify-between rounded-xl bg-[#FFF5F6] px-3 py-2.5">
            <span className="text-[11px] font-semibold text-[#F04452]">위험 작업</span>
            <button
              type="button"
              onClick={() => {
                setResult('none');
                setOpen(true);
              }}
              className="rounded-lg bg-[#F04452] px-3 py-1.5 text-[11px] font-bold text-white transition active:scale-95"
            >
              프로젝트 삭제
            </button>
          </div>
        </div>

        {result !== 'none' && (
          <div
            className={`flex items-center justify-between rounded-2xl px-4 py-3 text-xs font-semibold ${
              result === 'deleted'
                ? 'bg-[#FFF0F1] text-[#F04452]'
                : 'bg-white text-[#4E5968] ring-1 ring-[#E5E8EB]'
            }`}
          >
            <span>
              {result === 'deleted' ? '삭제를 선택해 항목이 제거되었어요.' : '취소를 선택해 안전하게 유지했어요.'}
            </span>
            <button
              type="button"
              onClick={() => {
                setResult('none');
                setOpen(true);
              }}
              className="ml-2 shrink-0 text-[#3182F6]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>

      <div className="rounded-xl bg-white p-3.5 text-[11px] leading-relaxed text-[#4E5968] ring-1 ring-[#E5E8EB]">
        <AlertTriangle className="mr-1 inline h-3.5 w-3.5 text-[#F04452]" />
        파괴적 분기(삭제·탈퇴)는 반드시 2버튼 알럿으로 재확인합니다.
      </div>

      {open && (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="demo-dialog-title"
          className="absolute inset-0 z-20 flex items-center justify-center bg-[#191F28]/45 p-6 backdrop-blur-[1px]"
        >
          <div className="animate-popIn w-full max-w-[260px] overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div className="px-5 py-6 text-center">
              <h3 id="demo-dialog-title" className="text-[15px] font-bold text-[#191F28]">
                삭제할까요?
              </h3>
              <p className="mt-1.5 text-xs text-[#8B95A1]">되돌릴 수 없어요</p>
            </div>
            <div className="grid grid-cols-2 border-t border-[#E5E8EB]">
              <button
                type="button"
                onClick={() => {
                  setResult('cancelled');
                  setOpen(false);
                }}
                className="py-3.5 text-xs font-semibold text-[#4E5968] transition hover:bg-[#F7F8FA]"
              >
                취소
              </button>
              <button
                type="button"
                onClick={() => {
                  setResult('deleted');
                  setOpen(false);
                }}
                className="border-l border-[#E5E8EB] py-3.5 text-xs font-bold text-[#F04452] transition hover:bg-[#FFF5F6]"
              >
                삭제
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
