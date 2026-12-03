import { useEffect, useRef } from 'react';
import { Layers, Moon, Search, Sparkles, Sun, X } from 'lucide-react';
import {
  THEME_CATEGORIES,
  TOTAL_PATTERN_COUNT,
} from '../../data/themeCategories';
import type { MotionPattern, ThemeCategoryId, ThemeGroup } from '../../data/types';

interface SidebarProps {
  selectedThemeId: ThemeCategoryId;
  selectedPatternId: string;
  allPatterns: MotionPattern[];
  selectedGroup: ThemeGroup | '전체';
  searchQuery: string;
  darkMode: boolean;
  onSelectTheme: (themeId: ThemeCategoryId) => void;
  onSelectPattern: (pattern: MotionPattern) => void;
  onSelectGroup: (group: ThemeGroup | '전체') => void;
  onSearchChange: (q: string) => void;
  onToggleDark: () => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

const GROUPS: Array<ThemeGroup | '전체'> = [
  '전체',
  '내비게이션',
  '스크롤 · 모션',
  '피드백 · 알림',
  '입력 · 데이터',
  '온보딩 · 오버레이',
];

export function Sidebar({
  selectedThemeId,
  selectedPatternId,
  allPatterns,
  selectedGroup,
  searchQuery,
  darkMode,
  onSelectTheme,
  onSelectPattern,
  onSelectGroup,
  onSearchChange,
  onToggleDark,
  mobileOpen = false,
  onCloseMobile,
}: SidebarProps) {
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const q = searchQuery.trim().toLowerCase();

  const filteredThemes = THEME_CATEGORIES.filter((theme) => {
    const matchGroup = selectedGroup === '전체' || theme.group === selectedGroup;
    if (!matchGroup) return false;
    if (!q) return true;
    const matchTheme =
      theme.titleKo.toLowerCase().includes(q) ||
      theme.titleEn.toLowerCase().includes(q) ||
      theme.number.includes(q) ||
      theme.previewKeywords.some((k) => k.toLowerCase().includes(q)) ||
      theme.patternStubs.some(
        (s) => s.titleKo.toLowerCase().includes(q) || s.titleEn.toLowerCase().includes(q),
      );
    return matchTheme;
  });

  const matchingPatterns = q
    ? allPatterns.filter(
        (p) =>
          p.titleKo.toLowerCase().includes(q) ||
          p.titleEn.toLowerCase().includes(q) ||
          p.shortDef.toLowerCase().includes(q),
      )
    : [];

  const content = (
    <aside className="flex h-full w-full flex-col border-r border-[#E5E8EB] bg-white dark:border-[#262B35] dark:bg-[#15181E] lg:w-[304px] lg:shrink-0">
      {/* Brand Header */}
      <div className="border-b border-[#F2F4F6] px-4 py-4 dark:border-[#262B35]">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#3182F6] text-white shadow-[0_6px_16px_rgba(49,130,246,0.28)]">
              <Layers className="h-4.5 w-4.5" />
            </div>
            <div className="min-w-0">
              <h1 className="truncate text-[14px] font-extrabold tracking-tight text-[#191F28] dark:text-white">
                UI/UX 모션 라이브러리
              </h1>
              <p className="truncate text-[11px] font-medium text-[#8B95A1] dark:text-[#9CA3AF]">
                18 Themes · {TOTAL_PATTERN_COUNT} Patterns
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onToggleDark}
              aria-label={darkMode ? '라이트 모드로 전환' : '다크 모드로 전환'}
              title={darkMode ? '라이트 모드' : '다크 모드'}
              className="rounded-lg border border-[#E5E8EB] bg-[#F9FAFB] p-1.5 text-[#4E5968] transition hover:border-[#3182F6] hover:text-[#3182F6] dark:border-[#2C323D] dark:bg-[#1E222B] dark:text-[#D1D5DB]"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            {onCloseMobile && (
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="메뉴 닫기"
                className="rounded-lg p-1.5 text-[#8B95A1] hover:bg-[#F2F4F6] lg:hidden dark:hover:bg-[#1E222B]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Complete Library Badge */}
        <div className="mt-3 flex items-center justify-between rounded-xl bg-[#E8F3FF] px-3 py-2 text-[11px] font-bold text-[#1B64DA] dark:bg-[#3182F6]/15 dark:text-[#60A5FA]">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5" />
            18개 테마 전체 라이브
          </span>
          <span className="rounded-md bg-white px-2 py-0.5 text-[10px] font-extrabold text-[#3182F6] shadow-2xs dark:bg-[#181B21] dark:text-[#60A5FA]">
            {allPatterns.length} / {TOTAL_PATTERN_COUNT}
          </span>
        </div>

        {/* Ctrl+K Search Input */}
        <div className="mt-2.5 flex items-center gap-2 rounded-xl border border-[#E5E8EB] bg-[#F9FAFB] px-3 py-2 focus-within:border-[#3182F6] focus-within:bg-white dark:border-[#2C323D] dark:bg-[#1E222B] dark:focus-within:bg-[#181B21]">
          <Search className="h-3.5 w-3.5 shrink-0 text-[#8B95A1]" />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="테마·패턴 통합 검색..."
            className="w-full bg-transparent text-xs text-[#191F28] placeholder-[#8B95A1] focus:outline-none dark:text-white"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="검색어 지우기"
              className="text-[#8B95A1] hover:text-[#191F28] dark:hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : (
            <kbd className="hidden shrink-0 rounded bg-[#E5E8EB] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#4E5968] sm:inline-block dark:bg-[#2C323D] dark:text-[#9CA3AF]">
              Ctrl+K
            </kbd>
          )}
        </div>

        {/* Group Filter */}
        <div className="mt-2.5 flex flex-wrap gap-1">
          {GROUPS.map((group) => (
            <button
              key={group}
              type="button"
              onClick={() => onSelectGroup(group)}
              className={`rounded-lg px-2 py-1 text-[11px] font-bold transition ${
                selectedGroup === group
                  ? 'bg-[#3182F6] text-white'
                  : 'text-[#6B7684] hover:bg-[#F2F4F6] dark:text-[#9CA3AF] dark:hover:bg-[#1E222B]'
              }`}
            >
              {group}
            </button>
          ))}
        </div>
      </div>

      {/* Matching Direct Patterns Search Results */}
      {matchingPatterns.length > 0 && (
        <div className="border-b border-[#E5E8EB] bg-[#F8FBFF] px-3 py-2.5 dark:border-[#262B35] dark:bg-[#181C24]">
          <p className="mb-1.5 px-1 text-[10px] font-extrabold uppercase tracking-wider text-[#3182F6] dark:text-[#60A5FA]">
            일치하는 라이브 패턴 ({matchingPatterns.length})
          </p>
          <div className="max-h-36 space-y-1 overflow-y-auto">
            {matchingPatterns.slice(0, 8).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  onSelectPattern(p);
                  onCloseMobile?.();
                }}
                className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition ${
                  selectedPatternId === p.id
                    ? 'bg-[#3182F6] font-bold text-white'
                    : 'bg-white text-[#191F28] hover:bg-[#E8F3FF] dark:bg-[#1E222B] dark:text-[#E5E7EB]'
                }`}
              >
                <span className="truncate">{p.titleKo}</span>
                <span className="ml-2 shrink-0 text-[10px] opacity-75">{p.titleEn}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 18 Theme Categories */}
      <nav aria-label="18개 UI/UX 테마 목록" className="flex-1 overflow-y-auto p-2.5">
        <ul className="space-y-1">
          {filteredThemes.map((theme) => {
            const active = selectedThemeId === theme.id;
            return (
              <li key={theme.id}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectTheme(theme.id);
                    onCloseMobile?.();
                  }}
                  className={`group flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left transition ${
                    active
                      ? 'bg-[#E8F3FF] text-[#1B64DA] dark:bg-[#3182F6]/20 dark:text-[#60A5FA]'
                      : 'text-[#191F28] hover:bg-[#F9FAFB] dark:text-[#E5E7EB] dark:hover:bg-[#1E222B]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-extrabold ${
                        active
                          ? 'bg-[#3182F6] text-white'
                          : 'bg-[#F2F4F6] text-[#4E5968] group-hover:bg-[#E5E8EB] dark:bg-[#232732] dark:text-[#D1D5DB]'
                      }`}
                    >
                      {theme.number}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[12.5px] font-bold leading-tight">
                        {theme.titleKo}
                      </p>
                      <p
                        className={`truncate text-[10.5px] ${
                          active
                            ? 'text-[#3182F6] dark:text-[#93C5FD]'
                            : 'text-[#8B95A1] dark:text-[#9CA3AF]'
                        }`}
                      >
                        {theme.titleEn}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-[10px] font-extrabold ${
                        active
                          ? 'bg-white text-[#3182F6] shadow-2xs dark:bg-[#181B21] dark:text-[#60A5FA]'
                          : 'bg-[#F2F4F6] text-[#6B7684] dark:bg-[#232732] dark:text-[#9CA3AF]'
                      }`}
                    >
                      {theme.patternCount}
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

  return (
    <>
      <div className="hidden lg:block lg:h-full">{content}</div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-[#191F28]/45 backdrop-blur-[1px]"
          />
          <div className="relative z-10 h-full w-[304px] max-w-[85vw]">{content}</div>
        </div>
      )}
    </>
  );
}
