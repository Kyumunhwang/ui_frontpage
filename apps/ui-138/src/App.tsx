import { useEffect, useState } from 'react';
import { Menu, Moon, Sun } from 'lucide-react';
import { PATTERNS_PART1 } from './data/patternsPart1';
import { PATTERNS_PART2 } from './data/patternsPart2';
import { THEME_CATEGORIES, TOTAL_PATTERN_COUNT } from './data/themeCategories';
import type { MotionPattern, ThemeCategoryId, ThemeGroup } from './data/types';
import { Sidebar } from './components/layout/Sidebar';
import { PreviewStage } from './components/preview/PreviewStage';
import { CodeViewer } from './components/code/CodeViewer';

const ALL_PATTERNS: MotionPattern[] = [...PATTERNS_PART1, ...PATTERNS_PART2];

export default function App() {
  const [selectedThemeId, setSelectedThemeId] = useState<ThemeCategoryId>('01-mobile-nav');
  const [selectedPatternId, setSelectedPatternId] = useState<string>(ALL_PATTERNS[0].id);
  const [selectedGroup, setSelectedGroup] = useState<ThemeGroup | '전체'>('전체');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const currentTheme =
    THEME_CATEGORIES.find((t) => t.id === selectedThemeId) ?? THEME_CATEGORIES[0];

  const themePatterns = ALL_PATTERNS.filter((p) => p.themeId === currentTheme.id);

  const activePattern =
    themePatterns.find((p) => p.id === selectedPatternId) ?? themePatterns[0] ?? null;

  const handleSelectTheme = (themeId: ThemeCategoryId) => {
    setSelectedThemeId(themeId);
    const first = ALL_PATTERNS.find((p) => p.themeId === themeId);
    if (first) {
      setSelectedPatternId(first.id);
    }
  };

  const handleSelectPattern = (pattern: MotionPattern) => {
    setSelectedThemeId(pattern.themeId);
    setSelectedPatternId(pattern.id);
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#F2F4F6] text-[#191F28] dark:bg-[#0F1115] dark:text-[#F2F4F6] lg:h-screen lg:flex-row lg:overflow-hidden">
      {/* Mobile Top Bar */}
      <header className="flex items-center justify-between border-b border-[#E5E8EB] bg-white px-4 py-3 dark:border-[#262B35] dark:bg-[#15181E] lg:hidden">
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#F2F4F6] px-3 py-2 text-xs font-bold text-[#191F28] dark:bg-[#1E222B] dark:text-white"
        >
          <Menu className="h-4 w-4" />
          18개 테마
        </button>
        <span className="text-xs font-extrabold text-[#191F28] dark:text-white">
          UI/UX 모션 ({TOTAL_PATTERN_COUNT}종)
        </span>
        <button
          type="button"
          onClick={() => setDarkMode((d) => !d)}
          aria-label="테마 전환"
          className="rounded-xl bg-[#E8F3FF] p-2 text-[#3182F6] dark:bg-[#3182F6]/20 dark:text-[#60A5FA]"
        >
          {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </header>

      {/* Left Fixed Navigation Sidebar */}
      <Sidebar
        selectedThemeId={selectedThemeId}
        selectedPatternId={selectedPatternId}
        allPatterns={ALL_PATTERNS}
        selectedGroup={selectedGroup}
        searchQuery={searchQuery}
        darkMode={darkMode}
        onSelectTheme={handleSelectTheme}
        onSelectPattern={handleSelectPattern}
        onSelectGroup={setSelectedGroup}
        onSearchChange={setSearchQuery}
        onToggleDark={() => setDarkMode((d) => !d)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Center Live Preview & Right Code Panel */}
      <div className="flex min-w-0 flex-1 flex-col xl:flex-row xl:overflow-hidden">
        <PreviewStage
          theme={currentTheme}
          themePatterns={themePatterns}
          activePattern={activePattern}
          onSelectPattern={handleSelectPattern}
        />

        <CodeViewer theme={currentTheme} pattern={activePattern} />
      </div>
    </div>
  );
}
