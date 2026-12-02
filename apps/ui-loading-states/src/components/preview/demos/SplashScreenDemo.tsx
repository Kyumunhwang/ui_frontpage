import { useCallback, useEffect, useState } from 'react';
import type { DemoComponentProps } from './SpinnerDemo';

const MAX_SPLASH_MS = 2200;

export function SplashScreenDemo({ networkSpeed, forceError, onLog }: DemoComponentProps) {
  const [stage, setStage] = useState<'splash' | 'ready' | 'fallback'>('splash');
  const [elapsedMs, setElapsedMs] = useState(0);

  const apiDelayMs = networkSpeed === 'fast' ? 900 : 3200;

  const runBoot = useCallback(async () => {
    setStage('splash');
    setElapsedMs(0);
    const start = Date.now();
    onLog(`스플래시 초기화 시작 (최대 허용 타임아웃: ${MAX_SPLASH_MS}ms)`, 'info');

    const ticker = window.setInterval(() => {
      setElapsedMs(Date.now() - start);
    }, 100);

    const timeoutPromise = new Promise<'timeout'>((resolve) => {
      window.setTimeout(() => resolve('timeout'), MAX_SPLASH_MS);
    });

    const initPromise = new Promise<'ready' | 'error'>((resolve) => {
      window.setTimeout(() => {
        if (forceError) resolve('error');
        else resolve('ready');
      }, apiDelayMs);
    });

    const winner = await Promise.race([initPromise, timeoutPromise]);
    window.clearInterval(ticker);
    setElapsedMs(Date.now() - start);

    if (winner === 'ready') {
      setStage('ready');
      onLog(`초기화 성공 (${Date.now() - start}ms) → 메인 화면 진입`, 'success');
    } else {
      setStage('fallback');
      onLog(
        winner === 'timeout'
          ? `최대 대기시간(${MAX_SPLASH_MS}ms) 초과 → 무한 대기 대신 폴백 화면 전환`
          : '초기화 API 오류 → 재시도/게스트 진입 폴백 전환',
        'warn'
      );
    }
  }, [apiDelayMs, forceError, onLog]);

  useEffect(() => {
    void runBoot();
  }, [runBoot]);

  if (stage === 'splash') {
    return (
      <div className="flex h-full flex-col items-center justify-between bg-[#3182F6] p-6 text-white">
        <div className="text-[11px] font-medium text-white/75">
          경과 {(elapsedMs / 1000).toFixed(1)}초 / 상한 {(MAX_SPLASH_MS / 1000).toFixed(1)}초
        </div>

        <div className="flex flex-col items-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-lg font-black text-[#3182F6] shadow-lg">
            QA
          </div>
          <p className="mt-3 text-base font-bold tracking-tight">QA마켓</p>
          <div className="mt-4 h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />
        </div>

        <button
          type="button"
          onClick={() => {
            setStage('ready');
            onLog('사용자 스킵 액션으로 즉시 메인 진입', 'info');
          }}
          className="rounded-full bg-white/15 px-3.5 py-1.5 text-[11px] font-semibold text-white hover:bg-white/25"
        >
          건너뛰기
        </button>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-[#E5E8EB] bg-white p-5 text-center">
        {stage === 'ready' ? (
          <>
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E6F9F0] text-sm font-bold text-[#03B26C]">
              ✓
            </div>
            <p className="mt-3 text-sm font-bold text-[#191F28]">메인 홈 진입 완료</p>
            <p className="mt-1 text-xs text-[#8B95A1]">
              {(elapsedMs / 1000).toFixed(1)}초 만에 스플래시가 정상 종료되었습니다.
            </p>
          </>
        ) : (
          <>
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFF0F1] text-sm font-bold text-[#F04452]">
              !
            </div>
            <p className="mt-3 text-sm font-bold text-[#191F28]">네트워크가 느려 먼저 화면을 열었습니다</p>
            <p className="mt-1 text-xs text-[#4E5968]">
              최대 {MAX_SPLASH_MS / 1000}초 제한 덕분에 스플래시에 갇히지 않고 폴백 화면으로 전환되었습니다.
            </p>
          </>
        )}
      </div>

      <button
        type="button"
        onClick={() => void runBoot()}
        className="mt-3 w-full rounded-xl bg-[#3182F6] py-3 text-xs font-bold text-white hover:bg-[#1B64DA]"
      >
        스플래시 재실행 (Slow 3G 켜고 테스트해 보세요)
      </button>
    </div>
  );
}
