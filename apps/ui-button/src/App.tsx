import { useCallback, useMemo, useState } from 'react';
import { ArrowRight, Check, Loader2, MousePointer2, Plus } from 'lucide-react';
import {
  BUTTON_STATE_PATTERNS,
  ButtonStateId,
  ButtonStatePattern,
} from './data/buttonStatePatterns';
import { Sidebar, ViewMode } from './components/layout/Sidebar';
import {
  InteractionLogItem,
  InteractionStage,
} from './components/preview/InteractionStage';
import { CodeViewer } from './components/code/CodeViewer';

function formatNowTime() {
  const now = new Date();
  return now.toTimeString().slice(0, 8);
}

function renderOverviewMiniature(id: ButtonStateId) {
  switch (id) {
    case 'default':
      return (
        <span className="inline-flex min-h-[38px] min-w-[96px] items-center justify-center rounded-xl bg-[#3182F6] px-5 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(49,130,246,0.24)]">
          확인
        </span>
      );
    case 'hover':
      return (
        <div className="relative inline-flex items-center justify-center">
          <span className="-translate-y-0.5 inline-flex min-h-[38px] min-w-[96px] items-center justify-center rounded-xl bg-[#1B64DA] px-5 text-sm font-semibold text-white shadow-[0_8px_16px_rgba(27,100,218,0.28)]">
            확인
          </span>
          <MousePointer2
            className="absolute -bottom-3 -right-3 h-4 w-4 fill-[#191F28] text-white"
            aria-hidden="true"
          />
        </div>
      );
    case 'pressed':
      return (
        <span className="inline-flex min-h-[38px] min-w-[96px] scale-[0.95] items-center justify-center rounded-xl bg-[#195EC8] px-5 text-sm font-semibold text-white shadow-[0_1px_4px_rgba(25,94,200,0.25)]">
          확인
        </span>
      );
    case 'focus':
      return (
        <div className="relative flex items-center gap-2">
          <span className="inline-flex min-h-[36px] items-center justify-center rounded-xl bg-[#F2F4F6] px-4 text-xs font-semibold text-[#4E5968]">
            취소
          </span>
          <span className="inline-flex min-h-[36px] items-center justify-center rounded-xl bg-[#3182F6] px-4 text-xs font-semibold text-white ring-2 ring-[#3182F6] ring-offset-2 ring-offset-[#F9FAFB]">
            확인
          </span>
          <kbd className="absolute -bottom-6 right-0 rounded border border-[#D1D6DB] bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#4E5968] shadow-[0_1px_0_#D1D6DB]">
            Tab
          </kbd>
        </div>
      );
    case 'disabled':
      return (
        <div className="flex w-[140px] flex-col gap-2">
          <div className="rounded-lg border border-[#E5E8EB] bg-white px-2.5 py-1.5 text-[11px] text-[#8B95A1]">
            이메일
          </div>
          <div className="flex min-h-[34px] items-center justify-center rounded-lg bg-[#E5E8EB] text-xs font-semibold text-[#B0B8C1]">
            다음
          </div>
        </div>
      );
    case 'loading':
      return (
        <span className="inline-flex min-h-[38px] min-w-[106px] items-center justify-center gap-1.5 rounded-xl bg-[#3182F6] px-4 text-sm font-semibold text-white">
          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
          <span>저장 중</span>
        </span>
      );
    case 'success':
      return (
        <span className="inline-flex min-h-[38px] min-w-[106px] items-center justify-center gap-1 rounded-xl bg-[#00B36B] px-4 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(0,179,107,0.24)]">
          <Check className="h-3.5 w-3.5 stroke-[2.75]" aria-hidden="true" />
          <span>저장됨</span>
        </span>
      );
    case 'error':
      return (
        <span className="inline-flex min-h-[38px] min-w-[106px] items-center justify-center rounded-xl bg-[#F04452] px-4 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(240,68,82,0.24)]">
          다시 시도
        </span>
      );
    case 'selected':
      return (
        <span className="inline-flex min-h-[38px] min-w-[106px] items-center justify-center gap-1 rounded-xl bg-[#3182F6] px-4 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(49,130,246,0.24)]">
          <Plus className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
          <span>팔로우</span>
        </span>
      );
  }
}

interface OverviewGridProps {
  selectedId: ButtonStateId;
  onSelectCard: (id: ButtonStateId, openDetail: boolean) => void;
}

