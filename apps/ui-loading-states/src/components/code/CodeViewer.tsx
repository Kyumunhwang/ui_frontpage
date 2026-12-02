import { useState } from 'react';
import { Check, Code2, Copy } from 'lucide-react';
import type { LoadingPattern } from '../../data/loadingStates12Patterns';

interface CodeViewerProps {
  pattern: LoadingPattern;
}

export function CodeViewer({ pattern }: CodeViewerProps) {
  const [tab, setTab] = useState<'react' | 'html'>('react');
  const [copied, setCopied] = useState(false);

  const activeCode = tab === 'react' ? pattern.reactSnippet : pattern.htmlSnippet;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = activeCode;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section className="flex h-full flex-col border-t border-[#E5E8EB] bg-white lg:h-screen lg:w-[430px] lg:shrink-0 lg:border-t-0 lg:border-l xl:w-[470px]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#E5E8EB] px-4 py-3.5">
        <div className="flex items-center gap-2">
          <Code2 className="h-4 w-4 text-[#3182F6]" />
          <h2 className="text-xs font-extrabold text-[#191F28]">
            복사용 프로덕션 코드 ({pattern.number}. {pattern.title})
          </h2>
        </div>

        <button
          type="button"
          onClick={() => void handleCopy()}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
            copied
              ? 'bg-[#03B26C] text-white'
              : 'bg-[#3182F6] text-white hover:bg-[#1B64DA]'
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" />
              복사 완료!
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              원클릭 복사
            </>
          )}
        </button>
      </div>

      {/* Tab Switcher */}
      <div className="flex items-center justify-between border-b border-[#E5E8EB] bg-[#F9FAFB] px-4 py-2">
        <div className="inline-flex rounded-xl bg-[#E5E8EB]/70 p-1">
          <button
            type="button"
            onClick={() => setTab('react')}
            className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
              tab === 'react'
                ? 'bg-white text-[#3182F6] shadow-xs'
                : 'text-[#4E5968] hover:text-[#191F28]'
            }`}
          >
            React + Tailwind
          </button>
          <button
            type="button"
            onClick={() => setTab('html')}
            className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
              tab === 'html'
                ? 'bg-white text-[#3182F6] shadow-xs'
                : 'text-[#4E5968] hover:text-[#191F28]'
            }`}
          >
            순수 HTML + CSS + JS
          </button>
        </div>

        <span className="text-[11px] font-medium text-[#8B95A1]">외부 UI 라이브러리 0개</span>
      </div>

      {/* Code Block */}
      <div className="flex-1 overflow-auto bg-[#191F28] p-4">
        <pre className="font-mono text-[12px] leading-relaxed text-[#E5E8EB] whitespace-pre-wrap break-words">
          <code>{activeCode}</code>
        </pre>
      </div>

      {/* Bottom Hint */}
      <div className="border-t border-[#E5E8EB] bg-[#F9FAFB] px-4 py-2.5 text-[11px] text-[#4E5968]">
        순수 React Hooks 및 표준 웹 API(<code className="font-mono text-[#3182F6]">AbortController</code>,{' '}
        <code className="font-mono text-[#3182F6]">try/finally</code>) 기반으로 복사 즉시 동작합니다.
      </div>
    </section>
  );
}
