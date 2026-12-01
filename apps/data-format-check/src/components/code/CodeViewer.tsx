import { useState } from 'react';
import { Check, Code2, Copy, Terminal } from 'lucide-react';
import type { DataFormatPattern } from '../../data/dataFormatPatterns';

interface CodeViewerProps {
  pattern: DataFormatPattern;
}

export function CodeViewer({ pattern }: CodeViewerProps) {
  const [lang, setLang] = useState<'ts' | 'js'>('ts');
  const [copied, setCopied] = useState(false);

  const activeCode = lang === 'ts' ? pattern.tsSnippet : pattern.jsSnippet;
  const lines = activeCode.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <aside className="flex w-full flex-col border-t xl:border-t-0 xl:border-l border-[#E5E8EB] bg-white xl:w-[420px] 2xl:w-[460px] shrink-0">
      {/* Code Header & Language Tabs */}
      <div className="flex items-center justify-between border-b border-[#E5E8EB] px-4 py-3.5">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E8F3FF] text-[#3182F6]">
            <Code2 className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-[#191F28]">검증 · 포맷 유틸리티 코드</h3>
            <p className="text-[11px] text-[#8B95A1]">외부 패키지 없이 즉시 실행</p>
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-xl bg-[#F2F4F6] p-1">
          <button
            type="button"
            onClick={() => setLang('ts')}
            className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
              lang === 'ts'
                ? 'bg-white text-[#3182F6] shadow-sm'
                : 'text-[#6B7684] hover:text-[#191F28]'
            }`}
          >
            TypeScript
          </button>
          <button
            type="button"
            onClick={() => setLang('js')}
            className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
              lang === 'js'
                ? 'bg-white text-[#3182F6] shadow-sm'
                : 'text-[#6B7684] hover:text-[#191F28]'
            }`}
          >
            Vanilla JS
          </button>
        </div>
      </div>

      {/* File Bar + Copy CTA */}
      <div className="flex items-center justify-between bg-[#191F28] px-4 py-2.5 text-xs text-[#D1D6DB]">
        <span className="font-mono text-[11px] text-[#8B95A1]">
          {pattern.id.replace('-', '_')}.{lang}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
            copied
              ? 'bg-[#00B37E] text-white'
              : 'bg-[#3182F6] text-white hover:bg-[#1B64DA]'
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" />
              복사 완료
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              코드 복사
            </>
          )}
        </button>
      </div>

      {/* Code Body */}
      <div className="flex-1 overflow-auto bg-[#1E242D] p-4 font-mono text-[12px] leading-relaxed text-[#E5E8EB]">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, i) => (
              <tr key={i} className="hover:bg-white/5">
                <td className="w-8 select-none pr-3 text-right text-[11px] text-[#6B7684] align-top">
                  {i + 1}
                </td>
                <td className="whitespace-pre text-[#F2F4F6]">{line || ' '}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Usage Footer */}
      <div className="border-t border-[#E5E8EB] bg-[#F9FAFB] px-4 py-3 text-[11px] text-[#4E5968]">
        <div className="flex items-start gap-2">
          <Terminal className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3182F6]" />
          <p className="leading-relaxed">
            순수 표준 문법(<code className="font-mono text-[#191F28]">RegExp</code>,{' '}
            <code className="font-mono text-[#191F28]">Date</code>,{' '}
            <code className="font-mono text-[#191F28]">Intl.NumberFormat</code>)만 사용하여 React 폼 검증과 Node.js API DTO 검증에 모두 붙여넣어 바로 사용할 수 있습니다.
          </p>
        </div>
      </div>
    </aside>
  );
}
