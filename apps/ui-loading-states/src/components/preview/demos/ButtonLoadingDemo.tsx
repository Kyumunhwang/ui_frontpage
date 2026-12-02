import { useRef, useState } from 'react';
import type { DemoComponentProps } from './SpinnerDemo';

export function ButtonLoadingDemo({ networkSpeed, forceError, onLog }: DemoComponentProps) {
  const [isPaying, setIsPaying] = useState(false);
  const [clickAttempts, setClickAttempts] = useState(0);
  const [serverRequests, setServerRequests] = useState(0);
  const [blockedCount, setBlockedCount] = useState(0);
  const [resultMsg, setResultMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const pendingLockRef = useRef(false);

  const delayMs = networkSpeed === 'fast' ? 1100 : 2800;

  const handlePaymentClick = async () => {
    setClickAttempts((c) => c + 1);

    if (pendingLockRef.current) {
      setBlockedCount((c) => c + 1);
      onLog('중복 클릭 감지 → 동기식 lockRef로 API 요청 차단 (연타 방어 성공)', 'warn');
      return;
    }

    pendingLockRef.current = true;
    setIsPaying(true);
    setResultMsg(null);
    setServerRequests((c) => c + 1);
    onLog('결제 API 요청 1회 전송 시작 (idempotency lock ON)', 'info');

    try {
      await new Promise<void>((resolve, reject) => {
        window.setTimeout(() => {
          if (forceError) reject(new Error('카드사 승인 지연 오류 · 락이 해제되어 재시도 가능합니다.'));
          else resolve();
        }, delayMs);
      });
      setResultMsg({ type: 'success', text: '29,000원 결제가 정확히 1회 승인되었습니다.' });
      onLog('결제 1회 정상 완료 → lockRef 해제', 'success');
    } catch (err) {
      setResultMsg({ type: 'error', text: (err as Error).message });
      onLog('결제 실패 → lockRef 안전 해제됨', 'error');
    } finally {
      pendingLockRef.current = false;
      setIsPaying(false);
    }
  };

  return (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-3">
        <div className="rounded-2xl border border-[#E5E8EB] bg-white p-4">
          <p className="text-[11px] font-semibold text-[#8B95A1]">주문 상품</p>
          <p className="mt-0.5 text-sm font-bold text-[#191F28]">QA 마스터 패키지 (월간)</p>
          <p className="mt-2 text-lg font-extrabold text-[#3182F6]">29,000원</p>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-xl border border-[#E5E8EB] bg-white p-2.5 text-center">
            <p className="text-[10px] text-[#8B95A1]">총 클릭</p>
            <p className="mt-0.5 text-sm font-extrabold text-[#191F28] tabular-nums">{clickAttempts}회</p>
          </div>
          <div className="rounded-xl border border-[#E5E8EB] bg-white p-2.5 text-center">
            <p className="text-[10px] text-[#8B95A1]">실제 요청</p>
            <p className="mt-0.5 text-sm font-extrabold text-[#3182F6] tabular-nums">{serverRequests}회</p>
          </div>
          <div className="rounded-xl border border-[#E5E8EB] bg-white p-2.5 text-center">
            <p className="text-[10px] text-[#8B95A1]">차단된 연타</p>
            <p className="mt-0.5 text-sm font-extrabold text-[#03B26C] tabular-nums">{blockedCount}회</p>
          </div>
        </div>

        {resultMsg && (
          <div
            className={`rounded-xl px-3.5 py-2.5 text-xs font-semibold ${
              resultMsg.type === 'success'
                ? 'bg-[#E6F9F0] text-[#03B26C]'
                : 'bg-[#FFF0F1] text-[#F04452]'
            }`}
          >
            {resultMsg.text}
          </div>
        )}
      </div>

      <div className="space-y-2">
        <button
          type="button"
          onClick={() => void handlePaymentClick()}
          className={`flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold text-white transition ${
            isPaying ? 'bg-[#3182F6]/85 cursor-wait' : 'bg-[#3182F6] hover:bg-[#1B64DA] active:scale-[0.98]'
          }`}
        >
          {isPaying && (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
          )}
          <span>{isPaying ? '결제 중' : '결제하기 (빠르게 연타해 보세요)'}</span>
        </button>
        <p className="text-center text-[11px] text-[#8B95A1]">
          일부러 버튼을 disabled 풀지 않고도 동기 ref 락이 연타를 막는 모습을 확인할 수 있습니다.
        </p>
      </div>
    </div>
  );
}
