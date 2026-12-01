import { useState } from 'react';

interface BarItem {
  label: string;
  value: number;
}

const PRESETS: Record<string, BarItem[]> = {
  주간: [
    { label: '월', value: 44 },
    { label: '화', value: 68 },
    { label: '수', value: 52 },
    { label: '목', value: 94 },
    { label: '금', value: 62 },
  ],
  월간: [
    { label: '1주', value: 58 },
    { label: '2주', value: 76 },
    { label: '3주', value: 89 },
    { label: '4주', value: 64 },
    { label: '5주', value: 97 },
  ],
};

export function BarChartDemo() {
  const [preset, setPreset] = useState<'주간' | '월간'>('주간');
  const [bars, setBars] = useState<BarItem[]>(PRESETS['주간']);
  const [selectedIdx, setSelectedIdx] = useState<number>(3);

  const maxVal = Math.max(...bars.map((b) => b.value), 10);
  const width = 280;
  const height = 166;
  const padBottom = 26;
  const chartH = height - padBottom - 26;
  const barW = 30;
  const gap = (width - bars.length * barW) / (bars.length + 1);

  const handlePreset = (next: '주간' | '월간') => {
    setPreset(next);
    const nextBars = PRESETS[next];
    setBars(nextBars);
    const maxIdx = nextBars.reduce(
      (best, cur, idx, arr) => (cur.value > arr[best].value ? idx : best),
      0
    );
    setSelectedIdx(maxIdx);
  };

  const updateSelectedValue = (nextVal: number) => {
    setBars((prev) =>
      prev.map((item, idx) => (idx === selectedIdx ? { ...item, value: nextVal } : item))
    );
  };

  const activeItem = bars[selectedIdx] ?? bars[0];

  return (
    <div className="space-y-3 animate-fade-slide-up">
      <div className="rounded-2xl bg-white p-5 shadow-xs border border-[#E5E8EB]/60">
        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-xs font-semibold text-[#8B95A1]">{preset} 방문자</span>
            <div className="text-lg font-extrabold text-[#191F28] tabular-nums mt-0.5">
              {activeItem.label} ·{' '}
              <span className="text-[#3182F6]">{activeItem.value}만명</span>
            </div>
          </div>

          <div className="inline-flex rounded-xl bg-[#F2F4F6] p-1">
            {(['주간', '월간'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => handlePreset(tab)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  preset === tab
                    ? 'bg-white text-[#191F28] shadow-xs'
                    : 'text-[#8B95A1] hover:text-[#4E5968]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <svg viewBox={`0 0 ${width} ${height}`} className="w-full overflow-visible">
          <line
            x1={8}
            y1={height - padBottom}
            x2={width - 8}
            y2={height - padBottom}
            stroke="#F2F4F6"
            strokeWidth={1.5}
          />
          {bars.map((item, idx) => {
            const barH = Math.max(10, (item.value / maxVal) * chartH);
            const x = gap + idx * (barW + gap);
            const y = height - padBottom - barH;
            const isSelected = idx === selectedIdx;

            return (
              <g
                key={item.label}
                className="cursor-pointer group"
                onClick={() => setSelectedIdx(idx)}
              >
                {/* Floating value badge on active bar */}
                {isSelected && (
                  <g>
                    <rect
                      x={x + barW / 2 - 18}
                      y={y - 24}
                      width={36}
                      height={18}
                      rx={6}
                      fill="#191F28"
                    />
                    <text
                      x={x + barW / 2}
                      y={y - 11.5}
                      textAnchor="middle"
                      fontSize={10}
                      fontWeight={700}
                      fill="#FFFFFF"
                      className="tabular-nums"
                    >
                      {item.value}만
                    </text>
                  </g>
                )}

                <path
                  d={`M${x},${y + 6} a6,6 0 0 1 6,-6 h${barW - 12} a6,6 0 0 1 6,6 v${Math.max(
                    0,
                    barH - 6
                  )} h-${barW} z`}
                  fill={isSelected ? '#3182F6' : '#E8F3FF'}
                  className="transition-all duration-300 group-hover:opacity-90"
                />
                <text
                  x={x + barW / 2}
                  y={height - 7}
                  textAnchor="middle"
                  fontSize={11.5}
                  fontWeight={isSelected ? 700 : 500}
                  fill={isSelected ? '#191F28' : '#8B95A1'}
                >
                  {item.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Interactive controller */}
      <div className="rounded-2xl bg-white p-4 border border-[#E5E8EB]/60 space-y-2.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-[#4E5968]">
            선택 막대({activeItem.label}) 수치 조절
          </span>
          <span className="font-bold text-[#3182F6] tabular-nums">{activeItem.value}만명</span>
        </div>
        <input
          type="range"
          min={15}
          max={120}
          value={activeItem.value}
          onChange={(e) => updateSelectedValue(Number(e.target.value))}
          className="w-full accent-[#3182F6] cursor-pointer"
        />
        <p className="text-[11px] text-[#8B95A1]">
          막대를 클릭해 강조 대상을 바꾸고, 슬라이더로 값 변화를 테스트해 보세요.
        </p>
      </div>
    </div>
  );
}
