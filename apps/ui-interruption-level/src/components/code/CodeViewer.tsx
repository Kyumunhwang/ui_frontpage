import { useEffect, useState } from 'react';
import { Check, Copy, Code2, ArrowRightLeft } from 'lucide-react';
import {
  FeedbackPattern,
  PATTERN_MAP,
  PatternId,
} from '../../data/feedbackGuidePatterns';

interface CodeViewerProps {
  pattern: FeedbackPattern;
  onSelectPattern: (id: PatternId) => void;
}

type CodeTab = 'react' | 'html';

export function CodeViewer({ pattern, onSelectPattern }: CodeViewerProps) {
  const [activeTab, setActiveTab] = useState<CodeTab>('react');
  const [copied, setCopied] = useState(false);

  const code = activeTab === 'react' ? pattern.reactCode : pattern.htmlCode;
  const lines = code.split('\n');
  const alternative = PATTERN_MAP[pattern.alternativePattern.id];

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
    <aside className="flex h-full w-full flex-col border-t border-[#E5E8EB] bg-white xl:w-[460px] xl:shrink-0 xl:border-l xl:border-t-0">
      {/* Code Header & Tab Bar */}
      <div className="border-b border-[#F2F4F6] px-5 py-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Code2 className="h-4 w-4 text-[#3182F6]" />
            <h3 className="text-sm font-bold text-[#191F28]">
              복사용 프로덕션 코드
            </h3>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
              copied
                ? 'bg-[#E6F8F3] text-[#008A68]'
                : 'bg-[#3182F6] text-white hover:bg-[#1B64DA]'
            }`}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>복사 완료</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>코드 복사</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-1.5 rounded-xl bg-[#F2F4F6] p-1">
          <button
            type="button"
            onClick={() => setActiveTab('react')}
            className={`rounded-lg py-1.5 text-xs font-semibold transition ${
              activeTab === 'react'
                ? 'bg-white text-[#191F28] shadow-sm'
                : 'text-[#4E5968] hover:text-[#191F28]'
            }`}
          >
            React + Tailwind
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('html')}
            className={`rounded-lg py-1.5 text-xs font-semibold transition ${
              activeTab === 'html'
                ? 'bg-white text-[#191F28] shadow-sm'
                : 'text-[#4E5968] hover:text-[#191F28]'
            }`}
          >
            순수 HTML + CSS + JS
          </button>
        </div>
      </div>

      {/* Code Canvas */}
      <div className="custom-scrollbar flex-1 overflow-auto bg-[#161B22] p-4 font-mono text-[12px] leading-[1.65] text-[#E6EDF3]">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, index) => (
              <tr key={`${pattern.id}-${activeTab}-${index}`} className="align-top">
                <td className="w-8 select-none pr-3 text-right text-[11px] text-[#6E7681]">
                  {index + 1}
                </td>
                <td className="whitespace-pre text-[#E6EDF3]">
                  {line.length > 0 ? line : ' '}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pattern Switching Helper */}
      <div className="border-t border-[#E5E8EB] bg-[#F9FAFB] p-4">
        <div className="flex items-start justify-between gap-3 rounded-2xl border border-[#E5E8EB] bg-white p-3.5">
          <div>
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#3182F6]">
              <ArrowRightLeft className="h-3.5 w-3.5" />
              <span>대안 패턴 비교 추천</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[#4E5968]">
              {pattern.alternativePattern.reason}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectPattern(alternative.id)}
            className="shrink-0 rounded-xl bg-[#E8F3FF] px-3 py-1.5 text-xs font-bold text-[#1B64DA] transition hover:bg-[#D6E8FF]"
          >
            {alternative.number} {alternative.titleKo}
          </button>
        </div>
      </div>
    </aside>
  );
}
