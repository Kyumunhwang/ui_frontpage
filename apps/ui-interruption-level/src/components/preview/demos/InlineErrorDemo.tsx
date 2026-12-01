import { useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function InlineErrorDemo() {
  const [email, setEmail] = useState('woody@mail');
  const [touched, setTouched] = useState(true);

  const isValid = EMAIL_REGEX.test(email.trim());
  const showError = touched && !isValid;

  return (
    <div className="flex h-[300px] flex-col justify-between p-5">
      <div className="rounded-2xl border border-[#EEF0F3] bg-white p-5 shadow-sm">
        <label
          htmlFor="demo-email-input"
          className="block text-xs font-semibold text-[#4E5968]"
        >
          이메일
        </label>

        <div className="relative mt-2">
          <input
            id="demo-email-input"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (!touched) setTouched(true);
            }}
            onBlur={() => setTouched(true)}
            aria-invalid={showError}
            aria-describedby="demo-email-feedback"
            placeholder="name@company.com"
            className={`w-full rounded-xl border px-3.5 py-2.5 pr-9 text-sm font-semibold outline-none transition ${
              showError
                ? 'border-[#F04452] bg-[#FFF9FA] text-[#191F28] focus:ring-2 focus:ring-[#F04452]/20'
                : isValid
                  ? 'border-[#00B386] bg-white text-[#191F28] focus:ring-2 focus:ring-[#00B386]/20'
                  : 'border-[#E5E8EB] bg-white text-[#191F28] focus:border-[#3182F6] focus:ring-2 focus:ring-[#3182F6]/20'
            }`}
          />
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
            {showError ? (
              <AlertCircle className="h-4 w-4 text-[#F04452]" />
            ) : isValid ? (
              <CheckCircle2 className="h-4 w-4 text-[#00B386]" />
            ) : null}
          </span>
        </div>

        <p
          id="demo-email-feedback"
          className={`mt-2 min-h-[18px] text-xs font-medium ${
            showError
              ? 'text-[#F04452]'
              : isValid
                ? 'text-[#00B386]'
                : 'text-[#8B95A1]'
          }`}
        >
          {showError
            ? '이메일 형식을 확인해 주세요'
            : isValid
              ? '올바른 이메일 형식이에요'
              : '연락받을 이메일을 입력해 주세요'}
        </p>

        {/* Quick Preset Chips */}
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#F2F4F6] pt-3">
          <button
            type="button"
            onClick={() => {
              setEmail('woody@mail');
              setTouched(true);
            }}
            className="rounded-lg bg-[#FFEBEE] px-2.5 py-1 text-[11px] font-semibold text-[#F04452] transition hover:bg-[#FFD9DE]"
          >
            오류 예시 (woody@mail)
          </button>
          <button
            type="button"
            onClick={() => {
              setEmail('woody@career.kr');
              setTouched(true);
            }}
            className="rounded-lg bg-[#E6F8F3] px-2.5 py-1 text-[11px] font-semibold text-[#008A68] transition hover:bg-[#D1F2E8]"
          >
            정상 예시 (woody@career.kr)
          </button>
        </div>
      </div>

      <p className="text-center text-[11px] text-[#8B95A1]">
        입력창에 직접 타이핑하면 레이아웃 출렁임 없이 즉시 검증 상태가 바뀝니다.
      </p>
    </div>
  );
}
