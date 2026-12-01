import { useState } from 'react';
import { Check, Code2, Copy, FileCode2 } from 'lucide-react';
import type { FeedbackAlertPattern } from '../../data/feedbackAlertPatterns';

interface CodeViewerProps {
  pattern: FeedbackAlertPattern;
}

type CodeTab = 'react' | 'html';

export function CodeViewer({ pattern }: CodeViewerProps) {
  const [activeTab, setActiveTab] = useState<CodeTab>('react');
  const [copied, setCopied] = useState(false);

  const codeContent = activeTab === 'react' ? pattern.reactCode : pattern.htmlCode;
  const lines = codeContent.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = codeContent;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section className="flex h-full w-full flex-col border-t border-[#E5E8EB] bg-white xl:w-[460px] xl:shrink-0 xl:border-l xl:border-t-0">
      {/* Header & Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E8EB] px-4 py-3">
        <div className="flex items-center gap-1.5 rounded-xl bg-[#F2F4F6] p-1">
          <button
            type="button"
            onClick={() => setActiveTab('react')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              activeTab === 'react'
                ? 'bg-white text-[#191F28] shadow-sm'
                : 'text-[#4E5968] hover:text-[#191F28]'
            }`}
          >
            <Code2 className="h-3.5 w-3.5 text-[#3182F6]" />
            React + Tailwind
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('html')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              activeTab === 'html'
                ? 'bg-white text-[#191F28] shadow-sm'
                : 'text-[#4E5968] hover:text-[#191F28]'
            }`}
          >
            <FileCode2 className="h-3.5 w-3.5 text-[#3182F6]" />
            순수 HTML + CSS + JS
          </button>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition active:scale-95 ${
            copied
              ? 'bg-[#E8F3FF] text-[#1B64DA]'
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
              코드 복사
            </>
          )}
        </button>
      </div>

      {/* File Meta Strip */}
      <div className="flex items-center justify-between border-b border-[#2A3241] bg-[#161B24] px-4 py-2 text-[11px] text-[#8B95A1]">
        <span className="font-mono">
          {activeTab === 'react' ? `${pattern.id}.tsx` : `${pattern.id}.html`}
        </span>
        <span>{lines.length} lines</span>
      </div>

      {/* Code Area */}
      <div className="flex-1 overflow-auto bg-[#1E2532] p-4 font-mono text-[12px] leading-relaxed text-[#E5E8EB]">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => (
              <tr key={idx} className="hover:bg-white/[0.03]">
                <td className="w-8 select-none pr-3 text-right text-[11px] text-[#6B7684]">
                  {idx + 1}
                </td>
                <td className="whitespace-pre text-[#F2F4F6]">{line || ' '}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
