import { useState } from 'react';
import { Mail, ArrowLeft, CheckCircle2, Loader2 } from 'lucide-react';

interface SocialLoginDemoProps {
  onNextPattern?: () => void;
}

export function SocialLoginDemo({ onNextPattern }: SocialLoginDemoProps) {
  const [mode, setMode] = useState<'main' | 'email' | 'done'>('main');
  const [loading, setLoading] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [providerName, setProviderName] = useState('간편 로그인');

  const triggerLogin = (provider: string) => {
    setLoading(provider);
    window.setTimeout(() => {
      setLoading(null);
      setProviderName(provider);
      setMode('done');
    }, 650);
  };

  if (mode === 'done') {
    return (
      <div className="flex h-full flex-col items-center justify-center bg-white p-6 text-center animate-popIn">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E8F3FF] text-[#3182F6]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-4 text-lg font-bold text-[#191F28]">{providerName} 완료</h3>
        <p className="mt-1.5 text-xs text-[#4E5968]">
          별도 비밀번호 설정 없이 원탭으로 인증되었어요.
        </p>
        <div className="mt-6 w-full space-y-2">
          {onNextPattern && (
            <button
              type="button"
              onClick={onNextPattern}
              className="w-full rounded-2xl bg-[#3182F6] py-3 text-sm font-bold text-white hover:bg-[#1B64DA]"
            >
              다음 단계(06 약관 동의) 보기
            </button>
          )}
          <button
            type="button"
            onClick={() => setMode('main')}
            className="w-full rounded-2xl bg-[#F2F4F6] py-2.5 text-xs font-semibold text-[#4E5968] hover:bg-[#E5E8EB]"
          >
            로그인 화면으로 돌아가기
          </button>
        </div>
      </div>
    );
  }

  if (mode === 'email') {
    const validEmail = email.includes('@') && email.includes('.');
    return (
      <div className="flex h-full flex-col justify-between bg-white p-6 animate-popIn">
        <div>
          <button
            type="button"
            onClick={() => setMode('main')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#4E5968] hover:text-[#191F28]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            뒤로
          </button>
          <h3 className="mt-4 text-lg font-bold text-[#191F28]">이메일로 시작하기</h3>
          <p className="mt-1 text-xs text-[#8B95A1]">로그인 링크를 바로 보내드릴게요.</p>

          <div className="mt-6">
            <label className="text-[11px] font-semibold text-[#4E5968]">이메일 주소</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="woody@example.com"
              className="mt-1.5 w-full rounded-xl border border-[#E5E8EB] bg-[#F9FAFB] px-3.5 py-3 text-sm text-[#191F28] outline-none transition focus:border-[#3182F6] focus:bg-white"
            />
          </div>
        </div>

        <button
          type="button"
          disabled={!validEmail || Boolean(loading)}
          onClick={() => triggerLogin('이메일 인증')}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#3182F6] py-3.5 text-sm font-bold text-white transition hover:bg-[#1B64DA] disabled:bg-[#E5E8EB] disabled:text-[#8B95A1]"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {loading ? '전송 중...' : '인증 메일 받기'}
        </button>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between bg-white p-6">
      <div>
        <span className="text-xs font-medium text-[#8B95A1]">버튼 한 번으로 가입</span>
        <h3 className="mt-4 text-xl font-extrabold leading-snug tracking-tight text-[#191F28]">
          기억할 필요 없는
          <br />
          가장 빠른 시작
        </h3>
        <p className="mt-2 text-xs text-[#4E5968]">
          자주 쓰는 계정으로 3초 만에 로그인할 수 있어요.
        </p>
      </div>

      <div className="space-y-2.5">
        <button
          type="button"
          disabled={Boolean(loading)}
          onClick={() => triggerLogin('간편 로그인')}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#191F28] py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#333D4B] disabled:opacity-60"
        >
          {loading === '간편 로그인' && <Loader2 className="h-4 w-4 animate-spin" />}
          {loading === '간편 로그인' ? '연결하는 중...' : '간편 로그인'}
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            disabled={Boolean(loading)}
            onClick={() => triggerLogin('카카오')}
            className="flex items-center justify-center rounded-xl bg-[#FEE500] py-2.5 text-xs font-bold text-[#191919] transition hover:brightness-95"
          >
            {loading === '카카오' ? '연결 중...' : '카카오'}
          </button>
          <button
            type="button"
            disabled={Boolean(loading)}
            onClick={() => triggerLogin('네이버')}
            className="flex items-center justify-center rounded-xl bg-[#03C75A] py-2.5 text-xs font-bold text-white transition hover:brightness-95"
          >
            {loading === '네이버' ? '연결 중...' : '네이버'}
          </button>
        </div>

        <button
          type="button"
          disabled={Boolean(loading)}
          onClick={() => setMode('email')}
          className="flex w-full items-center justify-center gap-1.5 rounded-2xl border border-[#E5E8EB] bg-white py-3 text-sm font-semibold text-[#191F28] transition hover:bg-[#F9FAFB]"
        >
          <Mail className="h-4 w-4 text-[#4E5968]" />
          이메일로 시작
        </button>
      </div>
    </div>
  );
}
