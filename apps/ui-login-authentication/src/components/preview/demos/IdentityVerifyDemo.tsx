import { useState } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw, ShieldCheck, UserCheck } from 'lucide-react';

type IdentityCase = 'mismatch' | 'matched' | 'minor' | 'duplicate';

export function IdentityVerifyDemo() {
  const [scenario, setScenario] = useState<IdentityCase>('mismatch');

  const registeredName = '김큐에이';
  const verifiedName = scenario === 'mismatch' ? '박큐에이' : '김큐에이';

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="rounded-2xl bg-white p-6 border border-[#E5E8EB] shadow-sm text-center">
        <h3 className="text-lg font-bold text-[#191F28]">본인 인증</h3>
        <p className="text-xs text-[#8B95A1] mt-0.5 mb-5">휴대폰 본인 확인</p>

        {/* Comparison diagram matching reference image: 김큐에이 ? 박큐에이 */}
        <div className="flex items-center justify-center gap-2.5 mb-5">
          <div className="flex-1 rounded-xl border border-[#E5E8EB] bg-[#F9FAFB] p-3">
            <span className="block text-[10px] text-[#8B95A1]">가입 정보</span>
            <strong className="mt-1 block text-sm font-bold text-[#191F28]">{registeredName}</strong>
            <span className="mt-0.5 block text-[10px] text-[#8B95A1]">1994.05.12</span>
          </div>

          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F2F4F6] text-sm font-bold text-[#4E5968]">
            {scenario === 'mismatch' ? '?' : scenario === 'matched' ? '=' : '!'}
          </div>

          <div
            className={`flex-1 rounded-xl border p-3 transition ${
              scenario === 'matched'
                ? 'border-[#00B386]/50 bg-[#E6F9F3]/40'
                : scenario === 'mismatch'
                ? 'border-[#F04452]/50 bg-[#FFEBEE]/40'
                : 'border-[#F59E0B]/50 bg-[#FEF3C7]/40'
            }`}
          >
            <span className="block text-[10px] text-[#8B95A1]">인증 정보</span>
            <strong className="mt-1 block text-sm font-bold text-[#191F28]">{verifiedName}</strong>
            <span className="mt-0.5 block text-[10px] text-[#8B95A1]">
              {scenario === 'minor' ? '2014.08.20 (만 12세)' : '1994.05.12'}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setScenario((s) => (s === 'matched' ? 'mismatch' : 'matched'))}
          className="w-full rounded-xl bg-[#3182F6] py-2.5 text-xs font-semibold text-white hover:bg-[#1B64DA] transition"
        >
          {scenario === 'matched' ? '타인 명의 불일치 테스트' : 'PASS 휴대폰 본인확인 실행'}
        </button>

        <div className="mt-3 min-h-[36px] flex items-center justify-center text-xs leading-relaxed">
          {scenario === 'matched' && (
            <span className="inline-flex items-center gap-1 font-semibold text-[#00B386]">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" /> 실명 및 CI 값이 가입 정보와 일치합니다.
            </span>
          )}
          {scenario === 'mismatch' && (
            <span className="inline-flex items-center gap-1 font-medium text-[#F04452]">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" /> 가입 명의(김큐에이)와 인증 명의(박큐에이)가 다릅니다.
            </span>
          )}
          {scenario === 'minor' && (
            <span className="inline-flex items-center gap-1 font-medium text-[#B45309]">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" /> 만 14세 미만은 법정대리인 추가 본인인증이 필요합니다.
            </span>
          )}
          {scenario === 'duplicate' && (
            <span className="inline-flex items-center gap-1 font-medium text-[#3182F6]">
              <UserCheck className="w-3.5 h-3.5 shrink-0" /> 동일 CI 계정(kim***@qa.com)이 이미 존재합니다.
            </span>
          )}
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-white/80 border border-[#E5E8EB] p-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-semibold text-[#4E5968]">예외 케이스 시뮬레이션</span>
          <button
            type="button"
            onClick={() => setScenario('mismatch')}
            className="inline-flex items-center gap-1 text-[11px] text-[#8B95A1] hover:text-[#3182F6]"
          >
            <RotateCcw className="w-3 h-3" /> 초기화
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setScenario('matched')}
            className="rounded-lg bg-[#E8F3FF] px-2.5 py-1 text-[11px] font-medium text-[#3182F6] hover:bg-[#3182F6] hover:text-white transition"
          >
            본인 일치
          </button>
          <button
            type="button"
            onClick={() => setScenario('mismatch')}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FFEBEE] hover:text-[#F04452] transition"
          >
            명의 불일치
          </button>
          <button
            type="button"
            onClick={() => setScenario('minor')}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FEF3C7] hover:text-[#B45309] transition"
          >
            만 14세 미만
          </button>
          <button
            type="button"
            onClick={() => setScenario('duplicate')}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#E8F3FF] hover:text-[#3182F6] transition"
          >
            중복 가입(CI 일치)
          </button>
        </div>
      </div>
    </div>
  );
}
