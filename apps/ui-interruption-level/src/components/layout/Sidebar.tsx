import { LayoutGrid, Layers, Sparkles } from 'lucide-react';
import {
  FEEDBACK_PATTERNS,
  INTERRUPTION_LEVEL_META,
  InterruptionLevel,
  PatternId,
} from '../../data/feedbackGuidePatterns';

interface SidebarProps {
  selectedPatternId: PatternId;
  viewMode: 'workbench' | 'overview';
  levelFilter: InterruptionLevel | 'all';
  onSelectPattern: (id: PatternId) => void;
  onChangeViewMode: (mode: 'workbench' | 'overview') => void;
  onChangeLevelFilter: (level: InterruptionLevel | 'all') => void;
}

export function Sidebar({
  selectedPatternId,
  viewMode,
  levelFilter,
  onSelectPattern,
  onChangeViewMode,
  onChangeLevelFilter,
}: SidebarProps) {
  const filteredPatterns =
    levelFilter === 'all'
      ? FEEDBACK_PATTERNS
      : FEEDBACK_PATTERNS.filter((pattern) => pattern.interruptionLevel === levelFilter);

  return (
    <aside className="flex h-full w-full flex-col border-b border-[#E5E8EB] bg-white lg:w-[288px] lg:shrink-0 lg:border-b-0 lg:border-r">
      {/* Brand Header */}
      <div className="border-b border-[#F2F4F6] px-5 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E8F3FF] text-[#3182F6]">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-[15px] font-bold tracking-tight text-[#191F28]">
              피드백 패턴 가이드
            </h1>
            <p className="text-[11px] font-medium text-[#8B95A1]">
              방해 강도 기준 UI/UX 9종
            </p>
          </div>
        </div>

        {/* View Mode Switcher */}
        <div className="mt-3.5 grid grid-cols-2 gap-1.5 rounded-xl bg-[#F2F4F6] p-1">
          <button
            type="button"
            onClick={() => onChangeViewMode('workbench')}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition ${
              viewMode === 'workbench'
                ? 'bg-white text-[#191F28] shadow-sm'
                : 'text-[#4E5968] hover:text-[#191F28]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#3182F6]" />
            <span>상세 워크벤치</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeViewMode('overview')}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition ${
              viewMode === 'overview'
                ? 'bg-white text-[#191F28] shadow-sm'
                : 'text-[#4E5968] hover:text-[#191F28]'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5 text-[#3182F6]" />
            <span>전체 한눈에 보기</span>
          </button>
        </div>
      </div>

      {/* Interruption Level Filter */}
      <div className="border-b border-[#F2F4F6] px-4 py-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[11px] font-semibold text-[#8B95A1]">
            방해 강도 필터
          </span>
          {levelFilter !== 'all' && (
            <button
              type="button"
              onClick={() => onChangeLevelFilter('all')}
              className="text-[11px] font-semibold text-[#3182F6] hover:underline"
            >
              초기화
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-1">
          <button
            type="button"
            onClick={() => onChangeLevelFilter('all')}
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
              levelFilter === 'all'
                ? 'bg-[#191F28] text-white'
                : 'bg-[#F2F4F6] text-[#4E5968] hover:bg-[#E5E8EB]'
            }`}
          >
            전체 9
          </button>
          {([1, 2, 3, 4, 5] as InterruptionLevel[]).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => onChangeLevelFilter(lvl)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                levelFilter === lvl
                  ? 'bg-[#3182F6] text-white'
                  : 'bg-[#F2F4F6] text-[#4E5968] hover:bg-[#E5E8EB]'
              }`}
            >
              {lvl}단계
            </button>
          ))}
        </div>
      </div>

      {/* 01~09 Pattern Navigation */}
      <nav className="custom-scrollbar flex-1 overflow-y-auto px-3 py-2.5">
        <ul className="space-y-1">
          {filteredPatterns.map((pattern) => {
            const isSelected =
              viewMode === 'workbench' && selectedPatternId === pattern.id;
            const meta = INTERRUPTION_LEVEL_META[pattern.interruptionLevel];

            return (
              <li key={pattern.id}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectPattern(pattern.id);
                    onChangeViewMode('workbench');
                  }}
                  className={`group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition ${
                    isSelected
                      ? 'bg-[#E8F3FF]/80 ring-1 ring-[#3182F6]/30'
                      : 'hover:bg-[#F9FAFB]'
                  }`}
                >
                  <div className="min-w-0 pr-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-xs font-bold tabular-nums ${
                          isSelected ? 'text-[#3182F6]' : 'text-[#3182F6]/80'
                        }`}
                      >
                        {pattern.number}
                      </span>
                      <span
                        className={`truncate text-[14px] font-bold ${
                          isSelected ? 'text-[#191F28]' : 'text-[#333D4B]'
                        }`}
                      >
                        {pattern.titleKo}
                      </span>
                    </div>
                    <p className="mt-0.5 pl-6 text-[11px] font-medium text-[#8B95A1]">
                      {pattern.titleEn}
                    </p>
                  </div>

                  {/* Interruption Level Pill + Meter */}
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${meta.badgeBg} ${meta.badgeText}`}
                    >
                      강도 {pattern.interruptionLevel}
                    </span>
                    <div className="flex gap-0.5" aria-hidden="true">
                      {[1, 2, 3, 4, 5].map((step) => (
                        <span
                          key={step}
                          className={`h-1 w-2 rounded-full ${
                            step <= pattern.interruptionLevel
                              ? meta.barColor
                              : 'bg-[#E5E8EB]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer Principle Summary */}
      <div className="border-t border-[#F2F4F6] bg-[#F9FAFB] px-4 py-3 text-[11px] leading-relaxed text-[#4E5968]">
        <strong className="font-semibold text-[#191F28]">핵심 원칙:</strong>{' '}
        사용자를 꼭 멈춰 세워야 할 때만 높은 강도(4~5단계)를 선택하세요.
      </div>
    </aside>
  );
}
