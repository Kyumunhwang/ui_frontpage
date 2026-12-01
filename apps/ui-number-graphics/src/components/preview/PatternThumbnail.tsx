import { PatternId } from '../../data/numberGraphicsPatterns';

export function PatternThumbnail({ id }: { id: PatternId }) {
  switch (id) {
    case 'bar-chart':
      return (
        <svg viewBox="0 0 180 110" className="w-full h-full">
          <line x1="16" y1="94" x2="164" y2="94" stroke="#F2F4F6" strokeWidth="1.5" />
          {[
            { x: 24, h: 36, active: false },
            { x: 52, h: 52, active: false },
            { x: 80, h: 42, active: false },
            { x: 108, h: 72, active: true },
            { x: 136, h: 48, active: false },
          ].map((b, i) => (
            <path
              key={i}
              d={`M${b.x},${94 - b.h + 4} a4,4 0 0 1 4,-4 h12 a4,4 0 0 1 4,4 v${b.h - 4} h-20 z`}
              fill={b.active ? '#3182F6' : '#E8F3FF'}
            />
          ))}
        </svg>
      );
    case 'line-chart':
      return (
        <svg viewBox="0 0 180 110" className="w-full h-full">
          <defs>
            <linearGradient id="thumbLine" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3182F6" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#3182F6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <text x="16" y="20" fontSize="9" fill="#8B95A1" fontWeight="600">
            이번 주 주문
          </text>
          <path
            d="M16,90 L42,72 L68,78 L94,48 L120,56 L146,28 L166,34 L166,98 L16,98 Z"
            fill="url(#thumbLine)"
          />
          <path
            d="M16,90 L42,72 L68,78 L94,48 L120,56 L146,28 L166,34"
            fill="none"
            stroke="#3182F6"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="166" cy="34" r="3.5" fill="#3182F6" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      );
    case 'donut-chart':
      return (
        <div className="relative w-20 h-20 flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
            <circle cx="50" cy="50" r="34" fill="none" stroke="#E5E8EB" strokeWidth="13" />
            <circle
              cx="50"
              cy="50"
              r="34"
              fill="none"
              stroke="#90C2FF"
              strokeWidth="13"
              strokeDasharray="179 214"
            />
            <circle
              cx="50"
              cy="50"
              r="34"
              fill="none"
              stroke="#3182F6"
              strokeWidth="13"
              strokeDasharray="132 214"
            />
          </svg>
          <span className="absolute text-xs font-extrabold text-[#191F28] tabular-nums">62%</span>
        </div>
      );
    case 'sparkline':
      return (
        <div className="w-full px-3 space-y-2.5 text-left">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-[10px] font-bold text-[#191F28]">니트 가디건</div>
              <div className="text-[8.5px] text-[#8B95A1]">32,000원</div>
            </div>
            <svg viewBox="0 0 54 18" className="w-12 h-4">
              <path
                d="M0,15 L10,11 L20,13 L30,7 L40,8 L54,2"
                fill="none"
                stroke="#3182F6"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            <span className="text-[9.5px] font-bold text-[#3182F6] tabular-nums">+12%</span>
          </div>
          <div className="h-px bg-[#F2F4F6]" />
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-[10px] font-bold text-[#191F28]">캠핑 의자</div>
              <div className="text-[8.5px] text-[#8B95A1]">58,000원</div>
            </div>
            <svg viewBox="0 0 54 18" className="w-12 h-4">
              <path
                d="M0,3 L10,5 L20,4 L30,11 L40,9 L54,15"
                fill="none"
                stroke="#F04452"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            <span className="text-[9.5px] font-bold text-[#F04452] tabular-nums">-8%</span>
          </div>
        </div>
      );
    case 'gauge':
      return (
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 140 78" className="w-32">
            <path
              d="M 24 64 A 46 46 0 0 1 116 64"
              fill="none"
              stroke="#E5E8EB"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M 24 64 A 46 46 0 0 1 116 64"
              fill="none"
              stroke="#3182F6"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray="124 145"
            />
            <g transform="translate(70,64) rotate(64.8)">
              <line x1="0" y1="0" x2="0" y2="-30" stroke="#333D4B" strokeWidth="2.8" strokeLinecap="round" />
              <circle cx="0" cy="0" r="4.5" fill="#333D4B" />
            </g>
          </svg>
          <span className="text-[10px] font-semibold text-[#191F28] -mt-1 tabular-nums">
            판매만족도 <span className="text-[#3182F6] font-bold">86점</span>
          </span>
        </div>
      );
    case 'progress-ring':
      return (
        <div className="flex items-center gap-3.5 px-2">
          <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
            <svg viewBox="0 0 64 64" className="w-full h-full -rotate-90">
              <circle cx="32" cy="32" r="24" fill="none" stroke="#E5E8EB" strokeWidth="6" />
              <circle
                cx="32"
                cy="32"
                r="24"
                fill="none"
                stroke="#3182F6"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray="88 151"
              />
            </svg>
            <span className="absolute text-[10px] font-extrabold text-[#191F28] tabular-nums">58%</span>
          </div>
          <div className="text-left">
            <div className="text-[9px] text-[#8B95A1] font-medium">이번 달 판매</div>
            <div className="text-[11px] font-bold text-[#191F28] mt-0.5 tabular-nums">5건 중 4건</div>
          </div>
        </div>
      );
    case 'heatmap': {
      const cells = [
        3, 2, 2, 1, 1, 0, 3,
        2, 2, 2, 1, 1, 0, 2,
        2, 2, 1, 1, 1, 3, 2,
        2, 1, 1, 0, 3, 3, 2,
      ];
      const palette = ['#F2F4F6', '#CFE3FF', '#8BB9FE', '#3182F6'];
      return (
        <div className="grid grid-cols-7 gap-1 w-36">
          {cells.map((lv, idx) => (
            <div
              key={idx}
              className="aspect-square rounded-[3px]"
              style={{ backgroundColor: palette[lv] }}
            />
          ))}
        </div>
      );
    }
    case 'kpi-card':
      return (
        <div className="w-full px-3">
          <div className="rounded-xl bg-[#EEF1F5] p-2 grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-white p-2 text-left">
              <div className="text-[8px] text-[#8B95A1]">오늘 매출</div>
              <div className="text-[11px] font-extrabold text-[#191F28] mt-1 tabular-nums">4.8백만</div>
              <span className="inline-block mt-1.5 px-1.5 py-0.5 rounded-xs bg-[#E8F3FF] text-[#3182F6] text-[8px] font-bold">
                ▲ 12%
              </span>
            </div>
            <div className="rounded-lg bg-white p-2 text-left">
              <div className="text-[8px] text-[#8B95A1]">주문</div>
              <div className="text-[11px] font-extrabold text-[#191F28] mt-1 tabular-nums">312건</div>
              <span className="inline-block mt-1.5 px-1.5 py-0.5 rounded-xs bg-[#E8F3FF] text-[#3182F6] text-[8px] font-bold">
                ▲ 8%
              </span>
            </div>
          </div>
        </div>
      );
    case 'stacked-bar':
      return (
        <svg viewBox="0 0 180 110" className="w-full h-full">
          <line x1="16" y1="94" x2="164" y2="94" stroke="#F2F4F6" strokeWidth="1.5" />
          {[
            { x: 30, b: 18, m: 22, t: 14 },
            { x: 64, b: 28, m: 24, t: 16 },
            { x: 98, b: 14, m: 28, t: 18 },
            { x: 132, b: 36, m: 24, t: 18 },
          ].map((col, idx) => {
            const topY = 94 - col.b - col.m - col.t;
            return (
              <g key={idx}>
                <rect x={col.x} y={94 - col.b} width="22" height={col.b} fill="#1B64DA" />
                <rect x={col.x} y={94 - col.b - col.m} width="22" height={col.m} fill="#73AEFF" />
                <path
                  d={`M${col.x},${topY + 4} a4,4 0 0 1 4,-4 h14 a4,4 0 0 1 4,4 v${col.t - 4} h-22 z`}
                  fill="#CFE3FF"
                />
              </g>
            );
          })}
        </svg>
      );
  }
}
