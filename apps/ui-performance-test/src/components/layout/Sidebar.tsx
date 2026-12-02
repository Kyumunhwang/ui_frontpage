import { Activity, LayoutGrid } from 'lucide-react';
import {
  PERF_TEST_PATTERNS,
  type PerfCategory,
  type PerfPattern,
  type PerfPatternId,
} from '../../data/perfTest12Patterns';

interface SidebarProps {
  selectedId: PerfPatternId;
  viewMode: 'detail' | 'overview';
  selectedCategory: PerfCategory | '전체';
  onSelectCategory: (category: PerfCategory | '전체') => void;
  onSelectPattern: (id: PerfPatternId) => void;
  onSelectOverview: () => void;
}

const CATEGORIES: Array<PerfCategory | '전체'> = [
  '전체',
  '성능 숫자',
  '테스트 유형',
  '결과 해석',
];

export function Sidebar({
  selectedId,
  viewMode,
  selectedCategory,
  onSelectCategory,
  onSelectPattern,
  onSelectOverview,
}: SidebarProps) {
  const filteredPatterns: PerfPattern[] =
    selectedCategory === '전체'
      ? PERF_TEST_PATTERNS
      : PERF_TEST_PATTERNS.filter((item) => item.category === selectedCategory);

  return (
    <aside className="flex h-full w-full flex-col border-b border-[#E5E8EB] bg-white lg:w-[304px] lg:shrink-0 lg:border-b-0 lg:border-r">
      {/* Brand Header */}
      <div className="border-b border-[#E5E8EB] px-5 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#3182F6] text-white shadow-sm">
            <Activity className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-[15px] font-extrabold tracking-tight text-[#191F28]">
              성능 테스트 용어 12가지
            </h1>
            <p className="text-[10px] font-bold tracking-wider text-[#3182F6]">
              PERFORMANCE TEST &amp; APM
            </p>
          </div>
        </div>

        {/* Overview Grid Toggle */}
        <button
          type="button"
          onClick={onSelectOverview}
          className={`mt-3.5 flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-bold transition ${
            viewMode === 'overview'
              ? 'bg-[#3182F6] text-white shadow-sm'
              : 'bg-[#F2F4F6] text-[#4E5968] hover:bg-[#E8F3FF] hover:text-[#3182F6]'
          }`}
        >
          <span className="flex items-center gap-2">
            <LayoutGrid className="h-4 w-4" />
            전체 12종 한눈에 보기
          </span>
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
              viewMode === 'overview'
                ? 'bg-white/20 text-white'
                : 'bg-white text-[#4E5968]'
            }`}
          >
            12
          </span>
        </button>

        {/* Category Filter Chips */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                  active
                    ? 'bg-[#191F28] text-white'
                    : 'bg-[#F7F8FA] text-[#4E5968] hover:bg-[#E5E8EB]/70'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* 01~12 Pattern Navigation List */}
      <nav aria-label="성능 테스트 12가지 목록" className="flex-1 overflow-y-auto p-3">
        <ul className="space-y-1">
          {filteredPatterns.map((pattern) => {
            const isSelected = viewMode === 'detail' && selectedId === pattern.id;
            return (
              <li key={pattern.id}>
                <button
                  type="button"
                  onClick={() => onSelectPattern(pattern.id)}
                  className={`group flex w-full items-center justify-between rounded-2xl px-3 py-2 text-left transition ${
                    isSelected
                      ? 'bg-[#E8F3FF] text-[#1B64DA] ring-1 ring-[#3182F6]/30'
                      : 'text-[#191F28] hover:bg-[#F7F8FA]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-extrabold transition ${
                        isSelected
                          ? 'bg-[#3182F6] text-white'
                          : 'bg-[#F2F4F6] text-[#8B95A1] group-hover:bg-[#E5E8EB] group-hover:text-[#4E5968]'
                      }`}
                    >
                      {pattern.number}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-1.5">
                        <span className="shrink-0 text-[13px] font-bold">
                          {pattern.titleKo}
                        </span>
                        <span
                          className={`truncate text-[10px] font-medium ${
                            isSelected ? 'text-[#3182F6]' : 'text-[#8B95A1]'
                          }`}
                        >
                          {pattern.titleEn}
                        </span>
                      </div>
                      <p className="truncate text-[11px] text-[#8B95A1]">
                        {pattern.oneLiner}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`ml-2 shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${
                      isSelected
                        ? 'bg-white text-[#3182F6]'
                        : pattern.accentTone === 'red'
                          ? 'bg-[#FFF0F1] text-[#F04452]'
                          : 'bg-[#F2F4F6] text-[#4E5968]'
                    }`}
                  >
                    {pattern.surfaceBadge}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer Note */}
      <div className="hidden border-t border-[#E5E8EB] bg-[#F9FAFB] px-4 py-3 text-[11px] text-[#8B95A1] lg:block">
        순수 React + SVG + Tailwind · 외부 차트 0개
      </div>
    </aside>
  );
}
