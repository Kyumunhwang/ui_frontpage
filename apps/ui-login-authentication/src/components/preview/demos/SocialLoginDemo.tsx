import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Loader2, Mail, RotateCcw } from 'lucide-react';

type ProviderId = 'google' | 'kakao' | 'apple';
type SocialState = 'idle' | 'loading' | 'connected' | 'cancelled' | 'needEmail' | 'conflict';

const PROVIDERS: Array<{ id: ProviderId; badge: string; name: string }> = [
  { id: 'google', badge: 'G', name: 'Google' },
  { id: 'kakao', badge: 'K', name: 'Kakao' },
  { id: 'apple', badge: 'A', name: 'Apple' },
];

export function SocialLoginDemo() {
  const [selected, setSelected] = useState<ProviderId | null>(null);
  const [state, setState] = useState<SocialState>('idle');
  const [extraEmail, setExtraEmail] = useState('');

  const handleOAuth = (provider: ProviderId, targetState: SocialState = 'connected') => {
    setSelected(provider);
    setState('loading');
    window.setTimeout(() => {
      setState(targetState);
    }, 550);
  };

  const reset = () => {
    setSelected(null);
    setState('idle');
    setExtraEmail('');
  };

  const providerName = PROVIDERS.find((p) => p.id === selected)?.name ?? '소셜';

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="rounded-2xl bg-white p-6 border border-[#E5E8EB] shadow-sm text-center">
        <h3 className="text-lg font-bold text-[#191F28]">소셜 로그인</h3>
        <p className="text-xs text-[#8B95A1] mt-0.5 mb-6">구글·카카오·애플</p>

        <div className="flex items-center justify-center gap-4 mb-6">
          {PROVIDERS.map((p) => {
            const active = selected === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleOAuth(p.id, 'connected')}
                className={`relative h-12 w-12 rounded-full border text-sm font-bold transition-all ${
                  active
                    ? 'border-[#3182F6] bg-[#E8F3FF] text-[#3182F6] ring-4 ring-[#3182F6]/10'
                    : 'border-[#E5E8EB] bg-white text-[#4E5968] hover:border-[#3182F6] hover:text-[#3182F6]'
                }`}
                title={`${p.name} 로그인`}
              >
                {p.badge}
                {p.id === 'kakao' && (
                  <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#191F28] px-1.5 py-0.5 text-[9px] font-medium text-white">
                    최근
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Status box matching reference card */}
        <div
          className={`rounded-xl border px-4 py-3 text-xs font-medium transition ${
            state === 'connected'
              ? 'border-[#00B386]/40 bg-[#E6F9F3] text-[#00B386]'
              : state === 'cancelled' || state === 'conflict'
              ? 'border-[#F04452]/40 bg-[#FFEBEE] text-[#F04452]'
              : state === 'needEmail'
              ? 'border-[#F59E0B]/40 bg-[#FEF3C7] text-[#B45309]'
              : 'border-[#E5E8EB] bg-[#F9FAFB] text-[#4E5968]'
          }`}
        >
          {state === 'idle' && '대기'}
          {state === 'loading' && (
            <span className="inline-flex items-center gap-1.5 text-[#3182F6]">
              <Loader2 className="w-3.5 h-3.5 animate-spin" /> {providerName} OAuth 인증창 연결 중...
            </span>
          )}
          {state === 'connected' && (
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" /> {providerName} 계정 연동 완료!
            </span>
          )}
          {state === 'cancelled' && '사용자가 동의 화면에서 로그인을 취소했습니다.'}
          {state === 'needEmail' && (
            <div className="space-y-2 text-left">
              <div className="flex items-center gap-1.5 font-semibold">
                <Mail className="w-3.5 h-3.5" /> 이메일 정보 미제공 (추가 입력 필요)
              </div>
              <div className="flex gap-1.5">
                <input
                  type="email"
                  value={extraEmail}
                  onChange={(e) => setExtraEmail(e.target.value)}
                  placeholder="연락용 이메일 입력"
                  className="flex-1 rounded-lg border border-[#E5E8EB] bg-white px-2.5 py-1.5 text-xs text-[#191F28] outline-none"
                />
                <button
                  type="button"
                  onClick={() => setState('connected')}
                  className="rounded-lg bg-[#3182F6] px-2.5 py-1.5 text-[11px] font-semibold text-white"
                >
                  확인
                </button>
              </div>
            </div>
          )}
          {state === 'conflict' && (
            <div className="space-y-1.5 text-left">
              <div className="flex items-center gap-1.5 font-semibold">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" /> 동일 이메일(test01@qa.com) 가입 이력 있음
              </div>
              <p className="text-[11px] text-[#4E5968]">
                계정 탈취 방지를 위해 기존 비밀번호 확인 후 소셜 계정을 병합합니다.
              </p>
            </div>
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
            onClick={() => handleOAuth('kakao', 'connected')}
            className="rounded-lg bg-[#E8F3FF] px-2.5 py-1 text-[11px] font-medium text-[#3182F6] hover:bg-[#3182F6] hover:text-white transition"
          >
            정상 연동
          </button>
          <button
            type="button"
            onClick={() => handleOAuth('google', 'cancelled')}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FFEBEE] hover:text-[#F04452] transition"
          >
            동의 취소
          </button>
          <button
            type="button"
            onClick={() => handleOAuth('apple', 'needEmail')}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FEF3C7] hover:text-[#B45309] transition"
          >
            이메일 미제공
          </button>
          <button
            type="button"
            onClick={() => handleOAuth('google', 'conflict')}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FFEBEE] hover:text-[#F04452] transition"
          >
            이메일 중복 충돌
          </button>
        </div>
      </div>
    </div>
  );
}
