import { LayoutGrid, Sparkles, Layers } from 'lucide-react';
import {
  HOMEPAGE_EFFECTS,
  TRIGGER_BADGE_STYLES,
  type EffectSlug,
  type TriggerType,
} from '../../data/homepageEffects';

interface SidebarProps {
  selectedSlug: EffectSlug;
  viewMode: 'detail' | 'grid';
  triggerFilter: TriggerType | '전체';
  onSelectEffect: (slug: EffectSlug) => void;
  onChangeViewMode: (mode: 'detail' | 'grid') => void;
  onChangeTriggerFilter: (filter: TriggerType | '전체') => void;
}

const FILTERS: Array<TriggerType | '전체'> = ['전체', '진입', '스크롤', '호버', '루프'];

export function Sidebar({
  selectedSlug,
  viewMode,
  triggerFilter,
  onSelectEffect,
  onChangeViewMode,
  onChangeTriggerFilter,
}: SidebarProps) {
  const filteredEffects =
    triggerFilter === '전체'
      ? HOMEPAGE_EFFECTS
      : HOMEPAGE_EFFECTS.filter((item) => item.triggerType === triggerFilter);

  return (
    <aside className="flex h-full w-full flex-col border-b border-[#E5E8EB] bg-white lg:w-[276px] lg:shrink-0 lg:border-b-0 lg:border-r">
      {/* Brand Header */}
      <div className="border-b border-[#E5E8EB] px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#3182F6] text-white shadow-[0_6px_14px_-4px_rgba(49,130,246,0.5)]">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h1 className="text-sm font-extrabold tracking-tight text-[#191F28]">
                웹 모션 12선
              </h1>
              <p className="text-[11px] font-medium text-[#8B95A1]">
                무의존성 복사용 인터랙션 키트
              </p>
            </div>
          </div>
        </div>

        {/* View Mode Switcher */}
        <div className="mt-3.5 grid grid-cols-2 gap-1.5 rounded-xl bg-[#F2F4F6] p-1">
          <button
            type="button"
            onClick={() => onChangeViewMode('detail')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-bold transition-all ${
              viewMode === 'detail'
                ? 'bg-white text-[#191F28] shadow-sm'
                : 'text-[#4E5968] hover:text-[#191F28]'
            }`}
          >
            <Layers className="h-3.5 w-3.5 text-[#3182F6]" />
            스테이지 보기
          </button>
          <button
            type="button"
            onClick={() => onChangeViewMode('grid')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-bold transition-all ${
              viewMode === 'grid'
                ? 'bg-white text-[#191F28] shadow-sm'
                : 'text-[#4E5968] hover:text-[#191F28]'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5 text-[#3182F6]" />
            전체 12종 보기
          </button>
        </div>

        {/* Trigger Filter Chips */}
        <div className="mt-3 flex flex-wrap gap-1">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => onChangeTriggerFilter(filter)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                triggerFilter === filter
                  ? 'bg-[#191F28] text-white'
                  : 'bg-[#F2F4F6] text-[#4E5968] hover:bg-[#E5E8EB]'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* 01 ~ 12 Effect Navigation List */}
      <nav
        aria-label="홈페이지 인터랙션 패턴 목록"
        className="custom-scrollbar flex-1 overflow-y-auto px-2.5 py-2.5"
      >
        <ul className="space-y-1">
          {filteredEffects.map((effect) => {
            const isSelected = viewMode === 'detail' && selectedSlug === effect.slug;
            const badge = TRIGGER_BADGE_STYLES[effect.triggerType];

            return (
              <li key={effect.id}>
                <button
                  type="button"
                  onClick={() => onSelectEffect(effect.slug)}
                  className={`group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-all ${
                    isSelected
                      ? 'bg-[#E8F3FF] ring-1 ring-[#3182F6]/30'
                      : 'hover:bg-[#F2F4F6]'
                  }`}
                >
                  <div className="min-w-0 pr-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono text-xs font-bold ${
                          isSelected ? 'text-[#3182F6]' : 'text-[#8B95A1]'
                        }`}
                      >
                        {effect.id}
                      </span>
                      <span
                        className={`truncate text-[13px] font-bold ${
                          isSelected ? 'text-[#1B64DA]' : 'text-[#191F28]'
                        }`}
                      >
                        {effect.title}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate pl-6 text-[11px] text-[#8B95A1]">
                      {effect.englishTitle} ·{' '}
                      <span className="font-semibold text-[#4E5968]">
                        {effect.keyword}
                      </span>
                    </p>
                  </div>

                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${badge.bg} ${badge.text}`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${badge.dot}`} />
                    {effect.triggerType}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer Info */}
      <div className="border-t border-[#E5E8EB] bg-[#F9FAFB] px-4 py-3 text-[11px] text-[#8B95A1]">
        <div className="flex items-center justify-between">
          <span>외부 모션 라이브러리</span>
          <span className="font-bold text-[#191F28]">0개 (Pure React)</span>
        </div>
      </div>
    </aside>
  );
}
