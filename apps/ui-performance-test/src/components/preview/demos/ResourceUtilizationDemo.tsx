import { useState } from 'react';
import { Cpu } from 'lucide-react';

type ProfilePreset = {
  label: string;
  cpu: number;
  memory: number;
};

const PRESETS: ProfilePreset[] = [
  { label: '여유 상태', cpu: 35, memory: 48 },
  { label: '기본 (레퍼런스)', cpu: 65, memory: 88 },
  { label: 'CPU 연산 폭주', cpu: 94, memory: 72 },
  { label: '메모리 OOM 임박', cpu: 58, memory: 96 },
];

export function ResourceUtilizationDemo() {
  const [cpu, setCpu] = useState(65);
  const [memory, setMemory] = useState(88);

  const cpuHigh = cpu >= 85;
  const memHigh = memory >= 85;

  return (
    <div className="space-y-5">
      <div className="mx-auto max-w-sm rounded-3xl border border-[#E5E8EB] bg-white p-6 text-center shadow-sm">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-bold text-[#4E5968]">
            <Cpu className="h-3 w-3" />
            인프라 리소스
          </span>
          <span
            className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
              cpuHigh || memHigh
                ? 'bg-[#FFF0F1] text-[#F04452]'
                : 'bg-[#E8F3FF] text-[#1B64DA]'
            }`}
          >
            {cpuHigh || memHigh ? '자원 포화 경고 (≥85%)' : '정상 여유 구간'}
          </span>
        </div>

        <div className="my-8 space-y-5 text-left">
          <div className="flex items-center gap-3">
            <span className="w-12 shrink-0 text-xs font-bold text-[#4E5968]">CPU</span>
            <div className="h-5 flex-1 overflow-hidden rounded-full bg-[#F2F4F6]">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  cpuHigh ? 'bg-[#F04452]' : 'bg-[#3182F6]'
                }`}
                style={{ width: `${cpu}%` }}
              />
            </div>
            <span
              className={`w-10 shrink-0 text-right font-mono text-xs font-extrabold ${
                cpuHigh ? 'text-[#F04452]' : 'text-[#191F28]'
              }`}
            >
              {cpu}%
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="w-12 shrink-0 text-xs font-bold text-[#4E5968]">메모리</span>
            <div className="h-5 flex-1 overflow-hidden rounded-full bg-[#F2F4F6]">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  memory >= 92 ? 'bg-[#F04452]' : 'bg-[#333D4B]'
                }`}
                style={{ width: `${memory}%` }}
              />
            </div>
            <span
              className={`w-10 shrink-0 text-right font-mono text-xs font-extrabold ${
                memory >= 92 ? 'text-[#F04452]' : 'text-[#191F28]'
              }`}
            >
              {memory}%
            </span>
          </div>
        </div>

        <p className="mt-4 text-xs font-semibold text-[#4E5968]">CPU · 메모리</p>
      </div>

      <div className="rounded-2xl border border-[#E5E8EB] bg-[#F9FAFB] p-4 space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((preset) => {
            const active = cpu === preset.cpu && memory === preset.memory;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setCpu(preset.cpu);
                  setMemory(preset.memory);
                }}
                className={`rounded-xl px-2.5 py-1.5 text-xs font-bold transition ${
                  active
                    ? 'bg-[#3182F6] text-white'
                    : 'border border-[#E5E8EB] bg-white text-[#4E5968] hover:bg-[#F2F4F6]'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <div className="mb-1 flex justify-between text-xs">
              <span className="font-semibold text-[#4E5968]">CPU 사용률</span>
              <span className="font-mono font-bold text-[#191F28]">{cpu}%</span>
            </div>
            <input
              type="range"
              min="5"
              max="100"
              value={cpu}
              onChange={(e) => setCpu(Number(e.target.value))}
              className="w-full accent-[#3182F6]"
              aria-label="CPU 사용률"
            />
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs">
              <span className="font-semibold text-[#4E5968]">메모리 사용률</span>
              <span className="font-mono font-bold text-[#191F28]">{memory}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              value={memory}
              onChange={(e) => setMemory(Number(e.target.value))}
              className="w-full accent-[#333D4B]"
              aria-label="메모리 사용률"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
