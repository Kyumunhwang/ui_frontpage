import React, { useMemo, useState } from 'react';
import { Filter, ArrowDown, Sparkles } from 'lucide-react';

type SegmentKey = 'all' | 'app' | 'web';

interface FunnelStepData {
  label: string;
  users: number;
}

const SEGMENT_BASELINES: Record<SegmentKey, FunnelStepData[]> = {
  all: [
    { label: '상품 보기', users: 10000 },
    { label: '장바구니', users: 3800 },
    { label: '결제 시작', users: 1600 },
    { label: '구매 완료', users: 1200 },
  ],
  app: [
    { label: '상품 보기', users: 6000 },
    { label: '장바구니', users: 2700 },
    { label: '결제 시작', users: 1320 },
    { label: '구매 완료', users: 1020 },
  ],
  web: [
    { label: '상품 보기', users: 4000 },
    { label: '장바구니', users: 1100 },
    { label: '결제 시작', users: 280 },
    { label: '구매 완료', users: 180 },
  ],
};

export const FunnelAnalysisDemo: React.FC = () => {
  const [segment, setSegment] = useState<SegmentKey>('all');
  const [boosts, setBoosts] = useState<number[]>([0, 0, 0, 0]);

  const baseSteps = SEGMENT_BASELINES[segment];
  const topUsers = baseSteps[0].users;

  const computedSteps = useMemo(() => {
    return baseSteps.map((step, idx) => {
      const adjustedUsers =
        idx === 0
          ? step.users
          : Math.min(
              topUsers,
              Math.round(step.users + (topUsers * boosts[idx]) / 100)
            );
      const totalRate = Math.round((adjustedUsers / topUsers) * 100);
      return {
        ...step,
        adjustedUsers,
        totalRate,
      };
    });
  }, [baseSteps, boosts, topUsers]);

  // Identify biggest drop-off step
  const dropOffs = computedSteps.map((step, idx) => {
    if (idx === 0) return { dropPct: 0, stepConversion: 100 };
    const prev = computedSteps[idx - 1].adjustedUsers;
    const stepConversion = prev > 0 ? Math.round((step.adjustedUsers / prev) * 100) : 0;
    return { dropPct: 100 - stepConversion, stepConversion };
  });

  const maxDropIndex = dropOffs.reduce(
    (maxIdx, curr, idx, arr) => (curr.dropPct > arr[maxIdx].dropPct ? idx : maxIdx),
    1
  );

  const finalConversion = computedSteps[computedSteps.length - 1].totalRate;

  const handleSegmentChange = (next: SegmentKey) => {
    setSegment(next);
    setBoosts([0, 0, 0, 0]);
  };

  return (
    <div className="space-y-3">
      {/* Segment Filter Tabs */}
      <div className="rounded-2xl bg-white border border-[#E5E8EB] p-2 flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-[11px] font-bold text-[#4E5968] pl-2">
          <Filter className="w-3.5 h-3.5 text-[#3182F6]" />
          세그먼트
        </span>
        <div className="flex gap-1">
          {[
            { key: 'all' as const, label: '전체' },
            { key: 'app' as const, label: '모바일 앱' },
            { key: 'web' as const, label: 'PC 웹' },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => handleSegmentChange(tab.key)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                segment === tab.key
                  ? 'bg-[#3182F6] text-white'
                  : 'bg-[#F2F4F6] text-[#4E5968] hover:text-[#191F28]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Funnel Visualization matching research.png */}
      <div className="rounded-3xl bg-white border border-[#E5E8EB] p-4 shadow-card space-y-2.5">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs font-bold text-[#191F28]">
            단계별 구매 전환 퍼널
          </span>
          <span className="text-xs font-bold text-[#3182F6] tabular-nums">
            최종 전환율 {finalConversion}%
          </span>
        </div>

        <div className="space-y-2">
          {computedSteps.map((step, idx) => {
            const isBottleneck = idx === maxDropIndex;
            const barOpacities = ['#3182F6', '#5B9DF9', '#7BB2FA', '#99C5FB'];
            return (
              <div key={step.label} className="space-y-1">
                {idx > 0 && (
                  <div className="flex items-center justify-center gap-1.5 text-[10px]">
                    <ArrowDown className="w-3 h-3 text-[#8B95A1]" />
                    <span className="text-[#8B95A1] tabular-nums">
                      단계 전환 {dropOffs[idx].stepConversion}% (이탈 -{dropOffs[idx].dropPct}%)
                    </span>
                    {isBottleneck && (
                      <span className="px-1.5 py-0.5 rounded bg-rose-50 text-rose-600 font-bold">
                        최대 이탈 구간
                      </span>
                    )}
                  </div>
                )}

                <div className="flex flex-col items-center">
                  <div
                    className="rounded-xl py-2.5 px-3 text-center text-xs font-bold text-white transition-all duration-300 shadow-2xs"
                    style={{
                      width: `${Math.max(46, step.totalRate)}%`,
                      backgroundColor: barOpacities[idx],
                    }}
                  >
                    {step.label} {step.totalRate}%
                    <span className="ml-1.5 font-normal opacity-90 text-[10px] tabular-nums">
                      ({step.adjustedUsers.toLocaleString()}명)
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottleneck Improvement Simulator */}
      <div className="rounded-2xl bg-white border border-[#E5E8EB] p-3.5 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-xs font-bold text-[#191F28]">
            <Sparkles className="w-3.5 h-3.5 text-[#3182F6]" />
            UX 개선 시뮬레이터 (단계별 +5%p 전환 개선)
          </span>
          <button
            type="button"
            onClick={() => setBoosts([0, 0, 0, 0])}
            className="text-[11px] text-[#8B95A1] hover:text-[#191F28] underline"
          >
            초기화
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3].map((stepIdx) => (
            <button
              key={stepIdx}
              type="button"
              onClick={() =>
                setBoosts((prev) =>
                  prev.map((val, i) => (i === stepIdx ? Math.min(25, val + 5) : val))
                )
              }
              className="py-2 px-2 rounded-xl bg-[#F9FAFB] hover:bg-[#E8F3FF] border border-[#E5E8EB] hover:border-[#3182F6] text-[11px] font-semibold text-[#191F28] transition-colors"
            >
              {computedSteps[stepIdx].label} +{boosts[stepIdx] + 5}%p
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
