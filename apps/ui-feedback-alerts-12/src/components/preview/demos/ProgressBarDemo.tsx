import { useEffect, useState } from 'react';
import { CheckCircle2, Play, RotateCcw, UploadCloud } from 'lucide-react';

export function ProgressBarDemo() {
  const [percent, setPercent] = useState(65);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (percent >= 100) {
      setRunning(false);
      return;
    }
    const timer = setTimeout(() => {
      setPercent((prev) => Math.min(100, prev + 5));
    }, 140);
    return () => clearTimeout(timer);
  }, [running, percent]);

  const completedFiles = percent >= 100 ? 3 : percent >= 50 ? 2 : percent >= 20 ? 1 : 0;

  return (
    <div className="flex h-full flex-col justify-between bg-[#F7F8FA] p-5">
      <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-[#E5E8EB]/70">
        <div className="mb-4 flex items-center gap-2.5">
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-xl ${
              percent >= 100 ? 'bg-[#E8F3FF] text-[#3182F6]' : 'bg-[#F2F4F6] text-[#4E5968]'
            }`}
          >
            {percent >= 100 ? (
              <CheckCircle2 className="h-5 w-5" />
            ) : (
              <UploadCloud className="h-5 w-5" />
            )}
          </div>
          <div>
            <p className="text-xs font-bold text-[#191F28]">
              {percent >= 100 ? '업로드 완료' : '사진 백업'}
            </p>
            <p className="text-[11px] text-[#8B95A1]">고화질 원본 전송 중</p>
          </div>
        </div>

        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="font-bold text-[#191F28]">
            {percent >= 100 ? '완료됨' : '업로드 중'}
          </span>
          <span className="font-extrabold text-[#3182F6]">{percent}%</span>
        </div>

        <div
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          className="h-3 w-full overflow-hidden rounded-full bg-[#E5E8EB]"
        >
          <div
            className="h-full rounded-full bg-[#3182F6] transition-all duration-200 ease-out"
            style={{ width: `${percent}%` }}
          />
        </div>

        <p className="mt-2.5 text-center text-[11px] font-medium text-[#8B95A1]">
          3개 중 {completedFiles}개
        </p>
      </div>

      <div className="space-y-2 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#E5E8EB]/70">
        <p className="text-xs font-bold text-[#191F28]">진행 시뮬레이션</p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              if (percent >= 100) setPercent(0);
              setRunning(true);
            }}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#3182F6] py-2.5 text-xs font-bold text-white transition hover:bg-[#1B64DA]"
          >
            <Play className="h-3.5 w-3.5" />
            {percent >= 100 ? '다시 전송' : running ? '진행 중...' : '100%까지 실행'}
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setPercent(65);
            }}
            className="flex items-center justify-center gap-1 rounded-xl bg-[#F2F4F6] px-3.5 py-2.5 text-xs font-bold text-[#4E5968] transition hover:bg-[#E5E8EB]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            65%
          </button>
        </div>
      </div>
    </div>
  );
}
