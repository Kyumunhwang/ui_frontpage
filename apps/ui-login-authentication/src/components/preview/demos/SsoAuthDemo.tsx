import { useState } from 'react';
import { Check, Lock, RotateCcw, ShieldAlert } from 'lucide-react';

type SsoState = 'loggedOut' | 'active' | 'idpExpired' | 'rbacDenied';

const SERVICES = ['서비스 A', '서비스 B', '서비스 C'] as const;

export function SsoAuthDemo() {
  const [state, setState] = useState<SsoState>('loggedOut');
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const handleLogin = () => {
    setState('active');
    setSelectedService('서비스 A');
  };

  const reset = () => {
    setState('loggedOut');
    setSelectedService(null);
  };

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="rounded-2xl bg-white p-6 border border-[#E5E8EB] shadow-sm text-center">
        <h3 className="text-lg font-bold text-[#191F28]">SSO</h3>
        <p className="text-xs text-[#8B95A1] mt-0.5 mb-5">한 번 로그인, 여러 서비스</p>

        <button
          type="button"
          onClick={() => (state === 'active' ? reset() : handleLogin())}
          className={`rounded-full px-8 py-2 text-xs font-bold transition shadow-sm ${
            state === 'active'
              ? 'bg-[#191F28] text-white hover:bg-[#333D4B]'
              : 'bg-[#3182F6] text-white hover:bg-[#1B64DA]'
          }`}
        >
          {state === 'active' ? 'SSO 통합 세션 활성 (SLO 로그아웃)' : 'SSO'}
        </button>

        {/* Topology lines matching reference image */}
        <div className="mx-auto mt-2.5 h-3.5 w-px bg-[#D1D6DB]" />
        <div className="mx-10 border-t border-x border-[#D1D6DB] h-3 rounded-t-sm" />

        <div className="grid grid-cols-3 gap-2">
          {SERVICES.map((svc) => {
            const isDenied = state === 'rbacDenied' && svc === '서비스 B';
            const isConnected = state === 'active' && !isDenied;
            const isSelected = selectedService === svc;
            return (
              <button
                key={svc}
                type="button"
                onClick={() => {
                  if (state === 'loggedOut' || state === 'idpExpired') {
                    handleLogin();
                  }
                  setSelectedService(svc);
                }}
                className={`rounded-lg border py-2 px-1 text-[11px] font-semibold transition flex flex-col items-center gap-1 ${
                  isDenied
                    ? 'border-[#F04452] bg-[#FFEBEE] text-[#F04452]'
                    : isConnected
                    ? isSelected
                      ? 'border-[#3182F6] bg-[#E8F3FF] text-[#3182F6] ring-2 ring-[#3182F6]/20'
                      : 'border-[#3182F6]/40 bg-[#E8F3FF]/60 text-[#3182F6]'
                    : 'border-[#E5E8EB] bg-white text-[#4E5968] hover:border-[#3182F6]/50'
                }`}
              >
                <span>{svc}</span>
                <span className="text-[9px] font-normal">
                  {isDenied ? (
                    <span className="inline-flex items-center gap-0.5">
                      <Lock className="w-2.5 h-2.5" /> 권한 없음
                    </span>
                  ) : isConnected ? (
                    <span className="inline-flex items-center gap-0.5 text-[#00B386]">
                      <Check className="w-2.5 h-2.5" /> 연결됨
                    </span>
                  ) : (
                    '미인증'
                  )}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 min-h-[34px] flex items-center justify-center">
          {state === 'loggedOut' && (
            <span className="text-xs font-medium text-[#3182F6]">한 번 로그인</span>
          )}
          {state === 'active' && (
            <span className="text-xs font-medium text-[#00B386]">
              IdP Assertion 검증 완료 · {selectedService ?? '전체'} 자동 로그인됨
            </span>
          )}
          {state === 'idpExpired' && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#F04452]">
              <ShieldAlert className="w-3.5 h-3.5" /> 중앙 IdP 세션이 만료되어 전체 로그아웃되었습니다.
            </span>
          )}
          {state === 'rbacDenied' && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#F04452]">
              <Lock className="w-3.5 h-3.5" /> 서비스 B 라이선스 미할당 (무한 리다이렉트 차단)
            </span>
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
            onClick={handleLogin}
            className="rounded-lg bg-[#E8F3FF] px-2.5 py-1 text-[11px] font-medium text-[#3182F6] hover:bg-[#3182F6] hover:text-white transition"
          >
            통합 로그인 성공
          </button>
          <button
            type="button"
            onClick={() => {
              setState('rbacDenied');
              setSelectedService('서비스 B');
            }}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FFEBEE] hover:text-[#F04452] transition"
          >
            서비스 B 권한 없음
          </button>
          <button
            type="button"
            onClick={() => setState('idpExpired')}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FFEBEE] hover:text-[#F04452] transition"
          >
            IdP 세션 만료 (SLO)
          </button>
        </div>
      </div>
    </div>
  );
}
