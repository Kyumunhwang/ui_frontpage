import { useState } from 'react';
import { AlertTriangle, Info, X, RefreshCw } from 'lucide-react';

type BannerTone = 'info' | 'warning';

export function BannerDemo() {
  const [visible, setVisible] = useState(true);
  const [tone, setTone] = useState<BannerTone>('info');

  const isInfo = tone === 'info';

  return (
    <div className="flex h-[300px] flex-col justify-between p-4">
      <div>
        {/* Persistent Top Banner */}
        {visible ? (
          <div
            role={isInfo ? 'region' : 'alert'}
            aria-label="지원 마감 안내"
            className={`animate-fade-in flex items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 transition ${
              isInfo
                ? 'bg-[#E8F3FF] text-[#191F28]'
                : 'bg-[#FFF5E5] text-[#663C00]'
            }`}
          >
            <div className="flex items-center gap-2">
              {isInfo ? (
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3182F6] text-white">
                  <Info className="h-3.5 w-3.5" />
                </span>
              ) : (
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF9500] text-white">
                  <AlertTriangle className="h-3.5 w-3.5" />
                </span>
              )}
              <span className="text-[13px] font-semibold">
                {isInfo
                  ? '서류 마감이 3일 남았어요'
                  : '오늘 23:59에 접수가 마감돼요'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setVisible(false)}
              aria-label="배너 닫기"
              className="rounded-lg p-1 text-[#4E5968] transition hover:bg-black/5"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setVisible(true)}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#D1D6DB] bg-white py-2.5 text-xs font-semibold text-[#3182F6] transition hover:bg-[#E8F3FF]/40"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>배너 다시 표시하기</span>
          </button>
        )}

        {/* Underlying Content Skeleton */}
        <div className="mt-3.5 rounded-2xl border border-[#EEF0F3] bg-white p-4">
          <div className="flex items-center justify-between">
            <div className="h-3.5 w-32 rounded-full bg-[#191F28]" />
            <span className="rounded-full bg-[#F2F4F6] px-2 py-0.5 text-[10px] font-semibold text-[#4E5968]">
              작성 중
            </span>
          </div>
          <div className="mt-3 space-y-2">
            <div className="h-2.5 w-full rounded-full bg-[#F2F4F6]" />
            <div className="h-2.5 w-4/5 rounded-full bg-[#F2F4F6]" />
            <div className="h-2.5 w-2/3 rounded-full bg-[#F2F4F6]" />
          </div>
        </div>
      </div>

      {/* Tone Switcher */}
      <div className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 text-xs border border-[#EEF0F3]">
        <span className="font-medium text-[#4E5968]">상태 톤 전환</span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => {
              setTone('info');
              setVisible(true);
            }}
            className={`rounded-lg px-2.5 py-1 font-semibold transition ${
              isInfo
                ? 'bg-[#3182F6] text-white'
                : 'bg-[#F2F4F6] text-[#4E5968]'
            }`}
          >
            일반 공지
          </button>
          <button
            type="button"
            onClick={() => {
              setTone('warning');
              setVisible(true);
            }}
            className={`rounded-lg px-2.5 py-1 font-semibold transition ${
              !isInfo
                ? 'bg-[#FF9500] text-white'
                : 'bg-[#F2F4F6] text-[#4E5968]'
            }`}
          >
            긴급 임박
          </button>
        </div>
      </div>
    </div>
  );
}
