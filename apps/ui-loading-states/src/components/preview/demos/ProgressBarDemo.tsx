import { useEffect, useState } from 'react';
import type { DemoComponentProps } from './SpinnerDemo';

export function ProgressBarDemo({ networkSpeed, forceError, onLog }: DemoComponentProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'idle' | 'transferring' | 'finalizing' | 'done' | 'error'>('idle');

  const stepIntervalMs = networkSpeed === 'fast' ? 110 : 320;
  const finalizeMs = networkSpeed === 'fast' ? 750 : 1800;

  useEffect(() => {
    if (phase !== 'transferring') return;

    const timer = window.setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(100, prev + 10);
        if (next >= 100) {
          window.clearInterval(timer);
          setPhase('finalizing');
          onLog('전송 100% 도달 → 서버 최종 검증(finalizing) 단계 진입', 'info');
        }
        return next;
      });
    }, stepIntervalMs);

    return () => window.clearInterval(timer);
  }, [phase, stepIntervalMs, onLog]);

  useEffect(() => {
    if (phase !== 'finalizing') return;

    const commitTimer = window.setTimeout(() => {
      if (forceError) {
        setPhase('error');
        onLog('100% 도달 후 서버 커밋 실패 → 멈춤 없이 오류 상태로 전환됨', 'error');
      } else {
        setPhase('done');
        onLog('서버 검증 완료 → 100% 완료 상태 확정', 'success');
      }
    }, finalizeMs);

    return () => window.clearTimeout(commitTimer);
  }, [phase, finalizeMs, forceError, onLog]);

  const startTask = () => {
    setProgress(0);
    setPhase('transferring');
    onLog('데이터 백업 전송 시작 (0% → 100%)', 'info');
  };

  return (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-4">
        <div className="rounded-2xl border border-[#E5E8EB] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#191F28]">데이터 패키지 내보내기</span>
            <span
              className={`text-sm font-extrabold tabular-nums ${
                phase === 'error' ? 'text-[#F04452]' : 'text-[#3182F6]'
              }`}
            >
              {progress}%
            </span>
          </div>

          <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-[#F2F4F6]">
            <div
              className={`h-full rounded-full transition-all duration-200 ${
                phase === 'error' ? 'bg-[#F04452]' : phase === 'done' ? 'bg-[#03B26C]' : 'bg-[#3182F6]'
              }`}
              style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
            />
          </div>

          <div className="mt-4 rounded-xl bg-[#F9FAFB] p-3 text-xs">
            {phase === 'idle' && <p className="text-[#4E5968]">시작 버튼을 누르면 0%에서 100%까지 진행됩니다.</p>}
            {phase === 'transferring' && (
              <p className="font-medium text-[#3182F6]">청크 파일 전송 중... ({progress}/100)</p>
            )}
            {phase === 'finalizing' && (
              <div className="flex items-center gap-2 font-semibold text-[#191F28]">
                <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-[#E5E8EB] border-t-[#3182F6]" />
                <span>100% 도달 · 무결성 검증 및 저장 마무리 중...</span>
              </div>
            )}
            {phase === 'done' && (
              <p className="font-bold text-[#03B26C]">완료되었습니다! 100% 이후 정상적으로 종료 처리되었습니다.</p>
            )}
            {phase === 'error' && (
              <p className="font-bold text-[#F04452]">
                100% 이후 서버 검증 단계에서 오류가 발생했습니다. (무한 대기 방지됨)
              </p>
            )}
          </div>
        </div>

        <div className="rounded-xl bg-white p-3.5 text-[11px] leading-relaxed text-[#4E5968] border border-[#E5E8EB]">
          <strong className="text-[#191F28]">QA 핵심 포인트:</strong> 100%에서 멈추는 버그는 대부분 전송률(0~100%)과 서버 후처리(Commit)를 구분하지 않아서 발생합니다.
        </div>
      </div>

      <button
        type="button"
        onClick={startTask}
        disabled={phase === 'transferring' || phase === 'finalizing'}
        className="w-full rounded-xl bg-[#3182F6] py-3 text-xs font-bold text-white transition hover:bg-[#1B64DA] disabled:cursor-not-allowed disabled:bg-[#90C2FF]"
      >
        {phase === 'transferring'
          ? '전송 진행 중...'
          : phase === 'finalizing'
            ? '마무리 검증 중...'
            : phase === 'done' || phase === 'error'
              ? '다시 테스트하기'
              : '진행 바 테스트 시작'}
      </button>
    </div>
  );
}
