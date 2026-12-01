import { useState } from 'react';
import { Bell, Minus, Plus, RotateCcw } from 'lucide-react';

export function BadgeDemo() {
  const [count, setCount] = useState(3);

  const formatCount = (n: number) => (n > 99 ? '99+' : String(n));

  return (
    <div className="flex h-full flex-col justify-between bg-[#F7F8FA] p-5">
      {/* Side-by-side comparison matching reference image */}
      <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-[#E5E8EB]/70">
        <div className="flex items-center justify-around py-3">
          <div className="flex flex-col items-center gap-2">
            <div className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F7F8FA]">
              <Bell className="h-6 w-6 text-[#191F28]" fill="currentColor" />
              {count > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#3182F6] px-1.5 text-[11px] font-bold leading-none text-white ring-2 ring-white">
                  {formatCount(count)}
                </span>
              )}
            </div>
            <span className="text-[11px] font-semibold text-[#4E5968]">현재 ({count}개)</span>
          </div>

          <div className="h-10 w-px bg-[#E5E8EB]" />

          <div className="flex flex-col items-center gap-2">
            <div className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F7F8FA]">
              <Bell className="h-6 w-6 text-[#191F28]" fill="currentColor" />
              <span className="absolute -right-1.5 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#3182F6] px-1.5 text-[11px] font-bold leading-none text-white ring-2 ring-white">
                99+
              </span>
            </div>
            <span className="text-[11px] font-semibold text-[#8B95A1]">최대 표기</span>
          </div>
        </div>
        <p className="mt-2 text-center text-[11px] font-medium text-[#8B95A1]">
          큰 숫자도 깨지지 않게 99+로 캡 처리
        </p>
      </div>

      {/* Controls */}
      <div className="space-y-2.5 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#E5E8EB]/70">
        <p className="text-xs font-bold text-[#191F28]">수량 변화 테스트</p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCount((c) => Math.max(0, c - 1))}
            className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-[#F2F4F6] py-2.5 text-xs font-bold text-[#191F28] transition hover:bg-[#E5E8EB]"
          >
            <Minus className="h-3.5 w-3.5" />1
          </button>
          <button
            type="button"
            onClick={() => setCount((c) => c + 1)}
            className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-[#E8F3FF] py-2.5 text-xs font-bold text-[#3182F6] transition hover:bg-[#D5E8FF]"
          >
            <Plus className="h-3.5 w-3.5" />1
          </button>
          <button
            type="button"
            onClick={() => setCount(124)}
            className="flex-1 rounded-xl bg-[#3182F6] py-2.5 text-xs font-bold text-white transition hover:bg-[#1B64DA]"
          >
            124개
          </button>
        </div>
        <button
          type="button"
          onClick={() => setCount(0)}
          className="flex w-full items-center justify-center gap-1 rounded-xl border border-[#E5E8EB] py-2 text-[11px] font-semibold text-[#4E5968] transition hover:bg-[#F7F8FA]"
        >
          <RotateCcw className="h-3 w-3" />
          0개 (뱃지 숨김)
        </button>
      </div>

      <div className="rounded-xl bg-[#E8F3FF]/70 px-3.5 py-2.5 text-[11px] font-medium text-[#1B64DA]">
        0개일 때는 빈 뱃지를 그리지 않고 숨겨야 깔끔합니다.
      </div>
    </div>
  );
}
