import { useState } from 'react';
import { Gauge } from 'lucide-react';

export function LoadTestDemo() {
  const [usersPct, setUsersPct] = useState(65);
  const limitPct = 70;
  const isOverLimit = usersPct > limitPct;

  // Map 0..100% users onto SVG coordinates
  const cx = 24 + (usersPct / 100) * 196;
  const cy =
    usersPct <= limitPct
      ? 106 - (usersPct / limitPct) * 22
      : 84 - ((usersPct - limitPct) / (100 - limitPct)) * 62;

  const estimatedUsers = Math.round((usersPct / 70) * 5000);
  const estimatedLatency =
    usersPct <= limitPct
      ? (0.25 + (usersPct / limitPct) * 0.45).toFixed(2)
      : (0.7 + Math.pow((usersPct - limitPct) / 15, 2) * 1.1).toFixed(2);

  return (
    <div className="space-y-5">
      <div className="mx-auto max-w-sm rounded-3xl border border-[#E5E8EB] bg-white p-6 text-center shadow-sm">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-bold text-[#4E5968]">
            <Gauge className="h-3 w-3" />
            현재 {estimatedUsers.toLocaleString()}명
          </span>
          <span
            className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
              isOverLimit ? 'bg-[#FFF0F1] text-[#F04452]' : 'bg-[#E8F3FF] text-[#1B64DA]'
            }`}
          >
            {isOverLimit ? '예상 한계 초과' : '예상 부하 구간 (정상)'}
          </span>
        </div>

        <svg viewBox="0 0 240 132" className="mt-4 w-full">
          {/* Axes */}
          <line x1="24" y1="108" x2="224" y2="108" stroke="#333D4B" strokeWidth="1.5" />
          <line x1="24" y1="16" x2="24" y2="108" stroke="#333D4B" strokeWidth="1.5" />

          {/* Vertical Red Limit Line */}
          <line
            x1="161"
            y1="16"
            x2="161"
            y2="108"
            stroke="#F04452"
            strokeWidth="1.5"
          />

          {/* Response Curve */}
          <path
            d="M 24 106 L 118 96 L 161 84 L 220 22"
            fill="none"
            stroke="#3182F6"
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Active Position Marker */}
          <circle
            cx={cx}
            cy={cy}
            r="5.5"
            fill={isOverLimit ? '#F04452' : '#3182F6'}
            stroke="#FFFFFF"
            strokeWidth="2"
          />

          <text x="6" y="20" fontSize="9.5" fontWeight="600" fill="#4E5968">
            응답
          </text>
          <text x="153" y="123" fontSize="9.5" fontWeight="800" fill="#F04452">
            한계
          </text>
          <text x="180" y="123" fontSize="9.5" fontWeight="600" fill="#4E5968">
            사용자 수
          </text>
        </svg>

        <p className="mt-2 text-xs font-semibold text-[#4E5968]">예상 사용자로</p>
      </div>

      <div className="rounded-2xl border border-[#E5E8EB] bg-[#F9FAFB] p-4 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-[#4E5968]">가상 사용자 부하 주입</span>
          <span className="font-mono font-bold text-[#191F28]">
            {estimatedUsers.toLocaleString()}명 · 응답 {estimatedLatency}초
          </span>
        </div>
        <input
          type="range"
          min="10"
          max="100"
          step="2"
          value={usersPct}
          onChange={(e) => setUsersPct(Number(e.target.value))}
          className="w-full accent-[#3182F6]"
          aria-label="부하 테스트 사용자 수 조절"
        />
        <div className="flex justify-between text-[11px] text-[#8B95A1]">
          <span>평상시 (1,000명)</span>
          <span className="font-bold text-[#F04452]">예상 한계선 (5,000명)</span>
          <span>과부하 (7,100명)</span>
        </div>
      </div>
    </div>
  );
}
