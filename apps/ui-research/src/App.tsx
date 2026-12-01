import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  RESEARCH_PATTERNS,
  ResearchPatternId,
} from './data/researchPatterns';
import { Sidebar } from './components/layout/Sidebar';
import { OverviewGrid } from './components/preview/OverviewGrid';
import { DeviceFrame } from './components/preview/DeviceFrame';
import { CodeViewer } from './components/code/CodeViewer';
import { UserInterviewDemo } from './components/preview/demos/UserInterviewDemo';
import { UsabilityTestDemo } from './components/preview/demos/UsabilityTestDemo';
import { AbTestDemo } from './components/preview/demos/AbTestDemo';
import { CardSortingDemo } from './components/preview/demos/CardSortingDemo';
import { TreeTestDemo } from './components/preview/demos/TreeTestDemo';
import { SurveyDemo } from './components/preview/demos/SurveyDemo';
import { DiaryStudyDemo } from './components/preview/demos/DiaryStudyDemo';
import { HeatmapDemo } from './components/preview/demos/HeatmapDemo';
import { FunnelAnalysisDemo } from './components/preview/demos/FunnelAnalysisDemo';

const DEMO_COMPONENTS: Record<ResearchPatternId, React.FC> = {
  'user-interview': UserInterviewDemo,
  'usability-test': UsabilityTestDemo,
  'ab-test': AbTestDemo,
  'card-sorting': CardSortingDemo,
  'tree-test': TreeTestDemo,
  survey: SurveyDemo,
  'diary-study': DiaryStudyDemo,
  heatmap: HeatmapDemo,
  'funnel-analysis': FunnelAnalysisDemo,
};

export function App() {
  const [activeView, setActiveView] = useState<'overview' | ResearchPatternId>(
    'overview'
  );
  const [lastSelectedId, setLastSelectedId] =
    useState<ResearchPatternId>('ab-test');
  const [demoResetKey, setDemoResetKey] = useState(0);

  const handleSelectView = (view: 'overview' | ResearchPatternId) => {
    setActiveView(view);
    if (view !== 'overview') {
      setLastSelectedId(view);
      setDemoResetKey((k) => k + 1);
    }
  };

  const activePattern =
    RESEARCH_PATTERNS.find((p) => p.id === activeView) ?? RESEARCH_PATTERNS[0];
  const ActiveDemo =
    activeView === 'overview' ? null : DEMO_COMPONENTS[activeView];

  return (
    <div className="min-h-screen bg-[#F2F4F6] text-[#191F28] flex flex-col lg:flex-row">
      {/* Column 1: Left Fixed Navigation Sidebar */}
      <Sidebar
        patterns={RESEARCH_PATTERNS}
        activeView={activeView}
        onSelectView={handleSelectView}
      />

      {/* Column 2 & 3: Either 3x3 Overview Grid OR Live Preview + Code Viewer */}
      {activeView === 'overview' ? (
        <OverviewGrid
          patterns={RESEARCH_PATTERNS}
          lastSelectedId={lastSelectedId}
          onSelectPattern={(id) => handleSelectView(id)}
        />
      ) : (
        <div className="flex-1 min-w-0 flex flex-col xl:flex-row">
          {/* Column 2: Interactive Live Preview */}
          <main className="flex-1 min-w-0 flex flex-col xl:h-screen">
            <div className="bg-white border-b border-[#F2F4F6] px-5 py-2 flex items-center justify-between">
              <button
                type="button"
                onClick={() => handleSelectView('overview')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4E5968] hover:text-[#3182F6] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                전체 한눈에 보기 (3×3 그리드)
              </button>
              <span className="text-[11px] font-medium text-[#8B95A1]">
                인터랙티브 라이브 프리뷰
              </span>
            </div>

            <div className="flex-1 min-h-0">
              <DeviceFrame
                pattern={activePattern}
                onReset={() => setDemoResetKey((k) => k + 1)}
              >
                {ActiveDemo && <ActiveDemo key={`${activeView}-${demoResetKey}`} />}
              </DeviceFrame>
            </div>
          </main>

          {/* Column 3: Copyable Code Viewer */}
          <CodeViewer pattern={activePattern} />
        </div>
      )}
    </div>
  );
}

export default App;
