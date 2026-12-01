import { useState } from 'react';

interface SparkRow {
  id: string;
  name: string;
  price: string;
  delta: number;
  series: number[];
}

const PERIOD_ITEMS: Record<'7일' | '30일', SparkRow[]> = {
  '7일': [
    {
      id: 'cardigan',
      name: '니트 가디건',
      price: '32,000원',
      delta: 12,
      series: [20, 26, 23, 35, 33, 42, 48],
    },
    {
      id: 'chair',
      name: '캠핑 의자',
      price: '58,000원',
      delta: -8,
      series: [48, 45, 47, 36, 39, 30, 26],
    },
    {
      id: 'tumbler',
      name: '보온 텀블러',
      price: '24,000원',
      delta: 19,
      series: [14, 18, 22, 21, 29, 34, 41],
    },
  ],
  '30일': [
    {
      id: 'cardigan',
      name: '니트 가디건',
      price: '32,000원',
      delta: 24,
      series: [15, 19, 25, 29, 34, 41, 52],
    },
    {
      id: 'chair',
      name: '캠핑 의자',
      price: '58,000원',
      delta: 5,
      series: [30, 28, 32, 31, 35, 36, 38],
    },
    {
      id: 'tumbler',
      name: '보온 텀블러',
      price: '24,000원',
      delta: -4,
      series: [36, 34, 33, 31, 32, 29, 28],
    },
  ],
};

function MiniSparkline({
  data,
  positive,
  activePoint,
  onHoverPoint,
}: {
  data: number[];
  positive: boolean;
  activePoint: number | null;
  onHoverPoint: (idx: number | null) => void;
}) {
  const w = 88;
  const h = 30;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const color = positive ? '#3182F6' : '#F04452';

  const coords = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - 5 - ((v - min) / (max - min || 1)) * (h - 10);
    return { x, y, v };
  });

  const path = coords
    .map((c, i) => `${i === 0 ? 'M' : 'L'}${c.x.toFixed(1)},${c.y.toFixed(1)}`)
    .join(' ');

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="w-22 h-8 overflow-visible shrink-0"
      onMouseLeave={() => onHoverPoint(null)}
    >
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {activePoint !== null && coords[activePoint] && (
        <circle
          cx={coords[activePoint].x}
          cy={coords[activePoint].y}
          r={3.5}
          fill={color}
          stroke="#FFFFFF"
          strokeWidth={1.5}
        />
      )}
      {coords.map((c, i) => (
        <rect
          key={i}
          x={c.x - 6}
          y={0}
          width={12}
          height={h}
          fill="transparent"
          className="cursor-pointer"
          onMouseEnter={() => onHoverPoint(i)}
        />
      ))}
    </svg>
  );
}

export function SparklineDemo() {
  const [range, setRange] = useState<'7일' | '30일'>('7일');
  const [hoverInfo, setHoverInfo] = useState<{ id: string; idx: number } | null>(null);
  const rows = PERIOD_ITEMS[range];

  return (
    <div className="space-y-3 animate-fade-slide-up">
      <div className="rounded-2xl bg-white p-5 shadow-xs border border-[#E5E8EB]/60">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-[#8B95A1]">인기 사례</span>
          <div className="inline-flex rounded-xl bg-[#F2F4F6] p-1">
            {(['7일', '30일'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setRange(tab)}
                className={`px-2.5 py-0.5 rounded-lg text-[11px] font-semibold transition-all ${
                  range === tab ? 'bg-white text-[#191F28] shadow-xs' : 'text-[#8B95A1]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-[#F2F4F6]">
          {rows.map((item) => {
            const pos = item.delta >= 0;
            const activePt = hoverInfo?.id === item.id ? hoverInfo.idx : null;
            return (
              <div
                key={item.id}
                className="py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[#191F28] truncate">{item.name}</div>
                  <div className="text-xs text-[#8B95A1] tabular-nums mt-0.5">
                    {activePt !== null
                      ? `${activePt + 1}일차 지수 ${item.series[activePt]}`
                      : item.price}
                  </div>
                </div>

                <MiniSparkline
                  data={item.series}
                  positive={pos}
                  activePoint={activePt}
                  onHoverPoint={(idx) =>
                    setHoverInfo(idx === null ? null : { id: item.id, idx })
                  }
                />

                <span
                  className={`w-12 text-right text-xs font-bold tabular-nums ${
                    pos ? 'text-[#3182F6]' : 'text-[#F04452]'
                  }`}
                >
                  {pos ? `+${item.delta}%` : `${item.delta}%`}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <p className="text-[11px] text-[#8B95A1] px-1">
        각 상품 옆의 작은 선 위에 마우스를 올리면 일자별 지수를 확인할 수 있습니다.
      </p>
    </div>
  );
}
