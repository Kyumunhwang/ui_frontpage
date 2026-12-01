import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Eye, EyeOff, Lock, RotateCcw } from 'lucide-react';

type Scenario = 'normal' | 'mismatch' | 'locked' | 'unregistered';

export function PasswordAuthDemo() {
  const [email, setEmail] = useState('test01@qa.com');
  const [password, setPassword] = useState('123456');
  const [showPw, setShowPw] = useState(false);
  const [failCount, setFailCount] = useState(0);
  const [status, setStatus] = useState<'idle' | 'success' | 'error' | 'locked'>('idle');
  const [message, setMessage] = useState('데모 비밀번호: 123456');
  const [shakeKey, setShakeKey] = useState(0);

  const applyScenario = (scenario: Scenario) => {
    setStatus('idle');
    if (scenario === 'normal') {
      setEmail('test01@qa.com');
      setPassword('123456');
      setFailCount(0);
      setStatus('success');
      setMessage('test01@qa.com 계정으로 정상 로그인되었습니다.');
    } else if (scenario === 'mismatch') {
      setEmail('test01@qa.com');
      setPassword('wrongpw');
      const next = Math.min(failCount + 1, 5);
      setFailCount(next);
      setShakeKey((k) => k + 1);
      if (next >= 5) {
        setStatus('locked');
        setMessage('5회 연속 불일치로 계정이 일시 잠금되었습니다.');
      } else {
        setStatus('error');
        setMessage(`비밀번호 불일치 (${next}/5)`);
      }
    } else if (scenario === 'locked') {
      setEmail('test01@qa.com');
      setPassword('wrongpw');
      setFailCount(5);
      setStatus('locked');
      setShakeKey((k) => k + 1);
      setMessage('5회 실패로 계정이 15분간 잠금되었습니다. 비밀번호 찾기를 이용하세요.');
    } else if (scenario === 'unregistered') {
      setEmail('unknown@qa.com');
      setPassword('123456');
      setFailCount(1);
      setStatus('error');
      setShakeKey((k) => k + 1);
      setMessage('이메일 또는 비밀번호가 일치하지 않습니다. (계정 열거 방지)');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (status === 'locked') return;

    if (email.trim() === 'test01@qa.com' && password === '123456') {
      setFailCount(0);
      setStatus('success');
      setMessage('인증 토큰 발급 완료 · 로그인 성공');
      return;
    }

    const next = failCount + 1;
    setFailCount(next);
    setShakeKey((k) => k + 1);
    if (next >= 5) {
      setStatus('locked');
      setMessage('5회 연속 불일치로 계정이 일시 잠금되었습니다.');
    } else {
      setStatus('error');
      setMessage(`비밀번호 불일치 (${next}/5)`);
    }
  };

  const handleReset = () => {
    setEmail('test01@qa.com');
    setPassword('123456');
    setFailCount(0);
    setStatus('idle');
    setMessage('데모 비밀번호: 123456');
  };

  return (
    <div className="w-full max-w-sm mx-auto">
      <div
        key={shakeKey}
        className={`rounded-2xl bg-white p-6 border border-[#E5E8EB] shadow-sm ${
          status === 'error' || status === 'locked' ? 'animate-shake' : ''
        }`}
      >
        <div className="text-center mb-5">
          <h3 className="text-lg font-bold text-[#191F28]">아이디·비밀번호</h3>
          <p className="text-xs text-[#8B95A1] mt-0.5">가장 기본</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-2.5">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="이메일 입력"
            aria-label="이메일"
            className="w-full rounded-xl border border-[#3182F6]/60 bg-white px-3.5 py-2.5 text-sm text-[#191F28] outline-none focus:border-[#3182F6] focus:ring-2 focus:ring-[#3182F6]/15 transition"
          />

          <div className="relative">
            <input
              type={showPw ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="비밀번호 입력"
              aria-label="비밀번호"
              className="w-full rounded-xl border border-[#E5E8EB] bg-white px-3.5 py-2.5 pr-10 text-sm text-[#191F28] outline-none focus:border-[#3182F6] focus:ring-2 focus:ring-[#3182F6]/15 transition"
            />
            <button
              type="button"
              onClick={() => setShowPw((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8B95A1] hover:text-[#4E5968]"
              aria-label="비밀번호 보기 전환"
            >
              {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          <button
            type="submit"
            disabled={status === 'locked'}
            className="mt-2 w-full rounded-full bg-[#3182F6] py-2.5 text-sm font-semibold text-white hover:bg-[#1B64DA] disabled:bg-[#D1D6DB] disabled:cursor-not-allowed transition shadow-sm"
          >
            {status === 'locked' ? '계정 일시 잠금됨' : '로그인'}
          </button>
        </form>

        {/* 5-step failure dots from reference image */}
        <div className="mt-4 flex items-center justify-center gap-2" aria-label="로그인 실패 횟수">
          {Array.from({ length: 5 }).map((_, idx) => (
            <span
              key={idx}
              className={`h-2.5 w-2.5 rounded-full border transition-all ${
                idx < failCount
                  ? 'bg-[#F04452] border-[#F04452] scale-110'
                  : 'border-[#D1D6DB] bg-white'
              }`}
            />
          ))}
        </div>

        <div className="mt-2.5 min-h-[20px] flex items-center justify-center gap-1.5 text-xs">
          {status === 'success' && (
            <span className="flex items-center gap-1 font-medium text-[#00B386]">
              <CheckCircle2 className="w-3.5 h-3.5" /> {message}
            </span>
          )}
          {(status === 'error' || status === 'locked') && (
            <span className="flex items-center gap-1 font-medium text-[#F04452] text-center">
              {status === 'locked' ? <Lock className="w-3.5 h-3.5 shrink-0" /> : <AlertCircle className="w-3.5 h-3.5 shrink-0" />}
              {message}
            </span>
          )}
          {status === 'idle' && <span className="text-[#8B95A1]">{message}</span>}
        </div>
      </div>

      {/* Edge-case simulator */}
      <div className="mt-4 rounded-xl bg-white/80 border border-[#E5E8EB] p-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-semibold text-[#4E5968]">예외 케이스 시뮬레이션</span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 text-[11px] text-[#8B95A1] hover:text-[#3182F6]"
          >
            <RotateCcw className="w-3 h-3" /> 초기화
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => applyScenario('normal')}
            className="rounded-lg bg-[#E8F3FF] px-2.5 py-1 text-[11px] font-medium text-[#3182F6] hover:bg-[#3182F6] hover:text-white transition"
          >
            정상 로그인
          </button>
          <button
            type="button"
            onClick={() => applyScenario('mismatch')}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FFEBEE] hover:text-[#F04452] transition"
          >
            비밀번호 불일치 (+1)
          </button>
          <button
            type="button"
            onClick={() => applyScenario('locked')}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FFEBEE] hover:text-[#F04452] transition"
          >
            5회 실패 잠금
          </button>
          <button
            type="button"
            onClick={() => applyScenario('unregistered')}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FEF3C7] hover:text-[#B45309] transition"
          >
            미등록 계정
          </button>
        </div>
      </div>
    </div>
  );
}
