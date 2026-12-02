import { useEffect, useState } from 'react';
import type { DemoComponentProps } from './SpinnerDemo';

export function IndeterminateBarDemo({ networkSpeed, forceError, onLog }: DemoComponentProps) {
  const [activeRequests, setActiveRequests] = useState(0);
  const [lastResult, setLastResult] = useState<'idle' | 'success' | 'error'>('idle');
  const [routeName, setRouteName] = useState<'홈' | '정산 내역' | '설정'>('홈');

  const delayMs = networkSpeed === 'fast' ? 950 : 2700;

  useEffect(() => {
    return () => {
      setActiveRequests(0);
    };
  }, []);

  const navigateWithRequest = async (nextRoute: '홈' | '정산 내역' | '설정') => {
    setRouteName(nextRoute);
    setActiveRequests((c) => c + 1);
    onLog(`[${nextRoute}] 페이지 전환 API 시작 (활성 요청: ${activeRequests + 1}건)`, 'info');

    try {
      await new Promise<void>((resolve, reject) => {
        window.setTimeout(() => {
          if (forceError) reject(new Error('페이지 데이터 로드 실패'));
          else resolve();
        }, delayMs);
      });
      setLastResult('success');
      onLog(`[${nextRoute}] 전환 완료 → finally에서 활성 요청 카운터 감소`, 'success');
    } catch (err) {
      setLastResult('error');
      onLog(`[${nextRoute}] ${(err as Error).message} → 상단 바 잔류 없이 제거`, 'error');
    } finally {
      setActiveRequests((c) => Math.max(0, c - 1));
    }
  };

  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden p-4">
      {/* Top Indeterminate Bar */}
      {activeRequests > 0 && (
        <div
          className="absolute inset-x-0 top-0 z-20 h-1 overflow-hidden bg-[#E8F3FF]"
          role="progressbar"
          aria-busy="true"
          aria-label="페이지 불러오는 중"
        >
          <div className="animate-indeterminate h-full w-1/2 rounded-full bg-[#3182F6]" />
        </div>
      )}

      <div className="space-y-3 pt-1">
        <div className="flex items-center justify-between rounded-xl border border-[#E5E8EB] bg-white px-3.5 py-2.5">
          <div>
            <p className="text-[11px] text-[#8B95A1]">현재 탭</p>
            <p className="text-sm font-bold text-[#191F28]">{routeName}</p>
          </div>
          <div className="text-right">
            <p className="text-[11px] text-[#8B95A1]">활성 요청 카운터</p>
            <p className={`text-sm font-extrabold ${activeRequests > 0 ? 'text-[#3182F6]' : 'text-[#191F28]'}`}>
              {activeRequests}건 {activeRequests > 0 ? '(바 노출)' : '(숨김)'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {(['홈', '정산 내역', '설정'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => void navigateWithRequest(tab)}
              className={`rounded-xl border py-2.5 text-xs font-bold transition ${
                routeName === tab
                  ? 'border-[#3182F6] bg-[#E8F3FF] text-[#3182F6]'
                  : 'border-[#E5E8EB] bg-white text-[#4E5968] hover:bg-[#F9FAFB]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="rounded-2xl border border-[#E5E8EB] bg-white p-4">
          {activeRequests > 0 ? (
            <p className="text-xs font-semibold text-[#3182F6]">
              상단 무한 진행 바가 동작 중입니다. 여러 탭을 연속 눌러도 모든 요청이 끝나야 사라집니다.
            </p>
          ) : lastResult === 'error' ? (
            <p className="text-xs font-semibold text-[#F04452]">
              요청이 실패했지만 finally 블록 덕분에 상단 무한 진행 바가 깔끔히 사라졌습니다.
            </p>
          ) : (
            <p className="text-xs text-[#4E5968]">
              위 탭 버튼을 빠르게 여러 번 눌러 병렬 요청 시에도 상단 바가 끝난 뒤 정확히 사라지는지 확인해 보세요.
            </p>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={() => void navigateWithRequest('정산 내역')}
        className="w-full rounded-xl bg-[#3182F6] py-3 text-xs font-bold text-white transition hover:bg-[#1B64DA]"
      >
        병렬 API 요청 1건 추가
      </button>
    </div>
  );
}
