import { useState } from 'react';
import { Copy, Check, Code2, BookOpen, AlertTriangle, BarChart3 } from 'lucide-react';
import type { OnboardingPattern } from '../../data/onboardingPatterns';

interface CodeViewerProps {
  pattern: OnboardingPattern;
}

type CodeTab = 'react' | 'html';
type PanelTab = 'code' | 'guide';

export function CodeViewer({ pattern }: CodeViewerProps) {
  const [panelTab, setPanelTab] = useState<PanelTab>('code');
  const [codeTab, setCodeTab] = useState<CodeTab>('react');
  const [copied, setCopied] = useState(false);

  const activeCode = codeTab === 'react' ? pattern.reactCode : pattern.htmlCode;
  const lines = activeCode.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = activeCode;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <aside className="flex h-full w-full flex-col overflow-hidden rounded-3xl border border-[#E5E8EB] bg-white shadow-sm">
      {/* Top Bar: Code vs UX Guide */}
      <div className="flex items-center justify-between border-b border-[#F2F4F6] px-4 py-3">
        <div className="flex rounded-xl bg-[#F2F4F6] p-1">
          <button
            type="button"
            onClick={() => setPanelTab('code')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              panelTab === 'code' ? 'bg-white text-[#191F28] shadow-sm' : 'text-[#4E5968]'
            }`}
          >
            <Code2 className="h-3.5 w-3.5 text-[#3182F6]" />
            복사용 코드
          </button>
          <button
            type="button"
            onClick={() => setPanelTab('guide')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              panelTab === 'guide' ? 'bg-white text-[#191F28] shadow-sm' : 'text-[#4E5968]'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5 text-[#3182F6]" />
            UX 가이드
          </button>
        </div>

        {panelTab === 'code' && (
          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
              copied
                ? 'bg-[#E6F9F0] text-[#00875A]'
                : 'bg-[#3182F6] text-white shadow-sm shadow-[#3182F6]/20 hover:bg-[#1B64DA]'
            }`}
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? '복사 완료!' : '코드 복사'}
          </button>
        )}
      </div>

      {panelTab === 'code' ? (
        <div className="flex min-h-0 flex-1 flex-col">
          {/* Format Switcher */}
          <div className="flex items-center justify-between border-b border-[#F2F4F6] bg-[#F9FAFB] px-4 py-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setCodeTab('react')}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                  codeTab === 'react'
                    ? 'bg-[#E8F3FF] text-[#3182F6]'
                    : 'text-[#8B95A1] hover:text-[#4E5968]'
                }`}
              >
                React + Tailwind
              </button>
              <button
                type="button"
                onClick={() => setCodeTab('html')}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                  codeTab === 'html'
                    ? 'bg-[#E8F3FF] text-[#3182F6]'
                    : 'text-[#8B95A1] hover:text-[#4E5968]'
                }`}
              >
                HTML + CSS + JS
              </button>
            </div>
            <span className="text-[11px] font-medium text-[#8B95A1]">{lines.length} lines</span>
          </div>

          {/* Dark Code Block */}
          <div className="min-h-0 flex-1 overflow-auto bg-[#161B22] p-4 font-mono text-[12px] leading-relaxed text-[#E6EDF3]">
            <table className="w-full border-collapse">
              <tbody>
                {lines.map((line, index) => (
                  <tr key={index} className="hover:bg-white/[0.04]">
                    <td className="w-9 select-none pr-3 text-right text-[11px] text-[#6E7681]">
                      {index + 1}
                    </td>
                    <td className="whitespace-pre text-[#E6EDF3]">{line || ' '}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          <div className="rounded-2xl bg-[#F9FAFB] p-4">
            <span className="text-[11px] font-bold text-[#3182F6]">언제 사용하나요?</span>
            <p className="mt-1.5 text-xs leading-relaxed text-[#333D4B]">{pattern.whenToUse}</p>
          </div>

          <div>
            <h4 className="flex items-center gap-1.5 text-xs font-extrabold text-[#191F28]">
              <Check className="h-4 w-4 text-[#3182F6]" />
              핵심 설계 원칙
            </h4>
            <ul className="mt-2.5 space-y-2">
              {pattern.uxPrinciples.map((principle) => (
                <li
                  key={principle}
                  className="flex items-start gap-2 rounded-xl bg-[#F5F9FF] px-3 py-2.5 text-xs leading-relaxed text-[#191F28]"
                >
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3182F6]" />
                  <span>{principle}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="flex items-center gap-1.5 text-xs font-extrabold text-[#191F28]">
              <AlertTriangle className="h-4 w-4 text-[#FF9F0A]" />
              피해야 할 안티패턴
            </h4>
            <ul className="mt-2.5 space-y-2">
              {pattern.avoidPitfalls.map((pitfall) => (
                <li
                  key={pitfall}
                  className="flex items-start gap-2 rounded-xl bg-[#FFF8EB] px-3 py-2.5 text-xs leading-relaxed text-[#4E5968]"
                >
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF9F0A]" />
                  <span>{pitfall}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E5E8EB] p-4">
            <h4 className="flex items-center gap-1.5 text-xs font-extrabold text-[#191F28]">
              <BarChart3 className="h-4 w-4 text-[#00B87C]" />
              핵심 성과 지표 (KPI)
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4E5968]">{pattern.metricsTip}</p>
          </div>
        </div>
      )}
    </aside>
  );
}
