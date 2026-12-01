import { useState } from 'react';
import { HelpCircle, ShoppingBag } from 'lucide-react';

export function TooltipDemo() {
  const [open, setOpen] = useState(true);

  return (
    <div className="flex h-full flex-col justify-between bg-[#F7F8FA] p-5">
      <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#E5E8EB]/70">
        <div className="flex items-center gap-2 text-xs font-bold text-[#191F28]">
          <ShoppingBag className="h-4 w-4 text-[#3182F6]" />
          주문 예상 금액
        </div>
        <div className="mt-3 space-y-2 border-t border-[#F2F4F6] pt-3 text-xs">
          <div className="flex justify-between text-[#4E5968]">
            <span>상품 금액</span>
            <span className="font-semibold text-[#191F28]">24,000원</span>
          </div>
          <div className="flex items-center justify-between text-[#4E5968]">
            <span>배송비</span>
            <span className="font-semibold text-[#191F28]">3,000원</span>
          </div>
        </div>
      </div>

      {/* Centered Tooltip Interactive Area matching reference image */}
      <div className="relative flex flex-col items-center justify-center py-6">
        {open && (
          <div
            id="demo-tooltip"
            role="tooltip"
            className="animate-popIn relative mb-3 rounded-xl bg-[#1E2532] px-4 py-2.5 text-center text-[11px] font-medium leading-relaxed text-white shadow-lg"
          >
            배송비는 주문 금액 기준
            <br />
            3만 원 이상 무료
            <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-[#1E2532]" />
          </div>
        )}

        <button
          type="button"
          aria-describedby="demo-tooltip"
          onClick={() => setOpen((prev) => !prev)}
          className={`flex h-9 w-9 items-center justify-center rounded-full border bg-white text-sm font-bold shadow-sm transition active:scale-95 ${
            open
              ? 'border-[#3182F6] text-[#3182F6] ring-4 ring-[#3182F6]/10'
              : 'border-[#D1D6DB] text-[#4E5968] hover:border-[#3182F6]'
          }`}
        >
          <HelpCircle className="h-4 w-4" />
        </button>
        <span className="mt-2 text-[11px] text-[#8B95A1]">
          물음표 아이콘을 눌러 말풍선을 토글해 보세요
        </span>
      </div>

      <div className="rounded-xl bg-white p-3 text-center text-[11px] text-[#4E5968] ring-1 ring-[#E5E8EB]">
        모바일에서는 호버 대신 탭(Tap) 트리거가 필수입니다.
      </div>
    </div>
  );
}
