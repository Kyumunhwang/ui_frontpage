import { useEffect, useState } from 'react';
import { Keyboard } from 'lucide-react';
import type { DemoProps } from '../../../data/homepageEffects';

const PHRASES = [
  'AI가 만든 홈페이지 맞아요?',
  '복사 한 번으로 60fps 모션 적용.',
  '브랜드의 첫 문장에 호기심을 더하세요.',
];

export function TypewriterDemo({ replayKey, speed }: DemoProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setPhraseIndex(0);
    setCharIndex(0);
    setIsDeleting(false);
  }, [replayKey]);

  useEffect(() => {
    const currentText = PHRASES[phraseIndex];
    const typeDelay = Math.max(22, Math.round(72 / speed));
    const deleteDelay = Math.max(16, Math.round(36 / speed));
    const pauseDelay = Math.round(1450 / speed);

    const delay = isDeleting
      ? deleteDelay
      : charIndex === currentText.length
      ? pauseDelay
      : typeDelay;

    const timer = window.setTimeout(() => {
      if (!isDeleting && charIndex < currentText.length) {
        setCharIndex((c) => c + 1);
      } else if (!isDeleting && charIndex === currentText.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIndex > 0) {
        setCharIndex((c) => c - 1);
      } else {
        setIsDeleting(false);
        setPhraseIndex((idx) => (idx + 1) % PHRASES.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charIndex, isDeleting, phraseIndex, speed]);

  const displayed = PHRASES[phraseIndex].slice(0, charIndex);

  return (
    <div className="flex min-h-[390px] flex-col justify-between bg-white p-7">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2F4F6] px-3 py-1 text-xs font-bold text-[#4E5968]">
          <Keyboard className="h-3.5 w-3.5 text-[#3182F6]" />
          실시간 대화형 헤드라인
        </span>
        <span className="font-mono text-xs text-[#8B95A1]">
          문구 {phraseIndex + 1} / {PHRASES.length}
        </span>
      </div>

      <div className="my-auto rounded-3xl border border-[#E5E8EB] bg-[#F8FAFC] p-8">
        <p className="text-xs font-semibold text-[#3182F6]">
          INTERACTIVE PROMPT COPY
        </p>
        <div className="mt-3 min-h-[96px] flex items-center">
          <h2 className="text-2xl font-black leading-snug tracking-tight text-[#191F28] sm:text-3xl">
            {displayed}
            <span
              aria-hidden="true"
              className="animate-caret ml-1 inline-block h-7 w-[3px] rounded-full bg-[#3182F6] align-middle"
            />
          </h2>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {PHRASES.map((phrase, idx) => (
            <button
              key={phrase}
              type="button"
              onClick={() => {
                setPhraseIndex(idx);
                setCharIndex(0);
                setIsDeleting(false);
              }}
              className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                phraseIndex === idx
                  ? 'bg-[#3182F6] text-white'
                  : 'bg-white text-[#4E5968] border border-[#E5E8EB] hover:border-[#3182F6]'
              }`}
            >
              문구 0{idx + 1}
            </button>
          ))}
        </div>
      </div>

      <p className="text-center text-xs text-[#8B95A1]">
        문구 길이가 바뀌어도 <code className="font-mono text-[#4E5968]">min-h-[96px]</code>로
        하단 레이아웃 밀림 현상을 방지합니다.
      </p>
    </div>
  );
}
