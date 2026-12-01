import { useState } from 'react';
import { ONBOARDING_PATTERNS, type PatternId } from './data/onboardingPatterns';
import { Sidebar } from './components/layout/Sidebar';
import { DeviceFrame } from './components/preview/DeviceFrame';
import { OverviewGrid } from './components/preview/OverviewGrid';
import { CodeViewer } from './components/code/CodeViewer';

export default function App() {
  const [activeId, setActiveId] = useState<PatternId>('permission');
  const [viewMode, setViewMode] = useState<'detail' | 'overview'>('detail');

  const activeIndex = ONBOARDING_PATTERNS.findIndex((p) => p.id === activeId);
  const activePattern = ONBOARDING_PATTERNS[activeIndex] ?? ONBOARDING_PATTERNS[0];

  const handleSelectPattern = (id: PatternId) => {
    setActiveId(id);
    setViewMode('detail');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F2F4F6] text-[#191F28] lg:h-screen lg:flex-row lg:overflow-hidden">
      {/* Left Fixed Navigation */}
      <Sidebar
        patterns={ONBOARDING_PATTERNS}
        activeId={activeId}
        viewMode={viewMode}
        onSelectPattern={handleSelectPattern}
        onSelectOverview={() => setViewMode('overview')}
      />

      {/* Main Content: 3-column workspace or 3x3 Overview Grid */}
      {viewMode === 'overview' ? (
        <main className="flex-1 overflow-y-auto p-5 sm:p-8">
          <OverviewGrid
            patterns={ONBOARDING_PATTERNS}
            activeId={activeId}
            onSelectPattern={handleSelectPattern}
          />
        </main>
      ) : (
        <main className="grid flex-1 grid-cols-1 gap-5 overflow-y-auto p-4 sm:p-6 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] xl:overflow-hidden">
          {/* Center: Interactive Live Preview */}
          <section className="min-h-[620px] xl:min-h-0 xl:overflow-y-auto">
            <DeviceFrame
              pattern={activePattern}
              hasPrev={activeIndex > 0}
              hasNext={activeIndex < ONBOARDING_PATTERNS.length - 1}
              onPrev={() =>
                activeIndex > 0 && handleSelectPattern(ONBOARDING_PATTERNS[activeIndex - 1].id)
              }
              onNext={() =>
                activeIndex < ONBOARDING_PATTERNS.length - 1 &&
                handleSelectPattern(ONBOARDING_PATTERNS[activeIndex + 1].id)
              }
              onJumpTo={handleSelectPattern}
            />
          </section>

          {/* Right: Copyable Code & UX Guide */}
          <section className="min-h-[540px] xl:min-h-0 xl:overflow-hidden">
            <CodeViewer pattern={activePattern} />
          </section>
        </main>
      )}
    </div>
  );
}
