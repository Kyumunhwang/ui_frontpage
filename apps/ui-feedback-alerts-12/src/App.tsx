import { useState } from 'react';
import {
  Accessibility,
  CheckCircle2,
  Clock,
  LayoutGrid,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import {
  FEEDBACK_ALERT_PATTERNS,
  type PatternCategory,
  type PatternId,
} from './data/feedbackAlertPatterns';
import { Sidebar } from './components/layout/Sidebar';
import { PhoneMockupFrame } from './components/preview/PhoneMockupFrame';
import { AllPatternsGrid } from './components/preview/AllPatternsGrid';
import { CodeViewer } from './components/code/CodeViewer';
import { ToastDemo } from './components/preview/demos/ToastDemo';
import { SnackbarDemo } from './components/preview/demos/SnackbarDemo';
import { ModalDemo } from './components/preview/demos/ModalDemo';
import { DialogDemo } from './components/preview/demos/DialogDemo';
import { BottomSheetDemo } from './components/preview/demos/BottomSheetDemo';
import { TooltipDemo } from './components/preview/demos/TooltipDemo';
import { BadgeDemo } from './components/preview/demos/BadgeDemo';
import { DotIndicatorDemo } from './components/preview/demos/DotIndicatorDemo';
import { BannerDemo } from './components/preview/demos/BannerDemo';
import { InlineErrorDemo } from './components/preview/demos/InlineErrorDemo';
import { ProgressBarDemo } from './components/preview/demos/ProgressBarDemo';
import { SkeletonDemo } from './components/preview/demos/SkeletonDemo';

function renderDemo(id: PatternId) {
  switch (id) {
    case 'toast':
      return <ToastDemo />;
    case 'snackbar':
      return <SnackbarDemo />;
    case 'modal':
      return <ModalDemo />;
    case 'dialog':
      return <DialogDemo />;
    case 'bottom-sheet':
      return <BottomSheetDemo />;
    case 'tooltip':
      return <TooltipDemo />;
    case 'badge':
      return <BadgeDemo />;
    case 'dot-indicator':
      return <DotIndicatorDemo />;
    case 'banner':
      return <BannerDemo />;
    case 'inline-error':
      return <InlineErrorDemo />;
    case 'progress-bar':
      return <ProgressBarDemo />;
    case 'skeleton':
      return <SkeletonDemo />;
  }
}

export function App() {
  const [selectedId, setSelectedId] = useState<PatternId>('toast');
  const [viewMode, setViewMode] = useState<'detail' | 'overview'>('detail');
  const [selectedCategory, setSelectedCategory] = useState<PatternCategory | '전체'>('전체');

  const currentPattern =
    FEEDBACK_ALERT_PATTERNS.find((item) => item.id === selectedId) ??
    FEEDBACK_ALERT_PATTERNS[0];

  const handleSelectPattern = (id: PatternId) => {
    setSelectedId(id);
    setViewMode('detail');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F2F4F6] text-[#191F28] lg:h-screen lg:flex-row lg:overflow-hidden">
      {/* Left Fixed Navigation Sidebar */}
      <Sidebar
        selectedId={selectedId}
        viewMode={viewMode}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        onSelectPattern={handleSelectPattern}
        onSelectOverview={() => setViewMode('overview')}
      />

      {/* Center + Right Workspace */}
      {viewMode === 'overview' ? (
        <main className="flex-1 overflow-y-auto">
          <AllPatternsGrid onSelectPattern={handleSelectPattern} />
        </main>
      ) : (
        <div className="flex flex-1 flex-col xl:flex-row xl:overflow-hidden">
          {/* Center Stage: Pattern Header, UX Guidelines & Interactive Phone Mockup */}
          <main className="flex-1 overflow-y-auto px-5 py-6 sm:px-8">
            <div className="mx-auto max-w-2xl space-y-6">
              {/* Top Pattern Title & Meta Badges */}
              <header className="rounded-3xl border border-[#E5E8EB] bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-xl bg-[#3182F6] px-2.5 py-1 text-xs font-extrabold text-white">
                      {currentPattern.number}
                    </span>
                    <h2 className="text-xl font-extrabold tracking-tight text-[#191F28]">
                      {currentPattern.titleKo}
                    </h2>
                    <span className="text-sm font-bold text-[#3182F6]">
                      {currentPattern.titleEn}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setViewMode('overview')}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#F2F4F6] px-3 py-1.5 text-xs font-bold text-[#4E5968] transition hover:bg-[#E8F3FF] hover:text-[#3182F6]"
                  >
                    <LayoutGrid className="h-3.5 w-3.5" />
                    12가지 전체 보기
                  </button>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#4E5968]">
                  {currentPattern.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#E8F3FF] px-2.5 py-1 text-[11px] font-bold text-[#1B64DA]">
                    {currentPattern.tagline}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-semibold text-[#4E5968]">
                    <ShieldAlert className="h-3.5 w-3.5 text-[#8B95A1]" />
                    {currentPattern.blocking}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-semibold text-[#4E5968]">
                    <Clock className="h-3.5 w-3.5 text-[#8B95A1]" />
                    {currentPattern.duration}
                  </span>
                </div>
              </header>

              {/* Live Smartphone Mockup Preview */}
              <div className="flex flex-col items-center justify-center py-2">
                <PhoneMockupFrame title={`${currentPattern.titleKo} (${currentPattern.titleEn})`}>
                  {renderDemo(currentPattern.id)}
                </PhoneMockupFrame>
              </div>

              {/* UX Decision & Accessibility Guide */}
              <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-3xl border border-[#E5E8EB] bg-white p-5 shadow-sm">
                  <h3 className="flex items-center gap-1.5 text-xs font-extrabold text-[#191F28]">
                    <CheckCircle2 className="h-4 w-4 text-[#3182F6]" />
                    언제 사용하나요?
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {currentPattern.whenToUse.map((tip) => (
                      <li
                        key={tip}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#4E5968]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3182F6]" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-3xl border border-[#E5E8EB] bg-white p-5 shadow-sm">
                  <h3 className="flex items-center gap-1.5 text-xs font-extrabold text-[#191F28]">
                    <XCircle className="h-4 w-4 text-[#F04452]" />
                    주의할 점 · 대안 패턴
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {currentPattern.whenNotToUse.map((tip) => (
                      <li
                        key={tip}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#4E5968]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F04452]" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              <div className="rounded-2xl border border-[#D5E8FF] bg-[#F5F9FF] px-5 py-4 text-xs leading-relaxed text-[#1B64DA]">
                <span className="mr-1.5 inline-flex items-center gap-1 font-extrabold">
                  <Accessibility className="h-4 w-4" />
                  접근성 (A11y) 포인트:
                </span>
                {currentPattern.a11yTip}
              </div>
            </div>
          </main>

          {/* Right Code Panel */}
          <CodeViewer pattern={currentPattern} />
        </div>
      )}
    </div>
  );
}

export default App;
