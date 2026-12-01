import { useState } from 'react';
import { Check, KeyRound, RotateCcw, ShieldAlert, Smartphone } from 'lucide-react';

type TwoFactorMode = 'normal' | 'policyBlocked' | 'backupCode' | 'trusted';

export function TwoFactorAuthDemo() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [mode, setMode] = useState<TwoFactorMode>('normal');
  const [skipChecked, setSkipChecked] = useState(false);
  const [backupInput, setBackupInput] = useState('');

  const advance = () => {
    if (step === 1) {
      if (skipChecked && mode === 'trusted') {
        setStep(3);
      } else {
        setStep(2);
      }
    } else if (step === 2) {
      setStep(3);
    } else {
      setStep(1);
    }
  };

  const reset = () => {
    setStep(1);
    setMode('normal');
    setSkipChecked(false);
    setBackupInput('');
  };

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="rounded-2xl bg-white p-6 border border-[#E5E8EB] shadow-sm text-center">
        <h3 className="text-lg font-bold text-[#191F28]">2단계 인증</h3>
        <p className="text-xs text-[#8B95A1] mt-0.5 mb-6">추가 확인 한 번 더</p>

        {/* Stepper matching reference image */}
        <div className="relative flex items-start justify-between px-2 mb-5">
          <div className="absolute left-12 right-12 top-4 h-px bg-[#E5E8EB]" />
          {[
            { id: 1, label: '비밀번호', icon: <Check className="w-4 h-4" /> },
            { id: 2, label: '추가 확인', icon: <Smartphone className="w-4 h-4" /> },
            { id: 3, label: '로그인 완료', icon: <Check className="w-4 h-4" /> },
          ].map((item) => {
            const active = step >= item.id;
            const current = step === item.id;
            return (
              <div key={item.id} className="relative z-10 flex flex-col items-center flex-1">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all ${
                    active
                      ? 'border-[#3182F6] bg-[#3182F6] text-white shadow-sm'
                      : 'border-[#E5E8EB] bg-white text-[#8B95A1]'
                  } ${current ? 'ring-4 ring-[#3182F6]/15' : ''}`}
                >
                  {item.icon}
                </div>
                <span
                  className={`mt-1.5 text-[11px] font-medium ${
                    active ? 'text-[#3182F6] font-semibold' : 'text-[#8B95A1]'
                  }`}
                >
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Interactive policy/skip control matching "추가 인증 건너뛰기?" */}
        <div className="rounded-xl bg-[#F9FAFB] border border-[#E5E8EB] p-3 mb-4 text-left">
          <label className="flex items-center justify-between gap-2 text-xs text-[#4E5968] cursor-pointer">
            <span>추가 인증 건너뛰기?</span>
            <input
              type="checkbox"
              checked={skipChecked}
              onChange={(e) => {
                const checked = e.target.checked;
                if (checked && mode === 'policyBlocked') {
                  setSkipChecked(false);
                  return;
                }
                setSkipChecked(checked);
                if (checked) setMode('trusted');
              }}
              className="accent-[#3182F6] h-4 w-4"
            />
          </label>
          {mode === 'policyBlocked' && (
            <p className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-[#F04452]">
              <ShieldAlert className="w-3.5 h-3.5 shrink-0" /> 관리자 계정은 보안 정책상 2FA를 건너뛸 수 없습니다.
            </p>
          )}
          {mode === 'trusted' && skipChecked && (
            <p className="mt-1.5 text-[11px] text-[#00B386] font-medium">
              신뢰 기기 쿠키가 유효해 30일간 2단계 인증이 면제됩니다.
            </p>
          )}
          {mode === 'backupCode' && (
            <div className="mt-2.5 flex gap-1.5">
              <input
                type="text"
                value={backupInput}
                onChange={(e) => setBackupInput(e.target.value)}
                placeholder="8자리 백업 코드 (예: A1B2-C3D4)"
                className="flex-1 rounded-lg border border-[#E5E8EB] bg-white px-2.5 py-1.5 text-[11px] outline-none"
              />
              <button
                type="button"
                onClick={() => setStep(3)}
                className="rounded-lg bg-[#3182F6] px-2.5 py-1.5 text-[11px] font-semibold text-white"
              >
                복구
              </button>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={advance}
          className="w-full rounded-xl bg-[#3182F6] py-2.5 text-xs font-semibold text-white hover:bg-[#1B64DA] transition"
        >
          {step === 1
            ? skipChecked && mode === 'trusted'
              ? '신뢰 기기로 즉시 로그인'
              : '추가 확인(푸시/OTP) 요청'
            : step === 2
            ? '기기 승인 완료'
            : '처음부터 다시 테스트'}
        </button>

        {mode === 'backupCode' && (
          <p className="mt-2.5 inline-flex items-center gap-1 text-[11px] text-[#4E5968]">
            <KeyRound className="w-3 h-3 text-[#3182F6]" /> 인증 앱 분실 시 일회용 복구 코드를 사용합니다
          </p>
        )}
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
              setMode('normal');
              setSkipChecked(false);
              setStep(3);
            }}
            className="rounded-lg bg-[#E8F3FF] px-2.5 py-1 text-[11px] font-medium text-[#3182F6] hover:bg-[#3182F6] hover:text-white transition"
          >
            2FA 완료
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('policyBlocked');
              setSkipChecked(false);
              setStep(2);
            }}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FFEBEE] hover:text-[#F04452] transition"
          >
            건너뛰기 차단
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('backupCode');
              setStep(2);
            }}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FEF3C7] hover:text-[#B45309] transition"
          >
            기기 분실 (백업코드)
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('trusted');
              setSkipChecked(true);
              setStep(3);
            }}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#E6F9F3] hover:text-[#00B386] transition"
          >
            신뢰 기기 30일 유지
          </button>
        </div>
      </div>
    </div>
  );
}
