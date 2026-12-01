import React, { useEffect, useState } from 'react';
import { Check, Code2, Copy, FileCode } from 'lucide-react';
import { ModernPattern } from '../../data/modernPatterns';

interface CodeViewerProps {
  pattern: ModernPattern;
}

type CodeTab = 'react' | 'html';

export const CodeViewer: React.FC<CodeViewerProps> = ({ pattern }) => {
  const [activeTab, setActiveTab] = useState<CodeTab>('react');
  const [copied, setCopied] = useState(false);

  const code = activeTab === 'react' ? pattern.reactCode : pattern.htmlCode;
  const lines = code.split('\n');

  useEffect(() => {
    setCopied(false);
  }, [pattern.id, activeTab]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      aria-label="복사용 코드 패널"
      className="flex h-full flex-col rounded-[24px] bg-[#16181D] text-[#E5E8EB] shadow-[0_8px_28px_rgba(25,31,40,0.12)] overflow-hidden border border-white/[0.06]"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#1D2028] px-4 py-3">
        <div className="flex items-center gap-1.5 rounded-xl bg-[#111317] p-1">
          <button
            type="button"
            onClick={() => setActiveTab('react')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              activeTab === 'react'
                ? 'bg-[#3182F6] text-white shadow-sm'
                : 'text-[#8E95A2] hover:text-white'
            }`}
          >
            <Code2 className="h-3.5 w-3.5" />
            <span>React + Tailwind</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('html')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              activeTab === 'html'
                ? 'bg-[#3182F6] text-white shadow-sm'
                : 'text-[#8E95A2] hover:text-white'
            }`}
          >
            <FileCode className="h-3.5 w-3.5" />
            <span>HTML + CSS + JS</span>
          </button>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
            copied
              ? 'bg-[#10B981]/20 text-[#34D399]'
              : 'bg-white/[0.08] text-[#F2F4F6] hover:bg-white/[0.14]'
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" />
              <span>복사 완료!</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>코드 복사</span>
            </>
          )}
        </button>
      </div>

      {/* Sub-info strip */}
      <div className="flex items-center justify-between border-b border-white/[0.05] bg-[#181A20] px-4 py-2 text-[11px] text-[#8E95A2]">
        <span>
          {pattern.id}. {pattern.titleKo} ({pattern.titleEn})
        </span>
        <span className="tabular-nums">{lines.length} lines</span>
      </div>

      {/* Code Area */}
      <div className="custom-scrollbar flex-1 overflow-auto p-4 font-mono text-[12.5px] leading-[1.65]">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => (
              <tr key={idx} className="hover:bg-white/[0.03]">
                <td className="select-none pr-4 text-right text-[11px] text-[#555D6B] w-8 align-top tabular-nums">
                  {idx + 1}
                </td>
                <td className="whitespace-pre text-[#E2E8F0]">{line || ' '}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};
