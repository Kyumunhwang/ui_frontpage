import React, { useEffect, useRef, useState } from 'react';
import { Timer, AlertCircle, CheckCircle2, Play, RotateCcw } from 'lucide-react';

interface TracePoint {
  x: number;
  y: number;
  type: 'misclick' | 'step' | 'success';
}

export const UsabilityTestDemo: React.FC = () => {
  const [status, setStatus] = useState<'ready' | 'running' | 'completed'>('ready');
  const [elapsedMs, setElapsedMs] = useState(0);
  const [misclicks, setMisclicks] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);
  const [trace, setTrace] = useState<TracePoint[]>([]);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status !== 'running') return;
    const interval = setInterval(() => {
      setElapsedMs((t) => t + 100);
    }, 100);
    return () => clearInterval(interval);
  }, [status]);

  const recordPoint = (
    e: React.MouseEvent,
    type: 'misclick' | 'step' | 'success'
  ) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    setTrace((prev) => [...prev, { x, y, type }]);
  };

  const handleStageClick = (e: React.MouseEvent) => {
    if (status !== 'running') return;
    setMisclicks((m) => m + 1);
    recordPoint(e, 'misclick');
  };

  const handleCouponToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (status !== 'running') return;
    setCouponApplied(true);
    recordPoint(e, 'step');
  };

  const handlePayClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (status !== 'running') return;
    if (!couponApplied) {
      setMisclicks((m) => m + 1);
      recordPoint(e, 'misclick');
      return;
    }
    recordPoint(e, 'success');
    setStatus('completed');
  };

  const handleRestart = () => {
    setStatus('ready');
    setElapsedMs(0);
    setMisclicks(0);
    setCouponApplied(false);
    setTrace([]);
  };

  return (
    <div className="space-y-3 select-none">
      {/* Task Header */}
      <div className="rounded-2xl bg-white border border-[#E5E8EB] p-3.5 shadow-xs space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-[#3182F6] bg-[#E8F3FF] px-2.5 py-1 rounded-full">
            과업 시나리오
          </span>
          <div className="flex items-center gap-3 text-xs font-semibold tabular-nums text-[#4E5968]">
            <span className="flex items-center gap-1">
              <Timer className="w-3.5 h-3.5 text-[#3182F6]" />
              {(elapsedMs / 1000).toFixed(1)}초
            </span>
            <span className="flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 text-rose-500" />
              오클릭 {misclicks}
            </span>
          </div>
        </div>
        <p className="text-[13px] font-bold text-[#191F28]">
          &ldquo;3,000원 할인 쿠폰을 적용한 뒤 최종 결제를 완료해 보세요.&rdquo;
        </p>
      </div>

      {/* Interactive Test Stage */}
      <div
        ref={stageRef}
        onClick={handleStageClick}
        className="relative rounded-3xl bg-white border border-[#E5E8EB] p-4 shadow-card space-y-3 overflow-hidden"
      >
        {status === 'ready' ? (
          <div className="py-10 text-center space-y-3">
            <p className="text-xs text-[#4E5968]">
              테스트를 시작하면 클릭 동선과 소요 시간이 실시간 기록됩니다.
            </p>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setStatus('running');
              }}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-2xl bg-[#3182F6] text-white text-xs font-bold hover:bg-[#1B64DA] transition-colors"
            >
              <Play className="w-3.5 h-3.5" />
              사용성 테스트 시작
            </button>
          </div>
        ) : (
          <>
            {/* Mock Product Summary */}
            <div className="rounded-2xl bg-[#F9FAFB] p-3 border border-[#F2F4F6] space-y-1">
              <div className="text-xs font-bold text-[#191F28]">주문 상품 정보</div>
              <div className="flex justify-between text-xs text-[#4E5968]">
                <span>미니멀 데일리 백팩</span>
                <span>49,000원</span>
              </div>
            </div>

            {/* Decoy Area */}
            <div className="rounded-2xl border border-[#E5E8EB] p-3 flex items-center justify-between text-xs text-[#8B95A1]">
              <span>적립 포인트 500P 사용하기 (함정 영역)</span>
              <span className="px-2 py-0.5 rounded bg-[#F2F4F6] text-[10px]">비활성</span>
            </div>

            {/* Target Step 1: Coupon */}
            <button
              type="button"
              onClick={handleCouponToggle}
              className={`w-full rounded-2xl border p-3 flex items-center justify-between text-xs font-semibold transition-all ${
                couponApplied
                  ? 'border-[#3182F6] bg-[#E8F3FF]/60 text-[#3182F6]'
                  : 'border-[#E5E8EB] bg-white text-[#191F28] hover:border-[#3182F6]'
              }`}
            >
              <span>첫 구매 3,000원 할인 쿠폰</span>
              <span className="px-2.5 py-1 rounded-lg bg-[#3182F6] text-white text-[11px]">
                {couponApplied ? '적용됨 ✓' : '적용하기'}
              </span>
            </button>

            {/* Target Step 2: Checkout */}
            <div className="pt-2 border-t border-[#F2F4F6] flex items-center justify-between">
              <div>
                <div className="text-[11px] text-[#8B95A1]">최종 결제 금액</div>
                <div className="text-base font-bold text-[#191F28] tabular-nums">
                  {couponApplied ? '46,000원' : '49,000원'}
                </div>
              </div>
              <button
                type="button"
                onClick={handlePayClick}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                  couponApplied
                    ? 'bg-[#3182F6] text-white hover:bg-[#1B64DA]'
                    : 'bg-[#B0B8C1] text-white hover:bg-[#8B95A1]'
                }`}
              >
                결제
              </button>
            </div>

            {/* Trace Path SVG Overlay on Completion */}
            {status === 'completed' && trace.length > 0 && (
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 w-full h-full"
              >
                {trace.length > 1 && (
                  <polyline
                    fill="none"
                    stroke="#3182F6"
                    strokeWidth="0.9"
                    strokeDasharray="2 2"
                    points={trace.map((p) => `${p.x},${p.y}`).join(' ')}
                  />
                )}
                {trace.map((pt, i) => (
                  <g key={i}>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="2.2"
                      fill={
                        pt.type === 'misclick'
                          ? '#EF4444'
                          : pt.type === 'success'
                            ? '#10B981'
                            : '#3182F6'
                      }
                    />
                    {pt.type === 'misclick' && (
                      <text
                        x={pt.x + 2.5}
                        y={pt.y + 1}
                        fill="#EF4444"
                        fontSize="5"
                        fontWeight="bold"
                      >
                        ?
                      </text>
                    )}
                  </g>
                ))}
              </svg>
            )}
          </>
        )}
      </div>

      {/* Completion Scorecard */}
      {status === 'completed' && (
        <div className="rounded-2xl bg-[#E8F3FF] border border-[#D1E4FF] p-3.5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-bold text-[#1B64DA]">
              <CheckCircle2 className="w-4 h-4" />
              과업 완료 리포트 (동선 경로 오버레이 표시됨)
            </span>
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#3182F6] hover:underline"
            >
              <RotateCcw className="w-3 h-3" />
              다시 측정
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-white rounded-xl p-2">
              <div className="text-[10px] text-[#8B95A1]">소요 시간</div>
              <div className="text-xs font-bold text-[#191F28] tabular-nums">
                {(elapsedMs / 1000).toFixed(1)}초
              </div>
            </div>
            <div className="bg-white rounded-xl p-2">
              <div className="text-[10px] text-[#8B95A1]">오클릭 횟수</div>
              <div className="text-xs font-bold text-rose-500 tabular-nums">
                {misclicks}회
              </div>
            </div>
            <div className="bg-white rounded-xl p-2">
              <div className="text-[10px] text-[#8B95A1]">과업 등급</div>
              <div className="text-xs font-bold text-[#3182F6]">
                {misclicks === 0 ? '최적 동선' : '개선 필요'}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
