import { useState } from 'react';
import { ShieldAlert } from 'lucide-react';

export function ErrorRateDemo() {
  const [rate, setRate] = useState(0.2);
  const totalRequests = 10000;
  const failedRequests = Math.round((totalRequests * rate) / 100);
  const sloLimit = 1.0;
  const sloBreached = rate >= sloLimit;

  const radius = 64;
  const arcLength = Math.PI * radius;
  const visualRatio = Math.min(1, Math.max(0.03, rate / 5.0));
  const dashOffset = arcLength * (1 - visualRatio);

  return (
    <div className="space-y-5">
      <div className="mx-auto max-w-sm rounded-3xl border border-[#E5E8EB] bg-white p-6 text-center shadow-sm">
        <div className="flex items-center justify-between">
          <span className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-bold text-[#4E5968]">
            실패 {failedRequests.toLocaleString()} / 10,000건
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold ${
              sloBreached
                ? 'bg-[#FFF0F1] text-[#F04452]'
                : 'bg-[#E8F3FF] text-[#1B64DA]'
            }`}
          >
            <ShieldAlert className="h-3 w-3" />
            {sloBreached ? 'SLO 초과 (Fail)' : 'SLO 1.0% 이내 통과'}
          </span>
        </div>

        <div className="relative mx-auto mt-4 flex h-32 w-52 items-end justify-center">
          <svg viewBox="0 0 160 94" className="h-full w-full overflow-visible">
            <path
              d="M 16 80 A 64 64 0 0 1 144 80"
              fill="none"
              stroke="#E5E8EB"
              strokeWidth="16"
              strokeLinecap="round"
            />
            <path
              d="M 16 80 A 64 64 0 0 1 144 80"
              fill="none"
              stroke="#F04452"
              strokeWidth="16"
              strokeLinecap="round"
              strokeDasharray={arcLength}
              strokeDashoffset={dashOffset}
              className="transition-all duration-300 ease-out"
            />
          </svg>
          <div className="absolute bottom-1 flex flex-col items-center">
            <span className="text-3xl font-extrabold tracking-tight text-[#F04452]">
              {rate.toFixed(1)}%
            </span>
            <span className="mt-0.5 text-xs font-medium text-[#8B95A1]">
              실패 / 전체 요청
            </span>
          </div>
        </div>

        <p className="mt-4 text-xs font-semibold text-[#4E5968]">실패 비율</p>
      </div>

      <div className="rounded-2xl border border-[#E5E8EB] bg-[#F9FAFB] p-4 space-y-3">
        <div className="flex justify-between text-xs">
          <span className="font-semibold text-[#4E5968]">장애 주입 (Fault Injection) 비율</span>
          <span className="font-mono font-bold text-[#F04452]">{rate.toFixed(1)}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="5"
          step="0.1"
          value={rate}
          onChange={(e) => setRate(Number(e.target.value))}
          className="w-full accent-[#F04452]"
          aria-label="에러율 조절 슬라이더"
        />

        <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
          <div className="rounded-xl border border-[#E5E8EB] bg-white p-2">
            <div className="text-[#8B95A1]">502 Bad GW</div>
            <div className="mt-0.5 font-mono font-bold text-[#191F28]">
              {Math.round(failedRequests * 0.45)}건
            </div>
          </div>
          <div className="rounded-xl border border-[#E5E8EB] bg-white p-2">
            <div className="text-[#8B95A1]">504 Timeout</div>
            <div className="mt-0.5 font-mono font-bold text-[#191F28]">
              {Math.round(failedRequests * 0.4)}건
            </div>
          </div>
          <div className="rounded-xl border border-[#E5E8EB] bg-white p-2">
            <div className="text-[#8B95A1]">500 Error</div>
            <div className="mt-0.5 font-mono font-bold text-[#191F28]">
              {Math.max(0, failedRequests - Math.round(failedRequests * 0.85))}건
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
