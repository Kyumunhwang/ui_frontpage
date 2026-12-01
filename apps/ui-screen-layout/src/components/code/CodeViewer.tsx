import { useState } from 'react';
import { Check, Code2, Copy } from 'lucide-react';
import type { ScreenLayoutPattern } from '../../data/screenLayout12Patterns';

interface CodeViewerProps {
  pattern: ScreenLayoutPattern;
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
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="flex h-full flex-col border-l border-[#E5E8EB] bg-white xl:w-[440px] xl:shrink-0 2xl:w-[490px]">
      {/* Header & Tabs */}
      <div className="border-b border-[#E5E8EB] px-4 py-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E8F3FF] text-[#3182F6]">
              <Code2 className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-xs font-extrabold text-[#191F28]">복사용 코드 스니펫</h2>
              <p className="text-[11px] text-[#8B95A1]">
                {pattern.number} · {pattern.titleKo} ({pattern.titleEn})
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
              copied
                ? 'bg-[#191F28] text-white'
                : 'bg-[#3182F6] text-white hover:bg-[#1B64DA]'
            }`}
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? '복사 완료' : '코드 복사'}
          </button>
        </div>

        <div className="mt-3 flex gap-1.5 rounded-xl bg-[#F2F4F6] p-1">
          <button
            type="button"
            onClick={() => setActiveTab('react')}
            className={`flex-1 rounded-lg py-1.5 text-xs font-bold transition ${
              activeTab === 'react'
                ? 'bg-white text-[#3182F6] shadow-2xs'
                : 'text-[#6B7684] hover:text-[#191F28]'
            }`}
          >
            React + Tailwind
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('html')}
            className={`flex-1 rounded-lg py-1.5 text-xs font-bold transition ${
              activeTab === 'html'
                ? 'bg-white text-[#3182F6] shadow-2xs'
                : 'text-[#6B7684] hover:text-[#191F28]'
            }`}
          >
            순수 HTML + CSS + JS
          </button>
        </div>
      </div>

      {/* Code Block */}
      <div className="flex-1 overflow-auto bg-[#161B22] p-4 font-mono text-[12px] leading-relaxed text-[#E6EDF3]">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, index) => (
              <tr key={index} className="align-top">
                <td className="w-8 select-none pr-3 text-right text-[11px] text-[#6E7681]">
                  {index + 1}
                </td>
                <td className="whitespace-pre">{line || ' '}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer Note */}
      <div className="border-t border-[#E5E8EB] bg-[#F9FAFB] px-4 py-2.5 text-[11px] text-[#6B7684]">
        외부 UI 라이브러리 없이 순수 React + Tailwind 또는 Vanilla HTML/CSS/JS로 바로 실행됩니다.
      </div>
    </section>
  );
}
