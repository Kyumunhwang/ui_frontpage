import { useState } from 'react';
import { Activity, Send } from 'lucide-react';

type PercentileMode = 'mean' | 'p95' | 'p99';

const MULTIPLIER: Record<PercentileMode, number> = {
  mean: 1,
  p95: 1.65,
  p99: 2.4,
};

export function ResponseTimeDemo() {
  const [baseLatency, setBaseLatency] = useState(0.6);
  const [mode, setMode] = useState<PercentileMode>('mean');
  const [pulseCount, setPulseCount] = useState(0);
  const [lastSample, setLastSample] = useState<number | null>(null);

  const displayedSec = Number((baseLatency * MULTIPLIER[mode]).toFixed(2));
  const maxGauge = 3.0;
  const ratio = Math.min(1, displayedSec / maxGauge);
  const radius = 64;
  const arcLength = Math.PI * radius;
  const dashOffset = arcLength * (1 - ratio);

  const isWarning = displayedSec >= 1.5;
  const isDanger = displayedSec >= 2.2;
  const strokeColor = isDanger ? '#F04452' : isWarning ? '#F59E0B' : '#3182F6';

  const handleSimulateRequest = () => {
    const jitter = (Math.random() - 0.35) * 0.25;
    const sample = Math.max(0.1, Number((displayedSec + jitter).toFixed(2)));
    setLastSample(sample);
    setPulseCount((prev) => prev + 1);
  };

  return (
    <div className="space-y-5">
      {/* Main Visual Card matching reference */}
      <div className="mx-auto max-w-sm rounded-3xl border border-[#E5E8EB] bg-white p-6 text-center shadow-sm">
        <div className="flex items-center justify-between">
          <span className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-bold text-[#4E5968]">
            {mode === 'mean' ? '평균 응답' : mode.toUpperCase()}
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold ${
              isDanger
                ? 'bg-[#FFF0F1] text-[#F04452]'
                : isWarning
                  ? 'bg-amber-50 text-amber-600'
                  : 'bg-[#E8F3FF] text-[#1B64DA]'
            }`}
          >
            <Activity className="h-3 w-3" />
            {isDanger ? 'SLO 초과 (느림)' : isWarning ? '주의 구간' : '정상 빠름'}
          </span>
        </div>

        <div className="relative mx-auto mt-4 flex h-32 w-52 items-end justify-center">
          <svg viewBox="0 0 160 94" className="h-full w-full overflow-visible">
            <path
              d="M 16 80 A 64 64 0 0 1 144 80"
              fill="none"
              stroke="#E5E8EB"
              strokeWidth="16"
              strokeLinecap="round"
            />
            <path
              d="M 16 80 A 64 64 0 0 1 144 80"
              fill="none"
              stroke={strokeColor}
              strokeWidth="16"
              strokeLinecap="round"
              strokeDasharray={arcLength}
              strokeDashoffset={dashOffset}
              className="transition-all duration-300 ease-out"
            />
          </svg>
          <div className="absolute bottom-1 flex flex-col items-center">
            <span
              className="text-3xl font-extrabold tracking-tight transition-colors"
              style={{ color: isDanger ? '#F04452' : '#191F28' }}
            >
              {displayedSec.toFixed(1)}초
            </span>
            <span className="mt-0.5 text-xs font-medium text-[#8B95A1]">
              {mode === 'mean' ? '평균 응답' : `${mode.toUpperCase()} 백분위`}
            </span>
          </div>
        </div>

        <p className="mt-4 text-xs font-semibold text-[#4E5968]">요청 → 결과</p>
      </div>

      {/* Interactive Controls */}
      <div className="rounded-2xl border border-[#E5E8EB] bg-[#F9FAFB] p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-[#191F28]">백분위수 기준 전환</span>
          <div className="flex gap-1.5 rounded-xl bg-white p-1 border border-[#E5E8EB]">
            {(['mean', 'p95', 'p99'] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setMode(item)}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  mode === item
                    ? 'bg-[#3182F6] text-white'
                    : 'text-[#4E5968] hover:bg-[#F2F4F6]'
                }`}
              >
                {item === 'mean' ? '평균 (Mean)' : item.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="font-semibold text-[#4E5968]">서버 처리 지연 시뮬레이션</span>
            <span className="font-mono font-bold text-[#3182F6]">
              {(baseLatency * 1000).toFixed(0)}ms (기본)
            </span>
          </div>
          <input
            type="range"
            min="0.1"
            max="1.5"
            step="0.1"
            value={baseLatency}
            onChange={(e) => setBaseLatency(Number(e.target.value))}
            className="w-full accent-[#3182F6]"
            aria-label="기본 응답 시간 슬라이더"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={handleSimulateRequest}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#3182F6] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#1B64DA] active:scale-95"
          >
            <Send className="h-3.5 w-3.5" />
            테스트 요청 보내기
          </button>
          <span className="text-xs text-[#4E5968]">
            {lastSample !== null ? (
              <>
                요청 #{pulseCount} 실측:{' '}
                <strong className="font-mono text-[#191F28]">{lastSample}초</strong> (
                {Math.round(lastSample * 1000)}ms)
              </>
            ) : (
              '버튼을 눌러 실시간 단건 응답 지연을 측정해보세요.'
            )}
          </span>
        </div>
      </div>
    </div>
  );
}
