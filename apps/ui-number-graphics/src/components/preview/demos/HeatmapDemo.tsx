import { useState } from 'react';

const DAYS = ['월', '화', '수', '목', '금', '토', '일'];
const TIME_SLOTS = ['오전', '점심', '저녁', '심야'];
const LEVELS = ['#F2F4F6', '#CFE3FF', '#8BB9FE', '#3182F6'];
const LEVEL_NAMES = ['여유', '보통', '혼잡', '피크'];

const DATASETS: Record<'주문 밀도' | '앱 접속', number[][]> = {
  '주문 밀도': [
    [3, 2, 2, 1, 1, 0, 3],
    [2, 2, 2, 1, 1, 0, 2],
    [2, 2, 1, 1, 1, 3, 2],
    [2, 1, 1, 0, 3, 3, 2],
  ],
  '앱 접속': [
    [1, 1, 2, 2, 1, 2, 3],
    [2, 3, 3, 2, 2, 1, 2],
    [3, 3, 2, 3, 3, 3, 3],
    [1, 1, 1, 2, 2, 3, 1],
  ],
};

export function HeatmapDemo() {
  const [datasetKey, setDatasetKey] = useState<'주문 밀도' | '앱 접속'>('주문 밀도');
  const [activeCell, setActiveCell] = useState<{ r: number; c: number } | null>({
    r: 0,
    c: 0,
  });
  const [filterLevel, setFilterLevel] = useState<number | null>(null);

  const matrix = DATASETS[datasetKey];
  const currentLevel = activeCell ? matrix[activeCell.r][activeCell.c] : null;

  return (
    <div className="space-y-3 animate-fade-slide-up">
      <div className="rounded-2xl bg-white p-5 shadow-xs border border-[#E5E8EB]/60">
        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-xs font-semibold text-[#8B95A1]">{datasetKey} 분포</span>
            <div className="text-sm font-extrabold text-[#191F28] mt-0.5 tabular-nums">
              {activeCell && currentLevel !== null ? (
                <>
                  {DAYS[activeCell.c]}요일 {TIME_SLOTS[activeCell.r]} ·{' '}
                  <span className="text-[#3182F6]">
                    {LEVEL_NAMES[currentLevel]} ({currentLevel * 18 + 6}건)
                  </span>
                </>
              ) : (
                '셀을 선택해 상세 건수를 확인하세요'
              )}
            </div>
          </div>

          <div className="inline-flex rounded-xl bg-[#F2F4F6] p-1">
            {(['주문 밀도', '앱 접속'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setDatasetKey(tab)}
                className={`px-2 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                  datasetKey === tab ? 'bg-white text-[#191F28] shadow-xs' : 'text-[#8B95A1]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-2 items-center">
          <div className="flex flex-col justify-between gap-1.5 py-1 text-[10px] font-medium text-[#8B95A1] shrink-0">
            {TIME_SLOTS.map((slot) => (
              <span key={slot} className="h-7 flex items-center">
                {slot}
              </span>
            ))}
          </div>

          <div className="flex-1">
            <div className="grid grid-cols-7 gap-1.5">
              {matrix.map((row, rIdx) =>
                row.map((level, cIdx) => {
                  const isFocused = activeCell?.r === rIdx && activeCell?.c === cIdx;
                  const dimmed = filterLevel !== null && filterLevel !== level;
                  return (
                    <button
                      key={`${rIdx}-${cIdx}`}
                      type="button"
                      onMouseEnter={() => setActiveCell({ r: rIdx, c: cIdx })}
                      onClick={() => setActiveCell({ r: rIdx, c: cIdx })}
                      className={`h-7 rounded-md transition-all duration-150 ${
                        isFocused ? 'ring-2 ring-[#191F28] ring-offset-1 scale-105' : 'hover:scale-105'
                      } ${dimmed ? 'opacity-20' : 'opacity-100'}`}
                      style={{ backgroundColor: LEVELS[level] }}
                      aria-label={`${DAYS[cIdx]}요일 ${TIME_SLOTS[rIdx]}`}
                    />
                  );
                })
              )}
            </div>

            <div className="grid grid-cols-7 gap-1.5 mt-2 text-center text-[10.5px] font-semibold text-[#8B95A1]">
              {DAYS.map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive intensity legend */}
      <div className="rounded-2xl bg-white p-3.5 border border-[#E5E8EB]/60 flex items-center justify-between">
        <span className="text-xs font-semibold text-[#4E5968]">강도 필터</span>
        <div className="flex items-center gap-1.5">
          {LEVELS.map((color, idx) => (
            <button
              key={color}
              type="button"
              onClick={() => setFilterLevel((prev) => (prev === idx ? null : idx))}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                filterLevel === idx
                  ? 'bg-[#191F28] text-white'
                  : 'bg-[#F2F4F6] text-[#4E5968] hover:bg-[#E5E8EB]'
              }`}
            >
              <span
                className="w-2.5 h-2.5 rounded-xs border border-black/5"
                style={{ backgroundColor: color }}
              />
              {LEVEL_NAMES[idx]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
