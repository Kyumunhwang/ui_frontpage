import React, { useState } from 'react';
import { Copy, Check, Code2, FileCode, Download } from 'lucide-react';
import { ResearchPattern } from '../../data/researchPatterns';

interface CodeViewerProps {
  pattern: ResearchPattern;
}

type CodeTab = 'react' | 'html';

export const CodeViewer: React.FC<CodeViewerProps> = ({ pattern }) => {
  const [activeTab, setActiveTab] = useState<CodeTab>('react');
  const [copied, setCopied] = useState(false);

  const code = activeTab === 'react' ? pattern.reactCode : pattern.htmlCode;
  const lines = code.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleDownload = () => {
    const ext = activeTab === 'react' ? 'tsx' : 'html';
    const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${pattern.id}.${ext}`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="w-full xl:w-[460px] 2xl:w-[500px] shrink-0 bg-white border-t xl:border-t-0 xl:border-l border-[#E5E8EB] flex flex-col xl:h-screen xl:sticky xl:top-0">
      {/* Code Panel Header */}
      <div className="px-5 py-4 border-b border-[#E5E8EB] space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4 text-[#3182F6]" />
            <h3 className="text-sm font-bold text-[#191F28]">
              복사용 프로덕션 코드
            </h3>
          </div>
          <span className="text-[11px] font-semibold text-[#8B95A1]">
            외부 라이브러리 없음
          </span>
        </div>

        {/* Language Tabs & Copy Action */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="inline-flex rounded-xl bg-[#F2F4F6] p-1">
            <button
              type="button"
              onClick={() => setActiveTab('react')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'react'
                  ? 'bg-white text-[#3182F6] shadow-xs'
                  : 'text-[#4E5968] hover:text-[#191F28]'
              }`}
            >
              <FileCode className="w-3.5 h-3.5" />
              React + Tailwind
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('html')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'html'
                  ? 'bg-white text-[#3182F6] shadow-xs'
                  : 'text-[#4E5968] hover:text-[#191F28]'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              HTML + CSS + JS
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleDownload}
              title="파일로 저장"
              className="p-2 rounded-xl border border-[#E5E8EB] bg-white hover:bg-[#F9FAFB] text-[#4E5968] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                copied
                  ? 'bg-emerald-500 text-white'
                  : 'bg-[#3182F6] text-white hover:bg-[#1B64DA]'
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
                  원클릭 복사
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Code Viewport */}
      <div className="flex-1 overflow-auto bg-[#191F28] text-[#E5E8EB] p-4 font-mono text-[12px] leading-relaxed">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => (
              <tr key={idx} className="hover:bg-white/5">
                <td className="select-none pr-4 text-right text-[#6B7684] align-top w-8 tabular-nums">
                  {idx + 1}
                </td>
                <td className="whitespace-pre text-[#F2F4F6]">{line || ' '}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer Note */}
      <div className="px-5 py-3 border-t border-[#E5E8EB] bg-[#F9FAFB] flex items-center justify-between text-[11px] text-[#4E5968]">
        <span>
          {activeTab === 'react'
            ? 'React 18+ · TypeScript · Tailwind CSS 호환'
            : '의존성 제로 · HTML 파일에 즉시 삽입 가능'}
        </span>
        <span className="font-mono text-[#8B95A1]">{lines.length}줄</span>
      </div>
    </section>
  );
};
