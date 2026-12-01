import { useEffect, useState } from 'react';

interface DisabledButtonDemoProps {
  onLog: (event: string, detail?: string) => void;
  resetSignal: number;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function DisabledButtonDemo({ onLog, resetSignal }: DisabledButtonDemoProps) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setEmail('');
    setSubmitted(false);
  }, [resetSignal]);

  const isValid = EMAIL_REGEX.test(email.trim());

  const handleEmailChange = (value: string) => {
    setEmail(value);
    setSubmitted(false);
    const valid = EMAIL_REGEX.test(value.trim());
    onLog(
      'validation',
      valid ? `유효한 이메일("${value}") → 버튼 활성화` : '이메일 형식 미충족 → disabled 유지'
    );
  };

  return (
    <div className="flex w-full max-w-[260px] flex-col items-center gap-3">
      <div className="w-full space-y-2.5 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#E5E8EB]">
        <input
          type="email"
          value={email}
          onChange={(e) => handleEmailChange(e.target.value)}
          placeholder="이메일"
          aria-label="이메일"
          className="w-full rounded-xl border border-[#E5E8EB] bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#191F28] placeholder:text-[#8B95A1] transition-colors focus:border-[#3182F6] focus:bg-white focus:outline-none"
        />

        <div
          onClick={() => {
            if (!isValid) {
              onLog('blocked', 'disabled 상태에서는 클릭 이벤트가 차단됩니다.');
            }
          }}
        >
          <button
            type="button"
            disabled={!isValid}
            aria-disabled={!isValid}
            onClick={() => {
              setSubmitted(true);
              onLog('submit', `유효성 통과 후 제출됨 (${email})`);
            }}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#3182F6] px-5 py-2.5 text-[15px] font-semibold text-white shadow-[0_4px_12px_rgba(49,130,246,0.24)] transition-all duration-200 hover:bg-[#1B64DA] active:scale-[0.97] disabled:cursor-not-allowed disabled:bg-[#E5E8EB] disabled:text-[#B0B8C1] disabled:shadow-none disabled:active:scale-100"
          >
            {submitted ? '전송 완료' : '다음'}
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => handleEmailChange('designer@toss.im')}
          className="rounded-full border border-[#E5E8EB] bg-white px-3 py-1 text-xs font-medium text-[#3182F6] transition-colors hover:bg-[#E8F3FF]"
        >
          유효한 이메일 입력해보기
        </button>
        {email && (
          <button
            type="button"
            onClick={() => handleEmailChange('')}
            className="rounded-full border border-[#E5E8EB] bg-white px-3 py-1 text-xs font-medium text-[#6B7684] hover:bg-[#F2F4F6]"
          >
            비우기
          </button>
        )}
      </div>
    </div>
  );
}
