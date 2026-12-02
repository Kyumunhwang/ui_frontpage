import { useEffect, useState } from 'react';
import type { DemoComponentProps } from './SpinnerDemo';

const HIGH_RES_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E8F3FF"/>
      <stop offset="100%" stop-color="#CFE4FF"/>
    </linearGradient>
    <linearGradient id="mtn" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#3182F6"/>
      <stop offset="100%" stop-color="#1B64DA"/>
    </linearGradient>
  </defs>
  <rect width="400" height="240" fill="url(#sky)"/>
  <circle cx="315" cy="58" r="24" fill="#FFFFFF" opacity="0.9"/>
  <path d="M0 240 L115 110 L215 195 L295 130 L400 240 Z" fill="url(#mtn)"/>
  <path d="M165 240 L275 138 L400 240 Z" fill="#1952B3" opacity="0.7"/>
</svg>`);

export function ProgressiveImageDemo({ networkSpeed, forceError, onLog }: DemoComponentProps) {
  const [stage, setStage] = useState<'lqip' | 'loaded' | 'error'>('lqip');
  const [stuckBlurBug, setStuckBlurBug] = useState(false);

  const delayMs = networkSpeed === 'fast' ? 950 : 2600;

  const loadImage = () => {
    setStage('lqip');
    onLog('저해상도(LQIP) 플레이스홀더 먼저 표시 후 고해상도 로딩 시작', 'info');
  };

  useEffect(() => {
    if (stage !== 'lqip') return;
    const timer = window.setTimeout(() => {
      if (forceError) {
        setStage('error');
        onLog('고해상도 이미지 로드 실패 → 흐릿한 화면 대신 폴백 UI 노출', 'error');
      } else {
        setStage('loaded');
        onLog(
          stuckBlurBug
            ? '주의: blur 해제 버그 모드로 선명해지지 않고 멈춤'
            : '고해상도 onLoad 완료 → blur(0) 선명한 이미지로 cross-fade',
          stuckBlurBug ? 'warn' : 'success'
        );
      }
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [stage, delayMs, forceError, stuckBlurBug, onLog]);

  return (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#191F28]">상품 고화질 썸네일</span>
          <button
            type="button"
            onClick={() => setStuckBlurBug((v) => !v)}
            className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
              stuckBlurBug ? 'bg-[#FFF0F1] text-[#F04452]' : 'bg-[#E8F3FF] text-[#3182F6]'
            }`}
          >
            {stuckBlurBug ? '블러 미해제 버그 ON' : '정상 선명 전환'}
          </button>
        </div>

        <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-[#E5E8EB] bg-[#E8F3FF]">
          {/* Low-res pixel grid preview (LQIP) */}
          <div className="grid h-full w-full grid-cols-6 grid-rows-4">
            {Array.from({ length: 24 }).map((_, i) => (
              <div
                key={i}
                style={{
                  backgroundColor:
                    i > 12 ? '#6EA8FE' : i % 3 === 0 ? '#DBEAFE' : '#EFF6FF',
                }}
              />
            ))}
          </div>

          {stage !== 'error' && (
            <img
              src={HIGH_RES_SVG}
              alt="점진적 이미지 데모"
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                stage === 'loaded' && !stuckBlurBug
                  ? 'scale-100 opacity-100 blur-0'
                  : 'scale-105 opacity-75 blur-md'
              }`}
            />
          )}

          {stage === 'lqip' && (
            <div className="absolute bottom-2.5 left-2.5 rounded-lg bg-[#191F28]/70 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
              저해상도 미리보기 → 고해상도 수신 중...
            </div>
          )}

          {stage === 'loaded' && (
            <div
              className={`absolute bottom-2.5 left-2.5 rounded-lg px-2.5 py-1 text-[11px] font-semibold text-white ${
                stuckBlurBug ? 'bg-[#F04452]' : 'bg-[#03B26C]'
              }`}
            >
              {stuckBlurBug ? '버그: 끝까지 선명해지지 않음' : '100% 선명 전환 완료'}
            </div>
          )}

          {stage === 'error' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#FFF0F1] p-4 text-center">
              <p className="text-xs font-bold text-[#F04452]">이미지 원본을 불러오지 못했습니다</p>
              <p className="mt-1 text-[11px] text-[#4E5968]">깨진 아이콘 대신 안전한 대체 화면을 제공합니다.</p>
            </div>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={loadImage}
        className="mt-3 w-full rounded-xl bg-[#3182F6] py-3 text-xs font-bold text-white hover:bg-[#1B64DA]"
      >
        점진적 이미지 로딩 재실행
      </button>
    </div>
  );
}
