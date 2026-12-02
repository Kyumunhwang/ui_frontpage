import { useEffect, useRef, useState } from 'react';
import type { NetworkSpeed } from '../../../data/loadingStates12Patterns';

export interface DemoComponentProps {
  networkSpeed: NetworkSpeed;
  forceError: boolean;
  onLog: (message: string, level?: 'info' | 'success' | 'warn' | 'error') => void;
}

export function SpinnerDemo({ networkSpeed, forceError, onLog }: DemoComponentProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [attemptCount, setAttemptCount] = useState(0);
  const abortRef = useRef<AbortController | null>(null);

  const delayMs = networkSpeed === 'fast' ? 800 : 2600;

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const runFetch = async (simulateHangBug = false) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setStatus('loading');
    setErrorMessage('');
    setAttemptCount((c) => c + 1);
    onLog(`요청 시작 (네트워크: ${networkSpeed === 'fast' ? 'Fast' : 'Slow 3G'}, 강제 오류: ${forceError ? 'ON' : 'OFF'})`, 'info');

    const timeoutId = window.setTimeout(() => {
      if (!simulateHangBug) {
        controller.abort('timeout');
      }
    }, delayMs + 800);

    try {
      await new Promise<void>((resolve, reject) => {
        const timer = window.setTimeout(() => {
          if (forceError) {
            reject(new Error('504 Gateway Timeout: 서버 응답 지연'));
          } else {
            resolve();
          }
        }, delayMs);

        controller.signal.addEventListener('abort', () => {
          window.clearTimeout(timer);
          reject(new DOMException('요청이 취소되었습니다.', 'AbortError'));
        });
      });

      setStatus('success');
      onLog('응답 성공 → finally에서 스피너 정상 종료', 'success');
    } catch (err) {
      const error = err as Error;
      if (error.name === 'AbortError') {
        setStatus('error');
        setErrorMessage('요청 시간 초과 또는 사용자 취소로 중단되었습니다.');
        onLog('요청 취소/타임아웃 → 스피너 강제 종료됨', 'warn');
        return;
      }
      setStatus('error');
      setErrorMessage(error.message);
      onLog(`실패 감지 (${error.message}) → 스피너 정지 및 에러 복구 UI 노출`, 'error');
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  const cancelNow = () => {
    abortRef.current?.abort('user');
  };

  return (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#4E5968]">계좌 내역 조회</span>
          <span className="rounded-full bg-[#F2F4F6] px-2 py-0.5 text-[11px] font-medium text-[#8B95A1]">
            시도 {attemptCount}회
          </span>
        </div>

        <div className="flex min-h-[210px] flex-col items-center justify-center rounded-2xl border border-[#E5E8EB] bg-white p-5 text-center">
          {status === 'idle' && (
            <div className="space-y-2">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#E8F3FF] text-sm font-bold text-[#3182F6]">
                ₩
              </div>
              <p className="text-sm font-bold text-[#191F28]">최근 거래 내역을 불러와 보세요</p>
              <p className="text-xs text-[#8B95A1]">상단 실패 주입 토글을 켜면 오류 시 스피너 종료를 확인할 수 있습니다.</p>
            </div>
          )}

          {status === 'loading' && (
            <div className="flex flex-col items-center gap-3" role="status" aria-live="polite">
              <div className="h-10 w-10 animate-spin rounded-full border-[3.5px] border-[#E5E8EB] border-t-[#3182F6]" />
              <div>
                <p className="text-sm font-bold text-[#191F28]">데이터 조회 중...</p>
                <p className="mt-0.5 text-[11px] text-[#8B95A1]">
                  {networkSpeed === 'slow3g' ? 'Slow 3G 지연 시뮬레이션 중' : '응답 대기 중'}
                </p>
              </div>
              <button
                type="button"
                onClick={cancelNow}
                className="mt-1 rounded-lg border border-[#E5E8EB] px-3 py-1 text-[11px] font-semibold text-[#4E5968] hover:bg-[#F2F4F6]"
              >
                요청 취소하기
              </button>
            </div>
          )}

          {status === 'success' && (
            <div className="w-full space-y-2.5 text-left">
              <div className="flex items-center justify-between rounded-xl bg-[#F2F4F6] px-3 py-2.5">
                <div>
                  <p className="text-xs font-bold text-[#191F28]">스타벅스 강남점</p>
                  <p className="text-[11px] text-[#8B95A1]">방금 전 · 카드 결제</p>
                </div>
                <span className="text-xs font-bold text-[#191F28]">-5,500원</span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-[#F2F4F6] px-3 py-2.5">
                <div>
                  <p className="text-xs font-bold text-[#191F28]">QA마켓 환급</p>
                  <p className="text-[11px] text-[#8B95A1]">오늘 11:20 · 입금</p>
                </div>
                <span className="text-xs font-bold text-[#3182F6]">+12,000원</span>
              </div>
              <p className="pt-1 text-center text-[11px] font-medium text-[#3182F6]">
                스피너가 정상 해제되고 데이터가 렌더링되었습니다.
              </p>
            </div>
          )}

          {status === 'error' && (
            <div className="w-full rounded-xl bg-[#FFF0F1] p-4 text-left">
              <p className="text-xs font-bold text-[#F04452]">조회 실패 — 스피너 정상 종료됨</p>
              <p className="mt-1 text-[11px] leading-relaxed text-[#4E5968]">{errorMessage}</p>
              <button
                type="button"
                onClick={() => void runFetch(false)}
                className="mt-3 w-full rounded-lg bg-[#F04452] py-2 text-xs font-bold text-white hover:opacity-90"
              >
                다시 시도하기
              </button>
            </div>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={() => void runFetch(false)}
        disabled={status === 'loading'}
        className="mt-3 w-full rounded-xl bg-[#3182F6] py-3 text-xs font-bold text-white transition hover:bg-[#1B64DA] disabled:cursor-not-allowed disabled:bg-[#90C2FF]"
      >
        {status === 'loading' ? '조회 중...' : '조회 요청 실행'}
      </button>
    </div>
  );
}
