import { useState } from 'react';
import { Layers } from 'lucide-react';

export function OverlayDemo() {
  const [showOverlay, setShowOverlay] = useState(true);
  const [mode, setMode] = useState<'card' | 'tooltip'>('card');

  return (
    <div className="space-y-3 p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex rounded-xl bg-[#E5E8EB]/60 p-0.5">
          {(
            [
              { id: 'card', label: '플로팅 층' },
              { id: 'tooltip', label: '코치 툴팁' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setMode(item.id);
                setShowOverlay(true);
              }}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                mode === item.id ? 'bg-white text-[#3182F6] shadow-xs' : 'text-[#4E5968]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowOverlay((v) => !v)}
          className="rounded-lg bg-[#E8F3FF] px-2.5 py-1 text-[11px] font-bold text-[#3182F6]"
        >
          {showOverlay ? '오버레이 끄기' : '오버레이 켜기'}
        </button>
      </div>

      <div className="relative h-64 overflow-hidden rounded-2xl border border-[#E5E8EB] bg-[#F8FAFC] p-4">
        {/* Base Layer (z-0) */}
        <div className="mt-6 w-48 rounded-2xl border border-[#E5E8EB] bg-white p-4 shadow-xs">
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#8B95A1]">
            <Layers className="h-3 w-3" />
            BASE LAYER (z-0)
          </div>
          <p className="mt-1.5 text-xs font-bold text-[#191F28]">QA마켓 상품 상세</p>
          <p className="mt-1 text-[11px] text-[#4E5968]">기존 맥락을 유지한 기본 화면입니다.</p>
          <div className="mt-3 h-2 w-24 rounded bg-[#F2F4F6]" />
        </div>

        {/* Overlay Layer (z-20) */}
        {showOverlay && mode === 'card' && (
          <div className="absolute right-4 top-8 z-20 w-44 rounded-2xl border-2 border-[#3182F6] bg-[#E8F3FF]/95 p-4 shadow-[0_14px_32px_rgba(49,130,246,0.22)] backdrop-blur-xs">
            <span className="inline-block rounded bg-[#3182F6] px-1.5 py-0.5 text-[10px] font-bold text-white">
              z-20 OVERLAY
            </span>
            <p className="mt-2 text-sm font-extrabold text-[#191F28]">위에 한 겹</p>
            <p className="mt-1 text-[11px] leading-snug text-[#4E5968]">
              딤 없이 기존 화면 위에 겹쳐 띄운 레이어입니다.
            </p>
          </div>
        )}

        {showOverlay && mode === 'tooltip' && (
          <div className="absolute bottom-6 right-5 z-20 max-w-[190px] rounded-xl bg-[#191F28] px-3.5 py-2.5 text-white shadow-xl">
            <p className="text-[11px] font-bold text-[#60A5FA]">옵션 안내 오버레이</p>
            <p className="mt-0.5 text-[11px] leading-snug text-white/90">
              여기를 눌러 L 사이즈 재고를 바로 확인할 수 있어요.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
