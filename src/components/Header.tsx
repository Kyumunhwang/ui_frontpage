import React, { useEffect, useRef } from 'react';
import { Layers, Moon, Plus, Search, Sun, X } from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  isDark: boolean;
  onToggleDark: () => void;
  onOpenAddModal: () => void;
  totalProjects: number;
  totalPatterns: number;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  isDark,
  onToggleDark,
  onOpenAddModal,
  totalProjects,
  totalPatterns,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) && document.activeElement !== inputRef.current) {
        const tag = (document.activeElement as HTMLElement)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E8EB] bg-white/85 backdrop-blur-md transition-colors dark:border-[#262B35] dark:bg-[#15181E]/85">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#3182F6] text-white shadow-sm shadow-[#3182F6]/30">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold tracking-tight text-[#191F28] dark:text-white sm:text-lg">
                UI/UX Vibe Hub
              </h1>
              <span className="hidden rounded-full bg-[#E8F3FF] px-2 py-0.5 text-[11px] font-semibold text-[#3182F6] dark:bg-[#3182F6]/20 dark:text-[#60A5FA] sm:inline-block">
                {totalProjects}개 앱 · {totalPatterns}개 패턴
              </span>
            </div>
            <p className="text-xs text-[#8B95A1] dark:text-[#9CA3AF]">
              바이브코딩을 위한 검증된 UI/UX 마스터 포털
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="order-3 w-full md:order-2 md:max-w-md md:flex-1">
          <div className="relative flex items-center">
            <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#8B95A1]" />
            <input
              ref={inputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="패턴, 컴포넌트, 키워드 검색 (예: 토스트, 벤토, 차트)..."
              className="w-full rounded-xl border border-[#E5E8EB] bg-[#F2F4F6] py-2.5 pl-10 pr-16 text-sm text-[#191F28] placeholder-[#8B95A1] transition-all focus:border-[#3182F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3182F6]/20 dark:border-[#2C323D] dark:bg-[#1E222B] dark:text-white dark:placeholder-[#6B7280] dark:focus:border-[#3182F6] dark:focus:bg-[#15181E]"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="검색어 지우기"
                className="absolute right-3 rounded-md p-1 text-[#8B95A1] hover:bg-black/5 hover:text-[#191F28] dark:hover:bg-white/10 dark:hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <kbd className="pointer-events-none absolute right-3 hidden rounded-md border border-[#D1D6DB] bg-white px-1.5 py-0.5 text-[10px] font-medium text-[#8B95A1] dark:border-[#374151] dark:bg-[#15181E] sm:inline-block">
                /
              </kbd>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="order-2 flex items-center gap-2 md:order-3">
          <button
            type="button"
            onClick={onToggleDark}
            aria-label={isDark ? '라이트 모드로 전환' : '다크 모드로 전환'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E8EB] bg-white text-[#4E5968] transition-colors hover:bg-[#F2F4F6] dark:border-[#2C323D] dark:bg-[#1E222B] dark:text-[#D1D5DB] dark:hover:bg-[#262B35]"
          >
            {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenAddModal}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#3182F6] px-3.5 text-sm font-semibold text-white shadow-sm shadow-[#3182F6]/25 transition-all hover:bg-[#1B64DA] active:scale-[0.98]"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">새 라이브러리 추가</span>
            <span className="sm:hidden">추가</span>
          </button>
        </div>
      </div>
    </header>
  );
};
