import { useState } from 'react';
import {
  CheckCircle2,
  LayoutGrid,
  Menu,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import {
  SCREEN_LAYOUT_PATTERNS,
  type PatternCategory,
  type PatternId,
} from './data/screenLayout12Patterns';
import { Sidebar } from './components/layout/Sidebar';
import { DeviceFrame } from './components/preview/DeviceFrame';
import { AllPatternsGrid } from './components/preview/AllPatternsGrid';
import { CodeViewer } from './components/code/CodeViewer';
import { CardLayoutDemo } from './components/preview/demos/CardLayoutDemo';
import { ListLayoutDemo } from './components/preview/demos/ListLayoutDemo';
import { GridViewDemo } from './components/preview/demos/GridViewDemo';
import { AccordionDemo } from './components/preview/demos/AccordionDemo';
import { DividerDemo } from './components/preview/demos/DividerDemo';
import { SectionHeaderDemo } from './components/preview/demos/SectionHeaderDemo';
import { StickyHeaderDemo } from './components/preview/demos/StickyHeaderDemo';
import { DimDemo } from './components/preview/demos/DimDemo';
import { OverlayDemo } from './components/preview/demos/OverlayDemo';
import { FullscreenDemo } from './components/preview/demos/FullscreenDemo';
import { SplashDemo } from './components/preview/demos/SplashDemo';
import { OnboardingDemo } from './components/preview/demos/OnboardingDemo';

function renderPatternDemo(id: PatternId) {
  switch (id) {
    case 'card':
      return <CardLayoutDemo />;
    case 'list':
      return <ListLayoutDemo />;
    case 'grid-view':
      return <GridViewDemo />;
    case 'accordion':
      return <AccordionDemo />;
    case 'divider':
      return <DividerDemo />;
    case 'section-header':
      return <SectionHeaderDemo />;
    case 'sticky-header':
      return <StickyHeaderDemo />;
    case 'dim':
      return <DimDemo />;
    case 'overlay':
      return <OverlayDemo />;
    case 'fullscreen':
      return <FullscreenDemo />;
    case 'splash':
      return <SplashDemo />;
    case 'onboarding':
      return <OnboardingDemo />;
  }
}

export default function App() {
  const [selectedId, setSelectedId] = useState<PatternId>('card');
  const [viewMode, setViewMode] = useState<'detail' | 'overview'>('detail');
  const [selectedCategory, setSelectedCategory] = useState<PatternCategory | '전체'>('전체');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentPattern =
    SCREEN_LAYOUT_PATTERNS.find((item) => item.id === selectedId) ??
    SCREEN_LAYOUT_PATTERNS[0];

  const handleSelectPattern = (id: PatternId) => {
    setSelectedId(id);
    setViewMode('detail');
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#F2F4F6] text-[#191F28] lg:h-screen lg:flex-row lg:overflow-hidden">
      {/* Mobile Top Bar */}
      <header className="flex items-center justify-between border-b border-[#E5E8EB] bg-white px-4 py-3 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#F2F4F6] px-3 py-2 text-xs font-bold text-[#191F28]"
        >
          <Menu className="h-4 w-4" />
          패턴 메뉴
        </button>
        <span className="text-xs font-extrabold text-[#191F28]">화면 구성 용어 12가지</span>
        <button
          type="button"
          onClick={() => setViewMode((m) => (m === 'overview' ? 'detail' : 'overview'))}
          className="inline-flex items-center gap-1 rounded-xl bg-[#E8F3FF] px-3 py-2 text-xs font-bold text-[#3182F6]"
        >
          <LayoutGrid className="h-3.5 w-3.5" />
          {viewMode === 'overview' ? '상세' : '전체'}
        </button>
      </header>

      {/* Left Fixed Navigation Sidebar */}
      <Sidebar
        selectedId={selectedId}
        viewMode={viewMode}
        selectedCategory={selectedCategory}
        searchQuery={searchQuery}
        onSelectPattern={handleSelectPattern}
        onSelectOverview={() => setViewMode('overview')}
        onSelectCategory={setSelectedCategory}
        onSearchChange={setSearchQuery}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Center + Right Workspace */}
      {viewMode === 'overview' ? (
        <main className="flex-1 overflow-y-auto">
          <AllPatternsGrid
            patterns={SCREEN_LAYOUT_PATTERNS}
            onSelectPattern={handleSelectPattern}
          />
        </main>
      ) : (
        <div className="flex min-w-0 flex-1 flex-col xl:flex-row xl:overflow-hidden">
          {/* Center Live Preview & QA Guide */}
          <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-7">
            <div className="mx-auto max-w-2xl space-y-6">
              {/* Pattern Title Header Card */}
              <section className="rounded-3xl border border-[#E5E8EB] bg-white p-5 shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-lg bg-[#3182F6] px-2.5 py-1 text-xs font-extrabold text-white">
                      {currentPattern.number}
                    </span>
                    <span className="rounded-lg bg-[#E8F3FF] px-2.5 py-1 text-xs font-bold text-[#3182F6]">
                      {currentPattern.category}
                    </span>
                    <span className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-xs font-bold text-[#4E5968]">
                      한 줄 정의 · {currentPattern.shortDef}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setViewMode('overview')}
                    className="inline-flex items-center gap-1 rounded-xl border border-[#E5E8EB] px-2.5 py-1 text-[11px] font-bold text-[#4E5968] hover:border-[#3182F6] hover:text-[#3182F6]"
                  >
                    <LayoutGrid className="h-3.5 w-3.5" />
                    12종 그리드
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap items-baseline gap-2">
                  <h2 className="text-2xl font-black tracking-tight text-[#191F28]">
                    {currentPattern.titleKo}
                  </h2>
                  <span className="text-sm font-bold text-[#3182F6]">
                    {currentPattern.titleEn}
                  </span>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-[#4E5968]">
                  {currentPattern.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {currentPattern.useCases.map((useCase) => (
                    <span
                      key={useCase}
                      className="inline-flex items-center gap-1 rounded-full bg-[#F9FAFB] border border-[#E5E8EB] px-3 py-1 text-[11px] font-semibold text-[#4E5968]"
                    >
                      <Sparkles className="h-3 w-3 text-[#3182F6]" />
                      {useCase}
                    </span>
                  ))}
                </div>
              </section>

              {/* Interactive Device Preview */}
              <section className="rounded-3xl border border-[#E5E8EB] bg-white p-5 shadow-2xs">
                <DeviceFrame
                  titleKo={currentPattern.titleKo}
                  titleEn={currentPattern.titleEn}
                  shortDef={currentPattern.shortDef}
                >
                  {renderPatternDemo(currentPattern.id)}
                </DeviceFrame>
              </section>

              {/* QA / Bug Report Checkpoints */}
              <section className="rounded-3xl border border-[#E5E8EB] bg-white p-5 shadow-2xs">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="h-4.5 w-4.5 text-[#3182F6]" />
                  <h3 className="text-sm font-extrabold text-[#191F28]">
                    실무 QA · 버그 리포트 체크포인트
                  </h3>
                </div>
                <div className="mt-3.5 space-y-2.5">
                  {currentPattern.qaCheckpoints.map((qa) => (
                    <div
                      key={qa.title}
                      className="rounded-2xl border border-[#F2F4F6] bg-[#F9FAFB] p-3.5"
                    >
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#191F28]">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#3182F6]" />
                        {qa.title}
                      </div>
                      <p className="mt-1 pl-5 text-xs leading-relaxed text-[#4E5968]">
                        {qa.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </main>

          {/* Right Code Panel */}
          <CodeViewer pattern={currentPattern} />
        </div>
      )}
    </div>
  );
}
