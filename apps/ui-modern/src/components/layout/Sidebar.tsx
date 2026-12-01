import React from 'react';
import { LayoutGrid, Sparkles, X } from 'lucide-react';
import { MODERN_PATTERNS, PatternId } from '../../data/modernPatterns';

interface SidebarProps {
  viewMode: 'overview' | 'detail';
  selectedId: PatternId;
  onSelectOverview: () => void;
  onSelectPattern: (id: PatternId) => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  viewMode,
  selectedId,
  onSelectOverview,
  onSelectPattern,
  mobileOpen = false,
  onCloseMobile,
}) => {
  const handleSelectOverview = () => {
    onSelectOverview();
    onCloseMobile?.();
  };

  const handleSelectPattern = (id: PatternId) => {
    onSelectPattern(id);
    onCloseMobile?.();
  };

  const navContent = (
    <div className="flex h-full flex-col bg-white border-r border-[#E5E8EB]">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-5 pt-6 pb-4">
        <button
          type="button"
          onClick={handleSelectOverview}
          className="flex items-center gap-2.5 text-left group"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#3182F6] text-white shadow-sm transition-transform group-hover:scale-105">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <div className="text-[15px] font-bold tracking-[-0.02em] text-[#191F28]">
              모던 UI 9원칙
            </div>
            <div className="text-[11px] font-medium text-[#8B95A1]">
              Before &amp; After 스튜디오
            </div>
          </div>
        </button>

        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="메뉴 닫기"
            className="rounded-lg p-1.5 text-[#8B95A1] hover:bg-[#F2F4F6] hover:text-[#191F28] lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Overview Button */}
      <div className="px-3 pb-3">
        <button
          type="button"
          onClick={handleSelectOverview}
          className={`flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-[13px] font-semibold transition-all ${
            viewMode === 'overview'
              ? 'bg-[#E8F3FF] text-[#3182F6]'
              : 'bg-[#F2F4F6]/70 text-[#4E5968] hover:bg-[#F2F4F6] hover:text-[#191F28]'
          }`}
        >
          <LayoutGrid className="h-4 w-4 shrink-0" />
          <span>전체 한눈에 보기</span>
          <span
            className={`ml-auto rounded-full px-2 py-0.5 text-[11px] ${
              viewMode === 'overview'
                ? 'bg-[#3182F6] text-white'
                : 'bg-white text-[#8B95A1]'
            }`}
          >
            3×3
          </span>
        </button>
      </div>

      <div className="mx-5 border-t border-[#F2F4F6]" />

      {/* 01 ~ 09 Pattern List */}
      <nav
        aria-label="모던 UI 9가지 원칙 목록"
        className="custom-scrollbar flex-1 overflow-y-auto px-3 py-3 space-y-1"
      >
        <div className="px-2.5 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#8B95A1]">
          디자인 원칙 (01–09)
        </div>
        {MODERN_PATTERNS.map((pattern) => {
          const isActive = viewMode === 'detail' && selectedId === pattern.id;
          return (
            <button
              key={pattern.id}
              type="button"
              onClick={() => handleSelectPattern(pattern.id)}
              className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all ${
                isActive
                  ? 'bg-[#E8F3FF] text-[#3182F6]'
                  : 'text-[#4E5968] hover:bg-[#F2F4F6]/80 hover:text-[#191F28]'
              }`}
            >
              <span
                className={`text-[13px] font-bold tabular-nums transition-colors ${
                  isActive ? 'text-[#3182F6]' : 'text-[#3182F6]/80 group-hover:text-[#3182F6]'
                }`}
              >
                {pattern.id}
              </span>
              <div className="min-w-0 flex-1">
                <div
                  className={`truncate text-[13.5px] font-semibold leading-tight ${
                    isActive ? 'text-[#3182F6]' : 'text-[#191F28]'
                  }`}
                >
                  {pattern.titleKo}
                </div>
                <div className="truncate text-[11px] font-medium text-[#8B95A1] mt-0.5">
                  {pattern.titleEn}
                </div>
              </div>
              {isActive && (
                <span className="h-1.5 w-1.5 rounded-full bg-[#3182F6] shrink-0" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer Note */}
      <div className="border-t border-[#F2F4F6] px-5 py-3.5">
        <p className="text-[11px] leading-relaxed text-[#8B95A1]">
          실무 UI를 <span className="font-semibold text-[#4E5968]">전/후</span> 토글로
          비교하고 코드를 바로 복사하세요.
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block lg:w-[252px] lg:shrink-0 h-full">
        {navContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#191F28]/35 backdrop-blur-[2px]"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 w-[272px] max-w-[85vw] h-full shadow-2xl">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
};
