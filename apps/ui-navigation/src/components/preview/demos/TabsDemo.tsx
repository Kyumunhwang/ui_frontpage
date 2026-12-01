import { Star } from 'lucide-react';
import { KeyboardEvent, useState } from 'react';

interface DemoProps {
  compact?: boolean;
}

const PRODUCT_TABS = [
  {
    id: 'detail',
    label: '상세',
    badge: '',
    heading: '코튼 100% 프리미엄 원단',
    lines: ['세탁 후에도 목 늘어남을 줄인 넥라인 마감', '사계절 레이어드에 적합한 280g 중량'],
  },
  {
    id: 'review',
    label: '리뷰',
    badge: '48',
    heading: '실구매 평점 4.9 / 5.0',
    lines: ['"어깨 라인이 깔끔해서 출근룩으로 좋아요"', '"두 번 세탁했는데 변형 없이 탄탄합니다"'],
  },
  {
    id: 'qna',
    label: '문의',
    badge: '6',
    heading: '자주 묻는 배송·사이즈 Q&A',
    lines: ['Q. 174cm 기준 L 사이즈 적당한가요?', 'A. 여유 있는 세미 오버핏으로 L 추천드려요.'],
  },
] as const;

export function TabsDemo({ compact = false }: DemoProps) {
  const [selected, setSelected] = useState<(typeof PRODUCT_TABS)[number]['id']>('review');
  const currentIndex = PRODUCT_TABS.findIndex((t) => t.id === selected);
  const currentTab = PRODUCT_TABS[currentIndex] ?? PRODUCT_TABS[1];

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSelected(PRODUCT_TABS[(currentIndex + 1) % PRODUCT_TABS.length].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSelected(PRODUCT_TABS[(currentIndex - 1 + PRODUCT_TABS.length) % PRODUCT_TABS.length].id);
    }
  };

  return (
    <div
      className={`mx-auto flex w-full max-w-[320px] flex-col overflow-hidden rounded-2xl border border-[#191F28]/15 bg-white shadow-xs ${
        compact ? 'h-[195px]' : 'h-[250px]'
      }`}
    >
      {/* Top Tabs matching navigation.png: 상세 | 리뷰(active) | 문의 */}
      <div
        role="tablist"
        aria-label="상품 상세 섹션 탭"
        onKeyDown={handleKeyDown}
        className="grid shrink-0 grid-cols-3 border-b border-[#E5E8EB] bg-white px-2 pt-1.5"
      >
        {PRODUCT_TABS.map((tab) => {
          const isSelected = tab.id === selected;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelected(tab.id)}
              className={`relative flex items-center justify-center gap-1 py-2.5 text-[12.5px] font-bold transition-colors ${
                isSelected ? 'text-[#191F28]' : 'text-[#8B95A1] hover:text-[#4E5968]'
              }`}
            >
              <span>{tab.label}</span>
              {tab.badge && (
                <span
                  className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                    isSelected ? 'bg-[#EEF5FF] text-[#3182F6]' : 'bg-[#F2F4F6] text-[#8B95A1]'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
              {isSelected && (
                <span className="absolute inset-x-3 bottom-0 h-[2.5px] rounded-full bg-[#3182F6]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Same Screen Tab Panel */}
      <div role="tabpanel" className="flex-1 space-y-2.5 overflow-y-auto p-3.5">
        <div className="flex items-center gap-1.5">
          {currentTab.id === 'review' && <Star className="h-3.5 w-3.5 fill-[#3182F6] text-[#3182F6]" />}
          <p className="text-[13px] font-bold text-[#191F28]">{currentTab.heading}</p>
        </div>
        {currentTab.lines.map((line) => (
          <div key={line} className="rounded-xl bg-[#F9FAFB] px-3 py-2 text-[12px] text-[#4E5968]">
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}
