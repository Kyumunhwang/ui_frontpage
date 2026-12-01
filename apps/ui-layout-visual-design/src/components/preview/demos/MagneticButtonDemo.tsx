import { useRef, useState } from 'react';
import { Magnet, ShoppingBag, Check } from 'lucide-react';
import type { DemoProps } from '../../../data/homepageEffects';

export function MagneticButtonDemo({ speed }: DemoProps) {
  const zoneRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const [purchased, setPurchased] = useState(false);
  const [strength, setStrength] = useState(0.36);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({
      x: Math.max(-24, Math.min(24, relX * strength)),
      y: Math.max(-18, Math.min(18, relY * strength)),
    });
  };

  const handleMouseLeave = () => {
    setHovering(false);
    setOffset({ x: 0, y: 0 });
  };

  const returnMs = Math.round(450 / speed);

  return (
    <div
      ref={zoneRef}
      className="flex min-h-[390px] flex-col justify-between bg-gradient-to-b from-white to-[#F4F8FF] p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F3FF] px-3 py-1 text-xs font-bold text-[#3182F6]">
          <Magnet className="h-3.5 w-3.5" />
          커서를 버튼 위에서 천천히 움직여 보세요
        </span>

        <div className="flex items-center gap-1 rounded-full bg-[#F2F4F6] p-1">
          {[
            { label: '약함', value: 0.2 },
            { label: '표준', value: 0.36 },
            { label: '강함', value: 0.55 },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setStrength(preset.value)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                strength === preset.value
                  ? 'bg-white text-[#3182F6] shadow-sm'
                  : 'text-[#4E5968] hover:text-[#191F28]'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Magnetic interactive zone */}
      <div className="relative my-auto flex flex-col items-center justify-center py-8">
        <div className="pointer-events-none absolute h-40 w-64 rounded-full border border-dashed border-[#3182F6]/25 bg-[#3182F6]/[0.03]" />

        <button
          ref={btnRef}
          type="button"
          onMouseEnter={() => setHovering(true)}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={() => {
            setPurchased(true);
            setTimeout(() => setPurchased(false), 1400);
          }}
          style={{
            transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${
              hovering ? 1.04 : 1
            })`,
            transition: hovering
              ? 'transform 90ms ease-out, background-color 180ms ease'
              : `transform ${returnMs}ms cubic-bezier(0.22, 1.45, 0.36, 1), background-color 180ms ease`,
          }}
          className="relative z-10 inline-flex items-center gap-2.5 rounded-full border-2 border-[#191F28] bg-[#3182F6] px-10 py-4 text-lg font-extrabold text-white shadow-[0_14px_28px_-10px_rgba(49,130,246,0.65)] hover:bg-[#1B64DA] active:scale-95"
        >
          <span
            style={{
              transform: `translate3d(${offset.x * 0.32}px, ${
                offset.y * 0.32
              }px, 0)`,
              transition: hovering ? 'transform 80ms ease-out' : `transform ${returnMs}ms ease`,
            }}
            className="inline-flex items-center gap-2"
          >
            {purchased ? (
              <>
                <Check className="h-5 w-5" />
                장바구니에 담겼습니다!
              </>
            ) : (
              <>
                <ShoppingBag className="h-5 w-5" />
                구매하기
              </>
            )}
          </span>
        </button>

        <p className="mt-6 font-mono text-[11px] text-[#8B95A1]">
          offset: ({offset.x.toFixed(1)}px, {offset.y.toFixed(1)}px)
        </p>
      </div>

      <p className="text-center text-xs text-[#4E5968]">
        버튼 외곽과 내부 라벨의 이동 비율(1 : 0.32)을 다르게 두어 입체적인 손맛을 만듭니다.
      </p>
    </div>
  );
}
