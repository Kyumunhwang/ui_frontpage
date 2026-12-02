import { LayoutGrid, ShieldCheck } from 'lucide-react';
import type { LoadingPattern, LoadingPatternId } from '../../data/loadingStates12Patterns';

interface SidebarProps {
  patterns: LoadingPattern[];
  selectedId: LoadingPatternId;
  viewMode: 'simulator' | 'grid';
  onSelectPattern: (id: LoadingPatternId) => void;
  onToggleViewMode: (mode: 'simulator' | 'grid') => void;
}

export function Sidebar({
  patterns,
  selectedId,
  viewMode,
  onSelectPattern,
  onToggleViewMode,
}: SidebarProps) {
  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-[#E5E8EB] bg-white lg:h-screen lg:w-[290px] lg:border-r lg:border-b-0">
      {/* Brand Header */}
      <div className="border-b border-[#E5E8EB] px-5 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#3182F6] text-white shadow-xs">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-[15px] font-extrabold tracking-tight text-[#191F28]">
              로딩 표시 12가지, QA는 이걸 봐요
            </h1>
            <p className="text-[11px] font-medium text-[#8B95A1]">
              Loading States &amp; QA Checks
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onToggleViewMode(viewMode === 'grid' ? 'simulator' : 'grid')}
          className={`mt-3.5 flex w-full items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition ${
            viewMode === 'grid'
              ? 'border-[#3182F6] bg-[#3182F6] text-white'
              : 'border-[#E5E8EB] bg-[#F2F4F6] text-[#191F28] hover:bg-[#E5E8EB]'
          }`}
        >
          <LayoutGrid className="h-3.5 w-3.5" />
          {viewMode === 'grid' ? '개별 QA 시뮬레이터로 돌아가기' : '전체 12종 한눈에 보기 (그리드)'}
        </button>
      </div>

      {/* Pattern List 01~12 */}
      <nav className="flex-1 overflow-y-auto p-3" aria-label="로딩 패턴 12가지 목록">
        <div className="mb-2 px-2 text-[11px] font-bold tracking-wide text-[#8B95A1]">
          12 PATTERNS &amp; QA CHECKS
        </div>
        <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
          {patterns.map((pattern) => {
            const isSelected = viewMode === 'simulator' && pattern.id === selectedId;
            return (
              <li key={pattern.id}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectPattern(pattern.id);
                    onToggleViewMode('simulator');
                  }}
                  className={`group flex w-full flex-col rounded-xl px-3 py-2.5 text-left transition ${
                    isSelected
                      ? 'bg-[#E8F3FF] ring-1 ring-[#3182F6]/35'
                      : 'hover:bg-[#F2F4F6]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[11px] font-extrabold tabular-nums ${
                          isSelected ? 'text-[#3182F6]' : 'text-[#8B95A1]'
                        }`}
                      >
                        {pattern.number}
                      </span>
                      <span
                        className={`text-[13px] font-bold ${
                          isSelected ? 'text-[#191F28]' : 'text-[#333D4B]'
                        }`}
                      >
                        {pattern.title}
                      </span>
                    </div>
                    <span className="text-[10px] font-medium text-[#8B95A1]">
                      {pattern.subtitle}
                    </span>
                  </div>

                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <span
                      className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                        isSelected
                          ? 'bg-white text-[#3182F6]'
                          : 'bg-[#F2F4F6] text-[#4E5968] group-hover:bg-white'
                      }`}
                    >
                      {pattern.qaQuestion}
                    </span>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
