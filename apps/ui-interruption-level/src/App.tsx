import { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import {
  INTERRUPTION_LEVEL_META,
  InterruptionLevel,
  PATTERN_MAP,
  PatternId,
} from './data/feedbackGuidePatterns';
import { Sidebar } from './components/layout/Sidebar';
import { DeviceFrame } from './components/preview/DeviceFrame';
import { OverviewGrid } from './components/preview/OverviewGrid';
import { CodeViewer } from './components/code/CodeViewer';
import { ToastDemo } from './components/preview/demos/ToastDemo';
import { SnackbarDemo } from './components/preview/demos/SnackbarDemo';
import { BannerDemo } from './components/preview/demos/BannerDemo';
import { ModalDialogDemo } from './components/preview/demos/ModalDialogDemo';
import { BottomSheetDemo } from './components/preview/demos/BottomSheetDemo';
import { InlineErrorDemo } from './components/preview/demos/InlineErrorDemo';
import { TooltipDemo } from './components/preview/demos/TooltipDemo';
import { CoachMarkDemo } from './components/preview/demos/CoachMarkDemo';
import { BadgeDemo } from './components/preview/demos/BadgeDemo';

function renderPatternDemo(id: PatternId, resetKey: number) {
  switch (id) {
    case 'toast':
      return <ToastDemo key={`toast-${resetKey}`} />;
    case 'snackbar':
      return <SnackbarDemo key={`snackbar-${resetKey}`} />;
    case 'banner':
      return <BannerDemo key={`banner-${resetKey}`} />;
    case 'modal':
      return <ModalDialogDemo key={`modal-${resetKey}`} />;
    case 'bottom-sheet':
      return <BottomSheetDemo key={`sheet-${resetKey}`} />;
    case 'inline-error':
      return <InlineErrorDemo key={`error-${resetKey}`} />;
    case 'tooltip':
      return <TooltipDemo key={`tooltip-${resetKey}`} />;
    case 'coach-mark':
      return <CoachMarkDemo key={`coach-${resetKey}`} />;
    case 'badge':
      return <BadgeDemo key={`badge-${resetKey}`} />;
  }
}

export default function App() {
  const [selectedPatternId, setSelectedPatternId] = useState<PatternId>('toast');
  const [viewMode, setViewMode] = useState<'workbench' | 'overview'>('workbench');
  const [levelFilter, setLevelFilter] = useState<InterruptionLevel | 'all'>('all');
  const [viewportMode, setViewportMode] = useState<'mobile' | 'desktop'>('mobile');
  const [demoResetKey, setDemoResetKey] = useState(0);

  const activePattern = PATTERN_MAP[selectedPatternId];
  const levelMeta = INTERRUPTION_LEVEL_META[activePattern.interruptionLevel];

  const handleSelectPattern = (id: PatternId) => {
    setSelectedPatternId(id);
    setDemoResetKey((prev) => prev + 1);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F2F4F6] text-[#191F28] lg:h-screen lg:flex-row lg:overflow-hidden">
      {/* Column 1: Fixed Left Sidebar */}
      <Sidebar
        selectedPatternId={selectedPatternId}
        viewMode={viewMode}
        levelFilter={levelFilter}
        onSelectPattern={handleSelectPattern}
        onChangeViewMode={setViewMode}
        onChangeLevelFilter={setLevelFilter}
      />

      {viewMode === 'overview' ? (
        <OverviewGrid
          levelFilter={levelFilter}
          onSelectPattern={(id) => {
            handleSelectPattern(id);
            setViewMode('workbench');
          }}
        />
      ) : (
        <>
          {/* Column 2: Interactive Live Preview & UX Architecture Guide */}
          <main className="custom-scrollbar flex-1 overflow-y-auto px-5 py-6 lg:px-8">
            <div className="mx-auto max-w-2xl space-y-6">
              {/* Pattern Header Card */}
              <section className="rounded-[24px] border border-[#E5E8EB] bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-lg bg-[#E8F3FF] px-2.5 py-1 text-xs font-extrabold text-[#3182F6] tabular-nums">
                      {activePattern.number}
                    </span>
                    <span className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-xs font-semibold text-[#4E5968]">
                      {activePattern.categoryTag}
                    </span>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${levelMeta.badgeBg} ${levelMeta.badgeText}`}
                  >
                    방해 강도 {activePattern.interruptionLevel}단계 ·{' '}
                    {activePattern.interruptionLabel}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
                  <h2 className="text-2xl font-extrabold tracking-tight text-[#191F28]">
                    {activePattern.titleKo}
                  </h2>
                  <span className="text-sm font-semibold text-[#8B95A1]">
                    {activePattern.titleEn}
                  </span>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-[#4E5968]">
                  {activePattern.interruptionDescription}
                </p>

                {/* 5-step Interruption Intensity Bar */}
                <div className="mt-4 rounded-2xl bg-[#F9FAFB] p-3.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 font-semibold text-[#333D4B]">
                      <SlidersHorizontal className="h-3.5 w-3.5 text-[#3182F6]" />
                      <span>사용자 흐름 방해 강도</span>
                    </span>
                    <span className="font-bold text-[#191F28]">
                      {activePattern.interruptionLevel} / 5
                    </span>
                  </div>
                  <div className="mt-2 grid grid-cols-5 gap-1.5">
                    {[1, 2, 3, 4, 5].map((step) => (
                      <div
                        key={step}
                        className={`h-2 rounded-full transition ${
                          step <= activePattern.interruptionLevel
                            ? levelMeta.barColor
                            : 'bg-[#E5E8EB]'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-2 text-[11px] text-[#6B7684]">
                    {levelMeta.summary}
                  </p>
                </div>
              </section>

              {/* Live Interactive Device Preview */}
              <section className="rounded-[24px] border border-[#E5E8EB] bg-white p-6 shadow-sm">
                <DeviceFrame
                  title="인터랙티브 라이브 데모"
                  subtitle="직접 클릭·입력하며 동작을 테스트해 보세요"
                  viewportMode={viewportMode}
                  onChangeViewportMode={setViewportMode}
                  onReset={() => setDemoResetKey((prev) => prev + 1)}
                >
                  {renderPatternDemo(activePattern.id, demoResetKey)}
                </DeviceFrame>
              </section>

              {/* UX Decision Guidelines */}
              <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-[22px] border border-[#E5E8EB] bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#191F28]">
                    <CheckCircle2 className="h-4 w-4 text-[#00B386]" />
                    <span>언제 사용하나요? (Do)</span>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {activePattern.whenToUse.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#4E5968]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00B386]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[22px] border border-[#E5E8EB] bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#191F28]">
                    <XCircle className="h-4 w-4 text-[#F04452]" />
                    <span>이럴 땐 피하세요 (Don&apos;t)</span>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {activePattern.avoidWhen.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#4E5968]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F04452]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Spec Table & Accessibility */}
              <section className="rounded-[22px] border border-[#E5E8EB] bg-white p-5 shadow-sm">
                <h3 className="text-sm font-bold text-[#191F28]">
                  설계 스펙 &amp; 접근성 체크포인트
                </h3>

                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {activePattern.uxGuidelines.map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-xl bg-[#F9FAFB] p-3"
                    >
                      <div className="text-[11px] font-semibold text-[#8B95A1]">
                        {spec.label}
                      </div>
                      <div className="mt-1 text-xs font-bold leading-snug text-[#191F28]">
                        {spec.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-3 flex items-start gap-2.5 rounded-xl bg-[#E8F3FF]/60 p-3.5 text-xs leading-relaxed text-[#333D4B]">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#3182F6]" />
                  <div>
                    <strong className="font-bold text-[#191F28]">
                      웹 접근성(A11y):{' '}
                    </strong>
                    {activePattern.accessibilityNote}
                  </div>
                </div>
              </section>
            </div>
          </main>

          {/* Column 3: Right Code Viewer Panel */}
          <CodeViewer
            pattern={activePattern}
            onSelectPattern={handleSelectPattern}
          />
        </>
      )}
    </div>
  );
}
