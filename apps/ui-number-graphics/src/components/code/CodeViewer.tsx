import { useState } from 'react';
import { Check, Code2, Copy, FileCode2 } from 'lucide-react';
import { NumberGraphicPattern } from '../../data/numberGraphicsPatterns';

interface CodeViewerProps {
  pattern: NumberGraphicPattern;
}

export function CodeViewer({ pattern }: CodeViewerProps) {
  const [tab, setTab] = useState<'react' | 'html'>('react');
  const [copied, setCopied] = useState(false);

  const code = tab === 'react' ? pattern.reactCode : pattern.htmlCode;
  const lineCount = code.split('\n').length;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section className="w-full xl:w-[440px] 2xl:w-[480px] shrink-0 bg-white border-t xl:border-t-0 xl:border-l border-[#E5E8EB] flex flex-col xl:h-screen xl:sticky xl:top-0">
      {/* Header */}
      <div className="px-5 py-4 border-b border-[#F2F4F6] flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-[#3182F6]" />
          <span className="text-sm font-bold text-[#191F28]">복사용 코드</span>
          <span className="text-[11px] font-semibold text-[#8B95A1] tabular-nums">
            {lineCount}줄
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all active:scale-95 ${
            copied
              ? 'bg-[#E8F3FF] text-[#3182F6]'
              : 'bg-[#3182F6] text-white hover:bg-[#1B64DA] shadow-xs'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" />
              복사 완료!
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              코드 복사
            </>
          )}
        </button>
      </div>

      {/* Format Tabs */}
      <div className="px-5 py-2.5 bg-[#F9FAFB] border-b border-[#F2F4F6] flex items-center justify-between">
        <div className="inline-flex rounded-xl bg-[#E5E8EB]/70 p-1">
          <button
            type="button"
            onClick={() => setTab('react')}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all ${
              tab === 'react'
                ? 'bg-white text-[#191F28] shadow-xs'
                : 'text-[#6B7684] hover:text-[#191F28]'
            }`}
          >
            <FileCode2 className="w-3.5 h-3.5 text-[#3182F6]" />
            React + Tailwind
          </button>
          <button
            type="button"
            onClick={() => setTab('html')}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all ${
              tab === 'html'
                ? 'bg-white text-[#191F28] shadow-xs'
                : 'text-[#6B7684] hover:text-[#191F28]'
            }`}
          >
            순수 HTML + CSS + JS
          </button>
        </div>

        <span className="text-[11px] font-medium text-[#8B95A1]">외부 라이브러리 0개</span>
      </div>

      {/* Code block */}
      <div className="flex-1 overflow-auto bg-[#191F28] text-[#E5E8EB] p-4 font-mono text-[12px] leading-relaxed">
        <pre className="whitespace-pre overflow-x-auto">
          <code>{code}</code>
        </pre>
      </div>

      {/* Quick usage hint */}
      <div className="px-5 py-3 bg-[#F9FAFB] border-t border-[#F2F4F6] text-[11px] text-[#6B7684] flex items-center justify-between">
        <span>
          {tab === 'react'
            ? 'TSX 파일에 그대로 붙여넣고 데이터 배열만 교체하세요.'
            : 'HTML 파일로 저장하면 브라우저에서 즉시 실행됩니다.'}
        </span>
      </div>
    </section>
  );
}
