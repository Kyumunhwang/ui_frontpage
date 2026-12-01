import { useState } from 'react';
import { Bell, Home, MessageCircle, User } from 'lucide-react';

export function DotIndicatorDemo() {
  const [hasBellNew, setHasBellNew] = useState(true);
  const [hasChatNew, setHasChatNew] = useState(true);

  return (
    <div className="flex h-full flex-col justify-between bg-[#F7F8FA] p-5">
      <div className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-[#E5E8EB]/70">
        <button
          type="button"
          onClick={() => setHasBellNew(false)}
          aria-label={hasBellNew ? '알림, 새 소식 있음' : '알림'}
          className="relative mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F7F8FA] transition hover:bg-[#E8F3FF] active:scale-95"
        >
          <Bell className="h-7 w-7 text-[#191F28]" fill="currentColor" />
          {hasBellNew && (
            <span className="absolute right-2.5 top-2.5 h-3 w-3 rounded-full bg-[#3182F6] ring-2 ring-white" />
          )}
        </button>

        <p className="mt-3 text-xs font-bold text-[#191F28]">
          {hasBellNew ? '새 소식이 도착했어요' : '모든 소식을 확인했어요'}
        </p>
        <p className="mt-1 text-[11px] text-[#8B95A1]">숫자 없이 새 소식만 가볍게 표시</p>

        {!hasBellNew && (
          <button
            type="button"
            onClick={() => {
              setHasBellNew(true);
              setHasChatNew(true);
            }}
            className="mt-4 rounded-xl bg-[#3182F6] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#1B64DA]"
          >
            새 소식 다시 보내기
          </button>
        )}
      </div>

      {/* Bottom Tab Bar Example */}
      <div className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-[#E5E8EB]/70">
        <p className="mb-2.5 px-1 text-[11px] font-semibold text-[#8B95A1]">
          하단 탭 바 적용 예시 (탭하면 읽음 처리)
        </p>
        <div className="grid grid-cols-3 border-t border-[#F2F4F6] pt-2.5">
          <button
            type="button"
            className="flex flex-col items-center gap-1 text-[11px] font-semibold text-[#3182F6]"
          >
            <Home className="h-4 w-4" />
            홈
          </button>
          <button
            type="button"
            onClick={() => setHasChatNew(false)}
            className="relative flex flex-col items-center gap-1 text-[11px] font-semibold text-[#4E5968]"
          >
            <div className="relative">
              <MessageCircle className="h-4 w-4" />
              {hasChatNew && (
                <span className="absolute -right-1 -top-0.5 h-2 w-2 rounded-full bg-[#3182F6] ring-2 ring-white" />
              )}
            </div>
            소식
          </button>
          <button
            type="button"
            className="flex flex-col items-center gap-1 text-[11px] font-semibold text-[#4E5968]"
          >
            <User className="h-4 w-4" />
            내 정보
          </button>
        </div>
      </div>
    </div>
  );
}
