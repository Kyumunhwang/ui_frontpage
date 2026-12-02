import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CodeViewer } from './components/code/CodeViewer';
import { Sidebar } from './components/layout/Sidebar';
import { GridOverview } from './components/preview/GridOverview';
import { QaSimulatorFrame } from './components/preview/QaSimulatorFrame';
import { LOADING_PATTERNS, type LoadingPatternId } from './data/loadingStates12Patterns';

export function App() {
  const [selectedId, setSelectedId] = useState<LoadingPatternId>('spinner');
  const [viewMode, setViewMode] = useState<'simulator' | 'grid'>('simulator');

  const currentIndex = useMemo(
    () => LOADING_PATTERNS.findIndex((p) => p.id === selectedId),
    [selectedId]
  );

  const selectedPattern = LOADING_PATTERNS[currentIndex] ?? LOADING_PATTERNS[0];

  const movePattern = (offset: -1 | 1) => {
    const nextIdx = (currentIndex + offset + LOADING_PATTERNS.length) % LOADING_PATTERNS.length;
    setSelectedId(LOADING_PATTERNS[nextIdx].id);
  };

  return (
    <div className="min-h-screen bg-[#F2F4F6] text-[#191F28] lg:flex lg:h-screen lg:overflow-hidden">
      {/* Left Navigation Sidebar */}
      <Sidebar
        patterns={LOADING_PATTERNS}
        selectedId={selectedId}
        viewMode={viewMode}
        onSelectPattern={(id) => setSelectedId(id)}
        onToggleViewMode={(mode) => setViewMode(mode)}
      />

      {viewMode === 'grid' ? (
        <main className="flex-1 overflow-y-auto bg-[#F2F4F6]">
          <GridOverview
            patterns={LOADING_PATTERNS}
            onSelectPattern={(id) => {
              setSelectedId(id);
              setViewMode('simulator');
            }}
          />
        </main>
      ) : (
        <>
          {/* Center Live QA Simulator */}
          <main className="flex-1 overflow-y-auto bg-[#F2F4F6] p-4 sm:p-6">
            <div className="mx-auto max-w-4xl space-y-4">
              {/* Top Pattern Title Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E5E8EB] bg-white px-5 py-4 shadow-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-[#E8F3FF] px-2 py-0.5 text-xs font-extrabold text-[#3182F6]">
                      {selectedPattern.number}
                    </span>
                    <span className="text-xs font-semibold text-[#8B95A1]">
                      {selectedPattern.category} · {selectedPattern.subtitle}
                    </span>
                  </div>
                  <h2 className="mt-1 text-xl font-extrabold tracking-tight text-[#191F28]">
                    {selectedPattern.title}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => movePattern(-1)}
                    className="inline-flex items-center gap-1 rounded-xl border border-[#E5E8EB] bg-white px-3 py-1.5 text-xs font-bold text-[#4E5968] hover:bg-[#F2F4F6]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    이전
                  </button>
                  <button
                    type="button"
                    onClick={() => movePattern(1)}
                    className="inline-flex items-center gap-1 rounded-xl border border-[#E5E8EB] bg-white px-3 py-1.5 text-xs font-bold text-[#4E5968] hover:bg-[#F2F4F6]"
                  >
                    다음
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <QaSimulatorFrame pattern={selectedPattern} />
            </div>
          </main>

          {/* Right Copyable Code Viewer */}
          <CodeViewer pattern={selectedPattern} />
        </>
      )}
    </div>
  );
}

export default App;
