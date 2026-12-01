import React from 'react';
import { LayoutGrid, Sparkles, ChevronRight } from 'lucide-react';
import { ResearchPattern, ResearchPatternId } from '../../data/researchPatterns';

interface SidebarProps {
  patterns: ResearchPattern[];
  activeView: 'overview' | ResearchPatternId;
  onSelectView: (view: 'overview' | ResearchPatternId) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  patterns,
  activeView,
  onSelectView,
}) => {
  return (
    <aside className="w-full lg:w-[272px] lg:shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-[#E5E8EB] flex flex-col lg:h-screen lg:sticky lg:top-0">
      {/* Brand Header */}
      <div className="px-5 py-4 border-b border-[#E5E8EB] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#3182F6] flex items-center justify-center text-white shadow-sm">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-[15px] font-bold text-[#191F28] tracking-tight leading-tight">
              UX 리서치 랩
            </h1>
            <p className="text-[11px] font-medium text-[#8B95A1]">
              How to Research · 9 Patterns
            </p>
          </div>
        </div>
        <span className="lg:hidden text-[11px] font-semibold text-[#3182F6] bg-[#E8F3FF] px-2.5 py-1 rounded-full">
          9종 쇼케이스
        </span>
      </div>

      {/* Overview Toggle */}
      <div className="p-3 pb-2">
        <button
          type="button"
          onClick={() => onSelectView('overview')}
          className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[13px] font-semibold transition-all ${
            activeView === 'overview'
              ? 'bg-[#E8F3FF] text-[#3182F6] shadow-xs'
              : 'text-[#4E5968] hover:bg-[#F2F4F6] hover:text-[#191F28]'
          }`}
        >
          <span className="flex items-center gap-2.5">
            <LayoutGrid className="w-4 h-4" />
            전체 한눈에 보기
          </span>
          <span
            className={`text-[11px] px-2 py-0.5 rounded-full ${
              activeView === 'overview'
                ? 'bg-[#3182F6] text-white'
                : 'bg-[#F2F4F6] text-[#8B95A1]'
            }`}
          >
            3×3
          </span>
        </button>
      </div>

      {/* Pattern Navigation List */}
      <nav
        aria-label="UX 리서치 방법론 목록"
        className="px-3 pb-3 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-x-visible lg:overflow-y-auto flex-1"
      >
        <div className="hidden lg:block px-2 pt-2 pb-1 text-[11px] font-semibold text-[#8B95A1] uppercase tracking-wider">
          방법론 목록 (01–09)
        </div>
        {patterns.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectView(item.id)}
              className={`group shrink-0 lg:shrink flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-all border ${
                isActive
                  ? 'bg-[#F8FBFF] border-[#3182F6] shadow-xs'
                  : 'bg-transparent border-transparent hover:bg-[#F2F4F6]'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className={`text-[12px] font-bold tabular-nums shrink-0 ${
                    isActive ? 'text-[#3182F6]' : 'text-[#3182F6]/80'
                  }`}
                >
                  {item.number}
                </span>
                <div className="min-w-0">
                  <div
                    className={`text-[13px] font-bold truncate ${
                      isActive ? 'text-[#3182F6]' : 'text-[#191F28]'
                    }`}
                  >
                    {item.title}
                  </div>
                  <div className="text-[11px] text-[#8B95A1] truncate hidden lg:block">
                    {item.englishTitle}
                  </div>
                </div>
              </div>
              <ChevronRight
                className={`w-3.5 h-3.5 shrink-0 hidden lg:block transition-transform ${
                  isActive
                    ? 'text-[#3182F6] translate-x-0.5'
                    : 'text-[#B0B8C1] opacity-0 group-hover:opacity-100'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Footer Info */}
      <div className="hidden lg:block p-4 border-t border-[#E5E8EB] bg-[#F9FAFB]">
        <div className="text-[11px] font-semibold text-[#4E5968] mb-1">
          프로덕트 팀을 위한 즉시 적용 라이브러리
        </div>
        <p className="text-[11px] text-[#8B95A1] leading-relaxed">
          좌측에서 방법론을 선택하면 실시간 인터랙티브 데모와 React·HTML 코드를 바로 복사할 수 있습니다.
        </p>
      </div>
    </aside>
  );
};
