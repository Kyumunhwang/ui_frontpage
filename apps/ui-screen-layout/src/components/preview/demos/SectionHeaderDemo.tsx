import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

interface FeedGroup {
  id: 'today' | 'yesterday';
  label: string;
  items: { title: string; time: string }[];
}

const FEED_GROUPS: FeedGroup[] = [
  {
    id: 'today',
    label: '오늘',
    items: [
      { title: 'QA마켓 티셔츠 배송이 시작되었어요', time: '오후 2:10' },
      { title: '신규 가입 감사 쿠폰 3,000원 도착', time: '오전 10:30' },
    ],
  },
  {
    id: 'yesterday',
    label: '어제',
    items: [
      { title: 'QA마켓 주문 결제가 완료되었어요', time: '오후 6:45' },
      { title: '관심 상품 재입고 알림 설정됨', time: '오전 11:20' },
    ],
  },
];

export function SectionHeaderDemo() {
  const [filter, setFilter] = useState<'all' | 'today' | 'yesterday'>('all');

  const visibleGroups = FEED_GROUPS.filter((g) => filter === 'all' || g.id === filter);

  return (
    <div className="space-y-3 p-4">
      <div className="flex gap-1.5">
        {(
          [
            { id: 'all', label: '전체' },
            { id: 'today', label: '오늘만' },
            { id: 'yesterday', label: '어제만' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
              filter === tab.id
                ? 'bg-[#3182F6] text-white'
                : 'bg-white text-[#4E5968] border border-[#E5E8EB]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {visibleGroups.map((group) => (
          <section
            key={group.id}
            className="overflow-hidden rounded-2xl border border-[#E5E8EB] bg-white"
          >
            <header className="flex items-center justify-between bg-[#E8F3FF] px-3.5 py-2">
              <div className="flex items-center gap-1.5">
                <h4 className="text-xs font-extrabold text-[#1B64DA]">{group.label}</h4>
                <span className="rounded-full bg-white px-1.5 py-0.5 text-[10px] font-bold text-[#3182F6]">
                  {group.items.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setFilter(group.id)}
                className="inline-flex items-center text-[11px] font-semibold text-[#3182F6]"
              >
                더보기
                <ChevronRight className="h-3 w-3" />
              </button>
            </header>

            <ul className="divide-y divide-[#F2F4F6]">
              {group.items.map((item) => (
                <li
                  key={item.title}
                  className="flex items-center justify-between gap-2 px-3.5 py-3"
                >
                  <span className="truncate text-xs font-medium text-[#191F28]">{item.title}</span>
                  <span className="shrink-0 text-[10px] text-[#8B95A1]">{item.time}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
