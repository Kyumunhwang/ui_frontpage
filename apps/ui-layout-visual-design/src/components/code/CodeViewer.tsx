import { useState } from 'react';
import { Copy, Check, Code2, FileCode2 } from 'lucide-react';
import type { HomepageEffect } from '../../data/homepageEffects';

interface CodeViewerProps {
  effect: HomepageEffect;
}

type CodeTab = 'react' | 'html';

export function CodeViewer({ effect }: CodeViewerProps) {
  const [activeTab, setActiveTab] = useState<CodeTab>('react');
  const [copied, setCopied] = useState(false);

  const code = activeTab === 'react' ? effect.reactCode : effect.htmlCode;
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
    <aside className="flex h-full w-full flex-col border-t border-[#E5E8EB] bg-[#141820] text-slate-100 xl:w-[440px] xl:shrink-0 xl:border-l xl:border-t-0 2xl:w-[490px]">
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3.5">
        <div className="flex items-center gap-2">
          <Code2 className="h-4 w-4 text-[#3182F6]" />
          <span className="text-xs font-bold tracking-tight text-white">
            실무 적용 스니펫
          </span>
          <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[10px] text-slate-300">
            {effect.id} · {effect.slug}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all active:scale-95 ${
            copied
              ? 'bg-emerald-500 text-white'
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

      {/* Language Tabs */}
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#1B202B] px-4 py-2">
        <button
          type="button"
          onClick={() => setActiveTab('react')}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
            activeTab === 'react'
              ? 'bg-[#3182F6]/20 text-[#60A5FA] ring-1 ring-[#3182F6]/40'
              : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
          }`}
        >
          <FileCode2 className="h-3.5 w-3.5" />
          React + Tailwind
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('html')}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
            activeTab === 'html'
              ? 'bg-[#3182F6]/20 text-[#60A5FA] ring-1 ring-[#3182F6]/40'
              : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
          }`}
        >
          <FileCode2 className="h-3.5 w-3.5" />
          순수 HTML + CSS + JS
        </button>
      </div>

      {/* Code Block */}
      <div className="code-scrollbar flex-1 overflow-auto p-4 font-mono text-[12px] leading-[1.65]">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, index) => (
              <tr key={index} className="hover:bg-white/[0.03]">
                <td className="w-9 select-none pr-3 text-right text-[11px] text-slate-600">
                  {index + 1}
                </td>
                <td className="whitespace-pre text-slate-200">{line || ' '}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Bottom Notice */}
      <div className="border-t border-white/10 bg-[#1B202B] px-4 py-3 text-[11px] text-slate-400">
        {activeTab === 'react' ? (
          <span>
            별도 패키지 설치 없이 <strong className="text-slate-200">React 18 + Tailwind CSS</strong> 프로젝트에 바로 붙여넣어 사용할 수 있습니다.
          </span>
        ) : (
          <span>
            빌드 도구 없이 <strong className="text-slate-200">.html 파일</strong>로 저장하면 브라우저에서 즉시 실행됩니다.
          </span>
        )}
      </div>
    </aside>
  );
}
