import { useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

export function InlineErrorDemo() {
  const [password, setPassword] = useState('1234');

  const isEmpty = password.length === 0;
  const isInvalid = password.length > 0 && password.length < 8;
  const isValid = password.length >= 8;

  return (
    <div className="flex h-full flex-col justify-between bg-[#F7F8FA] p-5">
      <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-[#E5E8EB]/70">
        <p className="mb-4 text-sm font-bold text-[#191F28]">계정 보안 설정</p>

        <div className="space-y-1.5">
          <label htmlFor="demo-pw" className="block text-xs font-semibold text-[#4E5968]">
            비밀번호
          </label>
          <input
            id="demo-pw"
            type="text"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="8자 이상 입력"
            aria-invalid={isInvalid}
            aria-describedby={isInvalid ? 'demo-pw-err' : undefined}
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm font-medium outline-none transition ${
              isInvalid
                ? 'border-[#F04452] bg-[#FFF8F8] text-[#191F28] ring-2 ring-[#F04452]/15'
                : isValid
                  ? 'border-[#3182F6] bg-white text-[#191F28] ring-2 ring-[#3182F6]/15'
                  : 'border-[#E5E8EB] bg-white text-[#191F28]'
            }`}
          />

          {isInvalid && (
            <p id="demo-pw-err" className="flex items-center gap-1 pt-0.5 text-xs font-semibold text-[#F04452]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              8자 이상 입력해 주세요
            </p>
          )}
          {isValid && (
            <p className="flex items-center gap-1 pt-0.5 text-xs font-semibold text-[#3182F6]">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              사용 가능한 비밀번호예요
            </p>
          )}
          {isEmpty && (
            <p className="pt-0.5 text-xs text-[#8B95A1]">비밀번호를 입력해 보세요</p>
          )}
        </div>

        <div className="mt-5 flex gap-2">
          <button
            type="button"
            onClick={() => setPassword('1234')}
            className="flex-1 rounded-xl bg-[#FFF0F1] py-2 text-[11px] font-bold text-[#F04452] transition hover:bg-[#FFE0E3]"
          >
            오류 예시 (1234)
          </button>
          <button
            type="button"
            onClick={() => setPassword('toss2026!')}
            className="flex-1 rounded-xl bg-[#E8F3FF] py-2 text-[11px] font-bold text-[#3182F6] transition hover:bg-[#D5E8FF]"
          >
            통과 예시 (9자)
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-white p-3.5 text-[11px] leading-relaxed text-[#4E5968] ring-1 ring-[#E5E8EB]">
        문제가 있는 입력 칸 바로 아래에 원인과 해결 조건을 함께 제시합니다.
      </div>
    </div>
  );
}
