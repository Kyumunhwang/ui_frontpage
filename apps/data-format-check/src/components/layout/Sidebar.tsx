import { LayoutGrid, Search, ShieldCheck } from 'lucide-react';
import type { DataFormatId, DataFormatPattern } from '../../data/dataFormatPatterns';

interface SidebarProps {
  patterns: DataFormatPattern[];
  activeId: DataFormatId;
  viewMode: 'detail' | 'grid';
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectPattern: (id: DataFormatId) => void;
  onToggleViewMode: (mode: 'detail' | 'grid') => void;
}

export function Sidebar({
  patterns,
  activeId,
  viewMode,
  searchQuery,
  onSearchChange,
  onSelectPattern,
  onToggleViewMode,
}: SidebarProps) {
  const filtered = patterns.filter((p) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      p.titleKo.toLowerCase().includes(q) ||
      p.titleEn.toLowerCase().includes(q) ||
      p.ruleSummary.toLowerCase().includes(q) ||
      p.columnSpec.columnName.toLowerCase().includes(q)
    );
  });

  return (
    <aside className="flex h-full w-full flex-col border-b lg:border-b-0 lg:border-r border-[#E5E8EB] bg-white lg:w-[276px] shrink-0">
      {/* Brand Header */}
      <div className="border-b border-[#E5E8EB] px-4 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#3182F6] text-white shadow-sm">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight text-[#191F28]">
              데이터 형식 12가지
            </h1>
            <p className="text-[11px] font-medium text-[#3182F6]">Data Format Check</p>
          </div>
        </div>

        {/* Grid Overview Toggle */}
        <button
          type="button"
          onClick={() => onToggleViewMode(viewMode === 'grid' ? 'detail' : 'grid')}
          className={`mt-3.5 flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold transition ${
            viewMode === 'grid'
              ? 'bg-[#3182F6] text-white shadow-sm'
              : 'bg-[#F2F4F6] text-[#191F28] hover:bg-[#E5E8EB]'
          }`}
        >
          <span className="inline-flex items-center gap-2">
            <LayoutGrid className="h-4 w-4" />
            전체 12종 그리드 보기
          </span>
          <span
            className={`rounded-md px-1.5 py-0.5 text-[10px] ${
              viewMode === 'grid'
                ? 'bg-white/20 text-white'
                : 'bg-white text-[#4E5968]'
            }`}
          >
            {viewMode === 'grid' ? '켜짐' : '4×3'}
          </span>
        </button>

        {/* Search Input */}
        <div className="relative mt-3">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8B95A1]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="항목명, 컬럼명, 규격 검색..."
            className="w-full rounded-xl border border-[#E5E8EB] bg-[#F9FAFB] py-2 pl-8 pr-3 text-xs text-[#191F28] placeholder-[#8B95A1] outline-none transition focus:border-[#3182F6] focus:bg-white"
          />
        </div>
      </div>

      {/* 01~12 Pattern Navigation */}
      <nav className="flex-1 overflow-y-auto px-2.5 py-3 space-y-1 max-h-[260px] lg:max-h-none">
        {filtered.length === 0 ? (
          <div className="px-3 py-8 text-center text-xs text-[#8B95A1]">
            검색 조건과 일치하는 데이터 형식이 없습니다.
          </div>
        ) : (
          filtered.map((item) => {
            const isActive = viewMode === 'detail' && activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectPattern(item.id)}
                className={`group flex w-full items-start gap-2.5 rounded-xl px-3 py-2.5 text-left transition ${
                  isActive
                    ? 'bg-[#E8F3FF] text-[#191F28]'
                    : 'text-[#4E5968] hover:bg-[#F2F4F6]'
                }`}
              >
                <span
                  className={`mt-0.5 inline-flex h-5 w-6 shrink-0 items-center justify-center rounded-md font-mono text-[11px] font-bold transition ${
                    isActive
                      ? 'bg-[#3182F6] text-white'
                      : 'bg-[#F2F4F6] text-[#8B95A1] group-hover:bg-white group-hover:text-[#4E5968]'
                  }`}
                >
                  {item.number}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <span
                      className={`truncate text-xs font-bold ${
                        isActive ? 'text-[#191F28]' : 'text-[#333D4B]'
                      }`}
                    >
                      {item.titleKo}
                    </span>
                    <span
                      className={`shrink-0 text-[10px] font-medium ${
                        isActive ? 'text-[#3182F6]' : 'text-[#8B95A1]'
                      }`}
                    >
                      {item.titleEn}
                    </span>
                  </div>
                  <div className="mt-0.5 truncate font-mono text-[10px] text-[#8B95A1]">
                    {item.ruleSummary}
                  </div>
                </div>
              </button>
            );
          })
        )}
      </nav>

      {/* Footer Info */}
      <div className="hidden lg:block border-t border-[#E5E8EB] bg-[#F9FAFB] px-4 py-3 text-[11px] text-[#8B95A1]">
        <div className="flex items-center justify-between">
          <span>순수 TS / JS 무의존성</span>
          <span className="font-mono font-semibold text-[#4E5968]">12 / 12</span>
        </div>
      </div>
    </aside>
  );
}
