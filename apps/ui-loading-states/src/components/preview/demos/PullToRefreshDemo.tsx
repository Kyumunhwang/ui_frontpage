import { useRef, useState } from 'react';
import type { DemoComponentProps } from './SpinnerDemo';

interface NoticeItem {
  id: number;
  title: string;
  time: string;
  isNew?: boolean;
}

const INITIAL_NOTICES: NoticeItem[] = [
  { id: 1, title: '정산 계좌 인증이 완료되었습니다', time: '10분 전' },
  { id: 2, title: '12월 수수료 우대 혜택 안내', time: '1시간 전' },
  { id: 3, title: '보안 패치 정기 점검 예정 공지', time: '어제' },
];

export function PullToRefreshDemo({ networkSpeed, forceError, onLog }: DemoComponentProps) {
  const [items, setItems] = useState<NoticeItem[]>(INITIAL_NOTICES);
  const [pullDistance, setPullDistance] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [errorBanner, setErrorBanner] = useState('');
  const startYRef = useRef<number | null>(null);
  const lockRef = useRef(false);

  const delayMs = networkSpeed === 'fast' ? 850 : 2400;
  const THRESHOLD = 52;

  const triggerRefresh = async () => {
    if (lockRef.current) {
      onLog('새로고침 중복 트리거 차단됨', 'warn');
      return;
    }
    lockRef.current = true;
    setRefreshing(true);
    setErrorBanner('');
    onLog('당겨서 새로고침 요청 시작', 'info');

    try {
      await new Promise<void>((resolve, reject) => {
        window.setTimeout(() => {
          if (forceError) reject(new Error('새로고침 실패: 기존 목록을 보존합니다.'));
          else resolve();
        }, delayMs);
      });

      const now = new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      const newItem: NoticeItem = {
        id: Date.now(),
        title: `실시간 신규 알림 수신 (${now})`,
        time: '방금 전',
        isNew: true,
      };
      setItems((prev) => [newItem, ...prev.map((item) => ({ ...item, isNew: false })).slice(0, 3)]);
      onLog(`새 데이터 반영 완료 (${now})`, 'success');
    } catch (err) {
      setErrorBanner((err as Error).message);
      onLog('새로고침 실패 → 기존 데이터 유지 및 오류 안내', 'error');
    } finally {
      lockRef.current = false;
      setRefreshing(false);
      setPullDistance(0);
    }
  };

  return (
    <div className="flex h-full flex-col justify-between p-4">
      <div
        onPointerDown={(e) => {
          if (refreshing) return;
          startYRef.current = e.clientY;
        }}
        onPointerMove={(e) => {
          if (startYRef.current === null || refreshing) return;
          const delta = Math.max(0, Math.min(82, e.clientY - startYRef.current));
          setPullDistance(delta);
        }}
        onPointerUp={() => {
          if (pullDistance >= THRESHOLD) {
            void triggerRefresh();
          } else {
            setPullDistance(0);
          }
          startYRef.current = null;
        }}
        onPointerLeave={() => {
          if (startYRef.current !== null && !refreshing) {
            setPullDistance(0);
            startYRef.current = null;
          }
        }}
        className="flex-1 cursor-grab select-none rounded-2xl border border-[#E5E8EB] bg-white p-3.5 active:cursor-grabbing"
      >
        <div
          className="flex flex-col items-center justify-center overflow-hidden transition-all duration-150"
          style={{ height: refreshing ? 44 : pullDistance * 0.55 }}
        >
          <span
            className={`h-5 w-5 rounded-full border-2 border-[#E5E8EB] border-t-[#3182F6] ${
              refreshing || pullDistance >= THRESHOLD ? 'animate-spin' : ''
            }`}
          />
          <span className="mt-1 text-[10px] font-semibold text-[#3182F6]">
            {refreshing
              ? '최신 데이터 가져오는 중...'
              : pullDistance >= THRESHOLD
                ? '놓으면 새로고침'
                : '아래로 당기세요'}
          </span>
        </div>

        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-bold text-[#191F28]">알림 피드</span>
          <span className="text-[11px] text-[#8B95A1]">리스트 영역을 아래로 드래그</span>
        </div>

        {errorBanner && (
          <div className="mb-2 rounded-xl bg-[#FFF0F1] px-3 py-2 text-[11px] font-semibold text-[#F04452]">
            {errorBanner}
          </div>
        )}

        <div className="space-y-2">
          {items.map((item) => (
            <div
              key={item.id}
              className={`rounded-xl px-3 py-2.5 transition ${
                item.isNew ? 'border border-[#3182F6]/40 bg-[#E8F3FF]' : 'bg-[#F2F4F6]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-xs font-semibold text-[#191F28]">{item.title}</p>
                {item.isNew && (
                  <span className="shrink-0 rounded bg-[#3182F6] px-1.5 py-0.5 text-[10px] font-bold text-white">
                    NEW
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-[11px] text-[#8B95A1]">{item.time}</p>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => void triggerRefresh()}
        disabled={refreshing}
        className="mt-3 w-full rounded-xl bg-[#3182F6] py-3 text-xs font-bold text-white transition hover:bg-[#1B64DA] disabled:bg-[#90C2FF]"
      >
        {refreshing ? '새로고침 중...' : '당겨서 새로고침 실행'}
      </button>
    </div>
  );
}
