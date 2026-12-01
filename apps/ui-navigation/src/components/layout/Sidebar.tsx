import { LayoutGrid } from 'lucide-react';
import {
  NavigationCategory,
  NavigationPattern,
  NavigationPatternId,
} from '../../data/navigation12Patterns';

interface SidebarProps {
  patterns: NavigationPattern[];
  selectedId: NavigationPatternId;
  viewMode: 'detail' | 'grid';
  onSelect: (id: NavigationPatternId) => void;
  onToggleViewMode: (mode: 'detail' | 'grid') => void;
}

const CATEGORY_BADGE_STYLE: Record<NavigationCategory, string> = {
  '상단·하단': 'bg-[#EEF5FF] text-[#1B64DA]',
  '메뉴·계층': 'bg-[#ECFDF5] text-[#059669]',
  '목록·이동': 'bg-[#FFF7ED] text-[#C2410C]',
  '플로팅·스크롤': 'bg-[#F3F4F6] text-[#4E5968]',
};

export function Sidebar({
  patterns,
  selectedId,
  viewMode,
  onSelect,
  onToggleViewMode,
}: SidebarProps) {
  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-[#E5E8EB] bg-white lg:h-screen lg:w-72 lg:border-b-0 lg:border-r">
      <div className="border-b border-[#F2F4F6] px-5 py-4">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#3182F6] text-[12px] font-extrabold text-white shadow-[0_4px_12px_rgba(49,130,246,0.28)]">
            12
          </span>
          <div>
            <h1 className="text-[15px] font-bold leading-tight text-[#191F28]">
              디자인 QA 내비게이션 용어
            </h1>
            <p className="text-[11.5px] font-medium text-[#8B95A1]">Navigation &amp; Routing UX</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onToggleViewMode(viewMode === 'grid' ? 'detail' : 'grid')}
          className={`mt-3.5 flex w-full items-center justify-center gap-2 rounded-xl border px-3 py-2 text-[13px] font-semibold transition-colors ${
            viewMode === 'grid'
              ? 'border-[#3182F6] bg-[#EEF5FF] text-[#1B64DA]'
              : 'border-[#E5E8EB] bg-[#F9FAFB] text-[#191F28] hover:bg-[#F2F4F6]'
          }`}
        >
          <LayoutGrid className="h-4 w-4" />
          <span>{viewMode === 'grid' ? '개별 상세 보기로 전환' : '전체 12종 그리드 보기'}</span>
        </button>
      </div>

      <nav aria-label="내비게이션 패턴 목록" className="flex-1 overflow-y-auto px-3 py-3">
        <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-1 lg:gap-1">
          {patterns.map((item) => {
            const isActive = viewMode === 'detail' && selectedId === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    onSelect(item.id);
                    onToggleViewMode('detail');
                  }}
                  className={`group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-all ${
                    isActive
                      ? 'bg-[#EEF5FF] text-[#1B64DA] shadow-xs ring-1 ring-[#3182F6]/20'
                      : 'text-[#4E5968] hover:bg-[#F9FAFB] hover:text-[#191F28]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[11px] font-bold tabular-nums ${
                          isActive ? 'text-[#3182F6]' : 'text-[#8B95A1]'
                        }`}
                      >
                        {item.number}
                      </span>
                      <span className="truncate text-[13.5px] font-semibold">{item.titleKo}</span>
                    </div>
                    <p
                      className={`mt-0.5 truncate pl-5 text-[11px] ${
                        isActive ? 'text-[#3182F6]/80' : 'text-[#8B95A1]'
                      }`}
                    >
                      {item.oneLiner}
                    </p>
                  </div>

                  <span
                    className={`ml-2 hidden shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold lg:inline-block ${
                      CATEGORY_BADGE_STYLE[item.category]
                    }`}
                  >
                    {item.category}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
