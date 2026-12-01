import React, { useMemo, useState } from 'react';
import { Shuffle, TrendingUp, Users } from 'lucide-react';

type VariantKey = 'A' | 'B';

function computeTwoProportionZ(
  vA: number,
  cA: number,
  vB: number,
  cB: number
): { z: number; significant: boolean } {
  const pA = cA / vA;
  const pB = cB / vB;
  const pooled = (cA + cB) / (vA + vB);
  const se = Math.sqrt(pooled * (1 - pooled) * (1 / vA + 1 / vB));
  if (se === 0) return { z: 0, significant: false };
  const z = Math.abs(pB - pA) / se;
  return { z, significant: z >= 1.96 };
}

export const AbTestDemo: React.FC = () => {
  const [activeBucket, setActiveBucket] = useState<VariantKey>('B');
  const [metrics, setMetrics] = useState({
    A: { visitors: 2000, conversions: 50 }, // 2.5%
    B: { visitors: 2000, conversions: 56 }, // 2.8%
  });

  const rateA = (metrics.A.conversions / metrics.A.visitors) * 100;
  const rateB = (metrics.B.conversions / metrics.B.visitors) * 100;
  const uplift = rateA > 0 ? ((rateB - rateA) / rateA) * 100 : 0;

  const { z, significant } = useMemo(
    () =>
      computeTwoProportionZ(
        metrics.A.visitors,
        metrics.A.conversions,
        metrics.B.visitors,
        metrics.B.conversions
      ),
    [metrics]
  );

  const simulateTraffic = (batchSize: number) => {
    setMetrics((prev) => {
      let addConvA = 0;
      let addConvB = 0;
      const half = batchSize / 2;
      for (let i = 0; i < half; i++) {
        if (Math.random() < 0.025) addConvA++;
        if (Math.random() < 0.038) addConvB++;
      }
      return {
        A: {
          visitors: prev.A.visitors + half,
          conversions: prev.A.conversions + addConvA,
        },
        B: {
          visitors: prev.B.visitors + half,
          conversions: prev.B.conversions + addConvB,
        },
      };
    });
  };

  const handleCtaClick = () => {
    setMetrics((prev) => ({
      ...prev,
      [activeBucket]: {
        visitors: prev[activeBucket].visitors + 1,
        conversions: prev[activeBucket].conversions + 1,
      },
    }));
  };

  return (
    <div className="space-y-3.5">
      {/* Bucket Switcher & Live Result Bars */}
      <div className="rounded-3xl bg-white border border-[#E5E8EB] p-4 shadow-card space-y-4">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="inline-flex rounded-xl bg-[#F2F4F6] p-1">
            {(['A', 'B'] as VariantKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveBucket(key)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  activeBucket === key
                    ? 'bg-white text-[#3182F6] shadow-xs'
                    : 'text-[#8B95A1]'
                }`}
              >
                {key === 'A' ? 'A안 (기존)' : 'B안 (실험)'}
              </button>
            ))}
          </div>

          <span
            className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
              significant
                ? 'bg-[#E8F3FF] text-[#3182F6]'
                : 'bg-[#F2F4F6] text-[#4E5968]'
            }`}
          >
            {significant ? '95% 유의수준 달성' : `표본 수집 중 (z=${z.toFixed(2)})`}
          </span>
        </div>

        {/* Comparison Chart matching research.png */}
        <div className="rounded-2xl bg-[#F8F9FA] p-4 flex items-end justify-around h-36">
          <div className="flex flex-col items-center gap-1.5">
            <span className="text-xs font-bold text-[#4E5968] tabular-nums">
              {rateA.toFixed(1)}%
            </span>
            <div
              className="w-16 rounded-t-xl bg-[#B0B8C1] transition-all duration-300"
              style={{ height: `${Math.max(18, Math.min(74, rateA * 14))}px` }}
            />
            <div className="text-center">
              <div className="text-xs font-bold text-[#191F28]">A</div>
              <div className="text-[10px] text-[#8B95A1] tabular-nums">
                {metrics.A.conversions}/{metrics.A.visitors}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-1.5">
            <span className="text-xs font-bold text-[#3182F6] tabular-nums">
              {rateB.toFixed(1)}%
            </span>
            <div
              className="w-16 rounded-t-xl bg-[#3182F6] transition-all duration-300 shadow-xs"
              style={{ height: `${Math.max(18, Math.min(74, rateB * 14))}px` }}
            />
            <div className="text-center">
              <div className="text-xs font-bold text-[#3182F6]">B</div>
              <div className="text-[10px] text-[#8B95A1] tabular-nums">
                {metrics.B.conversions}/{metrics.B.visitors}
              </div>
            </div>
          </div>
        </div>

        {/* KPI Strip */}
        <div className="grid grid-cols-2 gap-2.5 text-xs">
          <div className="rounded-xl bg-[#F9FAFB] p-2.5 flex items-center justify-between">
            <span className="text-[#4E5968] flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5 text-[#3182F6]" />
              상대 상승폭
            </span>
            <span
              className={`font-bold tabular-nums ${
                uplift >= 0 ? 'text-[#3182F6]' : 'text-rose-500'
              }`}
            >
              {uplift >= 0 ? `+${uplift.toFixed(1)}%` : `${uplift.toFixed(1)}%`}
            </span>
          </div>
          <div className="rounded-xl bg-[#F9FAFB] p-2.5 flex items-center justify-between">
            <span className="text-[#4E5968] flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-[#3182F6]" />
              총 노출
            </span>
            <span className="font-bold text-[#191F28] tabular-nums">
              {(metrics.A.visitors + metrics.B.visitors).toLocaleString()}명
            </span>
          </div>
        </div>
      </div>

      {/* Live Preview of Assigned Variant */}
      <div className="rounded-3xl bg-white border border-[#E5E8EB] p-4 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-[#8B95A1]">
            현재 노출 중인 시안: {activeBucket}안
          </span>
          <button
            type="button"
            onClick={() => simulateTraffic(1000)}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#3182F6] bg-[#E8F3FF] px-2.5 py-1 rounded-full hover:bg-[#D1E4FF]"
          >
            <Shuffle className="w-3 h-3" />
            트래픽 +1,000명 시뮬레이션
          </button>
        </div>

        <div className="rounded-2xl bg-[#F9FAFB] border border-[#E5E8EB] p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-bold text-[#191F28]">
                올인원 스마트 체중계
              </div>
              <div className="text-xs text-[#4E5968]">39,000원</div>
            </div>
            {activeBucket === 'B' && (
              <span className="text-[11px] font-bold text-[#3182F6] bg-[#E8F3FF] px-2 py-1 rounded-lg">
                오늘 출발 · 무료배송
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleCtaClick}
            className={`w-full py-3 rounded-2xl text-xs font-bold transition-all ${
              activeBucket === 'A'
                ? 'bg-[#191F28] text-white hover:bg-[#333D4B]'
                : 'bg-[#3182F6] text-white hover:bg-[#1B64DA] shadow-sm'
            }`}
          >
            {activeBucket === 'A'
              ? '구매하기 (클릭해 전환 기록)'
              : '무료 배송으로 바로 구매하기 (클릭해 전환 기록)'}
          </button>
        </div>
      </div>
    </div>
  );
};
