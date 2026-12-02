import React, { useEffect, useState } from 'react';
import { Check, Code2, Copy, Plus, Sparkles, X } from 'lucide-react';
import { UiNameItem } from '../data/uiNames100';
import { MiniUiDemo } from './MiniUiDemo';

interface DetailInspectorModalProps {
  item: UiNameItem | null;
  isInCombiner: boolean;
  onToggleCombiner: (num: number) => void;
  onClose: () => void;
  onCopySuccess: (message: string) => void;
}

export const DetailInspectorModal: React.FC<DetailInspectorModalProps> = ({
  item,
  isInCombiner,
  onToggleCombiner,
  onClose,
  onCopySuccess,
}) => {
  const [codeTab, setCodeTab] = useState<'react' | 'html'>('react');
  const [copiedType, setCopiedType] = useState<'code' | 'prompt' | null>(null);

  useEffect(() => {
    if (!item) return;
    setCodeTab('react');
    setCopiedType(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const activeCode = codeTab === 'react' ? item.reactCode : item.htmlCode;

  const copyText = async (text: string, type: 'code' | 'prompt', msg: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(type);
      onCopySuccess(msg);
      setTimeout(() => setCopiedType(null), 1600);
    } catch {
      onCopySuccess('클립보드 복사에 실패했습니다.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.code} ${item.nameKo} 상세 보기`}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[#E5E8EB] bg-white shadow-2xl dark:border-[#2C323D] dark:bg-[#181B21]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E8EB] px-6 py-4 dark:border-[#262B35]">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-[#191F28] px-2 py-0.5 font-mono text-xs font-bold text-white dark:bg-[#3182F6]">
                #{item.code}
              </span>
              <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-bold text-[#92400E] dark:bg-[#F59E0B]/20 dark:text-[#FCD34D]">
                {item.subCategory}
              </span>
              {item.isVsPair && (
                <span className="rounded-full bg-[#E8F3FF] px-2.5 py-0.5 text-xs font-bold text-[#3182F6] dark:bg-[#3182F6]/20 dark:text-[#60A5FA]">
                  VS 비교 카드
                </span>
              )}
            </div>
            <h3 className="mt-2 text-xl font-extrabold text-[#191F28] dark:text-white">
              {item.nameKo}{' '}
              <span className="text-sm font-semibold text-[#8B95A1]">({item.nameEn})</span>
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="rounded-xl p-1.5 text-[#8B95A1] hover:bg-[#F2F4F6] hover:text-[#191F28] dark:hover:bg-[#232732] dark:hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-6 space-y-5">
          {/* Interactive Live Demo */}
          <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#E5E8EB] bg-[#FAF6EE] p-6 dark:border-[#2C323D] dark:bg-[#12151B]">
            <div className="scale-125 py-2">
              <MiniUiDemo num={item.num} />
            </div>
            {item.isVsPair && item.vsLeft && item.vsRight && (
              <div className="mt-2 flex items-center gap-2 text-xs font-semibold text-[#4E5968] dark:text-[#D1D5DB]">
                <span className="rounded-md bg-white px-2 py-0.5 shadow-sm dark:bg-[#232732]">
                  왼쪽: {item.vsLeft}
                </span>
                <span className="text-[#8B95A1]">vs</span>
                <span className="rounded-md bg-white px-2 py-0.5 shadow-sm dark:bg-[#232732]">
                  오른쪽: {item.vsRight}
                </span>
              </div>
            )}
          </div>

          {/* Description & When to use */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-[#F8FAFC] p-4 dark:bg-[#20242C]">
              <h4 className="text-xs font-bold text-[#3182F6]">핵심 정의</h4>
              <p className="mt-1 text-sm leading-relaxed text-[#333D4B] dark:text-[#E5E7EB]">
                {item.summary}
              </p>
            </div>
            <div className="rounded-2xl bg-[#F8FAFC] p-4 dark:bg-[#20242C]">
              <h4 className="text-xs font-bold text-[#F59E0B]">언제 쓰나요?</h4>
              <p className="mt-1 text-sm leading-relaxed text-[#333D4B] dark:text-[#E5E7EB]">
                {item.whenToUse}
              </p>
            </div>
          </div>

          {/* Vibe Prompt */}
          <div className="rounded-2xl border border-[#3182F6]/30 bg-[#E8F3FF]/50 p-4 dark:border-[#3182F6]/40 dark:bg-[#3182F6]/10">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3182F6] dark:text-[#60A5FA]">
                <Sparkles className="h-3.5 w-3.5" />
                AI에게 바로 시키는 바이브코딩 문장
              </span>
              <button
                type="button"
                onClick={() =>
                  copyText(
                    item.vibePrompt,
                    'prompt',
                    `"${item.nameKo}" AI 프롬프트가 복사되었습니다.`
                  )
                }
                className="inline-flex items-center gap-1 rounded-lg bg-[#3182F6] px-2.5 py-1 text-xs font-bold text-white hover:bg-[#1B64DA]"
              >
                {copiedType === 'prompt' ? (
                  <Check className="h-3 w-3" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
                {copiedType === 'prompt' ? '복사됨' : '프롬프트 복사'}
              </button>
            </div>
            <p className="mt-2 text-sm font-semibold text-[#191F28] dark:text-white">
              &ldquo;{item.vibePrompt}&rdquo;
            </p>
          </div>

          {/* Code Snippet */}
          <div className="overflow-hidden rounded-2xl border border-[#2C323D] bg-[#14171D]">
            <div className="flex items-center justify-between border-b border-[#2C323D] px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <Code2 className="h-4 w-4 text-[#60A5FA]" />
                <button
                  type="button"
                  onClick={() => setCodeTab('react')}
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                    codeTab === 'react'
                      ? 'bg-[#3182F6] text-white'
                      : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  React + Tailwind
                </button>
                <button
                  type="button"
                  onClick={() => setCodeTab('html')}
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                    codeTab === 'html'
                      ? 'bg-[#3182F6] text-white'
                      : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  HTML + CSS
                </button>
              </div>
              <button
                type="button"
                onClick={() =>
                  copyText(
                    activeCode,
                    'code',
                    `"${item.nameKo}" ${codeTab === 'react' ? 'React' : 'HTML'} 코드가 복사되었습니다.`
                  )
                }
                className="inline-flex items-center gap-1 rounded-lg bg-[#232732] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#2F3542]"
              >
                {copiedType === 'code' ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copiedType === 'code' ? '복사됨' : '코드 복사'}
              </button>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#E5E7EB]">
              <code>{activeCode}</code>
            </pre>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-[#E5E8EB] px-6 py-3 dark:border-[#262B35]">
          <span className="text-xs text-[#8B95A1]">
            카드 밖 데모 요소는 직접 클릭·입력해 볼 수 있습니다.
          </span>
          <button
            type="button"
            onClick={() => onToggleCombiner(item.num)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
              isInCombiner
                ? 'bg-[#191F28] text-white dark:bg-white dark:text-[#191F28]'
                : 'bg-[#F2F4F6] text-[#191F28] hover:bg-[#E5E8EB] dark:bg-[#232732] dark:text-white'
            }`}
          >
            {isInCombiner ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
            {isInCombiner ? '문장 조합기에 담김' : '문장 조합기에 담기'}
          </button>
        </div>
      </div>
    </div>
  );
};
