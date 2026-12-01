import { useState } from 'react';

interface Segment {
  name: string;
  value: number;
  color: string;
}

export function DonutChartDemo() {
  const [primaryPct, setPrimaryPct] = useState(62);
  const [secondaryPct, setSecondaryPct] = useState(24);
  const remainderPct = Math.max(0, 100 - primaryPct - secondaryPct);
  const [selectedIdx, setSelectedIdx] = useState(0);

  const segments: Segment[] = [
    { name: '간편결제', value: primaryPct, color: '#3182F6' },
    { name: '신용카드', value: secondaryPct, color: '#90C2FF' },
    { name: '기타 수단', value: remainderPct, color: '#E5E8EB' },
  ];

  const r = 46;
  const c = 2 * Math.PI * r;
  let accumulated = 0;

  const handlePrimaryChange = (val: number) => {
    setPrimaryPct(val);
    if (val + secondaryPct > 100) {
      setSecondaryPct(100 - val);
    }
  };

  return (
    <div className="space-y-3 animate-fade-slide-up">
      <div className="rounded-2xl bg-white p-5 shadow-xs border border-[#E5E8EB]/60">
        <div className="text-xs font-semibold text-[#8B95A1] mb-4">결제 수단별 비율</div>

        <div className="flex flex-col sm:flex-row items-center gap-5">
          <div className="relative w-32 h-32 shrink-0">
            <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
              {segments.map((seg, i) => {
                const dash = (seg.value / 100) * c;
                const offset = -((accumulated / 100) * c);
                accumulated += seg.value;
                return (
                  <circle
                    key={seg.name}
                    cx={60}
                    cy={60}
                    r={r}
                    fill="none"
                    stroke={seg.color}
                    strokeWidth={selectedIdx === i ? 18 : 15}
                    strokeDasharray={`${dash} ${c}`}
                    strokeDashoffset={offset}
                    className="cursor-pointer transition-all duration-300"
                    onMouseEnter={() => setSelectedIdx(i)}
                    onClick={() => setSelectedIdx(i)}
                  />
                );
              })}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xl font-extrabold text-[#191F28] tabular-nums">
                {segments[selectedIdx].value}%
              </span>
              <span className="text-[11px] font-medium text-[#8B95A1]">
                {segments[selectedIdx].name}
              </span>
            </div>
          </div>

          <div className="w-full flex-1 space-y-1.5">
            {segments.map((seg, i) => {
              const isSelected = selectedIdx === i;
              return (
                <button
                  key={seg.name}
                  type="button"
                  onClick={() => setSelectedIdx(i)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all ${
                    isSelected ? 'bg-[#F2F4F6] font-bold' : 'hover:bg-[#F9FAFB]'
                  }`}
                >
                  <span className="flex items-center gap-2 text-[#4E5968]">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: seg.color }}
                    />
                    {seg.name}
                  </span>
                  <span className="font-bold text-[#191F28] tabular-nums">{seg.value}%</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-4 border border-[#E5E8EB]/60 space-y-2.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-[#4E5968]">간편결제 비중 조절</span>
          <span className="font-bold text-[#3182F6] tabular-nums">{primaryPct}%</span>
        </div>
        <input
          type="range"
          min={10}
          max={85}
          value={primaryPct}
          onChange={(e) => handlePrimaryChange(Number(e.target.value))}
          className="w-full accent-[#3182F6] cursor-pointer"
        />
      </div>
    </div>
  );
}
