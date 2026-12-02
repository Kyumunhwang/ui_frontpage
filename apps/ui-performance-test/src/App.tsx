import { useState } from 'react';
import {
  Activity,
  CheckCircle2,
  LayoutGrid,
  Target,
  XCircle,
} from 'lucide-react';
import {
  PERF_TEST_PATTERNS,
  type PerfCategory,
  type PerfPatternId,
} from './data/perfTest12Patterns';
import { Sidebar } from './components/layout/Sidebar';
import { MonitorStage } from './components/preview/MonitorStage';
import { AllPatternsGrid } from './components/preview/AllPatternsGrid';
import { CodeViewer } from './components/code/CodeViewer';
import { ResponseTimeDemo } from './components/preview/demos/ResponseTimeDemo';
import { TpsDemo } from './components/preview/demos/TpsDemo';
import { ConcurrentUsersDemo } from './components/preview/demos/ConcurrentUsersDemo';
import { ThroughputDemo } from './components/preview/demos/ThroughputDemo';
import { LoadTestDemo } from './components/preview/demos/LoadTestDemo';
import { StressTestDemo } from './components/preview/demos/StressTestDemo';
import { SpikeTestDemo } from './components/preview/demos/SpikeTestDemo';
import { SoakTestDemo } from './components/preview/demos/SoakTestDemo';
import { BottleneckDemo } from './components/preview/demos/BottleneckDemo';
import { BreakingPointDemo } from './components/preview/demos/BreakingPointDemo';
import { ErrorRateDemo } from './components/preview/demos/ErrorRateDemo';
import { ResourceUtilizationDemo } from './components/preview/demos/ResourceUtilizationDemo';

function renderDemo(id: PerfPatternId) {
  switch (id) {
    case 'response-time':
      return <ResponseTimeDemo />;
    case 'tps':
      return <TpsDemo />;
    case 'concurrent-users':
      return <ConcurrentUsersDemo />;
    case 'throughput':
      return <ThroughputDemo />;
    case 'load-test':
      return <LoadTestDemo />;
    case 'stress-test':
      return <StressTestDemo />;
    case 'spike-test':
      return <SpikeTestDemo />;
    case 'soak-test':
      return <SoakTestDemo />;
    case 'bottleneck':
      return <BottleneckDemo />;
    case 'breaking-point':
      return <BreakingPointDemo />;
    case 'error-rate':
      return <ErrorRateDemo />;
    case 'resource-utilization':
      return <ResourceUtilizationDemo />;
  }
}

export function App() {
  const [selectedId, setSelectedId] = useState<PerfPatternId>('response-time');
  const [viewMode, setViewMode] = useState<'detail' | 'overview'>('detail');
  const [selectedCategory, setSelectedCategory] = useState<PerfCategory | '전체'>('전체');

  const currentPattern =
    PERF_TEST_PATTERNS.find((item) => item.id === selectedId) ??
    PERF_TEST_PATTERNS[0];

  const handleSelectPattern = (id: PerfPatternId) => {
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
          {/* Center Stage: Pattern Header, APM Monitor Stage & QA Guide */}
          <main className="flex-1 overflow-y-auto px-5 py-6 sm:px-8">
            <div className="mx-auto max-w-2xl space-y-6">
              {/* Top Pattern Title & Meta Badges */}
              <header className="rounded-3xl border border-[#E5E8EB] bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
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
                    {currentPattern.oneLiner}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-semibold text-[#4E5968]">
                    <Target className="h-3.5 w-3.5 text-[#8B95A1]" />
                    SLO: {currentPattern.sloTarget}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-semibold text-[#4E5968]">
                    {currentPattern.surfaceBadge}
                  </span>
                </div>
              </header>

              {/* Live APM Monitor & Interactive Simulator */}
              <MonitorStage pattern={currentPattern}>
                {renderDemo(currentPattern.id)}
              </MonitorStage>

              {/* Performance QA Checkpoints & Pitfalls */}
              <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-3xl border border-[#E5E8EB] bg-white p-5 shadow-sm">
                  <h3 className="flex items-center gap-1.5 text-xs font-extrabold text-[#191F28]">
                    <CheckCircle2 className="h-4 w-4 text-[#3182F6]" />
                    성능 QA 체크포인트
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {currentPattern.qaCheckpoints.map((tip) => (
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
                    주의할 점 · 해석 오류
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {currentPattern.pitfalls.map((tip) => (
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
                  <Activity className="h-4 w-4" />
                  APM 모니터링 실전 팁:
                </span>
                {currentPattern.apmTip}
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
