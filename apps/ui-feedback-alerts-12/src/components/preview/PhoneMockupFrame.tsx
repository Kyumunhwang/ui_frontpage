import type { ReactNode } from 'react';
import { Battery, Signal, Wifi } from 'lucide-react';

interface PhoneMockupFrameProps {
  title: string;
  children: ReactNode;
}

export function PhoneMockupFrame({ title, children }: PhoneMockupFrameProps) {
  return (
    <div className="relative mx-auto w-[332px] shrink-0 select-none">
      {/* Outer hardware bezel */}
      <div className="rounded-[48px] bg-[#191F28] p-[11px] shadow-[0_24px_60px_-15px_rgba(25,31,40,0.32)] ring-1 ring-black/10">
        {/* Inner screen */}
        <div className="relative flex h-[620px] flex-col overflow-hidden rounded-[38px] bg-[#F7F8FA]">
          {/* iOS Status Bar + Dynamic Island */}
          <div className="relative z-30 flex h-12 shrink-0 items-center justify-between bg-white/90 px-6 pt-1 backdrop-blur-md">
            <span className="text-[13px] font-bold tracking-tight text-[#191F28]">9:41</span>

            {/* Dynamic Island */}
            <div className="absolute left-1/2 top-2.5 h-[22px] w-[86px] -translate-x-1/2 rounded-full bg-[#11151C]" />

            <div className="flex items-center gap-1.5 text-[#191F28]">
              <Signal className="h-3.5 w-3.5" strokeWidth={2.4} />
              <Wifi className="h-3.5 w-3.5" strokeWidth={2.4} />
              <Battery className="h-4 w-4" strokeWidth={2.2} />
            </div>
          </div>

          {/* App Top Bar */}
          <div className="z-20 flex shrink-0 items-center justify-between border-b border-[#E5E8EB]/80 bg-white/90 px-5 py-2.5 backdrop-blur-md">
            <span className="text-[13px] font-bold text-[#191F28]">{title}</span>
            <span className="rounded-full bg-[#E8F3FF] px-2 py-0.5 text-[10px] font-bold text-[#3182F6]">
              LIVE
            </span>
          </div>

          {/* Interactive Screen Viewport */}
          <div className="relative flex-1 overflow-hidden">{children}</div>

          {/* Home Indicator */}
          <div className="z-30 flex h-6 shrink-0 items-center justify-center bg-transparent">
            <div className="h-1 w-28 rounded-full bg-[#191F28]/20" />
          </div>
        </div>
      </div>
    </div>
  );
}
