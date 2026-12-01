import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, RotateCcw } from 'lucide-react';

type ResetStep = 1 | 2 | 3;
type ResetError = '' | 'expired' | 'sameAsOld' | 'weakPw';

export function PasswordResetDemo() {
  const [step, setStep] = useState<ResetStep>(1);
  const [email, setEmail] = useState('test01@qa.com');
  const [newPw, setNewPw] = useState('');
  const [linkSeconds, setLinkSeconds] = useState(42);
  const [error, setError] = useState<ResetError>('');

  useEffect(() => {
    if (step !== 1 || linkSeconds <= 0) return;
    const t = window.setInterval(() => {
      setLinkSeconds((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(t);
  }, [step, linkSeconds]);

  const handleRequestLink = () => {
    if (linkSeconds <= 0) {
      setLinkSeconds(60);
    }
    setError('');
    setStep(2);
  };

  const handleSavePw = () => {
    if (newPw === '123456') {
      setError('sameAsOld');
      return;
    }
    if (newPw.length < 8) {
      setError('weakPw');
      return;
    }
    setError('');
    setStep(3);
  };

  const reset = () => {
    setStep(1);
    setEmail('test01@qa.com');
    setNewPw('');
    setLinkSeconds(42);
    setError('');
  };

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="rounded-2xl bg-white p-6 border border-[#E5E8EB] shadow-sm">
        <div className="text-center mb-5">
          <h3 className="text-lg font-bold text-[#191F28]">비밀번호 찾기</h3>
          <p className="text-xs text-[#8B95A1] mt-0.5">재설정</p>
        </div>

        {/* 3-step pill tabs matching reference image */}
        <div className="grid grid-cols-3 gap-1.5 mb-5">
          {[
            { id: 1 as const, label: '링크 메일' },
            { id: 2 as const, label: '새 비밀번호' },
            { id: 3 as const, label: '새로 로그인' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setError('');
                setStep(tab.id);
              }}
              className={`rounded-lg border py-2 px-1 text-[11px] font-semibold transition ${
                step === tab.id
                  ? 'border-[#3182F6] bg-[#3182F6] text-white shadow-sm'
                  : 'border-[#E5E8EB] bg-white text-[#8B95A1] hover:text-[#4E5968]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {step === 1 && (
          <div className="text-center space-y-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="가입 이메일 입력"
              className="w-full rounded-xl border border-[#E5E8EB] px-3 py-2 text-xs outline-none focus:border-[#3182F6]"
            />
            <button
              type="button"
              onClick={handleRequestLink}
              className="text-xs font-semibold text-[#3182F6] hover:underline"
            >
              재설정 링크 요청
            </button>
            <div>
              <p className="text-[11px] text-[#8B95A1] mb-1">
                링크 유효 시간 ({linkSeconds}초)
              </p>
              <div className="h-1.5 w-36 mx-auto rounded-full bg-[#E5E8EB] overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    linkSeconds === 0 ? 'bg-[#F04452]' : 'bg-[#3182F6]'
                  }`}
                  style={{ width: `${(linkSeconds / 60) * 100}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-2.5">
            <input
              type="password"
              value={newPw}
              onChange={(e) => {
                setNewPw(e.target.value);
                setError('');
              }}
              placeholder="새 비밀번호 (8자 이상, 기존과 다르게)"
              className="w-full rounded-xl border border-[#E5E8EB] px-3 py-2 text-xs outline-none focus:border-[#3182F6]"
            />
            <button
              type="button"
              onClick={handleSavePw}
              className="w-full rounded-xl bg-[#3182F6] py-2.5 text-xs font-semibold text-white hover:bg-[#1B64DA] transition"
            >
              비밀번호 재설정 완료
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="text-center space-y-3">
            <p className="inline-flex items-center gap-1 text-xs font-semibold text-[#00B386]">
              <CheckCircle2 className="w-4 h-4" /> 변경 완료 · 기존 세션 모두 만료됨
            </p>
            <button
              type="button"
              onClick={reset}
              className="w-full rounded-xl border border-[#E5E8EB] py-2 text-xs font-semibold text-[#4E5968] hover:bg-[#F2F4F6] transition"
            >
              새 비밀번호로 로그인하기
            </button>
          </div>
        )}

        {error && (
          <p className="mt-3 flex items-center justify-center gap-1 text-xs font-medium text-[#F04452]">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            {error === 'expired' && '재설정 링크가 만료되었습니다. 링크를 다시 요청하세요.'}
            {error === 'sameAsOld' && '이전 비밀번호(123456)와 동일하게 설정할 수 없습니다.'}
            {error === 'weakPw' && '비밀번호는 영문/숫자 조합 8자 이상이어야 합니다.'}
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
              setError('');
              setNewPw('newSecure!2026');
              setStep(3);
            }}
            className="rounded-lg bg-[#E8F3FF] px-2.5 py-1 text-[11px] font-medium text-[#3182F6] hover:bg-[#3182F6] hover:text-white transition"
          >
            정상 재설정 완료
          </button>
          <button
            type="button"
            onClick={() => {
              setStep(1);
              setLinkSeconds(0);
              setError('expired');
            }}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FFEBEE] hover:text-[#F04452] transition"
          >
            링크 유효시간 만료
          </button>
          <button
            type="button"
            onClick={() => {
              setStep(2);
              setNewPw('123456');
              setError('sameAsOld');
            }}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FFEBEE] hover:text-[#F04452] transition"
          >
            이전 비밀번호 동일
          </button>
          <button
            type="button"
            onClick={() => {
              setStep(2);
              setNewPw('1234');
              setError('weakPw');
            }}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FEF3C7] hover:text-[#B45309] transition"
          >
            강도 미달
          </button>
        </div>
      </div>
    </div>
  );
}
