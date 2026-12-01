import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

export function ProgressRingDemo() {
  const [total, setTotal] = useState(5);
  const [done, setDone] = useState(4);

  const safeDone = Math.min(done, total);
  const pct = Math.round((safeDone / Math.max(1, total)) * 100);
  const r = 34;
  const c = 2 * Math.PI * r;
  const dash = (pct / 100) * c;

  return (
    <div className="space-y-3 animate-fade-slide-up">
      <div className="rounded-2xl bg-white p-5 shadow-xs border border-[#E5E8EB]/60 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="relative w-20 h-20 shrink-0">
            <svg viewBox="0 0 88 88" className="w-full h-full -rotate-90">
              <circle cx={44} cy={44} r={r} fill="none" stroke="#E5E8EB" strokeWidth={8} />
              <circle
                cx={44}
                cy={44}
                r={r}
                fill="none"
                stroke="#3182F6"
                strokeWidth={8}
                strokeLinecap="round"
                strokeDasharray={`${dash} ${c}`}
                className="transition-all duration-300"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-sm font-extrabold text-[#191F28] tabular-nums">
              {pct}%
            </span>
          </div>

          <div>
            <div className="text-xs font-medium text-[#8B95A1]">이번 달 판매</div>
            <div className="text-base font-extrabold text-[#191F28] mt-0.5 tabular-nums">
              {total}건 중 {safeDone}건
            </div>
            <div className="text-[11px] font-semibold text-[#3182F6] mt-1">
              {safeDone === total ? '목표를 모두 달성했어요!' : `목표까지 ${total - safeDone}건 남음`}
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-4 border border-[#E5E8EB]/60 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#4E5968]">완료 건수 조절</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDone((v) => Math.max(0, v - 1))}
              className="w-8 h-8 rounded-xl bg-[#F2F4F6] text-[#4E5968] flex items-center justify-center hover:bg-[#E5E8EB] active:scale-95 transition-all"
              aria-label="완료 건수 감소"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-10 text-center text-sm font-bold text-[#191F28] tabular-nums">
              {safeDone}건
            </span>
            <button
              type="button"
              onClick={() => setDone((v) => Math.min(total, v + 1))}
              className="w-8 h-8 rounded-xl bg-[#E8F3FF] text-[#3182F6] flex items-center justify-center hover:bg-[#D0E4FF] active:scale-95 transition-all"
              aria-label="완료 건수 증가"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-[#F2F4F6]">
          <span className="text-xs font-semibold text-[#4E5968]">목표 건수</span>
          <div className="flex gap-1.5">
            {[5, 10, 20].map((target) => (
              <button
                key={target}
                type="button"
                onClick={() => {
                  setTotal(target);
                  setDone((prev) => Math.min(prev, target));
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold tabular-nums transition-all ${
                  total === target
                    ? 'bg-[#3182F6] text-white'
                    : 'bg-[#F2F4F6] text-[#4E5968] hover:bg-[#E5E8EB]'
                }`}
              >
                {target}건
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
