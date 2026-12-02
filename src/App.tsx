import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Search, Sparkles } from 'lucide-react';
import { AddProjectModal } from './components/AddProjectModal';
import { CategoryFilter } from './components/CategoryFilter';
import { CountUpNumber } from './components/CountUpNumber';
import { FeaturedMasterBanner } from './components/FeaturedMasterBanner';
import { Header } from './components/Header';
import { ProjectCard } from './components/ProjectCard';
import { QuickPreviewModal } from './components/QuickPreviewModal';
import { TypewriterText } from './components/TypewriterText';
import {
  MASTER_UI_100_PROJECT,
  SHOWCASE_CATALOG,
  ShowcaseCategory,
  ShowcaseProject,
} from './data/showcaseCatalog';
import {
  isSafeHttpUrl,
  sanitizeCustomProjects,
  sanitizeHttpUrl,
} from './utils/urlSecurity';

const CUSTOM_STORAGE_KEY = 'ui-vibe-hub-custom-projects';
const THEME_STORAGE_KEY = 'ui-vibe-hub-theme';

const QUICK_SEARCH_CHIPS = ['토스트', '온보딩', '버튼', '벤토 그리드', '차트', '타이핑', '패럴랙스'];

export function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'전체' | ShowcaseCategory>('전체');
  const [previewProject, setPreviewProject] = useState<ShowcaseProject | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
  });

  const [customProjects, setCustomProjects] = useState<ShowcaseProject[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = localStorage.getItem(CUSTOM_STORAGE_KEY);
      return saved ? sanitizeCustomProjects(JSON.parse(saved)) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem(THEME_STORAGE_KEY, 'light');
    }
  }, [isDark]);

  const allProjects = useMemo(
    () => [...SHOWCASE_CATALOG, ...customProjects],
    [customProjects]
  );

  const totalProjects = allProjects.length + 1;

  const totalPatterns = useMemo(
    () =>
      MASTER_UI_100_PROJECT.patterns.length +
      allProjects.reduce((acc, p) => acc + p.patterns.length, 0),
    [allProjects]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<'전체' | ShowcaseCategory, number> = {
      전체: allProjects.length,
      '피드백/알림': 0,
      '내비게이션/화면': 0,
      '레이아웃/스타일': 0,
      '모션 & 모바일': 0,
      '인증 & 보안': 0,
      '데이터 & QA': 0,
      '데이터/커머스/리서치': 0,
    };
    for (const p of allProjects) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, [allProjects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allProjects.filter((project) => {
      const matchesCategory =
        selectedCategory === '전체' || project.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;

      const haystack = [
        project.title,
        project.subtitle,
        project.description,
        project.category,
        ...project.patterns,
        ...project.keywords,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [allProjects, searchQuery, selectedCategory]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const handleCopyPrompt = async (project: ShowcaseProject) => {
    try {
      await navigator.clipboard.writeText(project.vibePrompt);
      showToast(`"${project.title}" 바이브코딩 프롬프트가 복사되었습니다.`);
    } catch {
      showToast('클립보드 복사에 실패했습니다.');
    }
  };

  const handleAddProject = (newProject: ShowcaseProject) => {
    if (!isSafeHttpUrl(newProject.liveUrl)) {
      showToast('유효한 http:// 또는 https:// 라이브 URL만 등록할 수 있습니다.');
      return;
    }

    const sanitizedProject: ShowcaseProject = {
      ...newProject,
      liveUrl: newProject.liveUrl.trim(),
      githubUrl: sanitizeHttpUrl(newProject.githubUrl, ''),
    };

    const updated = [...customProjects, sanitizedProject];
    setCustomProjects(updated);
    localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(updated));
    showToast(`"${sanitizedProject.title}" 라이브러리가 포털에 추가되었습니다.`);
  };

  return (
    <div className="min-h-screen bg-[#F2F4F6] text-[#191F28] transition-colors dark:bg-[#0F1115] dark:text-[#F2F4F6]">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isDark={isDark}
        onToggleDark={() => setIsDark((prev) => !prev)}
        onOpenAddModal={() => setIsAddModalOpen(true)}
        totalProjects={totalProjects}
        totalPatterns={totalPatterns}
      />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Hero Banner */}
        <section className="mb-8 rounded-3xl border border-[#E5E8EB] bg-white p-6 shadow-sm dark:border-[#262B35] dark:bg-[#181B21] sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#E8F3FF] px-3 py-1 text-xs font-bold text-[#3182F6] dark:bg-[#3182F6]/20 dark:text-[#60A5FA]">
                <Sparkles className="h-3.5 w-3.5" />
                3초 만에 찾고 바로 복사하는 디자인 시스템 허브
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight text-[#191F28] dark:text-white sm:text-3xl">
                <CountUpNumber target={totalProjects} />개 쇼케이스 ·{' '}
                <CountUpNumber target={totalPatterns} />개 UI/UX 패턴 통합 포털
              </h2>
              <p className="mt-2 min-h-[2.75rem] text-sm leading-relaxed text-[#4E5968] dark:text-[#9CA3AF] sm:text-base">
                <TypewriterText
                  text="바이브코딩 중 필요한 컴포넌트나 인터랙션 패턴을 키워드로 즉시 검색하세요. 카드를 클릭하면 현재 화면에서 바로 미리보고, 프롬프트 버튼으로 AI 작업 지시문을 복사할 수 있습니다."
                  speedMs={35}
                />
              </p>
            </div>

            {/* Quick Keyword Chips */}
            <div className="flex flex-col gap-2 lg:items-end">
              <span className="text-xs font-semibold text-[#8B95A1]">자주 찾는 패턴 바로 검색</span>
              <div className="flex flex-wrap gap-1.5 lg:justify-end">
                {QUICK_SEARCH_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setSearchQuery(chip)}
                    className="rounded-xl border border-[#E5E8EB] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#4E5968] transition-colors hover:border-[#3182F6] hover:bg-[#E8F3FF] hover:text-[#3182F6] dark:border-[#2C323D] dark:bg-[#1E222B] dark:text-[#D1D5DB] dark:hover:border-[#3182F6] dark:hover:text-[#60A5FA]"
                  >
                    #{chip}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Category Filter & Result Summary */}
        <section className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={(category) => {
              setSelectedCategory(category);
              if (searchQuery.trim() !== '') {
                setSearchQuery('');
              }
            }}
            counts={categoryCounts}
          />
          <p className="text-xs font-medium text-[#8B95A1]">
            총 <strong className="text-[#191F28] dark:text-white">{filteredProjects.length}</strong>개 라이브러리 표시 중
          </p>
        </section>

        {/* 00 Master Dictionary Banner */}
        <FeaturedMasterBanner
          project={MASTER_UI_100_PROJECT}
          searchQuery={searchQuery}
          onQuickPreview={setPreviewProject}
          onCopyPrompt={handleCopyPrompt}
          onTagClick={(tag) => setSearchQuery(tag)}
        />

        {/* Showcase Grid */}
        {filteredProjects.length > 0 ? (
          <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                searchQuery={searchQuery}
                onQuickPreview={setPreviewProject}
                onCopyPrompt={handleCopyPrompt}
                onTagClick={(pattern) => setSearchQuery(pattern)}
              />
            ))}
          </section>
        ) : (
          <section className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#D1D6DB] bg-white px-6 py-16 text-center dark:border-[#2C323D] dark:bg-[#181B21]">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F2F4F6] text-[#8B95A1] dark:bg-[#232732]">
              <Search className="h-6 w-6" />
            </div>
            <h3 className="text-base font-bold text-[#191F28] dark:text-white">
              일치하는 패턴을 찾지 못했습니다
            </h3>
            <p className="mt-1 text-sm text-[#8B95A1]">
              &ldquo;{searchQuery}&rdquo;에 해당하는 쇼케이스나 패턴이 없습니다. 다른 키워드나 전체 카테고리를 확인해 보세요.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('전체');
              }}
              className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-[#3182F6] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1B64DA]"
            >
              <RotateCcw className="h-4 w-4" />
              필터 초기화
            </button>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-[#E5E8EB] bg-white py-6 text-center text-xs text-[#8B95A1] dark:border-[#262B35] dark:bg-[#15181E]">
        <p>
          UI/UX Vibe Coding Hub · {totalProjects} Apps ({totalPatterns} Patterns) · Unified Render Static Site
        </p>
      </footer>

      {/* Modals */}
      <QuickPreviewModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />
      <AddProjectModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddProject={handleAddProject}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#191F28] px-4 py-2.5 text-xs font-semibold text-white shadow-xl dark:bg-[#3182F6]"
        >
          <CheckCircle2 className="h-4 w-4 text-emerald-400 dark:text-white" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;
