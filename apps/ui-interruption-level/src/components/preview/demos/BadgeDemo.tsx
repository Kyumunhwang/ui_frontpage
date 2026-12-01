import { useState } from 'react';
import { Bell, MessageSquare, Plus, CheckCheck } from 'lucide-react';

export function BadgeDemo() {
  const [unreadCount, setUnreadCount] = useState(2);
  const [hasNewMessage, setHasNewMessage] = useState(true);

  return (
    <div className="flex h-[300px] flex-col justify-between p-5">
      {/* Main Badge Showcase Card */}
      <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-[#EEF0F3] bg-white p-6 shadow-sm">
        <div className="flex items-center gap-8">
          {/* Numeric Count Badge */}
          <button
            type="button"
            onClick={() => setUnreadCount(0)}
            aria-label={`알림, 새 피드백 ${unreadCount}개`}
            className="group relative rounded-2xl p-3 text-[#191F28] transition hover:bg-[#F2F4F6]"
          >
            <Bell className="h-7 w-7 transition group-hover:scale-105" />
            {unreadCount > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#F04452] px-1 text-[10px] font-bold text-white ring-2 ring-white">
                {unreadCount > 99 ? '99+' : unreadCount}
              </span>
            )}
          </button>

          {/* Dot Presence Badge */}
          <button
            type="button"
            onClick={() => setHasNewMessage(false)}
            aria-label={hasNewMessage ? '메시지, 새 글 있음' : '메시지'}
            className="group relative rounded-2xl p-3 text-[#191F28] transition hover:bg-[#F2F4F6]"
          >
            <MessageSquare className="h-7 w-7 transition group-hover:scale-105" />
            {hasNewMessage && (
              <span className="absolute right-2.5 top-2.5 h-2.5 w-2.5 rounded-full bg-[#F04452] ring-2 ring-white" />
            )}
          </button>
        </div>

        <p className="mt-4 text-sm font-bold text-[#191F28]">
          {unreadCount > 0
            ? `새 피드백이 ${unreadCount}개 왔어요`
            : hasNewMessage
              ? '읽지 않은 메시지가 있어요'
              : '새 알림을 모두 확인했어요'}
        </p>
        <p className="mt-1 text-[11px] text-[#8B95A1]">
          각 아이콘을 클릭하면 읽음 처리되어 뱃지가 사라집니다
        </p>
      </div>

      {/* Controls */}
      <div className="mt-3 grid grid-cols-3 gap-1.5">
        <button
          type="button"
          onClick={() => {
            setUnreadCount((prev) => prev + 1);
            setHasNewMessage(true);
          }}
          className="flex items-center justify-center gap-1 rounded-xl bg-white py-2 text-[11px] font-semibold text-[#191F28] border border-[#E5E8EB] hover:bg-[#F2F4F6]"
        >
          <Plus className="h-3 w-3 text-[#3182F6]" />
          <span>알림 +1</span>
        </button>
        <button
          type="button"
          onClick={() => setUnreadCount(120)}
          className="rounded-xl bg-white py-2 text-[11px] font-semibold text-[#4E5968] border border-[#E5E8EB] hover:bg-[#F2F4F6]"
        >
          99+ 테스트
        </button>
        <button
          type="button"
          onClick={() => {
            setUnreadCount(0);
            setHasNewMessage(false);
          }}
          className="flex items-center justify-center gap-1 rounded-xl bg-[#E8F3FF] py-2 text-[11px] font-semibold text-[#3182F6] hover:bg-[#D6E8FF]"
        >
          <CheckCheck className="h-3 w-3" />
          <span>모두 읽음</span>
        </button>
      </div>
    </div>
  );
}
