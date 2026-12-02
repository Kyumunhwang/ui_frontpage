import { useEffect, useState } from 'react';
import type { DemoComponentProps } from './SpinnerDemo';

interface ProductRow {
  id: number;
  title: string;
  subtitle: string;
  price: string;
}

const REAL_ROWS: ProductRow[] = [
  { id: 1, title: '에어팟 프로 2세대', subtitle: '오늘 출발 · 무료배송', price: '319,000원' },
  { id: 2, title: '키크론 K2 프로 무선', subtitle: 'QA 특가 · 적립 2%', price: '149,000원' },
  { id: 3, title: '로지텍 MX Master 3S', subtitle: '당일 도착 보장', price: '129,000원' },
];

export function SkeletonDemo({ networkSpeed, forceError, onLog }: DemoComponentProps) {
  const [phase, setPhase] = useState<'loading' | 'ready' | 'error'>('loading');
  const [mismatchMode, setMismatchMode] = useState(false);

  const delayMs = networkSpeed === 'fast' ? 900 : 2500;

  const loadFeed = () => {
    setPhase('loading');
    onLog(`스켈레톤 로딩 시작 (${mismatchMode ? '높이 불일치 버그 모드' : '1:1 CLS 0 매칭 모드'})`, 'info');
  };

  useEffect(() => {
    if (phase !== 'loading') return;
    const timer = window.setTimeout(() => {
      if (forceError) {
        setPhase('error');
        onLog('피드 로딩 실패 → 스켈레톤 깜빡임 중단 및 에러 카드 전환', 'error');
      } else {
        setPhase('ready');
        onLog(
          mismatchMode
            ? '렌더링 완료 (주의: 스켈레톤과 높이 불일치로 화면 덜컹거림 발생!)'
            : '렌더링 완료 (CLS 0: 실제 카드와 스켈레톤 규격 100% 일치)',
          mismatchMode ? 'warn' : 'success'
        );
      }
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [phase, delayMs, forceError, mismatchMode, onLog]);

  return (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#4E5968]">레이아웃 일치 비교</span>
          <button
            type="button"
            onClick={() => {
              setMismatchMode((v) => !v);
              setPhase('loading');
            }}
            className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
              mismatchMode
                ? 'bg-[#FFF0F1] text-[#F04452]'
                : 'bg-[#E8F3FF] text-[#3182F6]'
            }`}
          >
            {mismatchMode ? '불일치 모드 ON' : '1:1 매칭 모드'}
          </button>
        </div>

        {phase === 'error' ? (
          <div className="flex h-[252px] flex-col items-center justify-center rounded-2xl border border-[#FFD6D9] bg-[#FFF0F1] p-5 text-center">
            <p className="text-sm font-bold text-[#F04452]">상품 목록을 불러오지 못했습니다</p>
            <p className="mt-1 text-xs text-[#4E5968]">스켈레톤이 무한 반복되지 않고 오류 상태로 전환되었습니다.</p>
            <button
              type="button"
              onClick={loadFeed}
              className="mt-4 rounded-xl bg-[#F04452] px-4 py-2 text-xs font-bold text-white"
            >
              다시 불러오기
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {/* Hero Banner Slot */}
            <div
              className={`relative overflow-hidden rounded-2xl border border-[#E5E8EB] bg-white transition-all ${
                phase === 'loading' && mismatchMode ? 'h-14' : 'h-24'
              }`}
            >
              {phase === 'loading' ? (
                <div className="relative h-full w-full bg-[#E5E8EB]">
                  <div className="animate-shimmer absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent" />
                </div>
              ) : (
                <div className="flex h-full flex-col justify-between bg-gradient-to-r from-[#3182F6] to-[#1B64DA] p-3.5 text-white">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-white/80">QA PICK</span>
                  <div>
                    <p className="text-sm font-bold">겨울 디지털 페스타</p>
                    <p className="text-[11px] text-white/85">최대 15% 즉시 할인 혜택</p>
                  </div>
                </div>
              )}
            </div>

            {/* List Items Slot */}
            {REAL_ROWS.map((row) => (
              <div
                key={row.id}
                className="flex h-[56px] items-center gap-3 rounded-2xl border border-[#E5E8EB] bg-white px-3.5"
              >
                {phase === 'loading' ? (
                  <>
                    <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-[#E5E8EB]">
                      <div className="animate-shimmer absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent" />
                    </div>
                    <div className="flex-1 space-y-1.5">
                      <div className="h-3 w-3/5 rounded bg-[#E5E8EB]" />
                      <div className="h-2.5 w-2/5 rounded bg-[#F2F4F6]" />
                    </div>
                    <div className="h-3.5 w-14 rounded bg-[#E5E8EB]" />
                  </>
                ) : (
                  <>
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E8F3FF] text-xs font-bold text-[#3182F6]">
                      #{row.id}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold text-[#191F28]">{row.title}</p>
                      <p className="truncate text-[11px] text-[#8B95A1]">{row.subtitle}</p>
                    </div>
                    <span className="shrink-0 text-xs font-bold text-[#191F28]">{row.price}</span>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={loadFeed}
        className="mt-3 w-full rounded-xl bg-[#3182F6] py-3 text-xs font-bold text-white transition hover:bg-[#1B64DA]"
      >
        스켈레톤 → 실데이터 전환 재실행
      </button>
    </div>
  );
}
