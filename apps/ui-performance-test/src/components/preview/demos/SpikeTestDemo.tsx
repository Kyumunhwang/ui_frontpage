import { useState } from 'react';
import { Flame, ShieldCheck } from 'lucide-react';

export function SpikeTestDemo() {
  const [spikeMultiplier, setSpikeMultiplier] = useState<1 | 5 | 10>(10);
  const [autoScaleOn, setAutoScaleOn] = useState(true);

  const peakY = spikeMultiplier === 10 ? 18 : spikeMultiplier === 5 ? 46 : 84;
  const recoveryWidth = autoScaleOn ? 18 : 54;
  const tailX = 112 + recoveryWidth;

  return (
    <div className="space-y-5">
      <div className="mx-auto max-w-sm rounded-3xl border border-[#E5E8EB] bg-white p-6 text-center shadow-sm">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 rounded-lg bg-[#FFF0F1] px-2.5 py-1 text-[11px] font-bold text-[#F04452]">
            <Flame className="h-3 w-3" />
            순간 {spikeMultiplier}배 폭주
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold ${
              autoScaleOn ? 'bg-[#E8F3FF] text-[#1B64DA]' : 'bg-[#FFF0F1] text-[#F04452]'
            }`}
          >
            <ShieldCheck className="h-3 w-3" />
            {autoScaleOn ? '오토스케일 활성' : '고정 Pod (지연)'}
          </span>
        </div>

        <svg viewBox="0 0 240 128" className="mt-4 w-full">
          <line x1="18" y1="102" x2="224" y2="102" stroke="#333D4B" strokeWidth="1.5" />
          <line x1="18" y1="12" x2="18" y2="102" stroke="#333D4B" strokeWidth="1.5" />

          <path
            d={`M 18 86 L 82 86 L 102 ${peakY} L ${tailX} 86 L 222 86`}
            fill="none"
            stroke="#F04452"
            strokeWidth="2.75"
            strokeLinejoin="round"
            strokeLinecap="round"
            className="transition-all duration-300"
          />

          <text x="84" y="120" fontSize="10" fontWeight="800" fill="#F04452">
            순간 폭주
          </text>
        </svg>

        <p className="mt-2 text-xs font-semibold text-[#4E5968]">갑자기 몰릴 때</p>
      </div>

      <div className="rounded-2xl border border-[#E5E8EB] bg-[#F9FAFB] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-[#191F28]">트래픽 스파이크 강도</span>
          <div className="flex gap-1.5">
            {(
              [
                { v: 1, label: '평상시 1x' },
                { v: 5, label: '이벤트 5x' },
                { v: 10, label: '선착순 10x' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.v}
                type="button"
                onClick={() => setSpikeMultiplier(opt.v)}
                className={`rounded-xl px-2.5 py-1.5 text-xs font-bold transition ${
                  spikeMultiplier === opt.v
                    ? 'bg-[#F04452] text-white'
                    : 'border border-[#E5E8EB] bg-white text-[#4E5968] hover:bg-[#F2F4F6]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#E5E8EB] bg-white px-3.5 py-2.5 text-xs">
          <span className="font-semibold text-[#191F28]">
            대기열 · 오토스케일링(HPA) 완충 활성화
          </span>
          <input
            type="checkbox"
            checked={autoScaleOn}
            onChange={(e) => setAutoScaleOn(e.target.checked)}
            className="h-4 w-4 accent-[#3182F6]"
          />
        </label>
      </div>
    </div>
  );
}
