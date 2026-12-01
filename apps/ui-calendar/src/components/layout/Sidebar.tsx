import { Calendar, LayoutGrid } from 'lucide-react';
import { CALENDAR_PATTERNS, type PatternId } from '../../data/calendarPatterns';

interface SidebarProps {
  activePatternId: PatternId;
  viewMode: 'studio' | 'overview';
  onSelectPattern: (id: PatternId) => void;
  onToggleOverview: () => void;
}

export function Sidebar({
  activePatternId,
  viewMode,
  onSelectPattern,
  onToggleOverview,
}: SidebarProps) {
  return (
    <aside className="flex h-full w-full flex-col border-r border-[#E5E8EB] bg-white lg:w-[244px] xl:w-[272px] lg:shrink-0">
      {/* Brand Header */}
      <div className="border-b border-[#F2F4F6] px-5 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#3182F6] text-white shadow-[0_4px_12px_rgba(49,130,246,0.28)]">
            <Calendar className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-[15px] font-bold tracking-tight text-[#191F28]">
              UI Calendar
            </h1>
            <p className="text-[11px] font-medium text-[#8B95A1]">
              9가지 날짜·시간 선택 패턴
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleOverview}
          className={[
            'mt-4 flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all',
            viewMode === 'overview'
              ? 'bg-[#191F28] text-white shadow-sm'
              : 'bg-[#F2F4F6] text-[#333D4B] hover:bg-[#E5E8EB]',
          ].join(' ')}
        >
          <span className="flex items-center gap-2">
            <LayoutGrid className="h-4 w-4" />
            <span>전체 한눈에 보기</span>
          </span>
          <span
            className={[
              'rounded-md px-1.5 py-0.5 text-[10px] font-bold',
              viewMode === 'overview'
                ? 'bg-white/15 text-white'
                : 'bg-white text-[#4E5968]',
            ].join(' ')}
          >
            9종
          </span>
        </button>
      </div>

      {/* Navigation List */}
      <nav className="custom-scrollbar flex-1 space-y-1 overflow-y-auto px-3 py-3">
        <div className="px-2 pb-1.5 text-[11px] font-semibold tracking-wide text-[#8B95A1]">
          패턴 라이브러리
        </div>
        {CALENDAR_PATTERNS.map((pattern) => {
          const isActive = viewMode === 'studio' && pattern.id === activePatternId;
          return (
            <button
              key={pattern.id}
              type="button"
              onClick={() => onSelectPattern(pattern.id)}
              className={[
                'group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all',
                isActive
                  ? 'bg-[#E8F3FF] text-[#1B64DA]'
                  : 'text-[#333D4B] hover:bg-[#F9FAFB]',
              ].join(' ')}
            >
              <span
                className={[
                  'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition',
                  isActive
                    ? 'bg-[#3182F6] text-white shadow-xs'
                    : 'bg-[#F2F4F6] text-[#3182F6] group-hover:bg-[#E8F3FF]',
                ].join(' ')}
              >
                {pattern.number}
              </span>
              <div className="min-w-0 flex-1">
                <div
                  className={[
                    'truncate text-[13px] font-bold',
                    isActive ? 'text-[#1B64DA]' : 'text-[#191F28]',
                  ].join(' ')}
                >
                  {pattern.title}
                </div>
                <div className="truncate text-[11px] font-medium text-[#8B95A1]">
                  {pattern.englishTitle}
                </div>
              </div>
              {isActive && (
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3182F6]" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer Info */}
      <div className="border-t border-[#F2F4F6] px-4 py-3 text-[11px] text-[#8B95A1]">
        <div className="flex items-center justify-between">
          <span>외부 달력 라이브러리</span>
          <span className="font-semibold text-[#3182F6]">0개 (Pure React)</span>
        </div>
      </div>
    </aside>
  );
}
