import { useState } from 'react';

type SeriesKey = 'app' | 'web' | 'offline';

interface StackedRow {
  label: string;
  app: number;
  web: number;
  offline: number;
}

const DATA: StackedRow[] = [
  { label: '1분기', app: 24, web: 30, offline: 18 },
  { label: '2분기', app: 38, web: 34, offline: 22 },
  { label: '3분기', app: 20, web: 38, offline: 24 },
  { label: '4분기', app: 48, web: 28, offline: 26 },
];

const SERIES: Array<{ key: SeriesKey; name: string; color: string }> = [
  { key: 'app', name: '모바일 앱', color: '#1B64DA' },
  { key: 'web', name: '웹', color: '#73AEFF' },
  { key: 'offline', name: '오프라인', color: '#CFE3FF' },
];

export function StackedBarDemo() {
  const [focusKey, setFocusKey] = useState<SeriesKey | null>(null);
  const [selectedCol, setSelectedCol] = useState<number>(3);
  const [normalized, setNormalized] = useState(false);

  const maxTotal = Math.max(...DATA.map((d) => d.app + d.web + d.offline));
  const w = 260;
  const h = 152;
  const base = 128;
  const maxBarH = 104;
  const barW = 34;
  const gap = (w - DATA.length * barW) / (DATA.length + 1);

  const selectedRow = DATA[selectedCol];
  const selectedSum = selectedRow.app + selectedRow.web + selectedRow.offline;

  return (
    <div className="space-y-3 animate-fade-slide-up">
      <div className="rounded-2xl bg-white p-5 shadow-xs border border-[#E5E8EB]/60">
        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-xs font-semibold text-[#8B95A1]">채널별 매출 구성</span>
            <div className="text-base font-extrabold text-[#191F28] tabular-nums mt-0.5">
              {selectedRow.label} 합계{' '}
              <span className="text-[#3182F6]">{selectedSum}억</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setNormalized((v) => !v)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
              normalized
                ? 'bg-[#3182F6] text-white'
                : 'bg-[#F2F4F6] text-[#4E5968] hover:bg-[#E5E8EB]'
            }`}
          >
            {normalized ? '100% 비율 보기' : '절대 크기 보기'}
          </button>
        </div>

        <svg viewBox={`0 0 ${w} ${h}`} className="w-full overflow-visible">
          <line x1={8} y1={base} x2={w - 8} y2={base} stroke="#F2F4F6" strokeWidth={1.5} />
          {DATA.map((d, idx) => {
            const total = d.app + d.web + d.offline;
            const denom = normalized ? total : maxTotal;
            const x = gap + idx * (barW + gap);
            let currentY = base;
            const isColSelected = idx === selectedCol;

            return (
              <g
                key={d.label}
                className="cursor-pointer"
                onClick={() => setSelectedCol(idx)}
              >
                {SERIES.map((s, sIdx) => {
                  const segH = (d[s.key] / denom) * maxBarH;
                  const y = currentY - segH;
                  currentY = y;
                  const isTop = sIdx === SERIES.length - 1;
                  const dimmed = focusKey !== null && focusKey !== s.key;
                  return (
                    <path
                      key={s.key}
                      d={
                        isTop
                          ? `M${x},${y + 5} a5,5 0 0 1 5,-5 h${barW - 10} a5,5 0 0 1 5,5 v${Math.max(
                              0,
                              segH - 5
                            )} h-${barW} z`
                          : `M${x},${y} h${barW} v${segH} h-${barW} z`
                      }
                      fill={s.color}
                      opacity={dimmed ? 0.25 : 1}
                      className="transition-all duration-300"
                    />
                  );
                })}
                <text
                  x={x + barW / 2}
                  y={144}
                  textAnchor="middle"
                  fontSize={11}
                  fontWeight={isColSelected ? 700 : 500}
                  fill={isColSelected ? '#191F28' : '#8B95A1'}
                >
                  {d.label}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Legend + breakdown */}
        <div className="grid grid-cols-3 gap-2 pt-3 mt-2 border-t border-[#F2F4F6]">
          {SERIES.map((s) => {
            const val = selectedRow[s.key];
            const share = Math.round((val / selectedSum) * 100);
            const active = focusKey === s.key;
            return (
              <button
                key={s.key}
                type="button"
                onMouseEnter={() => setFocusKey(s.key)}
                onMouseLeave={() => setFocusKey(null)}
                onClick={() => setFocusKey((prev) => (prev === s.key ? null : s.key))}
                className={`rounded-xl p-2 text-left transition-all ${
                  active ? 'bg-[#F2F4F6] ring-1 ring-[#3182F6]/30' : 'hover:bg-[#F9FAFB]'
                }`}
              >
                <div className="flex items-center gap-1.5 text-[11px] text-[#6B7684] font-medium">
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: s.color }}
                  />
                  {s.name}
                </div>
                <div className="text-xs font-bold text-[#191F28] tabular-nums mt-0.5">
                  {val}억 ({share}%)
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
