import { useCallback, useState } from 'react';
import { AlertTriangle, CheckCircle2, Gauge, RotateCcw, Wifi } from 'lucide-react';
import type { LoadingPattern, NetworkSpeed } from '../../data/loadingStates12Patterns';
import { ButtonLoadingDemo } from './demos/ButtonLoadingDemo';
import { IndeterminateBarDemo } from './demos/IndeterminateBarDemo';
import { InfiniteScrollDemo } from './demos/InfiniteScrollDemo';
import { OptimisticUiDemo } from './demos/OptimisticUiDemo';
import { ProgressBarDemo } from './demos/ProgressBarDemo';
import { ProgressiveImageDemo } from './demos/ProgressiveImageDemo';
import { PullToRefreshDemo } from './demos/PullToRefreshDemo';
import { SkeletonDemo } from './demos/SkeletonDemo';
import { SpinnerDemo } from './demos/SpinnerDemo';
import { SplashScreenDemo } from './demos/SplashScreenDemo';
import { TypingIndicatorDemo } from './demos/TypingIndicatorDemo';
import { UploadProgressDemo } from './demos/UploadProgressDemo';

interface QaLogEntry {
  id: number;
  time: string;
  message: string;
  level: 'info' | 'success' | 'warn' | 'error';
}

interface QaSimulatorFrameProps {
  pattern: LoadingPattern;
}

