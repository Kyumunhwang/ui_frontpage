import { useState, type CSSProperties } from 'react';
import { Pause, Play } from 'lucide-react';
import type { DemoProps } from '../../../data/homepageEffects';

const ROW_TOP = ['NOVA', 'ORBIT', 'PIXEL', 'ZEN', 'VERTEX', 'KINETIC'];
const ROW_BOTTOM = ['SOL', 'BOLT', 'MINT', 'CUBE', 'PULSE', 'MONO'];

export function MarqueeDemo({ speed }: DemoProps) {
  const [pauseOnHover, setPauseOnHover] = useState(true);
  const [manualPaused, setManualPaused] = useState(false);

  const topDuration = `${(18 / speed).toFixed(1)}s`;
  const bottomDuration = `${(21 / speed).toFixed(1)}s`;

  const trackStyle = (duration: string): CSSProperties =>
    ({
      '--marquee-duration': duration,
      animationPlayState: manualPaused ? 'paused' : undefined,
    }) as CSSProperties;

  return (
    <div className="flex min-h-[390px] flex-col justify-between bg-white p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-bold text-[#3182F6]">TRUSTED BY TEAMS</p>
          <h3 className="text-xl font-extrabold text-[#191F28]">
            함께하는 브랜드
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPauseOnHover((prev) => !prev)}
            className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
              pauseOnHover
                ? 'border-[#3182F6] bg-[#E8F3FF] text-[#3182F6]'
                : 'border-[#E5E8EB] bg-white text-[#4E5968]'
            }`}
          >
            호버 시 정지: {pauseOnHover ? 'ON' : 'OFF'}
          </button>
          <button
            type="button"
            onClick={() => setManualPaused((prev) => !prev)}
            className="inline-flex items-center gap-1 rounded-full border border-[#E5E8EB] bg-[#F2F4F6] px-3 py-1 text-xs font-semibold text-[#191F28] hover:bg-[#E5E8EB]"
          >
            {manualPaused ? (
              <>
                <Play className="h-3 w-3" /> 재개
              </>
            ) : (
              <>
                <Pause className="h-3 w-3" /> 일시정지
              </>
            )}
          </button>
        </div>
      </div>

      <div
        className={`my-6 space-y-3.5 overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] ${
          pauseOnHover ? 'marquee-paused' : ''
        }`}
      >
        <div
          style={trackStyle(topDuration)}
          className="animate-marquee-left flex w-max gap-3"
        >
          {[...ROW_TOP, ...ROW_TOP].map((brand, idx) => (
            <div
              key={`top-${brand}-${idx}`}
              className="flex items-center gap-2 rounded-xl border border-[#191F28]/10 bg-[#191F28] px-5 py-3 text-xs font-extrabold tracking-widest text-white shadow-sm"
            >
              <span className="h-2 w-2 rounded-full bg-[#3182F6]" />
              {brand}
            </div>
          ))}
        </div>

        <div
          style={trackStyle(bottomDuration)}
          className="animate-marquee-right flex w-max gap-3"
        >
          {[...ROW_BOTTOM, ...ROW_BOTTOM].map((brand, idx) => (
            <div
              key={`bot-${brand}-${idx}`}
              className="flex items-center gap-2 rounded-xl border border-[#3182F6]/20 bg-[#3182F6] px-5 py-3 text-xs font-extrabold tracking-widest text-white shadow-sm"
            >
              <span className="h-2 w-2 rounded-full bg-[#FFD233]" />
              {brand}
            </div>
          ))}
        </div>
      </div>

      <p className="text-center text-xs text-[#8B95A1]">
        동일한 리스트를 2회 복제해 <code className="font-mono text-[#4E5968]">translate3d(-50%, 0, 0)</code>로 끊김 없는 무한 루프를 구현합니다.
      </p>
    </div>
  );
}