function OverviewGrid({ selectedId, onSelectCard }: OverviewGridProps) {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center rounded-full bg-[#E8F3FF] px-3 py-1 text-xs font-bold text-[#3182F6]">
            전체 9가지 버튼 생애주기
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[#191F28]">
            UI/UX 버튼 상태 한눈에 보기
          </h2>
          <p className="mt-1 text-sm text-[#4E5968]">
            카드를 클릭하면 우측 코드 스니펫이 즉시 전환되며, 한 번 더 누르거나 상세 보기로
            인터랙션을 직접 테스트할 수 있습니다.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSelectCard(selectedId, true)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#3182F6] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_4px_12px_rgba(49,130,246,0.24)] transition-all hover:bg-[#1B64DA] active:scale-[0.97]"
        >
          <span>선택 상태 인터랙션 테스트</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* 3x3 Reference Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {BUTTON_STATE_PATTERNS.map((item: ButtonStatePattern) => {
          const isSelected = item.id === selectedId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectCard(item.id, true)}
              className={`group flex flex-col rounded-[22px] bg-white p-3.5 text-left transition-all duration-150 ${
                isSelected
                  ? 'ring-2 ring-[#3182F6] shadow-[0_8px_24px_rgba(49,130,246,0.14)]'
                  : 'border border-[#E5E8EB]/90 shadow-[0_2px_8px_rgba(25,31,40,0.03)] hover:-translate-y-0.5 hover:border-[#3182F6]/50 hover:shadow-md'
              }`}
            >
              <div className="flex h-[138px] w-full items-center justify-center rounded-2xl bg-[#F9FAFB] px-4 transition-colors group-hover:bg-[#F4F7FB]">
                {renderOverviewMiniature(item.id)}
              </div>

              <div className="mt-3 flex items-end justify-between px-1">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-sm font-bold text-[#3182F6]">
                      {item.number}
                    </span>
                    <span className="text-[15px] font-bold tracking-[-0.01em] text-[#191F28]">
                      {item.titleKo}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-[#8B95A1]">
                    {item.titleEn}
                  </p>
                </div>

                <span
                  className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition-opacity ${
                    isSelected
                      ? 'bg-[#E8F3FF] text-[#1B64DA] opacity-100'
                      : 'bg-[#F2F4F6] text-[#4E5968] opacity-0 group-hover:opacity-100'
                  }`}
                >
                  인터랙션 보기 →
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function App() {
  const [selectedId, setSelectedId] = useState<ButtonStateId>('focus');
  const [viewMode, setViewMode] = useState<ViewMode>('overview');
  const [resetSignal, setResetSignal] = useState(0);
  const [logs, setLogs] = useState<InteractionLogItem[]>([
    {
      id: 1,
      time: formatNowTime(),
      event: 'init',
      detail: '04 포커스(Focus) 인터랙션 스테이지가 준비되었습니다.',
    },
  ]);

  const currentPattern = useMemo(
    () =>
      BUTTON_STATE_PATTERNS.find((item) => item.id === selectedId) ??
      BUTTON_STATE_PATTERNS[0],
    [selectedId]
  );

  const appendLog = useCallback((event: string, detail = '') => {
    setLogs((prev) => [
      {
        id: Date.now() + Math.floor(Math.random() * 1000),
        time: formatNowTime(),
        event,
        detail,
      },
      ...prev.slice(0, 29),
    ]);
  }, []);

  const handleSelectFromSidebar = (id: ButtonStateId) => {
    const target = BUTTON_STATE_PATTERNS.find((p) => p.id === id);
    setSelectedId(id);
    setViewMode('detail');
    setResetSignal((prev) => prev + 1);
    if (target) {
      appendLog('state-change', `${target.number} ${target.titleKo}(${target.titleEn}) 선택`);
    }
  };

  const handleSelectCardInGrid = (id: ButtonStateId, openDetail: boolean) => {
    const target = BUTTON_STATE_PATTERNS.find((p) => p.id === id);
    setSelectedId(id);
    if (openDetail) {
      setViewMode('detail');
      setResetSignal((prev) => prev + 1);
    }
    if (target) {
      appendLog(
        openDetail ? 'open-detail' : 'grid-select',
        `${target.number} ${target.titleKo}(${target.titleEn}) ${
          openDetail ? '상세 스테이지 열기' : '코드 미리보기 전환'
        }`
      );
    }
  };

  const handleReset = () => {
    setResetSignal((prev) => prev + 1);
    appendLog('reset', `${currentPattern.number} ${currentPattern.titleKo} 상태가 초기화되었습니다.`);
  };

  return (
    <div className="min-h-screen bg-[#F2F4F6] text-[#191F28] lg:flex">
      {/* 1. Left Sidebar Navigation */}
      <Sidebar
        selectedId={selectedId}
        viewMode={viewMode}
        onSelectState={handleSelectFromSidebar}
        onChangeViewMode={setViewMode}
      />

      {/* 2. Center Live Preview / Overview Stage */}
      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
        <div className="mx-auto max-w-[820px]">
          {viewMode === 'overview' ? (
            <OverviewGrid
              selectedId={selectedId}
              onSelectCard={handleSelectCardInGrid}
            />
          ) : (
            <InteractionStage
              pattern={currentPattern}
              logs={logs}
              resetSignal={resetSignal}
              onLog={appendLog}
              onReset={handleReset}
              onClearLogs={() => setLogs([])}
              onBackToOverview={() => setViewMode('overview')}
            />
          )}
        </div>
      </main>

      {/* 3. Right Code Viewer Panel */}
      <CodeViewer
        pattern={currentPattern}
        onCopySuccess={(tab) =>
          appendLog(
            'code-copy',
            `${currentPattern.number} ${currentPattern.titleKo} (${
              tab === 'reactTailwind' ? 'React + Tailwind' : 'HTML + CSS + JS'
            }) 스니펫 복사됨`
          )
        }
      />
    </div>
  );
}
