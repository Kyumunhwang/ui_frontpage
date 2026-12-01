import { useState } from 'react';

export function GaugeDemo() {
  const [score, setScore] = useState(86);

  const cx = 110;
  const cy = 96;
  const r = 68;
  const semiLen = Math.PI * r;
  const filledLen = (score / 100) * semiLen;
  const angleDeg = -90 + (score / 100) * 180;

  const gradeLabel =
    score >= 85 ? '최우수' : score >= 65 ? '양호' : score >= 40 ? '보통' : '개선 필요';

  return (
    <div className="space-y-3 animate-fade-slide-up">
      <div className="rounded-2xl bg-white p-6 shadow-xs border border-[#E5E8EB]/60 flex flex-col items-center">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#E8F3FF] text-[#3182F6] text-[11px] font-bold mb-2">
          {gradeLabel} 등급
        </span>

        <svg viewBox="0 0 220 116" className="w-56 overflow-visible">
          <path
            d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
            fill="none"
            stroke="#E5E8EB"
            strokeWidth={16}
            strokeLinecap="round"
          />
          <path
            d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
            fill="none"
            stroke="#3182F6"
            strokeWidth={16}
            strokeLinecap="round"
            strokeDasharray={`${filledLen} ${semiLen}`}
            className="transition-all duration-300"
          />

          <g
            transform={`translate(${cx}, ${cy}) rotate(${angleDeg})`}
            className="transition-transform duration-300"
          >
            <line
              x1={0}
              y1={0}
              x2={0}
              y2={-46}
              stroke="#333D4B"
              strokeWidth={3.5}
              strokeLinecap="round"
            />
            <circle cx={0} cy={0} r={6} fill="#333D4B" />
          </g>
        </svg>

        <div className="text-sm font-semibold text-[#191F28] mt-1 tabular-nums">
          판매만족도 <span className="text-[#3182F6] font-extrabold">{score}점</span>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-4 border border-[#E5E8EB]/60 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-[#4E5968]">만족도 점수 시뮬레이션</span>
          <span className="font-bold text-[#3182F6] tabular-nums">{score} / 100점</span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={score}
          onChange={(e) => setScore(Number(e.target.value))}
          className="w-full accent-[#3182F6] cursor-pointer"
        />
        <div className="flex gap-1.5">
          {[32, 64, 86, 98].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setScore(preset)}
              className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all tabular-nums ${
                score === preset
                  ? 'bg-[#3182F6] text-white'
                  : 'bg-[#F2F4F6] text-[#4E5968] hover:bg-[#E5E8EB]'
              }`}
            >
              {preset}점
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
