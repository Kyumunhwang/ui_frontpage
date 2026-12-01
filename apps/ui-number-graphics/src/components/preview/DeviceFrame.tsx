import React, { useState } from 'react';
import { Monitor, RotateCcw, Smartphone } from 'lucide-react';

interface DeviceFrameProps {
  titleKo: string;
  titleEn: string;
  index: string;
  onReset?: () => void;
  children: React.ReactNode;
}

export function DeviceFrame({
  titleKo,
  titleEn,
  index,
  onReset,
  children,
}: DeviceFrameProps) {
  const [viewport, setViewport] = useState<'mobile' | 'web'>('mobile');

  return (
    <div className="flex flex-col h-full">
      {/* Top control bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#E8F3FF] text-[#3182F6] text-xs font-bold tabular-nums">
            {index}
          </span>
          <span className="text-sm font-bold text-[#191F28]">{titleKo}</span>
          <span className="text-xs text-[#8B95A1] font-medium">{titleEn}</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex items-center rounded-xl bg-[#E5E8EB]/60 p-1">
            <button
              type="button"
              onClick={() => setViewport('mobile')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                viewport === 'mobile'
                  ? 'bg-white text-[#191F28] shadow-xs'
                  : 'text-[#6B7684] hover:text-[#191F28]'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              모바일
            </button>
            <button
              type="button"
              onClick={() => setViewport('web')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                viewport === 'web'
                  ? 'bg-white text-[#191F28] shadow-xs'
                  : 'text-[#6B7684] hover:text-[#191F28]'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              웹 카드
            </button>
          </div>

          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white border border-[#E5E8EB] text-xs font-semibold text-[#4E5968] hover:bg-[#F9FAFB] active:scale-95 transition-all"
              title="데모 값 초기화"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              초기화
            </button>
          )}
        </div>
      </div>

      {/* Preview stage */}
      <div className="flex-1 rounded-3xl bg-[#E9EDF2]/70 border border-[#E5E8EB]/80 p-4 sm:p-6 flex items-center justify-center overflow-y-auto">
        {viewport === 'mobile' ? (
          <div className="w-full max-w-[372px] rounded-[34px] bg-[#191F28] p-2.5 shadow-xl shadow-slate-900/10 ring-1 ring-black/5 transition-all duration-300">
            <div className="rounded-[26px] bg-[#F2F4F6] overflow-hidden">
              {/* Mobile status bar */}
              <div className="px-5 pt-3 pb-2 flex items-center justify-between text-[11px] font-semibold text-[#4E5968] bg-[#F2F4F6]">
                <span className="tabular-nums">9:41</span>
                <div className="w-16 h-4 rounded-full bg-[#191F28]" />
                <div className="flex items-center gap-1">
                  <span className="w-3 h-2 rounded-xs bg-[#191F28]/70" />
                  <span className="w-3.5 h-2 rounded-xs bg-[#191F28]" />
                </div>
              </div>
              <div className="px-4 pb-5 pt-2">{children}</div>
            </div>
          </div>
        ) : (
          <div className="w-full max-w-[520px] rounded-3xl bg-[#F2F4F6] p-5 border border-white shadow-lg shadow-slate-900/5 transition-all duration-300">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