export function QaSimulatorFrame({ pattern }: QaSimulatorFrameProps) {
  const [networkSpeed, setNetworkSpeed] = useState<NetworkSpeed>('fast');
  const [forceError, setForceError] = useState(false);
  const [resetSeed, setResetSeed] = useState(0);
  const [logs, setLogs] = useState<QaLogEntry[]>([]);

  const handleLog = useCallback((message: string, level: 'info' | 'success' | 'warn' | 'error' = 'info') => {
    const time = new Date().toLocaleTimeString('ko-KR', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    setLogs((prev) => [{ id: Date.now() + Math.random(), time, message, level }, ...prev].slice(0, 6));
  }, []);

  const renderDemo = () => {
    const commonProps = { networkSpeed, forceError, onLog: handleLog };
    switch (pattern.id) {
      case 'spinner':
        return <SpinnerDemo key={`${pattern.id}-${resetSeed}`} {...commonProps} />;
      case 'skeleton':
        return <SkeletonDemo key={`${pattern.id}-${resetSeed}`} {...commonProps} />;
      case 'progress-bar':
        return <ProgressBarDemo key={`${pattern.id}-${resetSeed}`} {...commonProps} />;
      case 'indeterminate-bar':
        return <IndeterminateBarDemo key={`${pattern.id}-${resetSeed}`} {...commonProps} />;
      case 'pull-to-refresh':
        return <PullToRefreshDemo key={`${pattern.id}-${resetSeed}`} {...commonProps} />;
      case 'infinite-scroll':
        return <InfiniteScrollDemo key={`${pattern.id}-${resetSeed}`} {...commonProps} />;
      case 'button-loading':
        return <ButtonLoadingDemo key={`${pattern.id}-${resetSeed}`} {...commonProps} />;
      case 'splash-screen':
        return <SplashScreenDemo key={`${pattern.id}-${resetSeed}`} {...commonProps} />;
      case 'upload-progress':
        return <UploadProgressDemo key={`${pattern.id}-${resetSeed}`} {...commonProps} />;
      case 'typing-indicator':
        return <TypingIndicatorDemo key={`${pattern.id}-${resetSeed}`} {...commonProps} />;
      case 'progressive-image':
        return <ProgressiveImageDemo key={`${pattern.id}-${resetSeed}`} {...commonProps} />;
      case 'optimistic-ui':
        return <OptimisticUiDemo key={`${pattern.id}-${resetSeed}`} {...commonProps} />;
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {/* QA Environment Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E5E8EB] bg-white p-3.5 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#191F28]">
            <Gauge className="h-4 w-4 text-[#3182F6]" />
            네트워크
          </span>
          <div className="inline-flex rounded-xl bg-[#F2F4F6] p-1">
            <button
              type="button"
              onClick={() => setNetworkSpeed('fast')}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                networkSpeed === 'fast'
                  ? 'bg-white text-[#3182F6] shadow-xs'
                  : 'text-[#4E5968] hover:text-[#191F28]'
              }`}
            >
              <Wifi className="h-3.5 w-3.5" />
              Fast
            </button>
            <button
              type="button"
              onClick={() => setNetworkSpeed('slow3g')}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                networkSpeed === 'slow3g'
                  ? 'bg-white text-[#3182F6] shadow-xs'
                  : 'text-[#4E5968] hover:text-[#191F28]'
              }`}
            >
              Slow 3G
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setForceError((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
              forceError
                ? 'border-[#F04452] bg-[#FFF0F1] text-[#F04452]'
                : 'border-[#E5E8EB] bg-[#F9FAFB] text-[#4E5968] hover:bg-[#F2F4F6]'
            }`}
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            실패 주입 {forceError ? 'ON' : 'OFF'}
          </button>

          <button
            type="button"
            onClick={() => {
              setResetSeed((s) => s + 1);
              setLogs([]);
            }}
            className="inline-flex items-center gap-1 rounded-xl border border-[#E5E8EB] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#4E5968] hover:bg-[#F2F4F6]"
            title="데모 초기화"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            초기화
          </button>
        </div>
      </div>

      {/* Mobile Mockup + QA Checklist */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[340px_1fr]">
        {/* Mobile Phone Mockup */}
        <div className="mx-auto w-full max-w-[340px] rounded-[34px] border-[6px] border-[#191F28] bg-[#F2F4F6] shadow-xl">
          <div className="flex items-center justify-center pt-2.5 pb-1.5">
            <div className="h-1.5 w-16 rounded-full bg-[#191F28]/25" />
          </div>
          <div className="h-[390px] overflow-hidden rounded-b-[28px] bg-[#F2F4F6]">
            {renderDemo()}
          </div>
        </div>

        {/* QA Checklist & Telemetry Log */}
        <div className="flex flex-col gap-4">
          <div className="rounded-2xl border border-[#E5E8EB] bg-white p-4 shadow-xs">
            <div className="flex items-center gap-2">
              <span className="rounded-lg bg-[#E8F3FF] px-2 py-0.5 text-[11px] font-bold text-[#3182F6]">
                QA 핵심 질문
              </span>
              <h3 className="text-sm font-extrabold text-[#191F28]">“{pattern.qaQuestion}”</h3>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#4E5968]">{pattern.qaSummary}</p>

            <ul className="mt-3 space-y-2">
              {pattern.qaChecklist.map((check, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-[#191F28]">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3182F6]" />
                  <span className="leading-relaxed">{check}</span>
                </li>
              ))}
            </ul>

            <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <div className="rounded-xl bg-[#FFF0F1] p-3">
                <p className="text-[11px] font-bold text-[#F04452]">자주 발생하는 결함</p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#4E5968]">{pattern.commonBug}</p>
              </div>
              <div className="rounded-xl bg-[#E8F3FF] p-3">
                <p className="text-[11px] font-bold text-[#3182F6]">해결 전략</p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#4E5968]">{pattern.fixStrategy}</p>
              </div>
            </div>
          </div>

          {/* Live QA Event Log */}
          <div className="flex-1 rounded-2xl border border-[#E5E8EB] bg-[#191F28] p-4 text-white">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[11px] font-bold tracking-wide text-[#90C2FF]">
                LIVE QA EVENT LOG
              </span>
              <span className="text-[10px] text-[#8B95A1]">실시간 상태 전이 기록</span>
            </div>
            {logs.length === 0 ? (
              <p className="py-3 text-xs text-[#8B95A1]">
                좌측 모바일 목업에서 버튼을 누르거나 당기면 비동기 상태 로그가 여기에 기록됩니다.
              </p>
            ) : (
              <ul className="space-y-1.5 font-mono text-[11px]">
                {logs.map((entry) => (
                  <li key={entry.id} className="flex items-start gap-2">
                    <span className="shrink-0 text-[#8B95A1]">[{entry.time}]</span>
                    <span
                      className={
                        entry.level === 'error'
                          ? 'text-[#FF8A93]'
                          : entry.level === 'warn'
                            ? 'text-[#FFD166]'
                            : entry.level === 'success'
                              ? 'text-[#5CE0A8]'
                              : 'text-[#E5E8EB]'
                      }
                    >
                      {entry.message}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
