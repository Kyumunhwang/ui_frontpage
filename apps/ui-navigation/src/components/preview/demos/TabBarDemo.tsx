import { Home, Search, User } from 'lucide-react';
import { useState } from 'react';

interface DemoProps {
  compact?: boolean;
}

type TabKey = 'home' | 'search' | 'my';

const TAB_ITEMS = [
  { id: 'home' as const, label: '홈', icon: Home },
  { id: 'search' as const, label: '검색', icon: Search },
  { id: 'my' as const, label: 'MY', icon: User },
];

export function TabBarDemo({ compact = false }: DemoProps) {
  const [active, setActive] = useState<TabKey>('home');

  return (
    <div
      className={`mx-auto flex w-full max-w-[320px] flex-col overflow-hidden rounded-2xl border border-[#191F28]/15 bg-white shadow-xs ${
        compact ? 'h-[195px]' : 'h-[260px]'
      }`}
    >
      {/* Screen Area */}
      <div className="flex-1 overflow-y-auto p-3.5">
        {active === 'home' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-bold text-[#191F28]">오늘의 추천</span>
              <span className="rounded-full bg-[#EEF5FF] px-2 py-0.5 text-[10.5px] font-bold text-[#3182F6]">
                홈 탭 활성
              </span>
            </div>
            <div className="rounded-xl bg-[#F9FAFB] p-3">
              <p className="text-[12.5px] font-semibold text-[#191F28]">신규 가을 컬렉션 오픈</p>
              <p className="mt-0.5 text-[11.5px] text-[#8B95A1]">하단 탭 바를 눌러 루트 화면을 전환하세요.</p>
            </div>
            {!compact && (
              <div className="rounded-xl bg-[#F9FAFB] p-3">
                <p className="text-[12.5px] font-semibold text-[#191F28]">오늘만 특가 혜택</p>
                <p className="mt-0.5 text-[11.5px] text-[#8B95A1]">첫 구매 쿠폰 즉시 적용 가능</p>
              </div>
            )}
          </div>
        )}

        {active === 'search' && (
          <div className="space-y-2.5">
            <span className="text-[13px] font-bold text-[#191F28]">인기 검색어</span>
            <div className="flex flex-wrap gap-1.5">
              {['오버핏 티셔츠', '데일리 백', '러닝화', '블루투스'].map((keyword) => (
                <span
                  key={keyword}
                  className="rounded-full border border-[#E5E8EB] bg-[#F9FAFB] px-2.5 py-1 text-[11.5px] font-medium text-[#4E5968]"
                >
                  #{keyword}
                </span>
              ))}
            </div>
          </div>
        )}

        {active === 'my' && (
          <div className="space-y-2">
            <div className="flex items-center gap-2.5 rounded-xl bg-[#EEF5FF] p-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3182F6] text-[12px] font-bold text-white">
                김
              </div>
              <div>
                <p className="text-[12.5px] font-bold text-[#191F28]">김디자이너님</p>
                <p className="text-[11px] text-[#3182F6]">보유 쿠폰 3장 · 포인트 2,400P</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Tab Bar matching navigation.png */}
      <nav
        aria-label="하단 주요 메뉴"
        className="grid shrink-0 grid-cols-3 border-t border-[#E5E8EB] bg-[#F4F7FB] py-1.5"
      >
        {TAB_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActive(id)}
              aria-current={isActive ? 'page' : undefined}
              className="flex flex-col items-center gap-0.5 py-0.5 transition-colors"
            >
              <div className="relative flex items-center justify-center">
                <Icon
                  className={`h-4 w-4 transition-colors ${
                    isActive ? 'text-[#3182F6]' : 'text-[#8B95A1]'
                  }`}
                />
                {id === 'my' && (
                  <span className="absolute -right-1.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-[#3182F6]" />
                )}
              </div>
              <span
                className={`text-[11px] font-bold ${
                  isActive ? 'text-[#3182F6]' : 'text-[#8B95A1]'
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
