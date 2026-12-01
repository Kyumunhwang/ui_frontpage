import { useState } from 'react';
import { Check, Code2, Copy } from 'lucide-react';
import type { AuthPatternMeta } from '../../data/auth12Patterns';

interface CodeViewerProps {
  pattern: AuthPatternMeta;
}

export function CodeViewer({ pattern }: CodeViewerProps) {
  const [tab, setTab] = useState<'react' | 'html'>('react');
  const [copied, setCopied] = useState(false);

  const code = tab === 'react' ? pattern.codeReact : pattern.codeHtml;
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
    <section className="flex h-full flex-col rounded-2xl border border-[#E5E8EB] bg-[#1E2532] text-white shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2">
          <Code2 className="h-4 w-4 text-[#3182F6]" />
          <span className="text-xs font-bold text-white/90">
            {pattern.number}. {pattern.title} 스니펫
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
            copied
              ? 'bg-[#00B386] text-white'
              : 'bg-white/10 text-white/90 hover:bg-[#3182F6]'
          }`}
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? '복사 완료!' : '코드 복사'}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 border-b border-white/10 bg-[#171D28] px-4 py-2">
        <button
          type="button"
          onClick={() => setTab('react')}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
            tab === 'react'
              ? 'bg-[#3182F6] text-white'
              : 'text-white/60 hover:text-white'
          }`}
        >
          React + Tailwind
        </button>
        <button
          type="button"
          onClick={() => setTab('html')}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
            tab === 'html'
              ? 'bg-[#3182F6] text-white'
              : 'text-white/60 hover:text-white'
          }`}
        >
          순수 HTML + CSS + JS
        </button>
      </div>

      {/* Code block */}
      <div className="flex-1 overflow-auto p-4 font-mono text-[12px] leading-relaxed">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => (
              <tr key={idx} className="hover:bg-white/5">
                <td className="w-9 select-none pr-3 text-right text-[11px] text-white/30 align-top">
                  {idx + 1}
                </td>
                <td className="whitespace-pre text-[#E5E8EB]">{line || ' '}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
