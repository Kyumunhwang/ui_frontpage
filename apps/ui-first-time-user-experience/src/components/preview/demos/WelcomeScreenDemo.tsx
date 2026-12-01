import { useState } from 'react';
import { PartyPopper, Check, RotateCcw } from 'lucide-react';

interface WelcomeScreenDemoProps {
  onRestartFlow?: () => void;
}

const CONFETTI_PIECES = [
  { left: '12%', top: '12%', color: '#3182F6', size: 'h-2.5 w-2.5', delay: '0s' },
  { left: '24%', top: '8%', color: '#FF5A5F', size: 'h-2 w-3', delay: '0.08s' },
  { left: '38%', top: '16%', color: '#FFB400', size: 'h-2.5 w-2.5', delay: '0.15s' },
  { left: '54%', top: '10%', color: '#00B87C', size: 'h-2 w-2.5', delay: '0.04s' },
  { left: '70%', top: '14%', color: '#3182F6', size: 'h-3 w-2', delay: '0.12s' },
  { left: '84%', top: '10%', color: '#FF9F0A', size: 'h-2.5 w-2.5', delay: '0.18s' },
  { left: '20%', top: '26%', color: '#7C5DFA', size: 'h-2 w-2', delay: '0.22s' },
  { left: '78%', top: '24%', color: '#FF5A5F', size: 'h-2 w-2', delay: '0.1s' },
];

export function WelcomeScreenDemo({ onRestartFlow }: WelcomeScreenDemoProps) {
  const [burstKey, setBurstKey] = useState(0);
  const [started, setStarted] = useState(false);

  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden bg-white p-6 text-center">
      <div key={burstKey} className="pointer-events-none absolute inset-0">
        {CONFETTI_PIECES.map((piece, idx) => (
          <span
            key={idx}
            style={{
              left: piece.left,
              top: piece.top,
              backgroundColor: piece.color,
              animationDelay: piece.delay,
            }}
            className={`absolute rounded-sm animate-confettiFall ${piece.size}`}
          />
        ))}
      </div>

      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-[#8B95A1]">환영의 첫 인사</span>
        <button
          type="button"
          onClick={() => setBurstKey((k) => k + 1)}
          className="inline-flex items-center gap-1 rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-semibold text-[#4E5968] hover:bg-[#E5E8EB]"
        >
          <RotateCcw className="h-3 w-3" />
          축하 다시 보기
        </button>
      </div>

      <div className="my-auto flex flex-col items-center animate-popIn">
        <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-[#E8F3FF] text-[#3182F6]">
          <PartyPopper className="h-8 w-8" />
        </div>
        <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-[#191F28]">환영해요!</h2>
        <p className="mt-2 text-xs leading-relaxed text-[#4E5968]">
          디자인하는우디님을 위한 모든 준비가 끝났어요.
          <br />
          지금 바로 첫 경험을 시작해 보세요.
        </p>

        <div className="mt-5 w-full space-y-1.5 rounded-2xl bg-[#F9FAFB] p-3.5 text-left">
          {['간편 계정 연결 완료', '필수 약관 동의 완료', '맞춤 프로필 설정 완료'].map((label) => (
            <div key={label} className="flex items-center gap-2 text-xs font-medium text-[#4E5968]">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#3182F6] text-white">
                <Check className="h-2.5 w-2.5 stroke-[3]" />
              </span>
              {label}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <button
          type="button"
          onClick={() => setStarted(true)}
          className="w-full rounded-2xl bg-[#3182F6] py-3.5 text-sm font-bold text-white shadow-sm shadow-[#3182F6]/25 transition hover:bg-[#1B64DA]"
        >
          {started ? '메인 홈으로 이동 중 ✨' : '시작하기'}
        </button>
        {onRestartFlow && (
          <button
            type="button"
            onClick={onRestartFlow}
            className="w-full rounded-xl py-2 text-xs font-semibold text-[#8B95A1] hover:text-[#4E5968]"
          >
            01 스플래시부터 전체 흐름 다시 체험하기
          </button>
        )}
      </div>
    </div>
  );
}
