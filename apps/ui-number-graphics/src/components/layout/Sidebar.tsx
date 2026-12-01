import { LayoutGrid, Sparkles } from 'lucide-react';
import {
  NUMBER_GRAPHICS_PATTERNS,
  NumberGraphicPattern,
  PURPOSE_FILTERS,
  PatternId,
  PurposeTag,
} from '../../data/numberGraphicsPatterns';

interface SidebarProps {
  selectedId: PatternId;
  viewMode: 'detail' | 'overview';
  activeFilter: '전체' | PurposeTag;
  onSelectPattern: (id: PatternId) => void;
  onChangeViewMode: (mode: 'detail' | 'overview') => void;
  onChangeFilter: (filter: '전체' | PurposeTag) => void;
}

export function Sidebar({
  selectedId,
  viewMode,
  activeFilter,
  onSelectPattern,
  onChangeViewMode,
  onChangeFilter,
}: SidebarProps) {
  const filteredPatterns: NumberGraphicPattern[] =
    activeFilter === '전체'
      ? NUMBER_GRAPHICS_PATTERNS
      : NUMBER_GRAPHICS_PATTERNS.filter((p) => p.tags.includes(activeFilter));

  return (
    <aside className="w-full lg:w-[272px] shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-[#E5E8EB] flex flex-col lg:h-screen lg:sticky lg:top-0">
      {/* Brand header */}
      <div className="px-5 pt-5 pb-4 border-b border-[#F2F4F6]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#3182F6] flex items-center justify-center text-white shadow-xs">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-[15px] font-extrabold text-[#191F28] tracking-tight leading-tight">
              숫자 그림 라이브러리
            </h1>
            <p className="text-[11px] text-[#8B95A1] font-medium">
              순수 SVG 데이터 시각화 9선
            </p>
          </div>
        </div>

        {/* Overview toggle button */}
        <button
          type="button"
          onClick={() => onChangeViewMode(viewMode === 'overview' ? 'detail' : 'overview')}
          className={`mt-4 w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
            viewMode === 'overview'
              ? 'bg-[#3182F6] text-white shadow-xs shadow-[#3182F6]/25'
              : 'bg-[#F2F4F6] text-[#333D4B] hover:bg-[#E5E8EB]'
          }`}
        >
          <span className="flex items-center gap-2">
            <LayoutGrid className="w-4 h-4" />
            전체 한눈에 보기
          </span>
          <span
            className={`px-1.5 py-0.5 rounded-md text-[10px] tabular-nums ${
              viewMode === 'overview' ? 'bg-white/20 text-white' : 'bg-white text-[#4E5968]'
            }`}
          >
            9종
          </span>
        </button>
      </div>

      {/* Purpose tag filter */}
      <div className="px-4 py-3 border-b border-[#F2F4F6]">
        <div className="text-[11px] font-bold text-[#8B95A1] mb-2 px-1">
          데이터 목적별 찾기
        </div>
        <div className="flex flex-wrap gap-1.5">
          {PURPOSE_FILTERS.map((item) => {
            const isActive = activeFilter === item.label;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => onChangeFilter(item.label)}
                title={item.description}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                  isActive
                    ? 'bg-[#191F28] text-white'
                    : 'bg-[#F2F4F6] text-[#4E5968] hover:bg-[#E5E8EB]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Pattern list 01~09 */}
      <nav
        aria-label="숫자 그림 패턴 목록"
        className="flex-1 overflow-y-auto px-3 py-3 space-y-1 flex lg:flex-col overflow-x-auto lg:overflow-x-hidden gap-1.5 lg:gap-0"
      >
        {filteredPatterns.map((pattern) => {
          const isSelected = viewMode === 'detail' && selectedId === pattern.id;
          return (
            <button
              key={pattern.id}
              type="button"
              onClick={() => {
                onSelectPattern(pattern.id);
                onChangeViewMode('detail');
              }}
              className={`shrink-0 lg:shrink lg:w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left transition-all ${
                isSelected
                  ? 'bg-[#E8F3FF] text-[#191F28]'
                  : 'text-[#4E5968] hover:bg-[#F9FAFB]'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className={`text-xs font-extrabold tabular-nums ${
                    isSelected ? 'text-[#3182F6]' : 'text-[#8B95A1]'
                  }`}
                >
                  {pattern.index}
                </span>
                <div className="min-w-0">
                  <div
                    className={`text-[13px] truncate ${
                      isSelected ? 'font-bold text-[#191F28]' : 'font-semibold text-[#333D4B]'
                    }`}
                  >
                    {pattern.titleKo}
                  </div>
                  <div className="text-[10.5px] text-[#8B95A1] truncate hidden lg:block">
                    {pattern.titleEn}
                  </div>
                </div>
              </div>

              <span
                className={`hidden lg:inline-flex px-2 py-0.5 rounded-md text-[10px] font-bold shrink-0 ${
                  isSelected
                    ? 'bg-white text-[#3182F6]'
                    : 'bg-[#F2F4F6] text-[#6B7684]'
                }`}
              >
                {pattern.purpose}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Footer note */}
      <div className="hidden lg:block px-5 py-3.5 border-t border-[#F2F4F6] text-[11px] text-[#8B95A1] leading-relaxed">
        외부 차트 패키지 없이{' '}
        <span className="font-semibold text-[#4E5968]">순수 React + SVG</span>로 바로
        복사해 쓸 수 있습니다.
      </div>
    </aside>
  );
}
