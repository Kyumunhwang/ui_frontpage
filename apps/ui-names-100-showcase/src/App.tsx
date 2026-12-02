import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  Layers,
  Moon,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Sun,
  Wand2,
} from 'lucide-react';
import { DetailInspectorModal } from './components/DetailInspectorModal';
import { MiniUiDemo } from './components/MiniUiDemo';
import { PromptCombiner } from './components/PromptCombiner';
import {
  CHAPTERS,
  SUB_CATEGORIES,
  UI_NAMES_100,
  UiChapterId,
  UiNameItem,
  UiSubCategory,
  VS_PAIR_ITEMS,
} from './data/uiNames100';

const THEME_KEY = 'ui-names-100-theme';
const QUICK_CHIPS = ['버튼', '플로팅 라벨', 'OTP', '벤토 그리드', '케밥', '마퀴', '스태거', '앵커링', '글래스모피즘'];

export function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedChapter, setSelectedChapter] = useState<'all' | 'vs' | UiChapterId>('all');
  const [selectedSubCategory, setSelectedSubCategory] = useState<'전체' | UiSubCategory>('전체');
  const [inspectorItem, setInspectorItem] = useState<UiNameItem | null>(null);
  const [combinerNums, setCombinerNums] = useState<number[]>([31, 36, 41, 5]);
  const [showCombiner, setShowCombiner] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const searchInputRef = useRef<HTMLInputElement>(null);

  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(THEME_KEY) === 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem(THEME_KEY, 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem(THEME_KEY, 'light');
    }
  }, [isDark]);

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

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const toggleCombinerNum = (num: number) => {
    setCombinerNums((prev) =>
      prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num]
    );
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return UI_NAMES_100.filter((item) => {
      if (selectedChapter === 'vs' && !item.isVsPair) return false;
      if (
        selectedChapter !== 'all' &&
        selectedChapter !== 'vs' &&
        item.chapter !== selectedChapter
      ) {
        return false;
      }
      if (selectedSubCategory !== '전체' && item.subCategory !== selectedSubCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        item.code,
        String(item.num),
        item.nameKo,
        item.nameEn,
        item.subCategory,
        item.summary,
        ...item.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [searchQuery, selectedChapter, selectedSubCategory]);

  const activeChapterMeta = CHAPTERS.find((c) => c.id === selectedChapter);

  const handleQuickCopyPrompt = async (item: UiNameItem) => {
    try {
      await navigator.clipboard.writeText(item.vibePrompt);
      setCopiedId(item.num);
      showToast(`#${item.code} "${item.nameKo}" 바이브코딩 문장이 복사되었습니다.`);
      setTimeout(() => setCopiedId((prev) => (prev === item.num ? null : prev)), 1500);
    } catch {
      showToast('클립보드 복사에 실패했습니다.');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#191F28] transition-colors dark:bg-[#0F1115] dark:text-[#F2F4F6]">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 border-b border-[#E5DEC9] bg-[#FAF6EE]/90 backdrop-blur-md dark:border-[#262B35] dark:bg-[#15181E]/90">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#191F28] text-sm font-black text-[#FCD34D] shadow-sm dark:bg-[#3182F6] dark:text-white">
              100
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-extrabold tracking-tight sm:text-lg">
                  UI 이름 100개 한눈에 보기
                </h1>
                <span className="hidden rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[10px] font-extrabold text-[#92400E] dark:bg-[#F59E0B]/20 dark:text-[#FCD34D] sm:inline-block">
                  MASTER DICTIONARY
                </span>
              </div>
              <p className="text-xs text-[#6B7684] dark:text-[#9CA3AF]">
                매일 누르면서도 이름은 몰랐던 100가지 UI 표준 사전 &amp; 문장 조합기
              </p>
            </div>
          </div>

          <div className="flex flex-1 items-center justify-end gap-2 sm:max-w-md">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8B95A1]" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="번호·한국어·영문 UI 이름 검색 (Ctrl+K)"
                className="w-full rounded-xl border border-[#E5DEC9] bg-white py-2 pl-9 pr-3 text-xs font-medium outline-none transition focus:border-[#3182F6] focus:ring-2 focus:ring-[#3182F6]/15 dark:border-[#2C323D] dark:bg-[#20242C] dark:text-white"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowCombiner((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                showCombiner
                  ? 'bg-[#3182F6] text-white'
                  : 'border border-[#E5DEC9] bg-white text-[#4E5968] dark:border-[#2C323D] dark:bg-[#20242C] dark:text-[#D1D5DB]'
              }`}
              title="문장 조합기 열기/닫기"
            >
              <Wand2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">조합기</span>
              <span className="rounded-full bg-white/20 px-1.5 text-[10px]">{combinerNums.length}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsDark((v) => !v)}
              aria-label="다크 모드 전환"
              className="rounded-xl border border-[#E5DEC9] bg-white p-2 text-[#4E5968] transition hover:bg-[#F2F4F6] dark:border-[#2C323D] dark:bg-[#20242C] dark:text-[#FCD34D]"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Hero Callout Banner */}
        <section className="mb-6 rounded-3xl border border-[#E5DEC9] bg-white p-6 shadow-sm dark:border-[#262B35] dark:bg-[#181B21]">
          <div className="grid gap-5 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#191F28] px-3 py-1 text-[11px] font-bold text-[#FCD34D] dark:bg-[#3182F6] dark:text-white">
                <BookOpen className="h-3.5 w-3.5" />
                UI NAME 100 · AI TIP
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                생김새를 길게 설명하지 말고{' '}
                <span className="text-[#3182F6] dark:text-[#60A5FA]">정확한 UI 이름</span>으로 말하세요
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4E5968] dark:text-[#9CA3AF]">
                버튼·선택·입력·가입(01~30), 레이아웃·이동·알림(31~65), 모션·전환·제스처·패턴·스타일(66~100)까지 100가지 UI를 직접 클릭해 체험하고 React/HTML 코드와 바이브코딩 프롬프트를 바로 복사하세요.
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {QUICK_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setSearchQuery(chip)}
                    className="rounded-full border border-[#E5E8EB] bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-[#4E5968] transition hover:border-[#3182F6] hover:bg-[#E8F3FF] hover:text-[#3182F6] dark:border-[#2C323D] dark:bg-[#20242C] dark:text-[#D1D5DB]"
                  >
                    #{chip}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#F3E8D2] bg-[#FFFBEB] p-4 dark:border-[#2C323D] dark:bg-[#20242C] lg:col-span-5">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#B45309] dark:text-[#FCD34D]">
                <Sparkles className="h-3.5 w-3.5" />
                {activeChapterMeta ? activeChapterMeta.tipTitle : 'AI에게 이렇게 말해 보세요'}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4E5968] dark:text-[#D1D5DB] sm:text-sm">
                {activeChapterMeta
                  ? activeChapterMeta.tipText
                  : '“맨 위에 히어로, 그 아래 3열 그리드, 후기는 캐러셀, 구매 버튼은 하단 고정으로 만들어줘.” — 생김새를 길게 설명하는 대신 이름으로 말하면 원하는 화면에 더 가깝게 나옵니다.'}
              </p>
              <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-bold">
                <span className="rounded-lg bg-white px-2.5 py-1 text-[#191F28] shadow-sm dark:bg-[#15181E] dark:text-white">
                  총 100개 인터랙티브 UI
                </span>
                <span className="rounded-lg bg-white px-2.5 py-1 text-[#3182F6] shadow-sm dark:bg-[#15181E]">
                  VS 비교 카드 {VS_PAIR_ITEMS.length}쌍 포함
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Prompt Combiner */}
        {showCombiner && (
          <PromptCombiner
            selectedNums={combinerNums}
            onToggleNum={toggleCombinerNum}
            onSetNums={setCombinerNums}
            onClear={() => setCombinerNums([])}
            onCopySuccess={showToast}
          />
        )}

        {/* Chapter Filter Bar */}
        <section className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setSelectedChapter('all');
                setSelectedSubCategory('전체');
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${
                selectedChapter === 'all'
                  ? 'bg-[#191F28] text-white dark:bg-[#3182F6]'
                  : 'border border-[#E5DEC9] bg-white text-[#4E5968] hover:bg-[#F9FAFB] dark:border-[#2C323D] dark:bg-[#181B21] dark:text-[#D1D5DB]'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              전체 (100)
            </button>

            {CHAPTERS.map((ch) => {
              const count = UI_NAMES_100.filter((i) => i.chapter === ch.id).length;
              const active = selectedChapter === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    setSelectedChapter(ch.id);
                    setSelectedSubCategory('전체');
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${
                    active
                      ? 'bg-[#3182F6] text-white shadow-sm'
                      : 'border border-[#E5DEC9] bg-white text-[#4E5968] hover:bg-[#F9FAFB] dark:border-[#2C323D] dark:bg-[#181B21] dark:text-[#D1D5DB]'
                  }`}
                >
                  <span className="font-mono text-[11px] opacity-80">{ch.rangeLabel}</span>
                  <span>{ch.subtitle}</span>
                  <span className="rounded-full bg-black/10 px-1.5 py-0.5 text-[10px] dark:bg-white/15">
                    {count}
                  </span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => {
                setSelectedChapter('vs');
                setSelectedSubCategory('전체');
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${
                selectedChapter === 'vs'
                  ? 'bg-[#F59E0B] text-white'
                  : 'border border-[#E5DEC9] bg-white text-[#4E5968] hover:bg-[#FEF3C7]/40 dark:border-[#2C323D] dark:bg-[#181B21] dark:text-[#D1D5DB]'
              }`}
            >
              VS 비교 카드 ({VS_PAIR_ITEMS.length})
            </button>
          </div>

          <span className="text-xs font-semibold text-[#6B7684] dark:text-[#9CA3AF]">
            현재 <strong className="text-[#191F28] dark:text-white">{filteredItems.length}</strong>개 표시 중
          </span>
        </section>

        {/* Sub-category Filter Pills */}
        <section className="mb-6 flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedSubCategory('전체')}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
              selectedSubCategory === '전체'
                ? 'bg-[#E8F3FF] text-[#3182F6] dark:bg-[#3182F6]/20 dark:text-[#60A5FA]'
                : 'bg-white/80 text-[#6B7684] hover:bg-white dark:bg-[#181B21] dark:text-[#9CA3AF]'
            }`}
          >
            세부 분류 전체
          </button>
          {SUB_CATEGORIES.map((sub) => (
            <button
              key={sub}
              type="button"
              onClick={() => setSelectedSubCategory(sub)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                selectedSubCategory === sub
                  ? 'bg-[#3182F6] text-white'
                  : 'bg-white/80 text-[#6B7684] hover:bg-white dark:bg-[#181B21] dark:text-[#9CA3AF]'
              }`}
            >
              {sub}
            </button>
          ))}
        </section>

        {/* 100 Cards Grid */}
        {filteredItems.length > 0 ? (
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {filteredItems.map((item) => {
              const inCombiner = combinerNums.includes(item.num);
              return (
                <article
                  key={item.num}
                  onClick={() => setInspectorItem(item)}
                  className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-[#E5DEC9] bg-white p-3.5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#3182F6]/50 hover:shadow-md dark:border-[#262B35] dark:bg-[#181B21]"
                >
                  {/* Card Top */}
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-mono font-bold text-[#8B95A1]">{item.code}</span>
                    <div className="flex items-center gap-1">
                      {item.isVsPair && (
                        <span className="rounded bg-[#FEF3C7] px-1.5 py-0.5 text-[9px] font-extrabold text-[#B45309] dark:bg-[#F59E0B]/20 dark:text-[#FCD34D]">
                          VS
                        </span>
                      )}
                      <span className="font-semibold text-[#8B95A1]">{item.subCategory}</span>
                    </div>
                  </div>

                  {/* Interactive Mini Preview Stage */}
                  <div className="my-3 flex h-24 items-center justify-center rounded-xl bg-[#FAF6EE]/80 px-2 dark:bg-[#12151B]">
                    <MiniUiDemo num={item.num} />
                  </div>

                  {/* Card Info */}
                  <div>
                    <h3 className="text-sm font-extrabold text-[#191F28] group-hover:text-[#3182F6] dark:text-white dark:group-hover:text-[#60A5FA]">
                      {item.nameKo}
                    </h3>
                    <p className="text-[11px] font-medium text-[#8B95A1]">{item.nameEn}</p>
                  </div>

                  {/* Quick Actions */}
                  <div
                    className="mt-3 flex items-center gap-1.5 border-t border-[#F2F4F6] pt-2.5 dark:border-[#262B35]"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => handleQuickCopyPrompt(item)}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-[#F2F4F6] py-1.5 text-[11px] font-bold text-[#4E5968] transition hover:bg-[#E8F3FF] hover:text-[#3182F6] dark:bg-[#20242C] dark:text-[#D1D5DB]"
                    >
                      {copiedId === item.num ? (
                        <Check className="h-3 w-3 text-emerald-500" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                      {copiedId === item.num ? '복사됨' : '프롬프트'}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleCombinerNum(item.num)}
                      className={`inline-flex items-center justify-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition ${
                        inCombiner
                          ? 'bg-[#3182F6] text-white'
                          : 'border border-[#E5E8EB] bg-white text-[#4E5968] hover:border-[#3182F6] hover:text-[#3182F6] dark:border-[#2C323D] dark:bg-[#20242C] dark:text-[#D1D5DB]'
                      }`}
                    >
                      {inCombiner ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                      조합
                    </button>
                  </div>
                </article>
              );
            })}
          </section>
        ) : (
          <section className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#D1D6DB] bg-white px-6 py-16 text-center dark:border-[#2C323D] dark:bg-[#181B21]">
            <Search className="mb-3 h-8 w-8 text-[#8B95A1]" />
            <h3 className="text-base font-bold">일치하는 UI 이름을 찾지 못했습니다</h3>
            <p className="mt-1 text-xs text-[#8B95A1]">
              &ldquo;{searchQuery}&rdquo; 검색어나 필터를 초기화하고 100가지 전체 UI를 확인해 보세요.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedChapter('all');
                setSelectedSubCategory('전체');
              }}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#3182F6] px-4 py-2 text-xs font-bold text-white hover:bg-[#1B64DA]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              필터 초기화
            </button>
          </section>
        )}
      </main>

      <footer className="mt-12 border-t border-[#E5DEC9] bg-white py-6 text-center text-xs text-[#8B95A1] dark:border-[#262B35] dark:bg-[#15181E]">
        UI 이름 100개 한눈에 보기 (UI Name 100 Showcase &amp; Vibe Coding Kit) · 01~100 Standard Dictionary
      </footer>

      <DetailInspectorModal
        item={inspectorItem}
        isInCombiner={inspectorItem ? combinerNums.includes(inspectorItem.num) : false}
        onToggleCombiner={toggleCombinerNum}
        onClose={() => setInspectorItem(null)}
        onCopySuccess={showToast}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#191F28] px-4 py-2.5 text-xs font-bold text-white shadow-xl dark:bg-[#3182F6]"
        >
          <CheckCircle2 className="h-4 w-4 text-emerald-400 dark:text-white" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;
