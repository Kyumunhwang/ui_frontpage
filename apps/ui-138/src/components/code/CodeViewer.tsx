import { useState } from 'react';
import { Check, Code2, Copy, Sparkles } from 'lucide-react';
import type { MotionPattern, ThemeCategoryMeta } from '../../data/types';

interface CodeViewerProps {
  theme: ThemeCategoryMeta;
  pattern: MotionPattern | null;
}

type CodeTab = 'react' | 'html';

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }
}

export function CodeViewer({ theme, pattern }: CodeViewerProps) {
  const [activeTab, setActiveTab] = useState<CodeTab>('react');
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const fallbackPrompt = `React + TypeScript + Tailwind CSS로 Toss 스타일(#3182F6 블루 액센트)의 '${theme.titleKo} (${theme.titleEn})' 패턴 ${theme.patternCount}종(${theme.patternStubs.map((s) => `${s.titleKo}(${s.titleEn})`).join(', ')})을 외부 모션 라이브러리 없이 순수 React Hooks + CSS + SVG로 구현해줘.`;

  const fallbackReact = `// Step 2 확장 예정: ${theme.titleKo} (${theme.titleEn})
// 포함 패턴 (${theme.patternCount}종):
${theme.patternStubs.map((s) => `// ${s.number}. ${s.titleKo} (${s.titleEn})`).join('\n')}

export function Theme${theme.number}Stub() {
  return (
    <div className="rounded-2xl border border-slate-800 bg-[#0F141D] p-5 text-white">
      <h3 className="text-sm font-bold">${theme.titleKo}</h3>
      <p className="mt-1 text-xs text-slate-400">
        상단 바이브코딩 지시문 복사 버튼을 눌러 즉시 컴포넌트를 생성할 수 있습니다.
      </p>
    </div>
  );
}`;

  const fallbackHtml = `<!-- Step 2 확장 예정: ${theme.titleKo} (${theme.titleEn}) -->
<section class="theme-stub">
  <h3>${theme.titleKo}</h3>
  <p>상단 [바이브코딩 지시문 복사] 버튼으로 즉시 생성 가능합니다.</p>
</section>`;

  const vibePrompt = pattern ? pattern.vibePrompt : fallbackPrompt;
  const code = pattern
    ? activeTab === 'react'
      ? pattern.reactCode
      : pattern.htmlCode
    : activeTab === 'react'
      ? fallbackReact
      : fallbackHtml;

  const lines = code.split('\n');

  const handleCopyCode = async () => {
    await copyText(code);
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 1800);
  };

  const handleCopyPrompt = async () => {
    await copyText(vibePrompt);
    setCopiedPrompt(true);
    window.setTimeout(() => setCopiedPrompt(false), 1800);
  };

  return (
    <section className="flex h-full flex-col border-l border-[#E5E8EB] bg-white dark:border-[#262B35] dark:bg-[#15181E] xl:w-[440px] xl:shrink-0 2xl:w-[490px]">
      {/* Vibe Coding Prompt Card */}
      <div className="border-b border-[#E5E8EB] bg-[#F8FBFF] px-4 py-3.5 dark:border-[#262B35] dark:bg-[#181C24]">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1B64DA] dark:text-[#60A5FA]">
            <Sparkles className="h-3.5 w-3.5" />
            바이브코딩 프롬프트
          </span>
          <button
            type="button"
            onClick={handleCopyPrompt}
            className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1 text-[11px] font-bold transition ${
              copiedPrompt
                ? 'bg-[#191F28] text-white dark:bg-emerald-600'
                : 'bg-[#E8F3FF] text-[#3182F6] hover:bg-[#D4E7FF] dark:bg-[#3182F6]/20 dark:text-[#60A5FA]'
            }`}
          >
            {copiedPrompt ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            {copiedPrompt ? '지시문 복사됨' : '바이브코딩 지시문 복사'}
          </button>
        </div>
        <p className="mt-2 line-clamp-3 rounded-xl border border-[#E5E8EB] bg-white p-2.5 text-[11.5px] leading-relaxed text-[#4E5968] dark:border-[#2C323D] dark:bg-[#12151B] dark:text-[#D1D5DB]">
          {vibePrompt}
        </p>
      </div>

      {/* Code Header & Tabs */}
      <div className="border-b border-[#E5E8EB] px-4 py-3.5 dark:border-[#262B35]">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E8F3FF] text-[#3182F6] dark:bg-[#3182F6]/20 dark:text-[#60A5FA]">
              <Code2 className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <h2 className="text-xs font-extrabold text-[#191F28] dark:text-white">
                복사용 코드 스니펫
              </h2>
              <p className="truncate text-[11px] text-[#8B95A1] dark:text-[#9CA3AF]">
                {pattern
                  ? `${pattern.number} · ${pattern.titleKo} (${pattern.titleEn})`
                  : `${theme.number} · ${theme.titleKo}`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyCode}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
              copiedCode
                ? 'bg-[#191F28] text-white dark:bg-emerald-600'
                : 'bg-[#3182F6] text-white hover:bg-[#1B64DA]'
            }`}
          >
            {copiedCode ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copiedCode ? '복사 완료' : '코드 복사'}
          </button>
        </div>

        <div className="mt-3 flex gap-1.5 rounded-xl bg-[#F2F4F6] p-1 dark:bg-[#12151B]">
          <button
            type="button"
            onClick={() => setActiveTab('react')}
            className={`flex-1 rounded-lg py-1.5 text-xs font-bold transition ${
              activeTab === 'react'
                ? 'bg-white text-[#3182F6] shadow-2xs dark:bg-[#1E222B] dark:text-[#60A5FA]'
                : 'text-[#6B7684] hover:text-[#191F28] dark:text-[#9CA3AF]'
            }`}
          >
            React + Tailwind
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('html')}
            className={`flex-1 rounded-lg py-1.5 text-xs font-bold transition ${
              activeTab === 'html'
                ? 'bg-white text-[#3182F6] shadow-2xs dark:bg-[#1E222B] dark:text-[#60A5FA]'
                : 'text-[#6B7684] hover:text-[#191F28] dark:text-[#9CA3AF]'
            }`}
          >
            순수 HTML + CSS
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
      <div className="border-t border-[#E5E8EB] bg-[#F9FAFB] px-4 py-2.5 text-[11px] text-[#6B7684] dark:border-[#262B35] dark:bg-[#12151B] dark:text-[#9CA3AF]">
        외부 모션·차트 라이브러리 없이 순수 React Hooks + CSS/SVG로 즉시 실행됩니다.
      </div>
    </section>
  );
}
