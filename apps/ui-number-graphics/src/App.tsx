import { useState } from 'react';
import { AlertCircle, CheckCircle2, Lightbulb } from 'lucide-react';
import {
  NUMBER_GRAPHICS_PATTERNS,
  PatternId,
  PurposeTag,
} from './data/numberGraphicsPatterns';
import { Sidebar } from './components/layout/Sidebar';
import { DeviceFrame } from './components/preview/DeviceFrame';
import { OverviewGrid } from './components/preview/OverviewGrid';
import { CodeViewer } from './components/code/CodeViewer';
import { BarChartDemo } from './components/preview/demos/BarChartDemo';
import { LineChartDemo } from './components/preview/demos/LineChartDemo';
import { DonutChartDemo } from './components/preview/demos/DonutChartDemo';
import { SparklineDemo } from './components/preview/demos/SparklineDemo';
import { GaugeDemo } from './components/preview/demos/GaugeDemo';
import { ProgressRingDemo } from './components/preview/demos/ProgressRingDemo';
import { HeatmapDemo } from './components/preview/demos/HeatmapDemo';
import { KpiCardDemo } from './components/preview/demos/KpiCardDemo';
import { StackedBarDemo } from './components/preview/demos/StackedBarDemo';

function renderPatternDemo(id: PatternId, resetKey: number) {
  switch (id) {
    case 'bar-chart':
      return <BarChartDemo key={resetKey} />;
    case 'line-chart':
      return <LineChartDemo key={resetKey} />;
    case 'donut-chart':
      return <DonutChartDemo key={resetKey} />;
    case 'sparkline':
      return <SparklineDemo key={resetKey} />;
    case 'gauge':
      return <GaugeDemo key={resetKey} />;
    case 'progress-ring':
      return <ProgressRingDemo key={resetKey} />;
    case 'heatmap':
      return <HeatmapDemo key={resetKey} />;
    case 'kpi-card':
      return <KpiCardDemo key={resetKey} />;
    case 'stacked-bar':
      return <StackedBarDemo key={resetKey} />;
  }
}

export default function App() {
  const [selectedId, setSelectedId] = useState<PatternId>('bar-chart');
  const [viewMode, setViewMode] = useState<'detail' | 'overview'>('detail');
  const [activeFilter, setActiveFilter] = useState<'전체' | PurposeTag>('전체');
  const [resetCount, setResetCount] = useState(0);

  const selectedPattern =
    NUMBER_GRAPHICS_PATTERNS.find((p) => p.id === selectedId) ??
    NUMBER_GRAPHICS_PATTERNS[0];

  const handleSelectPattern = (id: PatternId) => {
    setSelectedId(id);
    setViewMode('detail');
  };

  return (
    <div className="min-h-screen bg-[#F2F4F6] text-[#191F28] flex flex-col lg:flex-row">
      {/* Left Navigation Sidebar */}
      <Sidebar
        selectedId={selectedId}
        viewMode={viewMode}
        activeFilter={activeFilter}
        onSelectPattern={handleSelectPattern}
        onChangeViewMode={setViewMode}
        onChangeFilter={setActiveFilter}
      />

      {/* Center Live Preview & UX Guide */}
      <main className="flex-1 min-w-0 overflow-y-auto">
        {viewMode === 'overview' ? (
          <OverviewGrid
            activeFilter={activeFilter}
            onSelectPattern={handleSelectPattern}
          />
        ) : (
          <div className="max-w-3xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
            {/* Pattern Summary Header */}
            <header className="rounded-3xl bg-white p-5 sm:p-6 border border-[#E5E8EB]/80 shadow-xs">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#E8F3FF] text-[#3182F6] text-xs font-extrabold tabular-nums">
                  {selectedPattern.index}
                </span>
                {selectedPattern.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-full bg-[#F2F4F6] text-[#4E5968] text-xs font-bold"
                  >
                    #{tag}
                  </span>
                ))}
                <span className="text-xs font-medium text-[#8B95A1] ml-auto">
                  {selectedPattern.questionPrompt}
                </span>
              </div>

              <div className="flex items-baseline gap-2.5">
                <h2 className="text-2xl font-extrabold text-[#191F28] tracking-tight">
                  {selectedPattern.titleKo}
                </h2>
                <span className="text-sm font-semibold text-[#8B95A1]">
                  {selectedPattern.titleEn}
                </span>
              </div>
              <p className="text-sm text-[#4E5968] mt-1.5 leading-relaxed">
                {selectedPattern.oneLiner}
              </p>
            </header>

            {/* Interactive Device Preview */}
            <DeviceFrame
              index={selectedPattern.index}
              titleKo={selectedPattern.titleKo}
              titleEn={selectedPattern.titleEn}
              onReset={() => setResetCount((c) => c + 1)}
            >
              {renderPatternDemo(selectedPattern.id, resetCount)}
            </DeviceFrame>

            {/* UX Decision Guide */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white p-5 border border-[#E5E8EB]/80 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#3182F6] mb-3">
                  <CheckCircle2 className="w-4 h-4" />
                  이럴 때 쓰면 좋아요
                </div>
                <ul className="space-y-2">
                  {selectedPattern.whenToUse.map((tip) => (
                    <li
                      key={tip}
                      className="text-xs text-[#333D4B] leading-relaxed flex items-start gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#3182F6] mt-1.5 shrink-0" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-white p-5 border border-[#E5E8EB]/80 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#F04452] mb-3">
                  <AlertCircle className="w-4 h-4" />
                  이럴 땐 피하세요
                </div>
                <ul className="space-y-2">
                  {selectedPattern.avoidWhen.map((tip) => (
                    <li
                      key={tip}
                      className="text-xs text-[#333D4B] leading-relaxed flex items-start gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F04452] mt-1.5 shrink-0" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Toss-style micro-UX design tips */}
            <section className="rounded-2xl bg-white p-5 border border-[#E5E8EB]/80 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#191F28] mb-3">
                <Lightbulb className="w-4 h-4 text-[#3182F6]" />
                실무 UI/UX 디테일 팁
              </div>
              <div className="space-y-2">
                {selectedPattern.uxTips.map((tip) => (
                  <p key={tip} className="text-xs text-[#4E5968] leading-relaxed">
                    • {tip}
                  </p>
                ))}
              </div>
            </section>
          </div>
        )}
      </main>

      {/* Right Code Viewer Panel (visible in detail mode) */}
      {viewMode === 'detail' && <CodeViewer pattern={selectedPattern} />}
    </div>
  );
}
