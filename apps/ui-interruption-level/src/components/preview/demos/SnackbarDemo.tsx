import { useEffect, useState } from 'react';
import { Trash2, RotateCcw } from 'lucide-react';

export function SnackbarDemo() {
  const [deleted, setDeleted] = useState(true);
  const [snackbarOpen, setSnackbarOpen] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(5);

  useEffect(() => {
    if (!snackbarOpen) return;
    setSecondsLeft(5);

    const countdown = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(countdown);
          setSnackbarOpen(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(countdown);
  }, [snackbarOpen, deleted]);

  const handleDelete = () => {
    setDeleted(true);
    setSnackbarOpen(true);
  };

  const handleUndo = () => {
    setDeleted(false);
    setSnackbarOpen(false);
  };

  return (
    <div className="relative flex h-[300px] flex-col justify-between p-5">
      <div className="space-y-2.5">
        <div className="text-xs font-semibold text-[#8B95A1]">내 지원서 목록</div>

        {/* Target Item: A사 지원서 */}
        <div
          className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 transition ${
            deleted
              ? 'border-dashed border-[#D1D6DB] bg-[#F2F4F6]/70'
              : 'border-[#E5E8EB] bg-white shadow-sm'
          }`}
        >
          <div>
            <p
              className={`text-sm font-semibold transition ${
                deleted ? 'text-[#8B95A1] line-through' : 'text-[#191F28]'
              }`}
            >
              A사 지원서
            </p>
            <p className="mt-0.5 text-[11px] text-[#8B95A1]">
              {deleted ? '휴지통으로 이동됨 (되돌리기 가능)' : '최근 수정 · 2분 전'}
            </p>
          </div>

          {!deleted ? (
            <button
              type="button"
              onClick={handleDelete}
              className="flex items-center gap-1 rounded-lg bg-[#FFEBEE] px-2.5 py-1.5 text-xs font-semibold text-[#F04452] transition hover:bg-[#FFD9DE]"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>삭제</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleUndo}
              className="flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-[#3182F6] shadow-sm transition hover:bg-[#E8F3FF]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>복구</span>
            </button>
          )}
        </div>

        {/* Secondary Item */}
        <div className="flex items-center justify-between rounded-2xl border border-[#EEF0F3] bg-white px-4 py-3 opacity-80">
          <div>
            <p className="text-sm font-semibold text-[#191F28]">B사 지원서</p>
            <p className="mt-0.5 text-[11px] text-[#8B95A1]">작성 중 · 78% 완료</p>
          </div>
          <span className="rounded-full bg-[#E8F3FF] px-2 py-0.5 text-[11px] font-semibold text-[#3182F6]">
            진행 중
          </span>
        </div>
      </div>

      {/* Snackbar Bar */}
      {snackbarOpen ? (
        <div
          role="status"
          aria-live="polite"
          className="animate-snackbar-up flex items-center justify-between rounded-xl bg-[#191F28] px-4 py-3 text-[13px] text-white shadow-lg"
        >
          <div className="flex items-center gap-2">
            <span className="font-medium">지원서를 삭제했어요</span>
            <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-[#B0B8C1] tabular-nums">
              {secondsLeft}s
            </span>
          </div>
          <button
            type="button"
            onClick={handleUndo}
            className="font-bold text-[#4E9AF8] transition hover:text-[#82B8FF]"
          >
            되돌리기
          </button>
        </div>
      ) : (
        <div className="text-center text-[11px] text-[#8B95A1]">
          상단 <strong>삭제</strong> 버튼을 눌러 스낵바와 되돌리기 타이머를 확인해 보세요.
        </div>
      )}
    </div>
  );
}
