import { useState } from 'react';
import { AlertOctagon } from 'lucide-react';

export function BreakingPointDemo() {
  const [users, setUsers] = useState(6500);
  const breakingThreshold = 6500;
  const maxUsers = 10000;
  const ratio = users / maxUsers;
  const thresholdRatio = breakingThreshold / maxUsers;

  const isBroken = users >= breakingThreshold;
  const cursorX = 20 + ratio * 198;
  const cursorY =
    users <= breakingThreshold
      ? 96 - (ratio / thresholdRatio) * 12
      : 84 - ((ratio - thresholdRatio) / (1 - thresholdRatio)) * 66;

  return (
    <div className="space-y-5">
      <div className="mx-auto max-w-sm rounded-3xl border border-[#E5E8EB] bg-white p-6 text-center shadow-sm">
        <div className="flex items-center justify-between">
          <span className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-bold text-[#4E5968]">
            동접 {users.toLocaleString()}명
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold ${
              isBroken ? 'bg-[#FFF0F1] text-[#F04452]' : 'bg-[#E8F3FF] text-[#1B64DA]'
            }`}
          >
            <AlertOctagon className="h-3 w-3" />
            {isBroken ? '임계점 돌파 · 급격 저하' : '선형 안정 구간'}
          </span>
        </div>

        <svg viewBox="0 0 240 128" className="mt-4 w-full">
          <line x1="20" y1="104" x2="224" y2="104" stroke="#333D4B" strokeWidth="1.5" />
          <line x1="20" y1="14" x2="20" y2="104" stroke="#333D4B" strokeWidth="1.5" />

          {/* Curve bending sharply at breaking point (149, 84) */}
          <path
            d="M 20 96 L 149 84 L 218 18"
            fill="none"
            stroke="#3182F6"
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Breaking point fixed dot */}
          <circle cx="149" cy="84" r="5" fill="#F04452" />
          <text x="132" y="72" fontSize="9.5" fontWeight="800" fill="#F04452">
            임계점
          </text>

          {/* Moving user cursor */}
          <circle
            cx={cursorX}
            cy={cursorY}
            r="4.5"
            fill={isBroken ? '#F04452' : '#1B64DA'}
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />

          <text x="98" y="121" fontSize="9.5" fontWeight="600" fill="#4E5968">
            사용자 수
          </text>
        </svg>

        <p className="mt-2 text-xs font-semibold text-[#4E5968]">급격히 떨어지는 곳</p>
      </div>

      <div className="rounded-2xl border border-[#E5E8EB] bg-[#F9FAFB] p-4 space-y-3">
        <div className="flex justify-between text-xs">
          <span className="font-semibold text-[#4E5968]">사용자 증가 테스트</span>
          <span className="font-mono font-bold text-[#191F28]">
            {users.toLocaleString()}명 (권장 알람선: 4,550명)
          </span>
        </div>
        <input
          type="range"
          min="1000"
          max="10000"
          step="500"
          value={users}
          onChange={(e) => setUsers(Number(e.target.value))}
          className="w-full accent-[#3182F6]"
          aria-label="임계점 테스트 사용자 수"
        />
        <div className="rounded-xl border border-[#E5E8EB] bg-white px-3 py-2 text-xs text-[#4E5968]">
          {isBroken
            ? '임계점(6,500명) 도달 이후 CPU 98%·대기열 폭증으로 응답 시간이 수직 상승합니다.'
            : '임계점의 70%(4,550명) 이하에서 오토스케일링이 트리거되도록 설계해야 안전합니다.'}
        </div>
      </div>
    </div>
  );
}
