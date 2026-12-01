import { Check, Code2, Copy } from 'lucide-react';
import { useState } from 'react';
import { NavigationPattern } from '../../data/navigation12Patterns';

interface CodeViewerProps {
  pattern: NavigationPattern;
}

type CodeTab = 'react' | 'html';

export function CodeViewer({ pattern }: CodeViewerProps) {
  const [activeTab, setActiveTab] = useState<CodeTab>('react');
  const [copied, setCopied] = useState(false);

  const code = activeTab === 'react' ? pattern.reactCode : pattern.htmlCode;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <aside className="flex w-full shrink-0 flex-col border-t border-[#E5E8EB] bg-white xl:h-screen xl:w-[460px] xl:border-l xl:border-t-0">
      <div className="flex items-center justify-between border-b border-[#F2F4F6] px-5 py-3.5">
        <div className="flex items-center gap-2">
          <Code2 className="h-4 w-4 text-[#3182F6]" />
          <span className="text-[14px] font-bold text-[#191F28]">즉시 복사용 코드</span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[12.5px] font-semibold transition-all ${
            copied
              ? 'bg-[#ECFDF5] text-[#059669]'
              : 'bg-[#3182F6] text-white hover:bg-[#1B64DA]'
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
              <span>복사됨</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>코드 복사</span>
            </>
          )}
        </button>
      </div>

      {/* Format Tabs */}
      <div className="border-b border-[#F2F4F6] bg-[#FAFBFD] px-5 py-2.5">
        <div
          role="tablist"
          aria-label="코드 형식 선택"
          className="grid grid-cols-2 rounded-xl bg-[#EBEEF2] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'react'}
            onClick={() => setActiveTab('react')}
            className={`rounded-lg py-1.5 text-[12.5px] font-semibold transition-all ${
              activeTab === 'react'
                ? 'bg-white text-[#3182F6] shadow-xs'
                : 'text-[#4E5968] hover:text-[#191F28]'
            }`}
          >
            React + Tailwind
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'html'}
            onClick={() => setActiveTab('html')}
            className={`rounded-lg py-1.5 text-[12.5px] font-semibold transition-all ${
              activeTab === 'html'
                ? 'bg-white text-[#3182F6] shadow-xs'
                : 'text-[#4E5968] hover:text-[#191F28]'
            }`}
          >
            순수 HTML + CSS + JS
          </button>
        </div>
      </div>

      {/* Code Area */}
      <div className="flex-1 overflow-auto bg-[#161B22] p-4">
        <pre className="font-mono text-[12px] leading-[1.65] text-[#E6EDF3]">
          <code>{code}</code>
        </pre>
      </div>

      <div className="border-t border-[#E5E8EB] bg-[#FAFBFD] px-5 py-3 text-[11.5px] text-[#8B95A1]">
        {activeTab === 'react'
          ? '외부 라우팅/UI 라이브러리 없이 순수 React + Tailwind CSS만으로 즉시 실행됩니다.'
          : '프레임워크 없는 정적 HTML/바닐라 JS 환경에 그대로 붙여넣어 사용할 수 있습니다.'}
      </div>
    </aside>
  );
}
