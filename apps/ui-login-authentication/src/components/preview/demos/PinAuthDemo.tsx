import { useEffect, useState } from 'react';
import { CheckCircle2, Delete, Lock, RotateCcw } from 'lucide-react';

const VALID_PIN = '123456';

export function PinAuthDemo() {
  const [pin, setPin] = useState('1');
  const [failCount, setFailCount] = useState(0);
  const [status, setStatus] = useState<'input' | 'success' | 'error' | 'locked' | 'weak'>('input');
  const [lastKey, setLastKey] = useState<string>('3');

  const evaluatePin = (nextPin: string) => {
    if (nextPin === VALID_PIN) {
      setFailCount(0);
      setStatus('success');
      return;
    }
    const nextFail = failCount + 1;
    setFailCount(nextFail);
    if (nextFail >= 5) {
      setStatus('locked');
    } else {
      setStatus('error');
      window.setTimeout(() => {
        setPin('');
      }, 360);
    }
  };

  const handleDigit = (digit: string) => {
    if (status === 'locked' || status === 'success') return;
    setLastKey(digit);
    setStatus('input');
    if (pin.length >= 6) return;
    const next = pin + digit;
    setPin(next);
    if (next.length === 6) {
      evaluatePin(next);
    }
  };

  const handleBackspace = () => {
    if (status === 'locked' || status === 'success') return;
    setPin((prev) => prev.slice(0, -1));
    setStatus('input');
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (/^[0-9]$/.test(e.key)) {
        handleDigit(e.key);
      } else if (e.key === 'Backspace') {
        handleBackspace();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const reset = () => {
    setPin('');
    setFailCount(0);
    setStatus('input');
    setLastKey('');
  };

  return (
    <div className="w-full max-w-sm mx-auto">
      <div
        className={`rounded-2xl bg-white p-6 border border-[#E5E8EB] shadow-sm text-center ${
          status === 'error' ? 'animate-shake' : ''
        }`}
      >
        <h3 className="text-lg font-bold text-[#191F28]">간편 비밀번호</h3>
        <p className="text-xs text-[#8B95A1] mt-0.5 mb-5">숫자 PIN</p>

        {/* 6 dots indicator matching reference image */}
        <div className="flex justify-center gap-2.5 mb-5">
          {Array.from({ length: 6 }).map((_, idx) => {
            const filled = idx < pin.length;
            return (
              <span
                key={idx}
                className={`h-3 w-3 rounded-full transition-all ${
                  status === 'error' && filled
                    ? 'bg-[#F04452]'
                    : status === 'success'
                    ? 'bg-[#00B386]'
                    : filled
                    ? 'bg-[#3182F6] scale-110'
                    : 'border border-[#D1D6DB] bg-white'
                }`}
              />
            );
          })}
        </div>

        {/* 3x4 keypad */}
        <div className="grid grid-cols-3 gap-2 max-w-[220px] mx-auto">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'].map((key, idx) =>
            key === '' ? (
              <div key={idx} />
            ) : key === 'del' ? (
              <button
                key={idx}
                type="button"
                onClick={handleBackspace}
                disabled={status === 'locked'}
                aria-label="지우기"
                className="h-10 rounded-lg border border-[#E5E8EB] flex items-center justify-center text-[#4E5968] hover:bg-[#F2F4F6] disabled:opacity-40 transition"
              >
                <Delete className="w-4 h-4" />
              </button>
            ) : (
              <button
                key={idx}
                type="button"
                onClick={() => handleDigit(key)}
                disabled={status === 'locked'}
                className={`h-10 rounded-lg border text-sm font-semibold transition ${
                  lastKey === key && status === 'input'
                    ? 'bg-[#3182F6] border-[#3182F6] text-white'
                    : 'bg-white border-[#E5E8EB] text-[#191F28] hover:border-[#3182F6] hover:bg-[#E8F3FF]/50'
                } disabled:opacity-40`}
              >
                {key}
              </button>
            )
          )}
        </div>

        <div className="mt-4 min-h-[24px] flex items-center justify-center text-xs">
          {status === 'input' && (
            <span className="text-[#8B95A1]">6자리 입력 (데모 PIN: 123456)</span>
          )}
          {status === 'success' && (
            <span className="inline-flex items-center gap-1 font-semibold text-[#00B386]">
              <CheckCircle2 className="w-3.5 h-3.5" /> PIN 인증 완료 · 잠금 해제됨
            </span>
          )}
          {status === 'error' && (
            <span className="font-medium text-[#F04452]">
              PIN이 일치하지 않습니다 ({failCount}/5)
            </span>
          )}
          {status === 'locked' && (
            <span className="inline-flex items-center gap-1 font-medium text-[#F04452]">
              <Lock className="w-3.5 h-3.5" /> 5회 오류로 잠금됨 · 본인인증 후 재설정 필요
            </span>
          )}
          {status === 'weak' && (
            <span className="font-medium text-[#B45309]">
              연속 숫자(111111, 123456 등)는 등록할 수 없습니다.
            </span>
          )}
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-white/80 border border-[#E5E8EB] p-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-semibold text-[#4E5968]">예외 케이스 시뮬레이션</span>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1 text-[11px] text-[#8B95A1] hover:text-[#3182F6]"
          >
            <RotateCcw className="w-3 h-3" /> 초기화
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setPin('123456');
              setFailCount(0);
              setStatus('success');
            }}
            className="rounded-lg bg-[#E8F3FF] px-2.5 py-1 text-[11px] font-medium text-[#3182F6] hover:bg-[#3182F6] hover:text-white transition"
          >
            정상 입력 (123456)
          </button>
          <button
            type="button"
            onClick={() => {
              setPin('999999');
              evaluatePin('999999');
            }}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FFEBEE] hover:text-[#F04452] transition"
          >
            오류 입력 (+1)
          </button>
          <button
            type="button"
            onClick={() => {
              setPin('000000');
              setStatus('weak');
            }}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FEF3C7] hover:text-[#B45309] transition"
          >
            쉬운 번호 차단
          </button>
          <button
            type="button"
            onClick={() => {
              setFailCount(5);
              setPin('');
              setStatus('locked');
            }}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FFEBEE] hover:text-[#F04452] transition"
          >
            5회 오류 잠금
          </button>
        </div>
      </div>
    </div>
  );
}
