import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

type StageKey = 'web' | 'api' | 'db';

export function BottleneckDemo() {
  const [selectedNode, setSelectedNode] = useState<StageKey>('db');
  const [indexed, setIndexed] = useState(false);

  const durations: Record<StageKey, number> = {
    web: 20,
    api: 80,
    db: indexed ? 25 : 3000,
  };

  const totalMs = durations.web + durations.api + durations.db;

  const nodes: Array<{ key: StageKey; label: string; note: string }> = [
    { key: 'web', label: '웹', note: '정적 번들 & CDN 라우팅 (20ms)' },
    { key: 'api', label: 'API', note: '인증 검증 및 JSON 직렬화 (80ms)' },
    {
      key: 'db',
      label: 'DB',
      note: indexed
        ? '복합 인덱스 + Redis 캐시 적용 완료 (25ms)'
        : 'Full Table Scan 발생 → 단일 쿼리 3,000ms 지연',
    },
  ];

  const activeInfo = nodes.find((n) => n.key === selectedNode) ?? nodes[2];

  return (
    <div className="space-y-5">
      <div className="mx-auto max-w-sm rounded-3xl border border-[#E5E8EB] bg-white p-6 text-center shadow-sm">
        <div className="flex items-center justify-between text-[11px] font-bold">
          <span className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[#4E5968]">
            전체 응답 {(totalMs / 1000).toFixed(2)}초
          </span>
          <span
            className={`rounded-lg px-2.5 py-1 ${
              indexed ? 'bg-[#E8F3FF] text-[#1B64DA]' : 'bg-[#FFF0F1] text-[#F04452]'
            }`}
          >
            {indexed ? '병목 해소됨' : 'DB 점유율 96.8%'}
          </span>
        </div>

        {/* Pipeline Diagram */}
        <div className="my-7 flex items-center justify-center gap-2">
          {nodes.map((node, idx) => {
            const isBottleneck = node.key === 'db' && !indexed;
            const isSelected = selectedNode === node.key;
            return (
              <div key={node.key} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedNode(node.key)}
                  className={`min-w-[74px] rounded-xl border-[1.5px] px-3 py-2.5 text-sm font-extrabold transition ${
                    isBottleneck
                      ? 'border-[#F04452] bg-[#FFF0F1] text-[#F04452]'
                      : isSelected
                        ? 'border-[#3182F6] bg-[#E8F3FF] text-[#1B64DA]'
                        : 'border-[#191F28] bg-white text-[#191F28] hover:bg-[#F7F8FA]'
                  }`}
                >
                  {node.label}
                  <div className="mt-0.5 font-mono text-[10px] font-semibold">
                    {durations[node.key]}ms
                  </div>
                </button>
                {idx < nodes.length - 1 && (
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#8B95A1]" />
                )}
              </div>
            );
          })}
        </div>

        <p
          className={`text-xs font-bold ${
            indexed ? 'text-[#3182F6]' : 'text-[#F04452]'
          }`}
        >
          {indexed
            ? 'DB 쿼리 0.025초 → 전체 응답 0.13초 개선'
            : 'DB 쿼리 3초 → 전체가 느려짐'}
        </p>

        <p className="mt-4 text-xs font-semibold text-[#4E5968]">느리게 만드는 곳</p>
      </div>

      <div className="rounded-2xl border border-[#E5E8EB] bg-[#F9FAFB] p-4 space-y-3">
        <div className="rounded-xl border border-[#E5E8EB] bg-white px-3.5 py-2.5 text-xs">
          <div className="font-bold text-[#191F28]">
            선택 구간 진단: [{activeInfo.label}]
          </div>
          <div className="mt-1 text-[#4E5968]">{activeInfo.note}</div>
        </div>

        {/* Waterfall proportion bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-[11px] font-semibold text-[#4E5968]">
            <span>Span 시간 점유 비율</span>
            <span className="font-mono">{totalMs}ms</span>
          </div>
          <div className="flex h-3 w-full overflow-hidden rounded-full bg-[#E5E8EB]">
            <div
              className="bg-[#8B95A1] transition-all duration-300"
              style={{ width: `${(durations.web / totalMs) * 100}%` }}
              title="웹"
            />
            <div
              className="bg-[#3182F6] transition-all duration-300"
              style={{ width: `${(durations.api / totalMs) * 100}%` }}
              title="API"
            />
            <div
              className={`transition-all duration-300 ${
                indexed ? 'bg-emerald-500' : 'bg-[#F04452]'
              }`}
              style={{ width: `${(durations.db / totalMs) * 100}%` }}
              title="DB"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIndexed((prev) => !prev)}
          className={`flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
            indexed
              ? 'border border-[#E5E8EB] bg-white text-[#191F28] hover:bg-[#F2F4F6]'
              : 'bg-[#3182F6] text-white hover:bg-[#1B64DA]'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          {indexed ? '최적화 전(병목 3초) 상태로 되돌리기' : 'DB 인덱스 & 쿼리 캐시 최적화 적용'}
        </button>
      </div>
    </div>
  );
}
