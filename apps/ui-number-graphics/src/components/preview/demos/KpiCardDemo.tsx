import { useState } from 'react';

interface KpiMetric {
  label: string;
  value: string;
  delta: number;
}

const PERIOD_KPIS: Record<'오늘' | '이번 주' | '이번 달', [KpiMetric, KpiMetric]> = {
  오늘: [
    { label: '오늘 매출', value: '4.8백만', delta: 12 },
    { label: '주문', value: '312건', delta: 8 },
  ],
  '이번 주': [
    { label: '주간 매출', value: '3,240만', delta: 18 },
    { label: '주문', value: '2,184건', delta: 11 },
  ],
  '이번 달': [
    { label: '월간 매출', value: '1.42억', delta: -3 },
    { label: '주문', value: '9,420건', delta: 6 },
  ],
};

export function KpiCardDemo() {
  const [period, setPeriod] = useState<'오늘' | '이번 주' | '이번 달'>('오늘');
  const [extraOrders, setExtraOrders] = useState(0);

  const [first, second] = PERIOD_KPIS[period];
  const cards: KpiMetric[] = [
    first,
    period === '오늘' && extraOrders > 0
      ? { ...second, value: `${312 + extraOrders}건`, delta: 8 + Math.floor(extraOrders / 3) }
      : second,
  ];

  return (
    <div className="space-y-3 animate-fade-slide-up">
      <div className="rounded-2xl bg-white p-3.5 border border-[#E5E8EB]/60 flex items-center justify-between">
        <span className="text-xs font-semibold text-[#8B95A1]">기준 기간</span>
        <div className="inline-flex rounded-xl bg-[#F2F4F6] p-1">
          {(['오늘', '이번 주', '이번 달'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setPeriod(tab);
                setExtraOrders(0);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                period === tab ? 'bg-white text-[#191F28] shadow-xs' : 'text-[#8B95A1]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Matches the reference KPI dual-card block */}
      <div className="rounded-2xl bg-[#E8ECF1]/80 p-3 grid grid-cols-2 gap-3">
        {cards.map((kpi) => {
          const isPositive = kpi.delta >= 0;
          return (
            <div
              key={kpi.label}
              className="rounded-2xl bg-white p-4 shadow-xs border border-white transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="text-xs font-medium text-[#8B95A1]">{kpi.label}</div>
              <div className="text-2xl font-extrabold text-[#191F28] tracking-tight mt-2 tabular-nums">
                {kpi.value}
              </div>
              <div className="mt-3">
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold tabular-nums ${
                    isPositive
                      ? 'bg-[#E8F3FF] text-[#3182F6]'
                      : 'bg-[#FFECEE] text-[#F04452]'
                  }`}
                >
                  {isPositive ? '▲' : '▼'} {Math.abs(kpi.delta)}%
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {period === '오늘' && (
        <button
          type="button"
          onClick={() => setExtraOrders((v) => v + 5)}
          className="w-full py-2.5 rounded-xl bg-white border border-[#E5E8EB] text-xs font-bold text-[#3182F6] hover:bg-[#F8FAFF] active:scale-[0.99] transition-all"
        >
          + 실시간 신규 주문 5건 시뮬레이션
        </button>
      )}
    </div>
  );
}
