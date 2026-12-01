import { useState } from 'react';
import { Check, Code2, Copy, FileCode2 } from 'lucide-react';
import { ButtonStatePattern } from '../../data/buttonStatePatterns';

interface CodeViewerProps {
  pattern: ButtonStatePattern;
  onCopySuccess?: (tab: CodeTab) => void;
}

type CodeTab = 'reactTailwind' | 'htmlCssJs';

export function CodeViewer({ pattern, onCopySuccess }: CodeViewerProps) {
  const [activeTab, setActiveTab] = useState<CodeTab>('reactTailwind');
  const [copied, setCopied] = useState(false);

  const code = pattern.codeSnippets[activeTab];
  const lines = code.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    onCopySuccess?.(activeTab);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <aside className="flex w-full shrink-0 flex-col border-t border-[#E5E8EB] bg-white xl:sticky xl:top-0 xl:h-screen xl:w-[440px] xl:border-l xl:border-t-0 2xl:w-[490px]">
      {/* Panel Header */}
      <div className="flex items-center justify-between border-b border-[#F2F4F6] px-5 py-4">
        <div className="flex items-center gap-2">
          <Code2 className="h-4 w-4 text-[#3182F6]" aria-hidden="true" />
          <div>
            <h3 className="text-sm font-bold text-[#191F28]">
              {pattern.number} {pattern.titleKo} 코드 스니펫
            </h3>
            <p className="text-[11px] text-[#8B95A1]">복사 즉시 프로젝트에 적용 가능</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-150 active:scale-[0.96] ${
            copied
              ? 'bg-[#00B36B] text-white shadow-[0_4px_10px_rgba(0,179,107,0.25)]'
              : 'bg-[#3182F6] text-white shadow-[0_4px_10px_rgba(49,130,246,0.22)] hover:bg-[#1B64DA]'
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 stroke-[2.75]" aria-hidden="true" />
              <span>복사됨!</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>코드 복사</span>
            </>
          )}
        </button>
      </div>

      {/* Format Tabs */}
      <div className="flex items-center gap-1.5 border-b border-[#F2F4F6] bg-[#F9FAFB] px-4 py-2.5">
        <button
          type="button"
          onClick={() => {
            setActiveTab('reactTailwind');
            setCopied(false);
          }}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
            activeTab === 'reactTailwind'
              ? 'bg-white text-[#3182F6] shadow-sm ring-1 ring-[#E5E8EB]'
              : 'text-[#6B7684] hover:text-[#191F28]'
          }`}
        >
          <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>React + Tailwind</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTab('htmlCssJs');
            setCopied(false);
          }}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
            activeTab === 'htmlCssJs'
              ? 'bg-white text-[#3182F6] shadow-sm ring-1 ring-[#E5E8EB]'
              : 'text-[#6B7684] hover:text-[#191F28]'
          }`}
        >
          <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>HTML + CSS + JS</span>
        </button>
      </div>

      {/* Code Block */}
      <div className="custom-scrollbar relative flex-1 overflow-auto bg-[#191F28] p-4 font-mono text-[12.5px] leading-[1.65] text-[#E5E8EB]">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => (
              <tr key={`${activeTab}-${idx}`} className="hover:bg-white/[0.03]">
                <td className="w-8 select-none pr-4 text-right text-[11px] text-[#6B7684]">
                  {idx + 1}
                </td>
                <td className="whitespace-pre text-[#F2F4F6]">{line || ' '}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer Metadata */}
      <div className="flex items-center justify-between border-t border-[#E5E8EB] bg-[#F9FAFB] px-5 py-3 text-[11px] text-[#6B7684]">
        <span>
          {activeTab === 'reactTailwind'
            ? 'TSX · Tailwind CSS v3/v4 호환'
            : 'Vanilla HTML5 · CSS3 · ES6'}
        </span>
        <span className="font-mono font-medium text-[#8B95A1]">
          {lines.length} lines
        </span>
      </div>
    </aside>
  );
}
