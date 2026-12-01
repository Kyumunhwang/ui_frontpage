import { LayoutGrid, Layers } from 'lucide-react';
import { BUTTON_STATE_PATTERNS, ButtonStateId } from '../../data/buttonStatePatterns';

export type ViewMode = 'detail' | 'overview';

interface SidebarProps {
  selectedId: ButtonStateId;
  viewMode: ViewMode;
  onSelectState: (id: ButtonStateId) => void;
  onChangeViewMode: (mode: ViewMode) => void;
}

export function Sidebar({
  selectedId,
  viewMode,
  onSelectState,
  onChangeViewMode,
}: SidebarProps) {
  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-[#E5E8EB] bg-white lg:h-screen lg:w-[264px] lg:sticky lg:top-0 lg:border-b-0 lg:border-r">
      {/* Brand Header */}
      <div className="flex items-center justify-between border-b border-[#F2F4F6] px-5 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#3182F6] text-white shadow-[0_4px_10px_rgba(49,130,246,0.28)]">
            <Layers className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-[15px] font-bold tracking-[-0.02em] text-[#191F28]">
              버튼 상태 가이드
            </h1>
            <p className="text-[11px] font-medium text-[#8B95A1]">9 UI Button States</p>
          </div>
        </div>
      </div>

      {/* View Mode Switcher */}
      <div className="px-3.5 pt-3.5 pb-2">
        <button
          type="button"
          onClick={() =>
            onChangeViewMode(viewMode === 'overview' ? 'detail' : 'overview')
          }
          className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-[13px] font-semibold transition-all duration-150 ${
            viewMode === 'overview'
              ? 'bg-[#E8F3FF] text-[#1B64DA] ring-1 ring-[#3182F6]/30'
              : 'bg-[#F2F4F6] text-[#4E5968] hover:bg-[#E5E8EB]/80 hover:text-[#191F28]'
          }`}
        >
          <span className="inline-flex items-center gap-2">
            <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            <span>전체 한눈에 보기</span>
          </span>
          <span
            className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
              viewMode === 'overview'
                ? 'bg-[#3182F6] text-white'
                : 'bg-white text-[#8B95A1]'
            }`}
          >
            3×3
          </span>
        </button>
      </div>

      {/* 01 ~ 09 State Menu */}
      <div className="px-3.5 pt-2 pb-1">
        <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-[#8B95A1]">
          상태 목록 (01–09)
        </p>
      </div>

      <nav
        aria-label="버튼 상태 목록"
        className="custom-scrollbar flex flex-row gap-1.5 overflow-x-auto px-3.5 pb-3.5 pt-1 lg:flex-1 lg:flex-col lg:overflow-y-auto lg:overflow-x-hidden"
      >
        {BUTTON_STATE_PATTERNS.map((pattern) => {
          const isActive = selectedId === pattern.id;
          const isDetailActive = isActive && viewMode === 'detail';

          return (
            <button
              key={pattern.id}
              type="button"
              onClick={() => onSelectState(pattern.id)}
              aria-current={isDetailActive ? 'page' : undefined}
              className={`group flex shrink-0 items-center justify-between rounded-xl px-3 py-2.5 text-left transition-all duration-150 lg:w-full ${
                isDetailActive
                  ? 'bg-[#3182F6] text-white shadow-[0_4px_12px_rgba(49,130,246,0.24)]'
                  : isActive && viewMode === 'overview'
                    ? 'bg-[#E8F3FF] text-[#191F28] ring-1 ring-[#3182F6]/40'
                    : 'text-[#333D4B] hover:bg-[#F2F4F6]'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <span
                  className={`font-mono text-xs font-bold ${
                    isDetailActive
                      ? 'text-white/90'
                      : 'text-[#3182F6]'
                  }`}
                >
                  {pattern.number}
                </span>
                <span className="text-[14px] font-semibold tracking-[-0.01em]">
                  {pattern.titleKo}
                </span>
              </span>

              <span
                className={`ml-3 text-[11px] font-medium ${
                  isDetailActive
                    ? 'text-white/80'
                    : 'text-[#8B95A1] group-hover:text-[#4E5968]'
                }`}
              >
                {pattern.titleEn}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Footer Note */}
      <div className="hidden border-t border-[#F2F4F6] px-5 py-3.5 lg:block">
        <p className="text-[11px] leading-relaxed text-[#8B95A1]">
          외부 UI 라이브러리 없는 순수 <strong className="font-semibold text-[#4E5968]">React + Tailwind</strong> 패턴 라이브러리
        </p>
      </div>
    </aside>
  );
}
