import { useState } from 'react';
import { HardDriveDownload } from 'lucide-react';

type TimeUnit = 'sec' | 'min' | 'hour';

export function ThroughputDemo() {
  const [rpmK, setRpmK] = useState(72); // 72k requests / min (1,200 TPS)
  const [payloadKb, setPayloadKb] = useState(24);
  const [unit, setUnit] = useState<TimeUnit>('min');

  const maxRpmK = 120;
  const fillPct = Math.min(100, Math.round((rpmK / maxRpmK) * 100));

  const formatMetric = () => {
    if (unit === 'sec') return `${((rpmK * 1000) / 60).toFixed(0)}건`;
    if (unit === 'min') return `${rpmK}k`;
    return `${((rpmK * 60) / 1000).toFixed(2)}M`;
  };

  const bandwidthMbps = Number((((rpmK * 1000) / 60) * payloadKb * 8 / 1000).toFixed(1));

  return (
    <div className="space-y-5">
      <div className="mx-auto max-w-sm rounded-3xl border border-[#E5E8EB] bg-white p-6 text-center shadow-sm">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 rounded-lg bg-[#E8F3FF] px-2.5 py-1 text-[11px] font-bold text-[#1B64DA]">
            <HardDriveDownload className="h-3 w-3" />
            대역폭 {bandwidthMbps} Mbps
          </span>
          <span className="text-[11px] font-semibold text-[#8B95A1]">
            목표 대비 {fillPct}%
          </span>
        </div>

        <div className="my-10 flex items-center gap-3">
          <span className="w-10 shrink-0 text-left text-xs font-bold text-[#4E5968]">
            {unit === 'sec' ? '초당' : unit === 'min' ? '분당' : '시간당'}
          </span>
          <div className="h-5 flex-1 overflow-hidden rounded-full bg-[#F2F4F6]">
            <div
              className="h-full rounded-full bg-[#3182F6] transition-all duration-300"
              style={{ width: `${fillPct}%` }}
            />
          </div>
          <span className="w-14 shrink-0 text-right text-sm font-extrabold text-[#3182F6] tabular-nums">
            {formatMetric()}
          </span>
        </div>

        <p className="mt-4 text-xs font-semibold text-[#4E5968]">시간당 처리한 양</p>
      </div>

      <div className="rounded-2xl border border-[#E5E8EB] bg-[#F9FAFB] p-4 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#191F28]">집계 시간 단위</span>
          <div className="flex gap-1 rounded-xl border border-[#E5E8EB] bg-white p-1">
            {(
              [
                { id: 'sec', label: '초당' },
                { id: 'min', label: '분당' },
                { id: 'hour', label: '시간당' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setUnit(item.id)}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  unit === item.id
                    ? 'bg-[#3182F6] text-white'
                    : 'text-[#4E5968] hover:bg-[#F2F4F6]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-1 flex justify-between text-xs">
            <span className="font-semibold text-[#4E5968]">분당 처리 건수</span>
            <span className="font-mono font-bold text-[#191F28]">
              {(rpmK * 1000).toLocaleString()}건/분
            </span>
          </div>
          <input
            type="range"
            min="12"
            max="120"
            step="6"
            value={rpmK}
            onChange={(e) => setRpmK(Number(e.target.value))}
            className="w-full accent-[#3182F6]"
            aria-label="분당 처리 건수 슬라이더"
          />
        </div>

        <div>
          <div className="mb-1 flex justify-between text-xs">
            <span className="font-semibold text-[#4E5968]">평균 응답 Payload 크기</span>
            <span className="font-mono font-bold text-[#3182F6]">{payloadKb} KB</span>
          </div>
          <input
            type="range"
            min="4"
            max="128"
            step="4"
            value={payloadKb}
            onChange={(e) => setPayloadKb(Number(e.target.value))}
            className="w-full accent-[#3182F6]"
            aria-label="Payload 크기 슬라이더"
          />
        </div>
      </div>
    </div>
  );
}
