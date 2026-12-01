import { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';
import type { DemoComponentProps } from './types';

function formatBirthDigits(digits: string): string {
  if (digits.length <= 4) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 4)} / ${digits.slice(4)}`;
  return `${digits.slice(0, 4)} / ${digits.slice(4, 6)} / ${digits.slice(6)}`;
}

function validateBirthDigits(digits: string): string | null {
  if (digits.length < 8) return null;
  const year = Number(digits.slice(0, 4));
  const month = Number(digits.slice(4, 6));
  const day = Number(digits.slice(6, 8));

  if (year < 1900 || year > 2026) {
    return '연도는 1900~2026 사이로 입력해주세요.';
  }
  if (month < 1 || month > 12) {
    return '월은 01~12 사이로 입력해주세요.';
  }
  const maxDay = new Date(year, month, 0).getDate();
  if (day < 1 || day > maxDay) {
    return `${month}월은 01~${maxDay}일까지 입력할 수 있어요.`;
  }
  return null;
}

export function DateInputDemo({ onValueChange }: DemoComponentProps) {
  const [digits, setDigits] = useState('198405');
  const error = validateBirthDigits(digits);
  const isComplete = digits.length === 8 && !error;

  useEffect(() => {
    if (isComplete) {
      onValueChange?.(`${digits.slice(0, 4)}-${digits.slice(4, 6)}-${digits.slice(6, 8)} (유효)`);
    } else {
      onValueChange?.(formatBirthDigits(digits) || '입력 대기 중');
    }
  }, [digits, isComplete, onValueChange]);

  const handleChange = (rawValue: string) => {
    const cleaned = rawValue.replace(/\D/g, '').slice(0, 8);
    setDigits(cleaned);
  };

  return (
    <div className="w-full max-w-[332px] rounded-2xl border border-[#E5E8EB] bg-white p-5 shadow-[0_4px_20px_rgba(25,31,40,0.04)]">
      <label htmlFor="demo-date-input" className="mb-2 block text-xs font-semibold text-[#4E5968]">
        생년월일
      </label>

      <div className="relative">
        <input
          id="demo-date-input"
          type="text"
          inputMode="numeric"
          value={formatBirthDigits(digits)}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="YYYY / MM / DD"
          className={[
            'w-full rounded-xl border bg-white px-4 py-3.5 pr-10 text-base font-semibold tracking-wider text-[#191F28] outline-none transition',
            error
              ? 'border-[#F04452] ring-4 ring-[#F04452]/12'
              : 'border-[#3182F6] ring-4 ring-[#3182F6]/12',
          ].join(' ')}
        />
        {digits.length > 0 && (
          <button
            type="button"
            onClick={() => setDigits('')}
            className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-[#F2F4F6] text-[#8B95A1] hover:text-[#191F28]"
            aria-label="입력 초기화"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <div className="mt-2.5 flex items-center gap-1.5 text-xs">
        {error ? (
          <>
            <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#F04452]" />
            <span className="font-medium text-[#F04452]">{error}</span>
          </>
        ) : isComplete ? (
          <>
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#3182F6]" />
            <span className="font-semibold text-[#3182F6]">
              입력 완료 · {digits.slice(0, 4)}년 {Number(digits.slice(4, 6))}월 {Number(digits.slice(6, 8))}일생
            </span>
          </>
        ) : (
          <span className="text-[#8B95A1]">숫자 8자리만 ({digits.length}/8)</span>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#F2F4F6] pt-3">
        {[
          { label: '1984-05-12', val: '19840512' },
          { label: '1998-11-26', val: '19981126' },
          { label: '오류 예시(02/30)', val: '20010230' },
        ].map((sample) => (
          <button
            key={sample.val}
            type="button"
            onClick={() => setDigits(sample.val)}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] transition hover:bg-[#E5E8EB]"
          >
            {sample.label}
          </button>
        ))}
      </div>
    </div>
  );
}
