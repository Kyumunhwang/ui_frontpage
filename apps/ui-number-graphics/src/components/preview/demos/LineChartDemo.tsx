import { useState } from 'react';

interface Point {
  label: string;
  value: number;
}

const DATASETS: Record<'이번 주' | '지난 주', Point[]> = {
  '이번 주': [
    { label: '월', value: 18 },
    { label: '화', value: 34 },
    { label: '수', value: 29 },
    { label: '목', value: 58 },
    { label: '금', value: 51 },
    { label: '토', value: 78 },
    { label: '일', value: 74 },
  ],
  '지난 주': [
    { label: '월', value: 24 },
    { label: '화', value: 28 },
    { label: '수', value: 42 },
    { label: '목', value: 39 },
    { label: '금', value: 61 },
    { label: '토', value: 56 },
    { label: '일', value: 65 },
  ],
};

export function LineChartDemo() {
  const [period, setPeriod] = useState<'이번 주' | '지난 주'>('이번 주');
  const [smooth, setSmooth] = useState(false);
  const points = DATASETS[period];
  const [activeIdx, setActiveIdx] = useState<number>(points.length - 1);

  const w = 280;
  const h = 152;
  const padX = 16;
  const padY = 20;
  const max = Math.max(...points.map((p) => p.value));
  const min = Math.min(...points.map((p) => p.value)) * 0.72;

  const coords = points.map((p, i) => {
    const x = padX + (i / (points.length - 1)) * (w - padX * 2);
    const y = h - padY - ((p.value - min) / (max - min || 1)) * (h - padY * 2);
    return { ...p, x, y };
  });

  const buildSmoothPath = (pts: typeof coords) => {
    if (pts.length < 2) return '';
    let d = `M${pts[0].x},${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const cx = (p0.x + p1.x) / 2;
      d += ` C${cx},${p0.y} ${cx},${p1.y} ${p1.x},${p1.y}`;
    }
    return d;
  };

  const linePath = smooth
    ? buildSmoothPath(coords)
    : coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c.x},${c.y}`).join(' ');

  const areaPath = `${linePath} L${coords[coords.length - 1].x},${h - padY} L${coords[0].x},${
    h - padY
  } Z`;
  const active = coords[activeIdx] ?? coords[coords.length - 1];

  return (
    <div className="space-y-3 animate-fade-slide-up">
      <div className="rounded-2xl bg-white p-5 shadow-xs border border-[#E5E8EB]/60">
        <div className="flex items-start justify-between mb-2">
          <div>
            <span className="text-xs font-semibold text-[#8B95A1]">{period} 주문</span>
            <div className="text-lg font-extrabold text-[#191F28] tabular-nums mt-0.5">
              {active.label}요일 · <span className="text-[#3182F6]">{active.value}건</span>
            </div>
          </div>

          <div className="inline-flex rounded-xl bg-[#F2F4F6] p-1">
            {(['이번 주', '지난 주'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setPeriod(tab);
                  setActiveIdx(DATASETS[tab].length - 1);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  period === tab
                    ? 'bg-white text-[#191F28] shadow-xs'
                    : 'text-[#8B95A1] hover:text-[#4E5968]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <svg viewBox={`0 0 ${w} ${h}`} className="w-full overflow-visible">
          <defs>
            <linearGradient id="demoLineGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3182F6" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#3182F6" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          <line
            x1={padX}
            y1={h - padY}
            x2={w - padX}
            y2={h - padY}
            stroke="#F2F4F6"
            strokeWidth={1.5}
          />
          <path d={areaPath} fill="url(#demoLineGrad)" className="transition-all duration-300" />
          <path
            d={linePath}
            fill="none"
            stroke="#3182F6"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-300"
          />

          <line
            x1={active.x}
            y1={padY}
            x2={active.x}
            y2={h - padY}
            stroke="#3182F6"
            strokeOpacity={0.25}
            strokeDasharray="3 3"
          />
          <circle
            cx={active.x}
            cy={active.y}
            r={5.5}
            fill="#3182F6"
            stroke="#FFFFFF"
            strokeWidth={2.5}
          />

          {coords.map((c, i) => (
            <g key={c.label}>
              <text
                x={c.x}
                y={h - 4}
                textAnchor="middle"
                fontSize={10.5}
                fontWeight={i === activeIdx ? 700 : 500}
                fill={i === activeIdx ? '#191F28' : '#8B95A1'}
              >
                {c.label}
              </text>
              <rect
                x={c.x - 16}
                y={0}
                width={32}
                height={h}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setActiveIdx(i)}
                onClick={() => setActiveIdx(i)}
              />
            </g>
          ))}
        </svg>
      </div>

      <div className="rounded-2xl bg-white p-4 border border-[#E5E8EB]/60 flex items-center justify-between">
        <span className="text-xs font-semibold text-[#4E5968]">곡선 스타일</span>
        <div className="inline-flex rounded-xl bg-[#F2F4F6] p-1">
          <button
            type="button"
            onClick={() => setSmooth(false)}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
              !smooth ? 'bg-white text-[#191F28] shadow-xs' : 'text-[#8B95A1]'
            }`}
          >
            직선 연결
          </button>
          <button
            type="button"
            onClick={() => setSmooth(true)}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
              smooth ? 'bg-white text-[#191F28] shadow-xs' : 'text-[#8B95A1]'
            }`}
          >
            부드러운 곡선
          </button>
        </div>
      </div>
    </div>
  );
}
