import { useState, type ReactNode } from 'react';
import { Monitor, RotateCcw, Smartphone } from 'lucide-react';

interface DeviceFrameProps {
  titleKo: string;
  titleEn: string;
  shortDef: string;
  children: ReactNode;
}

export function DeviceFrame({
  titleKo,
  titleEn,
  shortDef,
  children,
}: DeviceFrameProps) {
  const [viewport, setViewport] = useState<'mobile' | 'web'>('mobile');
  const [resetKey, setResetKey] = useState(0);

  return (
    <div className="flex flex-col items-center">
      {/* Frame Controls */}
      <div className="mb-3 flex w-full items-center justify-between gap-2">
        <div className="inline-flex rounded-xl border border-[#E5E8EB] bg-white p-1 shadow-2xs">
          <button
            type="button"
            onClick={() => setViewport('mobile')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
              viewport === 'mobile'
                ? 'bg-[#E8F3FF] text-[#3182F6]'
                : 'text-[#6B7684] hover:text-[#191F28]'
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" />
            모바일
          </button>
          <button
            type="button"
            onClick={() => setViewport('web')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
              viewport === 'web'
                ? 'bg-[#E8F3FF] text-[#3182F6]'
                : 'text-[#6B7684] hover:text-[#191F28]'
            }`}
          >
            <Monitor className="h-3.5 w-3.5" />
            웹 컨테이너
          </button>
        </div>

        <button
          type="button"
          onClick={() => setResetKey((k) => k + 1)}
          className="inline-flex items-center gap-1 rounded-xl border border-[#E5E8EB] bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#4E5968] shadow-2xs transition hover:border-[#3182F6] hover:text-[#3182F6]"
        >
          <RotateCcw className="h-3 w-3" />
          데모 초기화
        </button>
      </div>

      {/* Simulated Screen Frame */}
      <div
        className={`w-full overflow-hidden rounded-[28px] border-[6px] border-[#191F28] bg-[#F2F4F6] shadow-[0_20px_50px_rgba(25,31,40,0.14)] transition-all duration-300 ${
          viewport === 'mobile' ? 'max-w-[360px]' : 'max-w-[490px]'
        }`}
      >
        {/* Top Mock Bar */}
        <div className="flex items-center justify-between border-b border-[#E5E8EB] bg-white px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#3182F6]" />
            <span className="text-[11px] font-extrabold text-[#191F28]">{titleKo}</span>
            <span className="text-[10px] font-medium text-[#8B95A1]">{titleEn}</span>
          </div>
          <span className="rounded-md bg-[#E8F3FF] px-2 py-0.5 text-[10px] font-bold text-[#3182F6]">
            {shortDef}
          </span>
        </div>

        {/* Independent Scroll Area */}
        <div key={resetKey} className="max-h-[420px] min-h-[320px] overflow-y-auto bg-[#F2F4F6]">
          {children}
        </div>
      </div>
    </div>
  );
}
