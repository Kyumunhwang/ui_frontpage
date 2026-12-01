import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Keyboard,
  LayoutGrid,
  RotateCcw,
  ShieldCheck,
  Terminal,
  Trash2,
  XCircle,
} from 'lucide-react';
import { ButtonStateId, ButtonStatePattern } from '../../data/buttonStatePatterns';
import { DefaultButtonDemo } from './demos/DefaultButtonDemo';
import { HoverButtonDemo } from './demos/HoverButtonDemo';
import { PressedButtonDemo } from './demos/PressedButtonDemo';
import { FocusButtonDemo } from './demos/FocusButtonDemo';
import { DisabledButtonDemo } from './demos/DisabledButtonDemo';
import { LoadingButtonDemo } from './demos/LoadingButtonDemo';
import { SuccessButtonDemo } from './demos/SuccessButtonDemo';
import { ErrorButtonDemo } from './demos/ErrorButtonDemo';
import { SelectedButtonDemo } from './demos/SelectedButtonDemo';

export interface InteractionLogItem {
  id: number;
  time: string;
  event: string;
  detail: string;
}

interface InteractionStageProps {
  pattern: ButtonStatePattern;
  logs: InteractionLogItem[];
  resetSignal: number;
  onLog: (event: string, detail?: string) => void;
  onReset: () => void;
  onClearLogs: () => void;
  onBackToOverview: () => void;
}

function renderDemoComponent(
  id: ButtonStateId,
  onLog: (event: string, detail?: string) => void,
  resetSignal: number
) {
  switch (id) {
    case 'default':
      return <DefaultButtonDemo onLog={onLog} resetSignal={resetSignal} />;
    case 'hover':
      return <HoverButtonDemo onLog={onLog} resetSignal={resetSignal} />;
    case 'pressed':
      return <PressedButtonDemo onLog={onLog} resetSignal={resetSignal} />;
    case 'focus':
      return <FocusButtonDemo onLog={onLog} resetSignal={resetSignal} />;
    case 'disabled':
      return <DisabledButtonDemo onLog={onLog} resetSignal={resetSignal} />;
    case 'loading':
      return <LoadingButtonDemo onLog={onLog} resetSignal={resetSignal} />;
    case 'success':
      return <SuccessButtonDemo onLog={onLog} resetSignal={resetSignal} />;
    case 'error':
      return <ErrorButtonDemo onLog={onLog} resetSignal={resetSignal} />;
    case 'selected':
      return <SelectedButtonDemo onLog={onLog} resetSignal={resetSignal} />;
  }
}

