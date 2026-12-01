import { useState } from 'react';
import { RefreshCw } from 'lucide-react';

const FEED_DATA = [
  {
    id: 1,
    badge: '금융',
    title: '이번 달 소비 리포트가 도착했어요',
    desc: '지난달보다 식비가 12% 줄었어요',
    color: 'bg-[#E8F3FF] text-[#3182F6]',
  },
  {
    id: 2,
    badge: '알림',
    title: '정기 구독 결제 예정 안내',
    desc: '내일 오전 10시에 9,900원 결제 예정',
    color: 'bg-[#FFF3E0] text-[#E65100]',
  },
  {
    id: 3,
    badge: '혜택',
    title: '이번 주 놓치지 말아야 할 쿠폰',
    desc: '편의점 2,000원 즉시 할인 받기',
    color: 'bg-[#E8F5E9] text-[#2E7D32]',
  },
];

export function SkeletonDemo() {
  const [loading, setLoading] = useState(true);

  const simulateReload = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="flex h-full flex-col justify-between bg-[#F7F8FA] p-5">
      <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#E5E8EB]/70">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-bold text-[#191F28]">오늘의 소식</span>
          <span className="text-[11px] font-semibold text-[#3182F6]">
            {loading ? '불러오는 중...' : '로드 완료'}
          </span>
        </div>

        {loading ? (
          <div aria-busy="true" aria-label="목록 로딩 중" className="space-y-4 py-1">
            {[1, 2, 3].map((row) => (
              <div key={row} aria-hidden="true" className="flex items-center gap-3">
                <div className="skeleton-shimmer h-12 w-12 shrink-0 rounded-xl" />
                <div className="flex-1 space-y-2">
                  <div className="skeleton-shimmer h-3.5 w-4/5 rounded-md" />
                  <div className="skeleton-shimmer h-3 w-3/5 rounded-md" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3.5 py-1">
            {FEED_DATA.map((item) => (
              <div key={item.id} className="animate-popIn flex items-center gap-3">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${item.color}`}
                >
                  {item.badge}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold text-[#191F28]">{item.title}</p>
                  <p className="mt-0.5 truncate text-[11px] text-[#8B95A1]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setLoading((prev) => !prev)}
            className="rounded-xl bg-[#3182F6] py-3 text-xs font-bold text-white transition hover:bg-[#1B64DA]"
          >
            {loading ? '데이터 보기' : '스켈레톤 보기'}
          </button>
          <button
            type="button"
            onClick={simulateReload}
            className="flex items-center justify-center gap-1 rounded-xl bg-white py-3 text-xs font-bold text-[#4E5968] ring-1 ring-[#E5E8EB] transition hover:bg-[#F2F4F6]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            1.5초 로드
          </button>
        </div>
        <p className="text-center text-[11px] text-[#8B95A1]">
          실제 레이아웃과 동일한 뼈대로 화면 흔들림을 방지합니다.
        </p>
      </div>
    </div>
  );
}
