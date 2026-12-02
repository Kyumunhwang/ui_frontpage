import { useEffect, useState } from 'react';
import { Pause, Play, Zap } from 'lucide-react';

const PRESETS = [
  { label: '여유 (600)', value: 600 },
  { label: '목표 (1,200)', value: 1200 },
  { label: '피크 (2,800)', value: 2800 },
];

export function TpsDemo() {
  const [targetTps, setTargetTps] = useState(1200);
  const [liveTps, setLiveTps] = useState(1200);
  const [running, setRunning] = useState(true);
  const [history, setHistory] = useState<number[]>([
    1150, 1180, 1210, 1190, 1230, 1205, 1185, 1220, 1195, 1200,
  ]);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      const jitter = Math.round((Math.random() - 0.5) * targetTps * 0.08);
      const next = Math.max(80, targetTps + jitter);
      setLiveTps(next);
      setHistory((prev) => [...prev.slice(1), next]);
    }, 750);
    return () => clearInterval(timer);
  }, [targetTps, running]);

  const maxHist = Math.max(...history, targetTps * 1.15, 1500);
  const points = history
    .map((val, idx) => {
      const x = 10 + (idx / (history.length - 1)) * 220;
      const y = 52 - (val / maxHist) * 42;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="space-y-5">
      <div className="mx-auto max-w-sm rounded-3xl border border-[#E5E8EB] bg-white p-6 text-center shadow-sm">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 rounded-lg bg-[#E8F3FF] px-2.5 py-1 text-[11px] font-bold text-[#1B64DA]">
            <Zap className="h-3 w-3" />
            {running ? '실시간 측정 중' : '일시정지'}
          </span>
          <span className="text-[11px] font-semibold text-[#8B95A1]">
            분당 {(liveTps * 60).toLocaleString()}건 환산
          </span>
        </div>

        <div className="my-6">
          <div className="text-5xl font-extrabold tracking-tight text-[#3182F6] tabular-nums">
            {liveTps.toLocaleString()}
          </div>
          <div className="mt-2 text-xs font-semibold text-[#4E5968]">요청 / 1초</div>
        </div>

        {/* Pure SVG Mini Sparkline */}
        <svg viewBox="0 0 240 60" className="mx-auto h-14 w-full">
          <polyline
            fill="none"
            stroke="#E5E8EB"
            strokeWidth="1"
            points="10,52 230,52"
          />
          <polyline
            fill="none"
            stroke="#3182F6"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={points}
          />
        </svg>

        <p className="mt-3 text-xs font-semibold text-[#4E5968]">초당 처리 요청 수</p>
      </div>

      <div className="rounded-2xl border border-[#E5E8EB] bg-[#F9FAFB] p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((preset) => (
              <button
                key={preset.value}
                type="button"
                onClick={() => {
                  setTargetTps(preset.value);
                  setLiveTps(preset.value);
                }}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  targetTps === preset.value
                    ? 'bg-[#3182F6] text-white'
                    : 'border border-[#E5E8EB] bg-white text-[#4E5968] hover:bg-[#F2F4F6]'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setRunning((prev) => !prev)}
            className="inline-flex items-center gap-1 rounded-xl border border-[#E5E8EB] bg-white px-3 py-1.5 text-xs font-bold text-[#191F28] hover:bg-[#F2F4F6]"
          >
            {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {running ? '정지' : '재개'}
          </button>
        </div>

        <div>
          <div className="mb-1 flex justify-between text-xs">
            <span className="font-semibold text-[#4E5968]">목표 TPS 조절</span>
            <span className="font-mono font-bold text-[#191F28]">
              {targetTps.toLocaleString()} TPS
            </span>
          </div>
          <input
            type="range"
            min="200"
            max="4000"
            step="100"
            value={targetTps}
            onChange={(e) => {
              const v = Number(e.target.value);
              setTargetTps(v);
              setLiveTps(v);
            }}
            className="w-full accent-[#3182F6]"
            aria-label="목표 TPS 슬라이더"
          />
        </div>
      </div>
    </div>
  );
}
