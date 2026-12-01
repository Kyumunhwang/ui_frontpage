import { LayoutGrid, Layers, ArrowRight } from 'lucide-react';
import type { OnboardingPattern, PatternId } from '../../data/onboardingPatterns';

interface SidebarProps {
  patterns: OnboardingPattern[];
  activeId: PatternId;
  viewMode: 'detail' | 'overview';
  onSelectPattern: (id: PatternId) => void;
  onSelectOverview: () => void;
}

export function Sidebar({
  patterns,
  activeId,
  viewMode,
  onSelectPattern,
  onSelectOverview,
}: SidebarProps) {
  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-[#E5E8EB] bg-white lg:h-full lg:w-[272px] lg:border-b-0 lg:border-r">
      {/* Brand Header */}
      <div className="flex items-center gap-3 border-b border-[#F2F4F6] px-5 py-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#3182F6] shadow-sm shadow-[#3182F6]/25">
          <div className="h-4 w-4 rounded-full border-[3px] border-white" />
        </div>
        <div className="min-w-0">
          <h1 className="truncate text-sm font-extrabold tracking-tight text-[#191F28]">
            FTUE 온보딩 패턴
          </h1>
          <p className="truncate text-[11px] font-medium text-[#8B95A1]">
            첫 화면 UX 쇼케이스 · 9 Patterns
          </p>
        </div>
      </div>

      {/* Overview Mode Toggle */}
      <div className="px-3.5 pt-3.5">
        <button
          type="button"
          onClick={onSelectOverview}
          className={`flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-left text-xs font-bold transition ${
            viewMode === 'overview'
              ? 'bg-[#3182F6] text-white shadow-sm shadow-[#3182F6]/25'
              : 'bg-[#F2F4F6] text-[#333D4B] hover:bg-[#E5E8EB]'
          }`}
        >
          <span className="flex items-center gap-2">
            <LayoutGrid className="h-4 w-4" />
            전체 한눈에 보기 (3×3)
          </span>
          <span
            className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
              viewMode === 'overview' ? 'bg-white/20 text-white' : 'bg-white text-[#4E5968]'
            }`}
          >
            9
          </span>
        </button>
      </div>

      {/* Pattern List 01 ~ 09 */}
      <nav aria-label="온보딩 패턴 목록" className="flex-1 overflow-y-auto px-3.5 py-3">
        <div className="mb-2 flex items-center gap-1.5 px-2 text-[11px] font-bold text-[#8B95A1]">
          <Layers className="h-3.5 w-3.5" />
          <span>첫 진입 흐름 순서 (01–09)</span>
        </div>

        <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-1 lg:gap-1">
          {patterns.map((pattern) => {
            const isSelected = viewMode === 'detail' && activeId === pattern.id;
            return (
              <li key={pattern.id}>
                <button
                  type="button"
                  onClick={() => onSelectPattern(pattern.id)}
                  className={`group flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-left transition ${
                    isSelected
                      ? 'bg-[#E8F3FF] text-[#191F28] ring-1 ring-[#3182F6]/30'
                      : 'text-[#4E5968] hover:bg-[#F9FAFB] hover:text-[#191F28]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-extrabold transition ${
                        isSelected
                          ? 'bg-[#3182F6] text-white'
                          : 'bg-[#F2F4F6] text-[#3182F6] group-hover:bg-[#E8F3FF]'
                      }`}
                    >
                      {pattern.number}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-bold leading-tight text-[#191F28]">
                        {pattern.title}
                      </p>
                      <p className="truncate text-[11px] font-medium text-[#8B95A1]">
                        {pattern.englishTitle}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className={`hidden h-3.5 w-3.5 shrink-0 transition lg:block ${
                      isSelected
                        ? 'translate-x-0 text-[#3182F6] opacity-100'
                        : '-translate-x-1 text-[#B0B8C1] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                    }`}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer Info */}
      <div className="hidden border-t border-[#F2F4F6] px-5 py-3.5 lg:block">
        <p className="text-[11px] leading-relaxed text-[#8B95A1]">
          클릭·체크·타이핑을 직접 테스트하고 우측 코드를 바로 복사해 적용하세요.
        </p>
      </div>
    </aside>
  );
}
