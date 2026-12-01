import { useEffect, useState } from 'react';
import { Code2, Eye, LayoutGrid, Menu, X } from 'lucide-react';
import { CodeViewer } from './components/code/CodeViewer';
import { Sidebar } from './components/layout/Sidebar';
import { DeviceFrame } from './components/preview/DeviceFrame';
import { OverviewGrid } from './components/preview/OverviewGrid';
import { CALENDAR_PATTERNS, type PatternId } from './data/calendarPatterns';

type MobilePane = 'preview' | 'code';

export function App() {
  const [activePatternId, setActivePatternId] = useState<PatternId>('inline-calendar');
  const [viewMode, setViewMode] = useState<'studio' | 'overview'>('studio');
  const [mobilePane, setMobilePane] = useState<MobilePane>('preview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activePattern =
    CALENDAR_PATTERNS.find((p) => p.id === activePatternId) ?? CALENDAR_PATTERNS[0];

  const handleSelectPattern = (id: PatternId) => {
    setActivePatternId(id);
    setViewMode('studio');
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }
      const num = Number(e.key);
      if (num >= 1 && num <= 9) {
        const matched = CALENDAR_PATTERNS[num - 1];
        if (matched) {
          setActivePatternId(matched.id);
          setViewMode('studio');
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-[#F2F4F6] text-[#191F28] lg:flex-row">
      {/* Mobile / Tablet Top Header */}
      <header className="flex items-center justify-between border-b border-[#E5E8EB] bg-white px-4 py-3 lg:hidden">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F2F4F6] text-[#191F28]"
            aria-label="패턴 목록 열기"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div>
            <div className="text-xs font-bold text-[#3182F6]">
              {viewMode === 'overview' ? '전체 보기' : `${activePattern.number} ${activePattern.title}`}
            </div>
            <div className="text-[11px] text-[#8B95A1]">UI Calendar 쇼케이스</div>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() =>
              setViewMode((prev) => (prev === 'overview' ? 'studio' : 'overview'))
            }
            className={[
              'flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition',
              viewMode === 'overview'
                ? 'bg-[#191F28] text-white'
                : 'bg-[#F2F4F6] text-[#4E5968]',
            ].join(' ')}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>9종</span>
          </button>

          {viewMode === 'studio' && (
            <div className="flex rounded-xl bg-[#F2F4F6] p-0.5 lg:hidden">
              <button
                type="button"
                onClick={() => setMobilePane('preview')}
                className={[
                  'flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold',
                  mobilePane === 'preview' ? 'bg-white text-[#191F28] shadow-xs' : 'text-[#8B95A1]',
                ].join(' ')}
              >
                <Eye className="h-3.5 w-3.5" />
                <span>프리뷰</span>
              </button>
              <button
                type="button"
                onClick={() => setMobilePane('code')}
                className={[
                  'flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold',
                  mobilePane === 'code' ? 'bg-white text-[#191F28] shadow-xs' : 'text-[#8B95A1]',
                ].join(' ')}
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>코드</span>
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Mobile Drawer Sidebar */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-50 flex bg-black/40 lg:hidden"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative h-full w-[280px] bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="absolute right-3 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-lg text-[#8B95A1] hover:bg-[#F2F4F6]"
              aria-label="메뉴 닫기"
            >
              <X className="h-4 w-4" />
            </button>
            <Sidebar
              activePatternId={activePatternId}
              viewMode={viewMode}
              onSelectPattern={handleSelectPattern}
              onToggleOverview={() => {
                setViewMode((prev) => (prev === 'overview' ? 'studio' : 'overview'));
                setMobileMenuOpen(false);
              }}
            />
          </div>
        </div>
      )}

      {/* Desktop Left Sidebar */}
      <div className="hidden h-full lg:block">
        <Sidebar
          activePatternId={activePatternId}
          viewMode={viewMode}
          onSelectPattern={handleSelectPattern}
          onToggleOverview={() =>
            setViewMode((prev) => (prev === 'overview' ? 'studio' : 'overview'))
          }
        />
      </div>

      {/* Main Content Area */}
      {viewMode === 'overview' ? (
        <main className="min-w-0 flex-1 overflow-hidden">
          <OverviewGrid
            activePatternId={activePatternId}
            onSelectPattern={handleSelectPattern}
          />
        </main>
      ) : (
        <div className="flex min-h-0 min-w-0 flex-1 overflow-hidden">
          {/* Center Live Preview */}
          <main
            className={[
              'min-w-0 flex-1 overflow-hidden bg-[#F2F4F6]',
              mobilePane === 'preview' ? 'block' : 'hidden lg:block',
            ].join(' ')}
          >
            <DeviceFrame pattern={activePattern} />
          </main>

          {/* Right Code Viewer */}
          <div
            className={[
              'h-full w-full lg:block lg:w-auto',
              mobilePane === 'code' ? 'block' : 'hidden lg:block',
            ].join(' ')}
          >
            <CodeViewer pattern={activePattern} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
