import { useState } from 'react';
import { Clock3 } from 'lucide-react';

export function SoakTestDemo() {
  const [hours, setHours] = useState(24);
  const [hasMemoryLeak, setHasMemoryLeak] = useState(true);

  const progressRatio = hours / 48;
  const endX = 20 + progressRatio * 200;
  const leakSlopeY = hasMemoryLeak ? 88 - progressRatio * 46 : 86;
  const currentMemPct = hasMemoryLeak
    ? Math.min(98, Math.round(42 + progressRatio * 48))
    : 44;

  return (
    <div className="space-y-5">
      <div className="mx-auto max-w-sm rounded-3xl border border-[#E5E8EB] bg-white p-6 text-center shadow-sm">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-bold text-[#4E5968]">
            <Clock3 className="h-3 w-3" />
            경과 {hours}시간
          </span>
          <span
            className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
              hasMemoryLeak
                ? 'bg-[#FFF0F1] text-[#F04452]'
                : 'bg-[#E8F3FF] text-[#1B64DA]'
            }`}
          >
            힙 메모리 {currentMemPct}%
          </span>
        </div>

        <svg viewBox="0 0 240 126" className="mt-4 w-full">
          <line x1="20" y1="102" x2="224" y2="102" stroke="#333D4B" strokeWidth="1.5" />
          <line x1="20" y1="14" x2="20" y2="102" stroke="#333D4B" strokeWidth="1.5" />

          {/* Steady TPS / Latency baseline (Blue flat) */}
          <line
            x1="20"
            y1="52"
            x2={endX}
            y2="52"
            stroke="#3182F6"
            strokeWidth="2.75"
            strokeLinecap="round"
          />

          {/* Memory line (Red climbing when leak exists) */}
          <line
            x1="20"
            y1="88"
            x2={endX}
            y2={leakSlopeY}
            stroke={hasMemoryLeak ? '#F04452' : '#10B981'}
            strokeWidth="2.25"
            strokeLinecap="round"
          />

          <text
            x="156"
            y="44"
            fontSize="9.5"
            fontWeight="800"
            fill={hasMemoryLeak ? '#F04452' : '#10B981'}
          >
            {hasMemoryLeak ? '메모리 증가' : '메모리 안정'}
          </text>
          <text x="108" y="119" fontSize="9.5" fontWeight="600" fill="#4E5968">
            {hours}시간
          </text>
        </svg>

        <p className="mt-2 text-xs font-semibold text-[#4E5968]">오래 돌려도</p>
      </div>

      <div className="rounded-2xl border border-[#E5E8EB] bg-[#F9FAFB] p-4 space-y-3">
        <div>
          <div className="mb-1 flex justify-between text-xs">
            <span className="font-semibold text-[#4E5968]">장기 연속 부하 시간 (Soak Window)</span>
            <span className="font-mono font-bold text-[#191F28]">{hours}시간 연속</span>
          </div>
          <input
            type="range"
            min="4"
            max="48"
            step="4"
            value={hours}
            onChange={(e) => setHours(Number(e.target.value))}
            className="w-full accent-[#3182F6]"
            aria-label="내구성 테스트 시간 슬라이더"
          />
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#4E5968]">메모리 누수 시나리오</span>
          <button
            type="button"
            onClick={() => setHasMemoryLeak((prev) => !prev)}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
              hasMemoryLeak
                ? 'bg-[#FFF0F1] text-[#F04452] hover:bg-[#FFE0E3]'
                : 'bg-[#E8F3FF] text-[#1B64DA] hover:bg-[#D5E8FF]'
            }`}
          >
            {hasMemoryLeak ? '누수 패치(GC 정상화) 적용' : '메모리 누수(Leak) 재현'}
          </button>
        </div>
      </div>
    </div>
  );
}
