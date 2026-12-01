import { useState } from 'react';
import { Info } from 'lucide-react';

export function TooltipDemo() {
  const [open, setOpen] = useState(true);

  return (
    <div className="flex h-[300px] flex-col justify-between p-5">
      <div className="flex flex-1 flex-col justify-center rounded-2xl border border-[#EEF0F3] bg-white px-6 py-8 shadow-sm">
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-medium text-[#4E5968]">
            서류 합격률
          </span>

          <div className="relative inline-flex items-center">
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              onMouseEnter={() => setOpen(true)}
              onMouseLeave={() => setOpen(false)}
              onFocus={() => setOpen(true)}
              onBlur={() => setOpen(false)}
              aria-label="서류 합격률 산정 기준 보기"
              aria-describedby={open ? 'demo-rate-tooltip' : undefined}
              className="flex h-5 w-5 items-center justify-center rounded-full text-[#3182F6] transition hover:bg-[#E8F3FF]"
            >
              <Info className="h-4 w-4" />
            </button>

            {open && (
              <div
                id="demo-rate-tooltip"
                role="tooltip"
                className="animate-fade-in absolute bottom-[calc(100%+10px)] left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-xl bg-[#191F28] px-3.5 py-2 text-xs font-medium text-white shadow-lg"
              >
                최근 3개월 지원 기준이에요
                <span className="absolute -bottom-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 bg-[#191F28]" />
              </div>
            )}
          </div>
        </div>

        <div className="mt-1.5 flex items-baseline gap-2">
          <strong className="text-3xl font-extrabold tracking-tight text-[#191F28]">
            24%
          </strong>
          <span className="rounded-full bg-[#E8F3FF] px-2 py-0.5 text-[11px] font-semibold text-[#3182F6]">
            지난달 대비 +4%p
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-xl border border-[#EEF0F3] bg-white px-3.5 py-2.5 text-xs">
        <span className="text-[#4E5968]">
          <strong className="text-[#191F28]">(i)</strong> 아이콘을 클릭하거나 호버해 보세요
        </span>
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 font-semibold text-[#191F28] hover:bg-[#E5E8EB]"
        >
          {open ? '툴팁 닫기' : '툴팁 열기'}
        </button>
      </div>
    </div>
  );
}
