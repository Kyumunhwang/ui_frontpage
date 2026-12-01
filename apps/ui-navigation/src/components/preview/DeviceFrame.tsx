import { RotateCcw, Smartphone } from 'lucide-react';
import { useState } from 'react';
import { NavigationPattern } from '../../data/navigation12Patterns';
import { renderNavigationDemo } from './demoRegistry';

interface DeviceFrameProps {
  pattern: NavigationPattern;
}

export function DeviceFrame({ pattern }: DeviceFrameProps) {
  const [resetKey, setResetKey] = useState(0);

  return (
    <div className="flex flex-col items-center">
      <div className="w-full max-w-[420px] overflow-hidden rounded-[28px] border border-[#E5E8EB] bg-white shadow-[0_12px_36px_rgba(25,31,40,0.06)]">
        {/* Device Top Status Bar */}
        <div className="flex items-center justify-between border-b border-[#F2F4F6] bg-[#FAFBFD] px-5 py-3">
          <div className="flex items-center gap-2 text-[12px] font-semibold text-[#4E5968]">
            <Smartphone className="h-3.5 w-3.5 text-[#3182F6]" />
            <span>인터랙티브 프리뷰</span>
          </div>

          <button
            type="button"
            onClick={() => setResetKey((prev) => prev + 1)}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11.5px] font-semibold text-[#4E5968] transition-colors hover:bg-[#F2F4F6] hover:text-[#191F28]"
          >
            <RotateCcw className="h-3 w-3" />
            <span>초기화</span>
          </button>
        </div>

        {/* Card Header matching reference image */}
        <div className="px-6 pt-5 text-center">
          <span className="inline-block rounded-full bg-[#EEF5FF] px-2.5 py-0.5 text-[11px] font-bold text-[#3182F6]">
            {pattern.categoryBadge}
          </span>
          <h3 className="mt-2 text-[22px] font-bold tracking-tight text-[#191F28]">
            {pattern.titleKo}
          </h3>
          <p className="text-[13px] font-semibold text-[#3182F6]">{pattern.titleEn}</p>
        </div>

        {/* Interactive Demo Stage with independent scroll-capable phone shell */}
        <div key={`${pattern.id}-${resetKey}`} className="px-5 py-5">
          <div className="rounded-2xl border border-[#F2F4F6] bg-[#F9FAFB]/70 p-3.5">
            {renderNavigationDemo(pattern.id, false)}
          </div>
        </div>

        {/* One-line definition footer matching reference image */}
        <div className="border-t border-[#F2F4F6] bg-[#FAFBFD] px-6 py-3.5 text-center">
          <span className="text-[13.5px] font-semibold text-[#4E5968]">{pattern.oneLiner}</span>
        </div>
      </div>
    </div>
  );
}
