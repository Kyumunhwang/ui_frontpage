import { LayoutGrid, Layers, Search, X } from 'lucide-react';
import {
  SCREEN_LAYOUT_PATTERNS,
  type PatternCategory,
  type PatternId,
} from '../../data/screenLayout12Patterns';

interface SidebarProps {
  selectedId: PatternId;
  viewMode: 'detail' | 'overview';
  selectedCategory: PatternCategory | '전체';
  searchQuery: string;
  onSelectPattern: (id: PatternId) => void;
  onSelectOverview: () => void;
  onSelectCategory: (category: PatternCategory | '전체') => void;
  onSearchChange: (q: string) => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

const CATEGORIES: Array<PatternCategory | '전체'> = [
  '전체',
  '구조 · 배치',
  '구획 · 탐색',
  '계층 · 전환',
];

export function Sidebar({
  selectedId,
  viewMode,
  selectedCategory,
  searchQuery,
  onSelectPattern,
  onSelectOverview,
  onSelectCategory,
  onSearchChange,
  mobileOpen = false,
  onCloseMobile,
}: SidebarProps) {
  const filteredPatterns = SCREEN_LAYOUT_PATTERNS.filter((item) => {
    const matchCategory = selectedCategory === '전체' || item.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.titleKo.toLowerCase().includes(q) ||
      item.titleEn.toLowerCase().includes(q) ||
      item.shortDef.toLowerCase().includes(q) ||
      item.number.includes(q);
    return matchCategory && matchQuery;
  });

  const content = (
    <aside className="flex h-full w-full flex-col border-r border-[#E5E8EB] bg-white lg:w-[290px] lg:shrink-0">
      {/* Brand Header */}
      <div className="border-b border-[#F2F4F6] px-4 py-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#3182F6] text-white shadow-[0_6px_16px_rgba(49,130,246,0.28)]">
              <Layers className="h-4.5 w-4.5" />
            </div>
            <div>
              <h1 className="text-[15px] font-extrabold tracking-tight text-[#191F28]">
                화면 구성 용어 12가지
              </h1>
              <p className="text-[11px] font-medium text-[#8B95A1]">
                Screen Layout &amp; UI Structure
              </p>
            </div>
          </div>

          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="메뉴 닫기"
              className="rounded-lg p-1.5 text-[#8B95A1] hover:bg-[#F2F4F6] lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* All 12 Grid View Button */}
        <button
          type="button"
          onClick={() => {
            onSelectOverview();
            onCloseMobile?.();
          }}
          className={`mt-3.5 flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-bold transition ${
            viewMode === 'overview'
              ? 'bg-[#3182F6] text-white shadow-[0_6px_16px_rgba(49,130,246,0.25)]'
              : 'bg-[#F2F4F6] text-[#191F28] hover:bg-[#E8F3FF] hover:text-[#3182F6]'
          }`}
        >
          <span className="inline-flex items-center gap-2">
            <LayoutGrid className="h-4 w-4" />
            전체 12종 한눈에 보기
          </span>
          <span
            className={`rounded-md px-1.5 py-0.5 text-[10px] font-extrabold ${
              viewMode === 'overview'
                ? 'bg-white/20 text-white'
                : 'bg-white text-[#3182F6]'
            }`}
          >
            GRID
          </span>
        </button>

        {/* Search Input */}
        <div className="mt-2.5 flex items-center gap-2 rounded-xl border border-[#E5E8EB] bg-[#F9FAFB] px-3 py-2 focus-within:border-[#3182F6] focus-within:bg-white">
          <Search className="h-3.5 w-3.5 text-[#8B95A1]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="용어·영문명·한 줄 정의 검색"
            className="w-full bg-transparent text-xs text-[#191F28] placeholder-[#8B95A1] focus:outline-none"
          />
        </div>

        {/* Category Filter */}
        <div className="mt-2.5 flex flex-wrap gap-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className={`rounded-lg px-2 py-1 text-[11px] font-bold transition ${
                selectedCategory === cat
                  ? 'bg-[#E8F3FF] text-[#3182F6]'
                  : 'text-[#6B7684] hover:bg-[#F2F4F6]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 01 ~ 12 Navigation List */}
      <nav aria-label="화면 구성 용어 12종 목록" className="flex-1 overflow-y-auto p-2.5">
        <ul className="space-y-1">
          {filteredPatterns.map((item) => {
            const active = viewMode === 'detail' && selectedId === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectPattern(item.id);
                    onCloseMobile?.();
                  }}
                  className={`group flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left transition ${
                    active
                      ? 'bg-[#E8F3FF] text-[#1B64DA]'
                      : 'text-[#191F28] hover:bg-[#F9FAFB]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-extrabold ${
                        active
                          ? 'bg-[#3182F6] text-white'
                          : 'bg-[#F2F4F6] text-[#6B7684] group-hover:bg-[#E5E8EB]'
                      }`}
                    >
                      {item.number}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-bold leading-tight">
                        {item.titleKo}
                      </p>
                      <p
                        className={`truncate text-[11px] ${
                          active ? 'text-[#3182F6]' : 'text-[#8B95A1]'
                        }`}
                      >
                        {item.titleEn}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-bold ${
                      active
                        ? 'bg-white text-[#3182F6] shadow-2xs'
                        : 'bg-[#F2F4F6] text-[#6B7684]'
                    }`}
                  >
                    {item.shortDef}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );

  return (
    <>
      <div className="hidden lg:block lg:h-full">{content}</div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-[#191F28]/45 backdrop-blur-[1px]"
          />
          <div className="relative z-10 h-full w-[290px] max-w-[85vw]">{content}</div>
        </div>
      )}
    </>
  );
}
