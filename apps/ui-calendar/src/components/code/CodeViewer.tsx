import { useState } from 'react';
import { Check, Code2, Copy, FileCode2 } from 'lucide-react';
import type { CalendarPatternMeta } from '../../data/calendarPatterns';

interface CodeViewerProps {
  pattern: CalendarPatternMeta;
}

type CodeTab = 'react' | 'html';

export function CodeViewer({ pattern }: CodeViewerProps) {
  const [activeTab, setActiveTab] = useState<CodeTab>('react');
  const [copied, setCopied] = useState(false);

  const code = activeTab === 'react' ? pattern.reactCode : pattern.htmlCode;
  const lines = code.split('\n');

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
    <aside className="flex h-full w-full flex-col border-l border-[#E5E8EB] bg-white lg:w-[390px] xl:w-[470px] 2xl:w-[540px] lg:shrink-0">
      {/* Header & Tabs */}
      <div className="border-b border-[#E5E8EB] px-4 py-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E8F3FF] text-[#3182F6]">
              <Code2 className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#191F28]">
                {pattern.number} {pattern.title} 코드
              </div>
              <div className="text-[11px] text-[#8B95A1]">
                의존성 없는 단독 실행 스니펫
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className={[
              'inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all active:scale-95',
              copied
                ? 'bg-[#E8F3FF] text-[#3182F6]'
                : 'bg-[#3182F6] text-white hover:bg-[#1B64DA]',
            ].join(' ')}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>복사됨!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>코드 복사</span>
              </>
            )}
          </button>
        </div>

        {/* Language Tab Switcher */}
        <div className="mt-3 grid grid-cols-2 gap-1.5 rounded-xl bg-[#F2F4F6] p-1">
          <button
            type="button"
            onClick={() => setActiveTab('react')}
            className={[
              'flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition',
              activeTab === 'react'
                ? 'bg-white text-[#191F28] shadow-xs'
                : 'text-[#4E5968] hover:text-[#191F28]',
            ].join(' ')}
          >
            <FileCode2 className="h-3.5 w-3.5 text-[#3182F6]" />
            <span>React + Tailwind</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('html')}
            className={[
              'flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition',
              activeTab === 'html'
                ? 'bg-white text-[#191F28] shadow-xs'
                : 'text-[#4E5968] hover:text-[#191F28]',
            ].join(' ')}
          >
            <Code2 className="h-3.5 w-3.5 text-[#4E5968]" />
            <span>순수 HTML + CSS + JS</span>
          </button>
        </div>
      </div>

      {/* Code Block */}
      <div className="custom-scrollbar flex-1 overflow-auto bg-[#0F172A] px-2 py-4 font-mono text-[12px] leading-[1.65] text-[#E2E8F0]">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, index) => (
              <tr key={index} className="hover:bg-white/5">
                <td className="w-10 select-none pr-3 text-right text-[11px] text-[#64748B]">
                  {index + 1}
                </td>
                <td className="whitespace-pre pr-4">{line || ' '}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Bottom Tips */}
      <div className="border-t border-[#E5E8EB] bg-[#F9FAFB] px-4 py-2.5 text-[11px] text-[#4E5968]">
        <div className="flex items-center justify-between">
          <span>
            {activeTab === 'react'
              ? 'Tailwind CSS 프로젝트에 바로 붙여넣기 가능'
              : '단일 .html 파일로 저장해 브라우저에서 즉시 실행 가능'}
          </span>
          <span className="font-semibold text-[#8B95A1]">{lines.length}줄</span>
        </div>
      </div>
    </aside>
  );
}
