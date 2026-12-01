import { useEffect, useState } from 'react';
import { AlertTriangle, RefreshCw, RotateCcw, ShieldCheck } from 'lucide-react';

type SessionStatus = 'active' | 'warning' | 'refreshed' | 'expired' | 'concurrent';

export function SessionTokenDemo() {
  const [ttl, setTtl] = useState(78);
  const [keepLogin, setKeepLogin] = useState(true);
  const [status, setStatus] = useState<SessionStatus>('active');
  const [rotationCount, setRotationCount] = useState(1);

  useEffect(() => {
    if (status === 'expired' || status === 'concurrent') return;
    const t = window.setInterval(() => {
      setTtl((prev) => {
        if (prev <= 4) {
          if (keepLogin) {
            setRotationCount((c) => c + 1);
            setStatus('refreshed');
            return 100;
          }
          setStatus('expired');
          return 0;
        }
        const next = prev - 3;
        if (next <= 25 && status !== 'warning') {
          setStatus('warning');
        }
        return next;
      });
    }, 650);
    return () => window.clearInterval(t);
  }, [keepLogin, status]);

  const handleExtend = () => {
    setTtl(100);
    setRotationCount((c) => c + 1);
    setStatus('refreshed');
  };

  const reset = () => {
    setTtl(78);
    setKeepLogin(true);
    setRotationCount(1);
    setStatus('active');
  };

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="rounded-2xl bg-white p-6 border border-[#E5E8EB] shadow-sm">
        <div className="text-center mb-5">
          <h3 className="text-lg font-bold text-[#191F28]">세션·토큰</h3>
          <p className="text-xs text-[#8B95A1] mt-0.5">로그인 유지 방식</p>
        </div>

        {/* Token progress bar matching reference image */}
        <div className="mb-4">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-medium text-[#4E5968]">토큰</span>
            <span
              className={`font-mono font-semibold ${
                ttl <= 25 ? 'text-[#F04452]' : 'text-[#3182F6]'
              }`}
            >
              {ttl}% · R#{rotationCount}
            </span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-[#E5E8EB] overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                status === 'expired' || status === 'concurrent'
                  ? 'bg-[#F04452]'
                  : ttl <= 25
                  ? 'bg-[#F59E0B]'
                  : 'bg-[#3182F6]'
              }`}
              style={{ width: `${ttl}%` }}
            />
          </div>
        </div>

        <label className="mb-4 flex items-center justify-between rounded-xl bg-[#F9FAFB] border border-[#E5E8EB] px-3 py-2.5 text-xs text-[#4E5968] cursor-pointer">
          <span>자동 로그인 유지 (Silent Refresh)</span>
          <input
            type="checkbox"
            checked={keepLogin}
            onChange={(e) => setKeepLogin(e.target.checked)}
            className="accent-[#3182F6] h-4 w-4"
          />
        </label>

        <button
          type="button"
          onClick={handleExtend}
          className="w-full rounded-xl bg-[#3182F6] py-2.5 text-xs font-semibold text-white hover:bg-[#1B64DA] transition inline-flex items-center justify-center gap-1.5"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          {status === 'expired' || status === 'concurrent'
            ? '재로그인하여 새 토큰 발급'
            : '세션 연장 / 토큰 회전'}
        </button>

        <div className="mt-3 min-h-[34px] flex items-center justify-center text-xs text-center">
          {status === 'active' && (
            <span className="text-[#4E5968]">Access Token 활성 상태</span>
          )}
          {status === 'warning' && (
            <span className="text-[#B45309] font-medium">
              세션 만료 임박 — 자동 갱신 또는 연장이 필요합니다
            </span>
          )}
          {status === 'refreshed' && (
            <span className="inline-flex items-center gap-1 font-semibold text-[#00B386]">
              <ShieldCheck className="w-3.5 h-3.5" /> Refresh Rotation으로 무중단 갱신됨
            </span>
          )}
          {status === 'expired' && (
            <span className="inline-flex items-center gap-1 font-medium text-[#F04452]">
              <AlertTriangle className="w-3.5 h-3.5" /> Refresh Token 만료 · 작업 보존 후 재인증 필요
            </span>
          )}
          {status === 'concurrent' && (
            <span className="inline-flex items-center gap-1 font-medium text-[#F04452]">
              <AlertTriangle className="w-3.5 h-3.5" /> 다른 기기 로그인으로 현재 세션이 종료됨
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
            onClick={handleExtend}
            className="rounded-lg bg-[#E8F3FF] px-2.5 py-1 text-[11px] font-medium text-[#3182F6] hover:bg-[#3182F6] hover:text-white transition"
          >
            Silent Refresh
          </button>
          <button
            type="button"
            onClick={() => {
              setKeepLogin(false);
              setTtl(12);
              setStatus('warning');
            }}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FEF3C7] hover:text-[#B45309] transition"
          >
            유휴 만료 임박
          </button>
          <button
            type="button"
            onClick={() => {
              setKeepLogin(false);
              setTtl(0);
              setStatus('expired');
            }}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FFEBEE] hover:text-[#F04452] transition"
          >
            토큰 완전 만료
          </button>
          <button
            type="button"
            onClick={() => {
              setTtl(0);
              setStatus('concurrent');
            }}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FFEBEE] hover:text-[#F04452] transition"
          >
            동시 접속 충돌
          </button>
        </div>
      </div>
    </div>
  );
}