export function InteractionStage({
  pattern,
  logs,
  resetSignal,
  onLog,
  onReset,
  onClearLogs,
  onBackToOverview,
}: InteractionStageProps) {
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  const handleCopyToken = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedToken(label);
      onLog('token-copy', `${label} 토큰 복사됨 (${value})`);
      window.setTimeout(() => setCopiedToken(null), 1400);
    } catch {
      onLog('token-copy', `토큰 값: ${value}`);
    }
  };

  return (
    <div className="space-y-5">
      {/* State Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center rounded-lg bg-[#E8F3FF] px-2.5 py-1 font-mono text-xs font-bold text-[#3182F6]">
              {pattern.number}
            </span>
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#191F28]">
              {pattern.titleKo}
            </h2>
            <span className="text-base font-medium text-[#8B95A1]">
              {pattern.titleEn}
            </span>
            <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-[#4E5968] ring-1 ring-[#E5E8EB]">
              {pattern.categoryLabel}
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[#4E5968]">
            {pattern.description}
          </p>
        </div>

        <button
          type="button"
          onClick={onBackToOverview}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E8EB] bg-white px-3 py-2 text-xs font-semibold text-[#4E5968] shadow-sm transition-colors hover:bg-[#F9FAFB] hover:text-[#191F28]"
        >
          <LayoutGrid className="h-3.5 w-3.5 text-[#3182F6]" aria-hidden="true" />
          <span>3×3 전체 보기</span>
        </button>
      </div>

      {/* Main Interactive Preview Card */}
      <section className="rounded-3xl border border-[#E5E8EB]/90 bg-white p-5 shadow-[0_2px_12px_rgba(25,31,40,0.03)]">
        <div className="relative flex min-h-[250px] flex-col items-center justify-center rounded-2xl border border-[#F2F4F6] bg-[#F9FAFB] px-6 py-10">
          <div className="absolute left-4 top-4 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#00B36B]" />
            <span className="text-[11px] font-bold tracking-wide text-[#8B95A1]">
              INTERACTIVE STAGE
            </span>
          </div>

          <button
            type="button"
            onClick={onReset}
            className="absolute right-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-xl border border-[#E5E8EB] bg-white px-3 py-1.5 text-xs font-semibold text-[#4E5968] shadow-sm transition-all hover:bg-[#F2F4F6] active:scale-[0.97]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>상태 초기화</span>
          </button>

          <div className="mt-3 flex w-full items-center justify-center">
            {renderDemoComponent(pattern.id, onLog, resetSignal)}
          </div>
        </div>

        {/* CSS Token Badges */}
        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-[#4E5968]">
              핵심 디자인 &amp; CSS 토큰 (클릭하여 값 복사)
            </span>
            <span className="text-[11px] text-[#8B95A1]">
              {pattern.uxGuidelines.timingNote}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {pattern.cssTokens.map((token) => {
              const isCopied = copiedToken === token.label;
              return (
                <button
                  key={token.label}
                  type="button"
                  onClick={() => handleCopyToken(token.label, token.value)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E5E8EB] bg-[#F9FAFB] px-3 py-1.5 text-xs transition-colors hover:border-[#3182F6]/40 hover:bg-[#E8F3FF]/50"
                >
                  {token.swatch && (
                    <span
                      className="h-3 w-3 shrink-0 rounded-full border border-black/10"
                      style={{ backgroundColor: token.swatch }}
                    />
                  )}
                  <span className="font-semibold text-[#6B7684]">{token.label}</span>
                  <code className="font-mono font-semibold text-[#191F28]">
                    {token.value}
                  </code>
                  {isCopied ? (
                    <Check className="h-3 w-3 text-[#00B36B]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3 w-3 text-[#B0B8C1]" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Real-time Interaction Log */}
        <div className="mt-4 overflow-hidden rounded-2xl border border-[#E5E8EB] bg-[#F9FAFB]">
          <div className="flex items-center justify-between border-b border-[#E5E8EB] bg-white px-4 py-2.5">
            <div className="flex items-center gap-2">
              <Terminal className="h-3.5 w-3.5 text-[#3182F6]" aria-hidden="true" />
              <span className="text-xs font-bold text-[#333D4B]">실시간 상태 로그</span>
              <span className="rounded-full bg-[#F2F4F6] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#6B7684]">
                {logs.length}
              </span>
            </div>
            <button
              type="button"
              onClick={onClearLogs}
              disabled={logs.length === 0}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#8B95A1] transition-colors hover:text-[#191F28] disabled:opacity-40"
            >
              <Trash2 className="h-3 w-3" aria-hidden="true" />
              <span>로그 지우기</span>
            </button>
          </div>

          <div className="custom-scrollbar max-h-[124px] overflow-y-auto px-4 py-2.5 font-mono text-xs">
            {logs.length === 0 ? (
              <p className="py-2 text-[#8B95A1]">
                위 스테이지의 버튼을 클릭·호버·포커스하면 상태 전환 로그가 여기에 기록됩니다.
              </p>
            ) : (
              <ul className="space-y-1.5">
                {logs.map((item) => (
                  <li key={item.id} className="flex items-start gap-2 leading-relaxed">
                    <span className="shrink-0 text-[11px] text-[#8B95A1]">[{item.time}]</span>
                    <span className="shrink-0 rounded bg-[#E8F3FF] px-1.5 py-0.5 text-[10px] font-bold text-[#1B64DA]">
                      {item.event}
                    </span>
                    <span className="text-[#333D4B]">{item.detail}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* Accessibility & UX Guidelines */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <section className="rounded-2xl border border-[#E5E8EB]/90 bg-white p-5">
          <div className="flex items-center gap-2 text-sm font-bold text-[#191F28]">
            <CheckCircle2 className="h-4 w-4 text-[#00B36B]" aria-hidden="true" />
            <span>권장 가이드 (Do)</span>
          </div>
          <ul className="mt-3 space-y-2">
            {pattern.uxGuidelines.doList.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-[13px] leading-relaxed text-[#4E5968]"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00B36B]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex items-center gap-2 border-t border-[#F2F4F6] pt-4 text-sm font-bold text-[#191F28]">
            <XCircle className="h-4 w-4 text-[#F04452]" aria-hidden="true" />
            <span>주의 사항 (Don&apos;t)</span>
          </div>
          <ul className="mt-2.5 space-y-2">
            {pattern.uxGuidelines.dontList.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-[13px] leading-relaxed text-[#4E5968]"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F04452]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-[#E5E8EB]/90 bg-white p-5">
          <div className="flex items-center gap-2 text-sm font-bold text-[#191F28]">
            <ShieldCheck className="h-4 w-4 text-[#3182F6]" aria-hidden="true" />
            <span>접근성 (A11y) &amp; 키보드 명세</span>
          </div>

          <dl className="mt-3.5 space-y-3 text-[13px]">
            <div>
              <dt className="text-xs font-semibold text-[#8B95A1]">시맨틱 역할 (Role)</dt>
              <dd className="mt-0.5 font-medium text-[#191F28]">
                {pattern.accessibility.role}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-[#8B95A1]">필수 ARIA / HTML 속성</dt>
              <dd className="mt-1 flex flex-wrap gap-1.5">
                {pattern.accessibility.attributes.map((attr) => (
                  <code
                    key={attr}
                    className="rounded-lg bg-[#F2F4F6] px-2 py-1 font-mono text-xs font-semibold text-[#1B64DA]"
                  >
                    {attr}
                  </code>
                ))}
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1 text-xs font-semibold text-[#8B95A1]">
                <Keyboard className="h-3.5 w-3.5" aria-hidden="true" />
                <span>키보드 인터랙션</span>
              </dt>
              <dd className="mt-0.5 leading-relaxed text-[#4E5968]">
                {pattern.accessibility.keyboard}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-[#8B95A1]">명도 대비 및 인지 기준</dt>
              <dd className="mt-0.5 leading-relaxed text-[#4E5968]">
                {pattern.accessibility.contrastNote}
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  );
}
