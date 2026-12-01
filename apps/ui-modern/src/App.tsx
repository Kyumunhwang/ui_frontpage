import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  Menu,
  SlidersHorizontal,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { MODERN_PATTERNS, PatternId } from './data/modernPatterns';
import { Sidebar } from './components/layout/Sidebar';
import { ShowcaseFrame } from './components/preview/ShowcaseFrame';
import { CodeViewer } from './components/code/CodeViewer';
import { DEMO_MAP } from './components/preview/demos';

type ModeMap = Record<PatternId, 'before' | 'after'>;

const INITIAL_OVERVIEW_MODES: ModeMap = {
  '01': 'after',
  '02': 'after',
  '03': 'before',
  '04': 'after',
  '05': 'before',
  '06': 'before',
  '07': 'before',
  '08': 'before',
  '09': 'before',
};

export function App() {
  const [viewMode, setViewMode] = useState<'overview' | 'detail'>('overview');
  const [selectedId, setSelectedId] = useState<PatternId>('04');
  const [detailMode, setDetailMode] = useState<'before' | 'after'>('after');
  const [compareSplit, setCompareSplit] = useState(false);
  const [overviewModes, setOverviewModes] = useState<ModeMap>(INITIAL_OVERVIEW_MODES);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const selectedIndex = useMemo(
    () => MODERN_PATTERNS.findIndex((p) => p.id === selectedId),
    [selectedId]
  );
  const activePattern = MODERN_PATTERNS[selectedIndex] ?? MODERN_PATTERNS[0];

  const handleSelectPattern = (id: PatternId) => {
    setSelectedId(id);
    setViewMode('detail');
    setDetailMode('after');
  };

  const handleToggleCardMode = (
    e: React.MouseEvent,
    id: PatternId
  ) => {
    e.stopPropagation();
    setOverviewModes((prev) => ({
      ...prev,
      [id]: prev[id] === 'after' ? 'before' : 'after',
    }));
  };

  const handleSetAllOverview = (target: 'before' | 'after') => {
    setOverviewModes({
      '01': target,
      '02': target,
      '03': target,
      '04': target,
      '05': target,
      '06': target,
      '07': target,
      '08': target,
      '09': target,
    });
  };

  const handlePrevPattern = () => {
    const prevIdx =
      (selectedIndex - 1 + MODERN_PATTERNS.length) % MODERN_PATTERNS.length;
    setSelectedId(MODERN_PATTERNS[prevIdx].id);
  };

  const handleNextPattern = () => {
    const nextIdx = (selectedIndex + 1) % MODERN_PATTERNS.length;
    setSelectedId(MODERN_PATTERNS[nextIdx].id);
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#F2F4F6] text-[#191F28]">
      {/* 1. Left Navigation Sidebar */}
      <Sidebar
        viewMode={viewMode}
        selectedId={selectedId}
        onSelectOverview={() => setViewMode('overview')}
        onSelectPattern={handleSelectPattern}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Right Workspace */}
      <div className="flex flex-1 flex-col min-w-0 h-full overflow-hidden">
        {/* Top Bar (Mobile menu + Global Context Header) */}
        <header className="flex items-center justify-between gap-3 border-b border-[#E5E8EB] bg-white/85 backdrop-blur-md px-4 sm:px-6 py-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="네비게이션 열기"
              className="rounded-xl bg-[#F2F4F6] p-2 text-[#191F28] hover:bg-[#E5E8EB] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="truncate text-[16px] sm:text-[18px] font-bold tracking-[-0.02em] text-[#191F28]">
                  {viewMode === 'overview'
                    ? '세련된 모던 UI를 만드는 9가지 원칙'
                    : `${activePattern.id} ${activePattern.titleKo}`}
                </h1>
                {viewMode === 'detail' && (
                  <span className="hidden sm:inline-block rounded-full bg-[#F2F4F6] px-2.5 py-0.5 text-xs font-medium text-[#6B7684]">
                    {activePattern.titleEn}
                  </span>
                )}
              </div>
              <p className="hidden sm:block truncate text-xs text-[#6B7684] mt-0.5">
                {viewMode === 'overview'
                  ? '각 카드의 전/후 배지를 눌러 변화를 미리보고, 카드를 클릭해 코드 스니펫을 복사하세요.'
                  : activePattern.tagline}
              </p>
            </div>
          </div>

          {/* Right Header Controls */}
          <div className="flex items-center gap-2 shrink-0">
            {viewMode === 'overview' ? (
              <div className="flex items-center gap-1.5 rounded-full bg-[#F2F4F6] p-1">
                <button
                  type="button"
                  onClick={() => handleSetAllOverview('before')}
                  className="rounded-full px-3 py-1 text-xs font-semibold text-[#4E5968] hover:bg-white hover:text-[#191F28] transition-all"
                >
                  모두 전(Before)
                </button>
                <button
                  type="button"
                  onClick={() => handleSetAllOverview('after')}
                  className="rounded-full bg-[#3182F6] px-3 py-1 text-xs font-semibold text-white hover:bg-[#1B64DA] transition-all"
                >
                  모두 후(After)
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrevPattern}
                  aria-label="이전 원칙"
                  className="inline-flex items-center gap-1 rounded-xl bg-[#F2F4F6] px-3 py-1.5 text-xs font-semibold text-[#4E5968] hover:bg-[#E5E8EB] transition-colors"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">이전</span>
                </button>
                <button
                  type="button"
                  onClick={handleNextPattern}
                  aria-label="다음 원칙"
                  className="inline-flex items-center gap-1 rounded-xl bg-[#F2F4F6] px-3 py-1.5 text-xs font-semibold text-[#4E5968] hover:bg-[#E5E8EB] transition-colors"
                >
                  <span className="hidden sm:inline">다음</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Main Content Body */}
        {viewMode === 'overview' ? (
          <main className="custom-scrollbar flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
            <div className="mx-auto max-w-[1120px]">
              {/* 3x3 Bento Grid inspired by modern.png */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {MODERN_PATTERNS.map((pattern) => {
                  const cardMode = overviewModes[pattern.id];
                  const isAfter = cardMode === 'after';
                  const isHighlighted = selectedId === pattern.id;
                  const DemoThumb = DEMO_MAP[pattern.id];

                  return (
                    <div
                      key={pattern.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => handleSelectPattern(pattern.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSelectPattern(pattern.id);
                        }
                      }}
                      className={`group relative flex flex-col rounded-[24px] bg-white p-4 text-left transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3182F6] ${
                        isHighlighted
                          ? 'ring-2 ring-[#3182F6] shadow-[0_8px_24px_rgba(49,130,246,0.12)]'
                          : 'border border-black/[0.04] shadow-[0_2px_12px_rgba(25,31,40,0.04)] hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(25,31,40,0.08)]'
                      }`}
                    >
                      {/* Inner Preview Stage */}
                      <div className="relative flex h-[164px] items-center justify-center rounded-[18px] bg-[#F7F8FA] p-4 overflow-hidden">
                        {/* Clickable '전' / '후' Pill Toggle */}
                        <button
                          type="button"
                          onClick={(e) => handleToggleCardMode(e, pattern.id)}
                          title="클릭하여 전/후 상태 전환"
                          className={`absolute top-3 left-3 z-10 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white transition-all hover:scale-105 ${
                            isAfter ? 'bg-[#3182F6]' : 'bg-[#8B95A1]'
                          }`}
                        >
                          <span>{isAfter ? '후' : '전'}</span>
                        </button>

                        {/* Quick Inspect Hint on Hover */}
                        <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold text-[#4E5968] opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                          <Eye className="h-3 w-3 text-[#3182F6]" />
                          코드 보기
                        </span>

                        <DemoThumb mode={cardMode} compact />
                      </div>

                      {/* Card Footer Title (01~09 + KO + EN) */}
                      <div className="mt-3.5 px-1 flex items-end justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-1.5 text-[16px] font-bold tracking-[-0.02em]">
                            <span className="text-[#3182F6] tabular-nums">
                              {pattern.id}
                            </span>
                            <span
                              className={`transition-colors ${
                                isHighlighted
                                  ? 'text-[#3182F6]'
                                  : 'text-[#191F28] group-hover:text-[#3182F6]'
                              }`}
                            >
                              {pattern.titleKo}
                            </span>
                          </div>
                          <div className="mt-0.5 text-[13px] font-medium text-[#8B95A1]">
                            {pattern.titleEn}
                          </div>
                        </div>

                        <span className="rounded-lg bg-[#F2F4F6] px-2 py-1 text-[11px] font-semibold text-[#6B7684] group-hover:bg-[#E8F3FF] group-hover:text-[#3182F6] transition-colors">
                          자세히 →
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </main>
        ) : (
          /* 2 & 3. Detail Mode: Live Preview (Center) + Code Viewer (Right) */
          <main className="custom-scrollbar flex-1 overflow-y-auto p-4 sm:p-6">
            <div className="mx-auto grid max-w-[1440px] grid-cols-1 xl:grid-cols-12 gap-5 items-start">
              {/* Center Live Preview + UX Guide */}
              <div className="xl:col-span-7 space-y-5">
                <ShowcaseFrame
                  pattern={activePattern}
                  mode={detailMode}
                  compareSplit={compareSplit}
                  onChangeMode={setDetailMode}
                  onToggleSplit={() => setCompareSplit((prev) => !prev)}
                />

                {/* Architecture & UX Guide Card */}
                <section className="rounded-[24px] bg-white p-5 sm:p-6 shadow-[0_4px_20px_rgba(25,31,40,0.05)] border border-black/[0.04] space-y-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold text-[#3182F6]">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>디자인 엔지니어링 가이드</span>
                    </div>
                    <p className="mt-2 text-[14.5px] leading-[1.7] text-[#333D4B]">
                      {activePattern.description}
                    </p>
                  </div>

                  {/* Before vs After Summary */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    <div className="rounded-2xl bg-[#F9FAFB] p-4 border border-[#E5E8EB]/80">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#6B7684] mb-2.5">
                        <XCircle className="h-4 w-4 text-[#8B95A1]" />
                        <span>전 (Before) 문제점</span>
                      </div>
                      <ul className="space-y-1.5">
                        {activePattern.beforeIssues.map((issue) => (
                          <li
                            key={issue}
                            className="text-[13px] leading-relaxed text-[#4E5968] flex gap-2"
                          >
                            <span className="text-[#B0B8C1]">•</span>
                            <span>{issue}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl bg-[#E8F3FF]/55 p-4 border border-[#3182F6]/15">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#3182F6] mb-2.5">
                        <CheckCircle2 className="h-4 w-4 text-[#3182F6]" />
                        <span>후 (After) 개선 효과</span>
                      </div>
                      <ul className="space-y-1.5">
                        {activePattern.afterBenefits.map((benefit) => (
                          <li
                            key={benefit}
                            className="text-[13px] leading-relaxed text-[#191F28] flex gap-2"
                          >
                            <span className="text-[#3182F6]">•</span>
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Design Token Diff Table */}
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#191F28] mb-2.5">
                      <SlidersHorizontal className="h-3.5 w-3.5 text-[#3182F6]" />
                      <span>핵심 디자인 토큰 변화</span>
                    </div>
                    <div className="overflow-hidden rounded-2xl border border-[#E5E8EB]">
                      <table className="w-full text-left text-[13px]">
                        <thead className="bg-[#F9FAFB] text-[11.5px] font-semibold text-[#6B7684]">
                          <tr>
                            <th className="px-4 py-2.5">속성</th>
                            <th className="px-4 py-2.5">전 (Before)</th>
                            <th className="px-4 py-2.5 text-[#3182F6]">후 (After)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F2F4F6]">
                          {activePattern.tokens.map((token) => (
                            <tr key={token.label}>
                              <td className="px-4 py-2.5 font-medium text-[#191F28]">
                                {token.label}
                              </td>
                              <td className="px-4 py-2.5 font-mono text-xs text-[#8B95A1]">
                                {token.before}
                              </td>
                              <td className="px-4 py-2.5 font-mono text-xs font-semibold text-[#3182F6]">
                                {token.after}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Practical UX Checklist */}
                  <div className="rounded-2xl bg-[#F2F4F6]/80 px-4 py-3.5">
                    <div className="text-xs font-bold text-[#191F28] mb-1.5">
                      실무 적용 체크리스트
                    </div>
                    <ul className="space-y-1">
                      {activePattern.uxChecklist.map((tip) => (
                        <li
                          key={tip}
                          className="text-[12.5px] text-[#4E5968] flex items-start gap-2"
                        >
                          <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#3182F6] shrink-0" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              </div>

              {/* Right Code Viewer Panel */}
              <div className="xl:col-span-5 xl:sticky xl:top-0 h-[560px] xl:h-[calc(100vh-112px)]">
                <CodeViewer pattern={activePattern} />
              </div>
            </div>
          </main>
        )}
      </div>
    </div>
  );
}

export default App;
