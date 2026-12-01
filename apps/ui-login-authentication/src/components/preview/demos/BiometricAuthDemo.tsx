import { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, Fingerprint, RotateCcw, ScanFace } from 'lucide-react';

type BioMode = 'fingerprint' | 'face';
type BioStatus = 'scanning' | 'verified' | 'failed' | 'changed' | 'unsupported';

export function BiometricAuthDemo() {
  const [mode, setMode] = useState<BioMode>('fingerprint');
  const [status, setStatus] = useState<BioStatus>('scanning');
  const [failCount, setFailCount] = useState(0);

  useEffect(() => {
    if (status !== 'scanning') return;
    const t = window.setTimeout(() => {
      setStatus('verified');
    }, 1100);
    return () => window.clearTimeout(t);
  }, [status, mode]);

  const startScan = (nextMode?: BioMode) => {
    if (nextMode) setMode(nextMode);
    setFailCount(0);
    setStatus('scanning');
  };

  const simulateFailure = () => {
    const next = failCount + 1;
    setFailCount(next);
    setStatus('failed');
  };

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="rounded-2xl bg-white p-6 border border-[#E5E8EB] shadow-sm text-center">
        <h3 className="text-lg font-bold text-[#191F28]">생체 인증</h3>
        <p className="text-xs text-[#8B95A1] mt-0.5 mb-4">지문·얼굴</p>

        {/* Mode toggle */}
        <div className="inline-flex rounded-full bg-[#F2F4F6] p-1 mb-5">
          <button
            type="button"
            onClick={() => startScan('fingerprint')}
            className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
              mode === 'fingerprint' ? 'bg-white text-[#3182F6] shadow-sm' : 'text-[#4E5968]'
            }`}
          >
            지문 인식
          </button>
          <button
            type="button"
            onClick={() => startScan('face')}
            className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
              mode === 'face' ? 'bg-white text-[#3182F6] shadow-sm' : 'text-[#4E5968]'
            }`}
          >
            Face ID
          </button>
        </div>

        {/* Scanner emblem */}
        <div className="relative mx-auto flex h-24 w-24 items-center justify-center">
          {status === 'scanning' && (
            <span className="absolute inset-0 rounded-full border-2 border-[#3182F6]/30 animate-pulseRing" />
          )}
          <button
            type="button"
            onClick={() => startScan()}
            className={`relative flex h-20 w-20 items-center justify-center rounded-full border-2 transition-all ${
              status === 'verified'
                ? 'border-[#00B386] bg-[#E6F9F3] text-[#00B386]'
                : status === 'failed' || status === 'changed' || status === 'unsupported'
                ? 'border-[#F04452] bg-[#FFEBEE] text-[#F04452]'
                : 'border-[#3182F6] bg-[#E8F3FF]/60 text-[#3182F6]'
            }`}
            aria-label="생체 인증 다시 시도"
          >
            {status === 'verified' ? (
              <CheckCircle2 className="w-9 h-9" />
            ) : status === 'failed' || status === 'changed' || status === 'unsupported' ? (
              <AlertTriangle className="w-9 h-9" />
            ) : mode === 'fingerprint' ? (
              <Fingerprint className="w-10 h-10" />
            ) : (
              <ScanFace className="w-10 h-10" />
            )}
          </button>
        </div>

        <div className="mt-4 min-h-[40px] flex flex-col items-center justify-center">
          {status === 'scanning' && (
            <p className="text-xs font-medium text-[#4E5968]">인식 중</p>
          )}
          {status === 'verified' && (
            <p className="text-xs font-semibold text-[#00B386]">
              {mode === 'fingerprint' ? '지문' : 'Face ID'} WebAuthn 서명 인증 완료
            </p>
          )}
          {status === 'failed' && (
            <>
              <p className="text-xs font-semibold text-[#F04452]">
                생체 인식 실패 ({failCount}/3)
              </p>
              <button
                type="button"
                onClick={() => startScan()}
                className="mt-1.5 text-[11px] font-semibold text-[#3182F6] hover:underline"
              >
                {failCount >= 3 ? '간편 비밀번호(PIN)로 전환하기 →' : '다시 인식 시도'}
              </button>
            </>
          )}
          {status === 'changed' && (
            <p className="text-xs font-medium text-[#F04452]">
              기기에 새 지문이 등록되어 보안상 생체 인증을 재등록해야 합니다.
            </p>
          )}
          {status === 'unsupported' && (
            <p className="text-xs font-medium text-[#B45309]">
              생체 센서를 사용할 수 없습니다. PIN 또는 비밀번호를 이용하세요.
            </p>
          )}
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-white/80 border border-[#E5E8EB] p-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-semibold text-[#4E5968]">예외 케이스 시뮬레이션</span>
          <button
            type="button"
            onClick={() => startScan()}
            className="inline-flex items-center gap-1 text-[11px] text-[#8B95A1] hover:text-[#3182F6]"
          >
            <RotateCcw className="w-3 h-3" /> 초기화
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => startScan()}
            className="rounded-lg bg-[#E8F3FF] px-2.5 py-1 text-[11px] font-medium text-[#3182F6] hover:bg-[#3182F6] hover:text-white transition"
          >
            인식 성공
          </button>
          <button
            type="button"
            onClick={simulateFailure}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FFEBEE] hover:text-[#F04452] transition"
          >
            인식 실패 (+1)
          </button>
          <button
            type="button"
            onClick={() => setStatus('changed')}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FFEBEE] hover:text-[#F04452] transition"
          >
            생체 정보 변경 감지
          </button>
          <button
            type="button"
            onClick={() => setStatus('unsupported')}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FEF3C7] hover:text-[#B45309] transition"
          >
            센서 권한 거부
          </button>
        </div>
      </div>
    </div>
  );
}
