import { useState } from 'react';
import { Users } from 'lucide-react';

export function ConcurrentUsersDemo() {
  const [users, setUsers] = useState(5000);
  const [thinkTimeSec, setThinkTimeSec] = useState(3);
  const maxCap = 10000;
  const occupancyPct = Math.min(100, Math.round((users / maxCap) * 100));
  const isOver = users >= 8500;
  const estimatedRps = Math.round(users / Math.max(0.5, thinkTimeSec));

  // 24 dot cluster representing active session slots
  const filledDots = Math.round((occupancyPct / 100) * 24);

  return (
    <div className="space-y-5">
      <div className="mx-auto max-w-sm rounded-3xl border border-[#E5E8EB] bg-white p-6 text-center shadow-sm">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-bold text-[#4E5968]">
            <Users className="h-3 w-3" />
            세션 슬롯 {occupancyPct}%
          </span>
          <span
            className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
              isOver ? 'bg-[#FFF0F1] text-[#F04452]' : 'bg-[#E8F3FF] text-[#1B64DA]'
            }`}
          >
            {isOver ? '커넥션 풀 포화 주의' : '안정 수용 범위'}
          </span>
        </div>

        <div className="my-6">
          <div
            className={`text-4xl font-extrabold tracking-tight tabular-nums ${
              isOver ? 'text-[#F04452]' : 'text-[#3182F6]'
            }`}
          >
            {users.toLocaleString()}명
          </div>
          <div className="mt-1.5 text-xs font-semibold text-[#4E5968]">동접 기준</div>
        </div>

        {/* Visual Session Node Matrix */}
        <div className="mx-auto grid max-w-[216px] grid-cols-8 gap-1.5 rounded-2xl bg-[#F7F8FA] p-3">
          {Array.from({ length: 24 }).map((_, idx) => {
            const active = idx < filledDots;
            return (
              <span
                key={idx}
                className={`h-3 w-3 rounded-full transition-colors ${
                  !active
                    ? 'bg-[#E5E8EB]'
                    : isOver && idx >= 18
                      ? 'bg-[#F04452]'
                      : 'bg-[#3182F6]'
                }`}
              />
            );
          })}
        </div>

        <p className="mt-4 text-xs font-semibold text-[#4E5968]">몰려서 동접</p>
      </div>

      <div className="rounded-2xl border border-[#E5E8EB] bg-[#F9FAFB] p-4 space-y-4">
        <div>
          <div className="mb-1 flex justify-between text-xs">
            <span className="font-semibold text-[#4E5968]">동시 접속자 수 (VU)</span>
            <span className="font-mono font-bold text-[#191F28]">
              {users.toLocaleString()} / {maxCap.toLocaleString()}명
            </span>
          </div>
          <input
            type="range"
            min="500"
            max="10000"
            step="500"
            value={users}
            onChange={(e) => setUsers(Number(e.target.value))}
            className="w-full accent-[#3182F6]"
            aria-label="동시 접속자 슬라이더"
          />
        </div>

        <div>
          <div className="mb-1 flex justify-between text-xs">
            <span className="font-semibold text-[#4E5968]">사용자 Think Time (체류 간격)</span>
            <span className="font-mono font-bold text-[#3182F6]">{thinkTimeSec}초</span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            step="1"
            value={thinkTimeSec}
            onChange={(e) => setThinkTimeSec(Number(e.target.value))}
            className="w-full accent-[#3182F6]"
            aria-label="Think Time 슬라이더"
          />
        </div>

        <div className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 text-xs border border-[#E5E8EB]">
          <span className="text-[#4E5968]">예상 실효 초당 요청 (동접 ÷ Think Time)</span>
          <strong className="font-mono text-[#191F28]">
            약 {estimatedRps.toLocaleString()} req/s
          </strong>
        </div>
      </div>
    </div>
  );
}
