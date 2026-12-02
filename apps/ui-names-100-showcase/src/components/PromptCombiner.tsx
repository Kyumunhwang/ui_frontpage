import React, { useMemo, useState } from 'react';
import { Check, Copy, Sparkles, Trash2, Wand2 } from 'lucide-react';
import { PROMPT_PRESETS, UI_NAMES_100, UiNameItem } from '../data/uiNames100';

interface PromptCombinerProps {
  selectedNums: number[];
  onToggleNum: (num: number) => void;
  onSetNums: (nums: number[]) => void;
  onClear: () => void;
  onCopySuccess: (message: string) => void;
}

type StackOption = 'React + Tailwind CSS' | 'Next.js App Router' | 'HTML + CSS + JS';
type StyleOption = 'Toss 스타일 (화이트 + #3182F6)' | '다크 모던 SaaS' | '미니멀 에디토리얼';

export const PromptCombiner: React.FC<PromptCombinerProps> = ({
  selectedNums,
  onToggleNum,
  onSetNums,
  onClear,
  onCopySuccess,
}) => {
  const [stack, setStack] = useState<StackOption>('React + Tailwind CSS');
  const [styleTone, setStyleTone] = useState<StyleOption>('Toss 스타일 (화이트 + #3182F6)');
  const [extraRequest, setExtraRequest] = useState('');
  const [copied, setCopied] = useState(false);

  const selectedItems = useMemo(
    () =>
      selectedNums
        .map((n) => UI_NAMES_100.find((item) => item.num === n))
        .filter((item): item is UiNameItem => Boolean(item)),
    [selectedNums]
  );

  const generatedPrompt = useMemo(() => {
    const matchedPreset = PROMPT_PRESETS.find(
      (preset) =>
        preset.itemNums.length === selectedNums.length &&
        preset.itemNums.every((n, idx) => selectedNums[idx] === n)
    );

    if (selectedItems.length === 0) {
      return `기준 UI 용어를 아래 카드에서 [+ 조합 담기]로 선택하거나 추천 프리셋을 눌러 문장을 만들어 보세요.\n예시: "맨 위에 히어로, 그 아래 3열 그리드, 후기는 캐러셀, 구매 버튼은 하단 고정으로 만들어줘."`;
    }

    const termList = selectedItems
      .map((item) => `${item.nameKo}(${item.nameEn})`)
      .join(', ');

    const coreSentence = matchedPreset
      ? matchedPreset.sentence
      : `${termList} 요소를 조화롭게 조합해서 화면을 구성해줘.`;

    const lines = [
      `[${stack} · ${styleTone}]`,
      coreSentence,
      '',
      '포함할 UI 패턴 스펙:',
      ...selectedItems.map(
        (item) => `- ${item.code}. ${item.nameKo} (${item.nameEn}): ${item.whenToUse}`
      ),
    ];

    if (extraRequest.trim()) {
      lines.push('', `추가 요구사항: ${extraRequest.trim()}`);
    }

    return lines.join('\n');
  }, [selectedItems, selectedNums, stack, styleTone, extraRequest]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedPrompt);
      setCopied(true);
      onCopySuccess('문장 조합기 프롬프트가 클립보드에 복사되었습니다.');
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onCopySuccess('클립보드 복사에 실패했습니다.');
    }
  };

  return (
    <section
      id="prompt-combiner"
      className="mb-8 rounded-3xl border border-[#E5E8EB] bg-white p-5 shadow-sm dark:border-[#262B35] dark:bg-[#181B21] sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F2F4F6] pb-4 dark:border-[#262B35]">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#E8F3FF] text-[#3182F6] dark:bg-[#3182F6]/20 dark:text-[#60A5FA]">
            <Wand2 className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-[#191F28] dark:text-white sm:text-lg">
              바이브코딩 문장 조합기 (Prompt Combiner)
            </h2>
            <p className="text-xs text-[#6B7684] dark:text-[#9CA3AF]">
              생김새를 길게 설명하는 대신 UI 이름을 조합하면 AI가 원하는 화면에 훨씬 가깝게 만들어 줍니다.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {PROMPT_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => onSetNums(preset.itemNums)}
              className="inline-flex items-center gap-1 rounded-full border border-[#E5E8EB] bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-[#4E5968] transition hover:border-[#3182F6] hover:bg-[#E8F3FF] hover:text-[#3182F6] dark:border-[#2C323D] dark:bg-[#20242C] dark:text-[#D1D5DB]"
            >
              <Sparkles className="h-3 w-3 text-[#F59E0B]" />
              {preset.badge}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-5 lg:grid-cols-12">
        {/* Left Controls */}
        <div className="space-y-4 lg:col-span-5">
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-xs font-bold text-[#4E5968] dark:text-[#D1D5DB]">
                선택된 UI 이름 ({selectedItems.length}개)
              </span>
              {selectedItems.length > 0 && (
                <button
                  type="button"
                  onClick={onClear}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#8B95A1] hover:text-[#F04452]"
                >
                  <Trash2 className="h-3 w-3" />
                  비우기
                </button>
              )}
            </div>
            <div className="flex min-h-[52px] flex-wrap items-center gap-1.5 rounded-2xl border border-dashed border-[#D1D6DB] bg-[#F9FAFB] p-2.5 dark:border-[#2C323D] dark:bg-[#12151B]">
              {selectedItems.length === 0 ? (
                <span className="text-xs text-[#8B95A1]">
                  아래 100개 카드에서 <strong>+ 조합</strong> 버튼을 눌러 담아보세요.
                </span>
              ) : (
                selectedItems.map((item) => (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => onToggleNum(item.num)}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#E8F3FF] px-2.5 py-1 text-xs font-bold text-[#3182F6] hover:bg-[#D5E8FF] dark:bg-[#3182F6]/20 dark:text-[#60A5FA]"
                  >
                    <span className="opacity-70">{item.code}</span>
                    <span>{item.nameKo}</span>
                    <span className="ml-0.5">×</span>
                  </button>
                ))
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-xs font-bold text-[#4E5968] dark:text-[#D1D5DB]">
                기술 스택
              </span>
              <select
                value={stack}
                onChange={(e) => setStack(e.target.value as StackOption)}
                className="w-full rounded-xl border border-[#E5E8EB] bg-white px-3 py-2 text-xs font-semibold outline-none focus:border-[#3182F6] dark:border-[#2C323D] dark:bg-[#20242C] dark:text-white"
              >
                <option value="React + Tailwind CSS">React + Tailwind CSS</option>
                <option value="Next.js App Router">Next.js App Router</option>
                <option value="HTML + CSS + JS">HTML + CSS + JS</option>
              </select>
            </label>

            <label className="block">
              <span className="mb-1 block text-xs font-bold text-[#4E5968] dark:text-[#D1D5DB]">
                디자인 톤
              </span>
              <select
                value={styleTone}
                onChange={(e) => setStyleTone(e.target.value as StyleOption)}
                className="w-full rounded-xl border border-[#E5E8EB] bg-white px-3 py-2 text-xs font-semibold outline-none focus:border-[#3182F6] dark:border-[#2C323D] dark:bg-[#20242C] dark:text-white"
              >
                <option value="Toss 스타일 (화이트 + #3182F6)">Toss 스타일 (화이트 + #3182F6)</option>
                <option value="다크 모던 SaaS">다크 모던 SaaS</option>
                <option value="미니멀 에디토리얼">미니멀 에디토리얼</option>
              </select>
            </label>
          </div>

          <label className="block">
            <span className="mb-1 block text-xs font-bold text-[#4E5968] dark:text-[#D1D5DB]">
              도메인 / 추가 요청 (선택)
            </span>
            <input
              type="text"
              value={extraRequest}
              onChange={(e) => setExtraRequest(e.target.value)}
              placeholder="예: 모바일 우선 반응형, 접근성 aria 속성 포함"
              className="w-full rounded-xl border border-[#E5E8EB] bg-white px-3 py-2 text-xs outline-none focus:border-[#3182F6] dark:border-[#2C323D] dark:bg-[#20242C] dark:text-white"
            />
          </label>
        </div>

        {/* Right Generated Output */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#E5E8EB] bg-[#F8FAFC] p-4 dark:border-[#2C323D] dark:bg-[#12151B] lg:col-span-7">
          <pre className="max-h-48 overflow-y-auto whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#333D4B] dark:text-[#D1D5DB]">
            {generatedPrompt}
          </pre>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E8EB] pt-3 dark:border-[#262B35]">
            <span className="text-[11px] font-medium text-[#8B95A1]">
              ChatGPT · Claude · Gemini · Cursor에 그대로 붙여넣으세요
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#3182F6] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#1B64DA]"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? '복사 완료!' : '조합 프롬프트 복사'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
