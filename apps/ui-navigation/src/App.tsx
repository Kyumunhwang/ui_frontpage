import { Accessibility, CheckCircle2, ClipboardCheck, Keyboard } from 'lucide-react';
import { useState } from 'react';
import { CodeViewer } from './components/code/CodeViewer';
import { Sidebar } from './components/layout/Sidebar';
import { AllNavigationGrid } from './components/preview/AllNavigationGrid';
import { DeviceFrame } from './components/preview/DeviceFrame';
import { NAVIGATION_12_PATTERNS, NavigationPatternId } from './data/navigation12Patterns';

export function App() {
  const [selectedId, setSelectedId] = useState<NavigationPatternId>('app-bar');
  const [viewMode, setViewMode] = useState<'detail' | 'grid'>('detail');

  const activePattern =
    NAVIGATION_12_PATTERNS.find((item) => item.id === selectedId) ?? NAVIGATION_12_PATTERNS[0];

  return (
    <div className="flex min-h-screen flex-col bg-[#F2F4F6] text-[#191F28] lg:h-screen lg:flex-row lg:overflow-hidden">
      <Sidebar
        patterns={NAVIGATION_12_PATTERNS}
        selectedId={selectedId}
        viewMode={viewMode}
        onSelect={setSelectedId}
        onToggleViewMode={setViewMode}
      />

      {viewMode === 'grid' ? (
        <main className="flex-1 overflow-y-auto p-5 sm:p-8">
          <AllNavigationGrid
            patterns={NAVIGATION_12_PATTERNS}
            onInspectDetail={(id) => {
              setSelectedId(id);
              setViewMode('detail');
            }}
          />
        </main>
      ) : (
        <>
          <main className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-7">
            <div className="mx-auto max-w-2xl space-y-6">
              {/* Top Title Banner */}
              <header className="rounded-2xl border border-[#E5E8EB] bg-white px-6 py-5 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[12px] font-bold tracking-wide text-[#3182F6]">
                    디자인 QA 내비게이션 용어 12가지 · {activePattern.number}
                  </span>
                  <span className="rounded-full bg-[#F2F4F6] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#4E5968]">
                    {activePattern.categoryBadge}
                  </span>
                </div>
                <h2 className="mt-2 text-[22px] font-bold tracking-tight text-[#191F28]">
                  {activePattern.titleKo}{' '}
                  <span className="text-[16px] font-semibold text-[#8B95A1]">
                    ({activePattern.titleEn})
                  </span>
                </h2>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#4E5968]">
                  {activePattern.summary}
                </p>
              </header>

              {/* Live Interactive Preview Container */}
              <DeviceFrame pattern={activePattern} />

              {/* QA Checklist & Accessibility Guide */}
              <div className="grid grid-cols-1 gap-4">
                <section className="rounded-2xl border border-[#E5E8EB] bg-white p-5">
                  <div className="mb-3 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#3182F6]" />
                    <h3 className="text-[14.5px] font-bold text-[#191F28]">언제 사용하나요?</h3>
                  </div>
                  <ul className="space-y-2 text-[13.5px] leading-relaxed text-[#4E5968]">
                    {activePattern.whenToUse.map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3182F6]" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="rounded-2xl border border-[#E5E8EB] bg-white p-5">
                  <div className="mb-3 flex items-center gap-2">
                    <ClipboardCheck className="h-4 w-4 text-[#3182F6]" />
                    <h3 className="text-[14.5px] font-bold text-[#191F28]">디자인 QA 체크리스트</h3>
                  </div>
                  <ul className="space-y-2 text-[13.5px] leading-relaxed text-[#4E5968]">
                    {activePattern.qaChecklist.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#059669]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="rounded-2xl border border-[#E5E8EB] bg-white p-5">
                  <div className="mb-3 flex items-center gap-2">
                    <Accessibility className="h-4 w-4 text-[#3182F6]" />
                    <h3 className="text-[14.5px] font-bold text-[#191F28]">
                      접근성(ARIA) · 키보드 규격
                    </h3>
                  </div>
                  <div className="space-y-2.5 text-[13px]">
                    <div className="rounded-xl bg-[#F9FAFB] px-3.5 py-2.5">
                      <span className="font-semibold text-[#191F28]">권장 Role: </span>
                      <code className="rounded bg-[#EEF5FF] px-1.5 py-0.5 font-mono text-[12px] text-[#1B64DA]">
                        {activePattern.ariaGuide.role}
                      </code>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activePattern.ariaGuide.attributes.map((attr) => (
                        <span
                          key={attr}
                          className="rounded-lg border border-[#E5E8EB] bg-white px-2.5 py-1 font-mono text-[11.5px] text-[#4E5968]"
                        >
                          {attr}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-start gap-2 pt-1 text-[13px] text-[#4E5968]">
                      <Keyboard className="mt-0.5 h-4 w-4 shrink-0 text-[#8B95A1]" />
                      <span>{activePattern.ariaGuide.keyboard}</span>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </main>

          <CodeViewer pattern={activePattern} />
        </>
      )}
    </div>
  );
}

export default App;
