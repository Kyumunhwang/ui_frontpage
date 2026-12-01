import { ReactNode } from 'react';
import { RotateCcw, Smartphone, Monitor } from 'lucide-react';

interface DeviceFrameProps {
  title: string;
  subtitle: string;
  viewportMode: 'mobile' | 'desktop';
  onChangeViewportMode: (mode: 'mobile' | 'desktop') => void;
  onReset: () => void;
  children: ReactNode;
}

export function DeviceFrame({
  title,
  subtitle,
  viewportMode,
  onChangeViewportMode,
  onReset,
  children,
}: DeviceFrameProps) {
  return (
    <div className="flex flex-col items-center">
      {/* Preview Toolbar */}
      <div className="mb-3 flex w-full items-center justify-between gap-2">
        <div className="min-w-0">
          <span className="text-xs font-bold text-[#191F28]">{title}</span>
          <span className="ml-2 hidden text-xs text-[#8B95A1] sm:inline">
            {subtitle}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="flex rounded-lg bg-[#F2F4F6] p-0.5">
            <button
              type="button"
              onClick={() => onChangeViewportMode('mobile')}
              aria-label="모바일 프리뷰"
              className={`flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition ${
                viewportMode === 'mobile'
                  ? 'bg-white text-[#191F28] shadow-sm'
                  : 'text-[#6B7684] hover:text-[#191F28]'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>모바일</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeViewportMode('desktop')}
              aria-label="웹 프리뷰"
              className={`flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition ${
                viewportMode === 'desktop'
                  ? 'bg-white text-[#191F28] shadow-sm'
                  : 'text-[#6B7684] hover:text-[#191F28]'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
              <span>웹</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onReset}
            className="flex items-center gap-1 rounded-lg border border-[#E5E8EB] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#4E5968] transition hover:bg-[#F9FAFB] hover:text-[#191F28]"
          >
            <RotateCcw className="h-3 w-3" />
            <span>초기화</span>
          </button>
        </div>
      </div>

      {/* Simulated App Shell */}
      <div
        className={`w-full overflow-hidden rounded-[24px] border border-[#E5E8EB] bg-[#F9FAFB] shadow-[0_12px_32px_rgba(25,31,40,0.08)] transition-all duration-300 ${
          viewportMode === 'mobile' ? 'max-w-[360px]' : 'max-w-full'
        }`}
      >
        {/* Top Simulated Status / Window Bar */}
        <div className="flex items-center justify-between border-b border-[#EEF0F3] bg-white px-4 py-2.5">
          {viewportMode === 'mobile' ? (
            <>
              <span className="text-[11px] font-bold tracking-tight text-[#191F28]">
                9:41
              </span>
              <div className="h-1.5 w-14 rounded-full bg-[#E5E8EB]" />
              <div className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-[#3182F6]" />
                <span className="text-[10px] font-semibold text-[#8B95A1]">
                  5G
                </span>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F04452]/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF9500]/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#00B386]/70" />
              </div>
              <div className="rounded-md bg-[#F2F4F6] px-4 py-0.5 text-[10px] font-medium text-[#8B95A1]">
                career.toss-style.app/portfolio
              </div>
              <span className="text-[10px] font-semibold text-[#8B95A1]">
                LIVE
              </span>
            </>
          )}
        </div>

        {/* Interactive Demo Surface */}
        <div className="relative min-h-[300px] bg-[#F9FAFB]">{children}</div>
      </div>
    </div>
  );
}
