import type { ReactNode } from 'react';
import { Monitor, Radio } from 'lucide-react';
import type { PerfPattern } from '../../data/perfTest12Patterns';

interface MonitorStageProps {
  pattern: PerfPattern;
  children: ReactNode;
}

export function MonitorStage({ pattern, children }: MonitorStageProps) {
  return (
    <section
      aria-label={`${pattern.titleKo} 라이브 시뮬레이터`}
      className="overflow-hidden rounded-[28px] border border-[#E5E8EB] bg-white shadow-sm"
    >
      {/* APM Console Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E8EB] bg-[#F9FAFB] px-5 py-3">
        <div className="flex items-center gap-2">
          <Monitor className="h-4 w-4 text-[#3182F6]" />
          <span className="text-xs font-extrabold text-[#191F28]">
            APM 라이브 시뮬레이터 · {pattern.titleKo} ({pattern.titleEn})
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-[#4E5968] border border-[#E5E8EB]">
            <Radio className="h-3 w-3 text-emerald-500" />
            실시간 SVG 엔진
          </span>
          <span className="rounded-full bg-[#E8F3FF] px-2.5 py-1 text-[11px] font-bold text-[#1B64DA]">
            {pattern.category}
          </span>
        </div>
      </div>

      {/* Interactive Stage Body */}
      <div className="bg-[#F2F4F6]/65 p-5 sm:p-7">{children}</div>
    </section>
  );
}
