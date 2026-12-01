import { useState } from 'react';
import { Megaphone, RotateCcw, WifiOff, X } from 'lucide-react';

type BannerKind = 'maintenance' | 'offline';

export function BannerDemo() {
  const [visible, setVisible] = useState(true);
  const [kind, setKind] = useState<BannerKind>('maintenance');

  return (
    <div className="flex h-full flex-col justify-between bg-[#F7F8FA]">
      <div>
        {/* Top Notice Banner */}
        {visible && (
          <div
            role="region"
            aria-label="상단 안내 배너"
            className={`animate-bannerDown flex items-center justify-between gap-2 px-4 py-2.5 text-xs font-semibold ${
              kind === 'maintenance'
                ? 'bg-[#E8F3FF] text-[#1B64DA]'
                : 'bg-[#FFF0F1] text-[#F04452]'
            }`}
          >
            <div className="flex items-center gap-2">
              {kind === 'maintenance' ? (
                <Megaphone className="h-3.5 w-3.5 shrink-0" />
              ) : (
                <WifiOff className="h-3.5 w-3.5 shrink-0" />
              )}
              <span>
                {kind === 'maintenance'
                  ? '점검 안내 : 03:00~05:00'
                  : '오프라인 상태 · 연결을 확인해 주세요'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setVisible(false)}
              aria-label="배너 닫기"
              className="rounded-md p-0.5 transition hover:bg-black/5"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Screen Body */}
        <div className="space-y-3 p-5">
          <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#E5E8EB]/70">
            <p className="text-xs font-bold text-[#191F28]">자산 요약</p>
            <p className="mt-1 text-lg font-extrabold text-[#191F28]">1,280,000원</p>
            <div className="mt-3 space-y-2">
              <div className="h-2.5 w-full rounded-full bg-[#F2F4F6]" />
              <div className="h-2.5 w-3/4 rounded-full bg-[#F2F4F6]" />
            </div>
          </div>

          <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#E5E8EB]/70">
            <p className="mb-2.5 text-xs font-bold text-[#4E5968]">배너 유형 전환</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setKind('maintenance');
                  setVisible(true);
                }}
                className={`rounded-xl py-2 text-xs font-bold transition ${
                  kind === 'maintenance' && visible
                    ? 'bg-[#3182F6] text-white'
                    : 'bg-[#F2F4F6] text-[#4E5968]'
                }`}
              >
                점검 안내
              </button>
              <button
                type="button"
                onClick={() => {
                  setKind('offline');
                  setVisible(true);
                }}
                className={`rounded-xl py-2 text-xs font-bold transition ${
                  kind === 'offline' && visible
                    ? 'bg-[#F04452] text-white'
                    : 'bg-[#F2F4F6] text-[#4E5968]'
                }`}
              >
                오프라인 경고
              </button>
            </div>

            {!visible && (
              <button
                type="button"
                onClick={() => setVisible(true)}
                className="mt-2.5 flex w-full items-center justify-center gap-1 rounded-xl border border-[#E5E8EB] py-2 text-[11px] font-semibold text-[#3182F6]"
              >
                <RotateCcw className="h-3 w-3" />
                배너 다시 띄우기
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="p-5 pt-0">
        <div className="rounded-xl bg-white p-3 text-center text-[11px] text-[#4E5968] ring-1 ring-[#E5E8EB]">
          본문을 가리지 않고 위쪽 띠에 고정해 지속 공지합니다.
        </div>
      </div>
    </div>
  );
}
