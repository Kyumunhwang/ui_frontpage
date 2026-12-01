import { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, RotateCcw } from 'lucide-react';

const EXPECTED_OTP = '482913';

export function OtpAuthDemo() {
  const [digits, setDigits] = useState<string[]>(['4', '8', '2', '9', '1', '3']);
  const [seconds, setSeconds] = useState(28);
  const [resendCount, setResendCount] = useState(1);
  const [result, setResult] = useState<'idle' | 'success' | 'mismatch' | 'expired' | 'limit'>('idle');
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (seconds <= 0) {
      setResult((prev) => (prev === 'success' ? prev : 'expired'));
      return;
    }
    const t = window.setInterval(() => {
      setSeconds((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(t);
  }, [seconds]);

  const handleChange = (idx: number, val: string) => {
    const clean = val.replace(/\D/g, '');
    if (clean.length > 1) {
      const next = [...digits];
      clean
        .slice(0, 6)
        .split('')
        .forEach((ch, offset) => {
          if (idx + offset < 6) next[idx + offset] = ch;
        });
      setDigits(next);
      const focusIdx = Math.min(idx + clean.length, 5);
      inputsRef.current[focusIdx]?.focus();
      return;
    }
    const next = [...digits];
    next[idx] = clean;
    setDigits(next);
    setResult('idle');
    if (clean && idx < 5) {
      inputsRef.current[idx + 1]?.focus();
    }
  };

  const handleVerify = () => {
    if (seconds <= 0) {
      setResult('expired');
      return;
    }
    const joined = digits.join('');
    setResult(joined === EXPECTED_OTP ? 'success' : 'mismatch');
  };

  const handleResend = () => {
    if (resendCount >= 3) {
      setResult('limit');
      return;
    }
    setResendCount((c) => c + 1);
    setSeconds(30);
    setResult('idle');
  };

  const reset = () => {
    setDigits(['4', '8', '2', '9', '1', '3']);
    setSeconds(28);
    setResendCount(1);
    setResult('idle');
  };

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="rounded-2xl bg-white p-6 border border-[#E5E8EB] shadow-sm text-center">
        <h3 className="text-lg font-bold text-[#191F28]">OTP</h3>
        <p className="text-xs text-[#8B95A1] mt-0.5 mb-5">일회용 코드</p>

        <div className="flex justify-center gap-1.5 mb-3">
          {digits.map((d, idx) => (
            <input
              key={idx}
              ref={(el) => {
                inputsRef.current[idx] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={d}
              onChange={(e) => handleChange(idx, e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Backspace' && !digits[idx] && idx > 0) {
                  inputsRef.current[idx - 1]?.focus();
                }
              }}
              aria-label={`OTP ${idx + 1}번째 숫자`}
              className={`h-11 w-10 rounded-lg border text-center text-base font-bold outline-none transition ${
                result === 'mismatch' || result === 'expired'
                  ? 'border-[#F04452] bg-[#FFEBEE]/30 text-[#F04452]'
                  : result === 'success'
                  ? 'border-[#00B386] bg-[#E6F9F3]/40 text-[#00B386]'
                  : 'border-[#3182F6] text-[#191F28] focus:ring-2 focus:ring-[#3182F6]/20'
              }`}
            />
          ))}
        </div>

        <p className={`text-xs font-mono ${seconds <= 5 ? 'text-[#F04452] font-bold' : 'text-[#4E5968]'}`}>
          0:{String(seconds).padStart(2, '0')}
        </p>

        <div className="mt-2 h-1.5 w-full rounded-full bg-[#E5E8EB] overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              seconds <= 5 ? 'bg-[#F04452]' : 'bg-[#3182F6]'
            }`}
            style={{ width: `${(seconds / 30) * 100}%` }}
          />
        </div>

        <div className="mt-4 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={handleResend}
            disabled={resendCount >= 3}
            className="rounded-full bg-[#F2F4F6] px-4 py-1.5 text-xs font-medium text-[#4E5968] hover:bg-[#E5E8EB] disabled:opacity-50 transition"
          >
            재전송 {resendCount}/3
          </button>
          <button
            type="button"
            onClick={handleVerify}
            className="rounded-full bg-[#3182F6] px-5 py-1.5 text-xs font-semibold text-white hover:bg-[#1B64DA] transition"
          >
            코드 확인
          </button>
        </div>

        <div className="mt-3 min-h-[20px] flex items-center justify-center text-xs">
          {result === 'success' && (
            <span className="inline-flex items-center gap-1 font-semibold text-[#00B386]">
              <CheckCircle2 className="w-3.5 h-3.5" /> OTP 6자리 검증 완료
            </span>
          )}
          {result === 'mismatch' && (
            <span className="inline-flex items-center gap-1 font-medium text-[#F04452]">
              <AlertCircle className="w-3.5 h-3.5" /> 코드 불일치 (데모 코드: 482913)
            </span>
          )}
          {result === 'expired' && (
            <span className="inline-flex items-center gap-1 font-medium text-[#F04452]">
              <AlertCircle className="w-3.5 h-3.5" /> 유효시간 만료 · 코드를 재전송하세요
            </span>
          )}
          {result === 'limit' && (
            <span className="inline-flex items-center gap-1 font-medium text-[#B45309]">
              <AlertCircle className="w-3.5 h-3.5" /> 재전송 횟수(3/3)를 초과했습니다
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
              setDigits(['4', '8', '2', '9', '1', '3']);
              setSeconds(28);
              setResult('success');
            }}
            className="rounded-lg bg-[#E8F3FF] px-2.5 py-1 text-[11px] font-medium text-[#3182F6] hover:bg-[#3182F6] hover:text-white transition"
          >
            정상 인증
          </button>
          <button
            type="button"
            onClick={() => {
              setSeconds(0);
              setResult('expired');
            }}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FFEBEE] hover:text-[#F04452] transition"
          >
            시간 만료
          </button>
          <button
            type="button"
            onClick={() => {
              setDigits(['1', '1', '1', '1', '1', '1']);
              setSeconds(20);
              setResult('mismatch');
            }}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FFEBEE] hover:text-[#F04452] transition"
          >
            코드 불일치
          </button>
          <button
            type="button"
            onClick={() => {
              setResendCount(3);
              setResult('limit');
            }}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FEF3C7] hover:text-[#B45309] transition"
          >
            재전송 3/3 초과
          </button>
        </div>
      </div>
    </div>
  );
}
