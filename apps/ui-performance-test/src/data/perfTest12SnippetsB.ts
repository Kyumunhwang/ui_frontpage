import type { PerfPatternId } from './perfTest12Meta';
import type { CodeSnippetPair } from './perfTest12SnippetsA';

export const SNIPPETS_PART_B: Record<
  Extract<
    PerfPatternId,
    | 'spike-test'
    | 'soak-test'
    | 'bottleneck'
    | 'breaking-point'
    | 'error-rate'
    | 'resource-utilization'
  >,
  CodeSnippetPair
> = {
  'spike-test': {
    reactCode: `import { useState } from 'react';

export function SpikeTestCard() {
  const [spiked, setSpiked] = useState(true);
  const peakY = spiked ? 18 : 74;

  return (
    <div className="w-full max-w-xs rounded-3xl border border-[#E5E8EB] bg-white p-6 text-center shadow-sm">
      <h3 className="text-lg font-extrabold text-[#191F28]">스파이크 테스트</h3>
      <p className="text-xs font-semibold text-[#3182F6]">Spike Test</p>

      <svg viewBox="0 0 220 115" className="mt-4 w-full">
        <line x1="16" y1="95" x2="204" y2="95" stroke="#333D4B" strokeWidth="1.5" />
        <line x1="16" y1="12" x2="16" y2="95" stroke="#333D4B" strokeWidth="1.5" />
        <path
          d={\`M 16 82 L 78 82 L 96 \${peakY} L 116 82 L 204 82\`}
          fill="none"
          stroke="#F04452"
          strokeWidth="2.5"
          strokeLinejoin="round"
          className="transition-all duration-300"
        />
        <text x="78" y="110" fontSize="10" fontWeight="700" fill="#F04452">
          {spiked ? '순간 폭주' : '평상시 트래픽'}
        </text>
      </svg>

      <button
        type="button"
        onClick={() => setSpiked((prev) => !prev)}
        className="mt-2 rounded-xl bg-[#FFF0F1] px-3 py-1.5 text-xs font-bold text-[#F04452] transition hover:bg-[#FFE0E3]"
      >
        {spiked ? '평상시로 복귀' : '순간 폭주 시뮬레이션'}
      </button>
      <p className="mt-3 text-xs font-medium text-[#4E5968]">갑자기 몰릴 때</p>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .sp-card { max-width: 280px; padding: 24px; border-radius: 24px; border: 1px solid #E5E8EB; background: #fff; text-align: center; font-family: Pretendard, sans-serif; }
  </style>
</head>
<body>
  <div class="sp-card">
    <h3 style="margin:0;font-size:18px;font-weight:800;">스파이크 테스트</h3>
    <p style="margin:2px 0 8px;font-size:12px;font-weight:600;color:#3182F6;">Spike Test</p>
    <svg viewBox="0 0 220 115" width="100%">
      <line x1="16" y1="95" x2="204" y2="95" stroke="#333D4B" stroke-width="1.5"/>
      <line x1="16" y1="12" x2="16" y2="95" stroke="#333D4B" stroke-width="1.5"/>
      <path d="M 16 82 L 78 82 L 96 18 L 116 82 L 204 82" fill="none" stroke="#F04452" stroke-width="2.5"/>
      <text x="78" y="110" font-size="10" font-weight="700" fill="#F04452">순간 폭주</text>
    </svg>
    <p style="margin:8px 0 0;font-size:12px;color:#4E5968;">갑자기 몰릴 때</p>
  </div>
</body>
</html>`,
  },

  'soak-test': {
    reactCode: `import { useState } from 'react';

export function SoakTestCard() {
  const [hasLeak, setHasLeak] = useState(true);

  return (
    <div className="w-full max-w-xs rounded-3xl border border-[#E5E8EB] bg-white p-6 text-center shadow-sm">
      <h3 className="text-lg font-extrabold text-[#191F28]">내구성 테스트</h3>
      <p className="text-xs font-semibold text-[#3182F6]">Soak Test</p>

      <svg viewBox="0 0 220 115" className="mt-4 w-full">
        <line x1="16" y1="95" x2="204" y2="95" stroke="#333D4B" strokeWidth="1.5" />
        <line x1="16" y1="12" x2="16" y2="95" stroke="#333D4B" strokeWidth="1.5" />
        <line x1="16" y1="48" x2="204" y2="48" stroke="#3182F6" strokeWidth="2.5" />
        <line
          x1="16"
          y1="84"
          x2="204"
          y2={hasLeak ? 54 : 82}
          stroke={hasLeak ? '#F04452' : '#10B981'}
          strokeWidth="2"
        />
        <text x="148" y="42" fontSize="9" fontWeight="700" fill={hasLeak ? '#F04452' : '#10B981'}>
          {hasLeak ? '메모리 증가' : '메모리 안정'}
        </text>
        <text x="95" y="110" fontSize="9" fill="#4E5968">24시간</text>
      </svg>

      <button
        type="button"
        onClick={() => setHasLeak((prev) => !prev)}
        className="mt-2 rounded-xl bg-[#F2F4F6] px-3 py-1.5 text-xs font-bold text-[#191F28] hover:bg-[#E5E8EB]"
      >
        {hasLeak ? '누수 제거 시뮬레이션' : '메모리 누수 재현'}
      </button>
      <p className="mt-3 text-xs font-medium text-[#4E5968]">오래 돌려도</p>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .sk-card { max-width: 280px; padding: 24px; border-radius: 24px; border: 1px solid #E5E8EB; background: #fff; text-align: center; font-family: Pretendard, sans-serif; }
  </style>
</head>
<body>
  <div class="sk-card">
    <h3 style="margin:0;font-size:18px;font-weight:800;">내구성 테스트</h3>
    <p style="margin:2px 0 8px;font-size:12px;font-weight:600;color:#3182F6;">Soak Test</p>
    <svg viewBox="0 0 220 115" width="100%">
      <line x1="16" y1="95" x2="204" y2="95" stroke="#333D4B" stroke-width="1.5"/>
      <line x1="16" y1="12" x2="16" y2="95" stroke="#333D4B" stroke-width="1.5"/>
      <line x1="16" y1="48" x2="204" y2="48" stroke="#3182F6" stroke-width="2.5"/>
      <line x1="16" y1="84" x2="204" y2="54" stroke="#F04452" stroke-width="2"/>
      <text x="148" y="42" font-size="9" font-weight="700" fill="#F04452">메모리 증가</text>
      <text x="95" y="110" font-size="9" fill="#4E5968">24시간</text>
    </svg>
    <p style="margin:8px 0 0;font-size:12px;color:#4E5968;">오래 돌려도</p>
  </div>
</body>
</html>`,
  },

  bottleneck: {
    reactCode: `import { useState } from 'react';

export function BottleneckCard() {
  const [optimized, setOptimized] = useState(false);

  return (
    <div className="w-full max-w-xs rounded-3xl border border-[#E5E8EB] bg-white p-6 text-center shadow-sm">
      <h3 className="text-lg font-extrabold text-[#191F28]">병목</h3>
      <p className="text-xs font-semibold text-[#3182F6]">Bottleneck</p>

      <div className="my-6 flex items-center justify-center gap-1.5">
        <div className="rounded-xl border border-[#191F28] px-3 py-2 text-xs font-bold text-[#191F28]">웹</div>
        <span className="text-xs text-[#8B95A1]">→</span>
        <div className="rounded-xl border border-[#191F28] px-3 py-2 text-xs font-bold text-[#191F28]">API</div>
        <span className="text-xs text-[#8B95A1]">→</span>
        <div
          className={\`rounded-xl border px-3 py-2 text-xs font-bold transition \${
            optimized
              ? 'border-[#3182F6] bg-[#E8F3FF] text-[#1B64DA]'
              : 'border-[#F04452] bg-[#FFF0F1] text-[#F04452]'
          }\`}
        >
          DB
        </div>
      </div>

      <p className={\`text-xs font-bold \${optimized ? 'text-[#3182F6]' : 'text-[#F04452]'}\`}>
        {optimized ? '인덱스 적용 후 0.02초 → 정상화' : 'DB 쿼리 3초 → 전체가 느려짐'}
      </p>

      <button
        type="button"
        onClick={() => setOptimized((prev) => !prev)}
        className="mt-4 rounded-xl bg-[#F2F4F6] px-3 py-1.5 text-xs font-bold text-[#191F28] hover:bg-[#E5E8EB]"
      >
        {optimized ? '병목 상태 보기' : 'DB 인덱스 최적화 적용'}
      </button>
      <p className="mt-3 text-xs font-medium text-[#4E5968]">느리게 만드는 곳</p>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .bn-card { max-width: 280px; padding: 24px; border-radius: 24px; border: 1px solid #E5E8EB; background: #fff; text-align: center; font-family: Pretendard, sans-serif; }
    .bn-flow { display: flex; align-items: center; justify-content: center; gap: 6px; margin: 22px 0 12px; }
    .bn-node { border: 1.5px solid #191F28; border-radius: 10px; padding: 8px 14px; font-size: 12px; font-weight: 700; }
    .bn-node.bad { border-color: #F04452; background: #FFF0F1; color: #F04452; }
  </style>
</head>
<body>
  <div class="bn-card">
    <h3 style="margin:0;font-size:18px;font-weight:800;">병목</h3>
    <p style="margin:2px 0 0;font-size:12px;font-weight:600;color:#3182F6;">Bottleneck</p>
    <div class="bn-flow">
      <div class="bn-node">웹</div><span>→</span>
      <div class="bn-node">API</div><span>→</span>
      <div class="bn-node bad">DB</div>
    </div>
    <p style="margin:0;font-size:11px;font-weight:700;color:#F04452;">DB 쿼리 3초 → 전체가 느려짐</p>
    <p style="margin:14px 0 0;font-size:12px;color:#4E5968;">느리게 만드는 곳</p>
  </div>
</body>
</html>`,
  },

  'breaking-point': {
    reactCode: `import { useState } from 'react';

export function BreakingPointCard() {
  const [load, setLoad] = useState(65);
  const broken = load >= 65;

  return (
    <div className="w-full max-w-xs rounded-3xl border border-[#E5E8EB] bg-white p-6 text-center shadow-sm">
      <h3 className="text-lg font-extrabold text-[#191F28]">임계점</h3>
      <p className="text-xs font-semibold text-[#3182F6]">Breaking Point</p>

      <svg viewBox="0 0 220 115" className="mt-4 w-full">
        <line x1="16" y1="95" x2="204" y2="95" stroke="#333D4B" strokeWidth="1.5" />
        <line x1="16" y1="12" x2="16" y2="95" stroke="#333D4B" strokeWidth="1.5" />
        <path d="M 16 86 L 138 78 L 198 18" fill="none" stroke="#3182F6" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="138" cy="78" r="5" fill="#F04452" />
        <text x="124" y="68" fontSize="9" fontWeight="700" fill="#F04452">임계점</text>
        <text x="90" y="110" fontSize="9" fill="#4E5968">사용자 수</text>
      </svg>

      <input
        type="range"
        min="20"
        max="100"
        value={load}
        onChange={(e) => setLoad(Number(e.target.value))}
        className="mt-2 w-full accent-[#3182F6]"
        aria-label="임계점 테스트 부하"
      />
      <p className={\`mt-2 text-xs font-bold \${broken ? 'text-[#F04452]' : 'text-[#3182F6]'}\`}>
        {broken ? '임계점 돌파 · 성능 급락' : '안정 구간 유지'}
      </p>
      <p className="mt-1 text-xs font-medium text-[#4E5968]">급격히 떨어지는 곳</p>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .bp-card { max-width: 280px; padding: 24px; border-radius: 24px; border: 1px solid #E5E8EB; background: #fff; text-align: center; font-family: Pretendard, sans-serif; }
  </style>
</head>
<body>
  <div class="bp-card">
    <h3 style="margin:0;font-size:18px;font-weight:800;">임계점</h3>
    <p style="margin:2px 0 8px;font-size:12px;font-weight:600;color:#3182F6;">Breaking Point</p>
    <svg viewBox="0 0 220 115" width="100%">
      <line x1="16" y1="95" x2="204" y2="95" stroke="#333D4B" stroke-width="1.5"/>
      <line x1="16" y1="12" x2="16" y2="95" stroke="#333D4B" stroke-width="1.5"/>
      <path d="M 16 86 L 138 78 L 198 18" fill="none" stroke="#3182F6" stroke-width="2.5"/>
      <circle cx="138" cy="78" r="5" fill="#F04452"/>
      <text x="124" y="68" font-size="9" font-weight="700" fill="#F04452">임계점</text>
      <text x="90" y="110" font-size="9" fill="#4E5968">사용자 수</text>
    </svg>
    <p style="margin:8px 0 0;font-size:12px;color:#4E5968;">급격히 떨어지는 곳</p>
  </div>
</body>
</html>`,
  },

  'error-rate': {
    reactCode: `import { useState } from 'react';

export function ErrorRateCard() {
  const [rate, setRate] = useState(0.2);
  const ratio = Math.min(1, rate / 5);
  const arcLength = Math.PI * 56;
  const dashOffset = arcLength * (1 - Math.max(0.03, ratio));

  return (
    <div className="w-full max-w-xs rounded-3xl border border-[#E5E8EB] bg-white p-6 text-center shadow-sm">
      <h3 className="text-lg font-extrabold text-[#191F28]">에러율</h3>
      <p className="text-xs font-semibold text-[#3182F6]">Error Rate</p>

      <div className="relative mx-auto mt-5 flex h-28 w-44 items-end justify-center">
        <svg viewBox="0 0 140 82" className="h-full w-full overflow-visible">
          <path d="M 14 70 A 56 56 0 0 1 126 70" fill="none" stroke="#E5E8EB" strokeWidth="14" strokeLinecap="round" />
          <path
            d="M 14 70 A 56 56 0 0 1 126 70"
            fill="none"
            stroke="#F04452"
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={arcLength}
            strokeDashoffset={dashOffset}
            className="transition-all duration-300"
          />
        </svg>
        <div className="absolute bottom-1 flex flex-col items-center">
          <span className="text-2xl font-extrabold text-[#F04452]">{rate.toFixed(1)}%</span>
          <span className="text-[11px] font-medium text-[#8B95A1]">실패 / 전체 요청</span>
        </div>
      </div>

      <input
        type="range"
        min="0"
        max="5"
        step="0.1"
        value={rate}
        onChange={(e) => setRate(Number(e.target.value))}
        className="mt-4 w-full accent-[#F04452]"
        aria-label="에러율 조절"
      />
      <p className="mt-3 text-xs font-medium text-[#4E5968]">실패 비율</p>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .er-card { max-width: 280px; padding: 24px; border-radius: 24px; border: 1px solid #E5E8EB; background: #fff; text-align: center; font-family: Pretendard, sans-serif; }
  </style>
</head>
<body>
  <div class="er-card">
    <h3 style="margin:0;font-size:18px;font-weight:800;">에러율</h3>
    <p style="margin:2px 0 16px;font-size:12px;font-weight:600;color:#3182F6;">Error Rate</p>
    <div style="position:relative;width:176px;height:104px;margin:0 auto;">
      <svg viewBox="0 0 140 82" width="176" height="104">
        <path d="M 14 70 A 56 56 0 0 1 126 70" fill="none" stroke="#E5E8EB" stroke-width="14" stroke-linecap="round"/>
        <path d="M 14 70 A 56 56 0 0 1 20 52" fill="none" stroke="#F04452" stroke-width="14" stroke-linecap="round"/>
      </svg>
      <div style="position:absolute;left:0;right:0;bottom:4px;font-size:24px;font-weight:800;color:#F04452;">
        0.2%<div style="font-size:11px;font-weight:500;color:#8B95A1;">실패 / 전체 요청</div>
      </div>
    </div>
    <p style="margin:16px 0 0;font-size:12px;color:#4E5968;">실패 비율</p>
  </div>
</body>
</html>`,
  },

  'resource-utilization': {
    reactCode: `import { useState } from 'react';

export function ResourceUtilizationCard() {
  const [cpu, setCpu] = useState(65);
  const [memory, setMemory] = useState(88);

  return (
    <div className="w-full max-w-xs rounded-3xl border border-[#E5E8EB] bg-white p-6 text-center shadow-sm">
      <h3 className="text-lg font-extrabold text-[#191F28]">리소스 사용률</h3>
      <p className="text-xs font-semibold text-[#3182F6]">Resource Utilization</p>

      <div className="my-7 space-y-4 text-left">
        <div className="flex items-center gap-3">
          <span className="w-12 text-xs font-bold text-[#4E5968]">CPU</span>
          <div className="h-4 flex-1 overflow-hidden rounded-full bg-[#F2F4F6]">
            <div
              className={\`h-full rounded-full transition-all \${cpu >= 85 ? 'bg-[#F04452]' : 'bg-[#3182F6]'}\`}
              style={{ width: \`\${cpu}%\` }}
            />
          </div>
          <span className="w-9 text-right text-xs font-bold text-[#191F28]">{cpu}%</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="w-12 text-xs font-bold text-[#4E5968]">메모리</span>
          <div className="h-4 flex-1 overflow-hidden rounded-full bg-[#F2F4F6]">
            <div
              className={\`h-full rounded-full transition-all \${memory >= 85 ? 'bg-[#333D4B]' : 'bg-[#4E5968]'}\`}
              style={{ width: \`\${memory}%\` }}
            />
          </div>
          <span className="w-9 text-right text-xs font-bold text-[#191F28]">{memory}%</span>
        </div>
      </div>

      <div className="flex justify-center gap-1.5">
        <button
          type="button"
          onClick={() => { setCpu(38); setMemory(52); }}
          className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-xs font-bold text-[#4E5968]"
        >
          여유
        </button>
        <button
          type="button"
          onClick={() => { setCpu(65); setMemory(88); }}
          className="rounded-lg bg-[#E8F3FF] px-2.5 py-1 text-xs font-bold text-[#3182F6]"
        >
          기본
        </button>
        <button
          type="button"
          onClick={() => { setCpu(94); setMemory(96); }}
          className="rounded-lg bg-[#FFF0F1] px-2.5 py-1 text-xs font-bold text-[#F04452]"
        >
          포화
        </button>
      </div>
      <p className="mt-4 text-xs font-medium text-[#4E5968]">CPU · 메모리</p>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .ru-card { max-width: 280px; padding: 24px; border-radius: 24px; border: 1px solid #E5E8EB; background: #fff; text-align: center; font-family: Pretendard, sans-serif; }
    .ru-row { display: flex; align-items: center; gap: 10px; margin: 14px 0; }
    .ru-track { flex: 1; height: 14px; border-radius: 999px; background: #F2F4F6; overflow: hidden; }
  </style>
</head>
<body>
  <div class="ru-card">
    <h3 style="margin:0;font-size:18px;font-weight:800;">리소스 사용률</h3>
    <p style="margin:2px 0 18px;font-size:12px;font-weight:600;color:#3182F6;">Resource Utilization</p>
    <div class="ru-row">
      <span style="width:44px;text-align:left;font-size:12px;font-weight:700;color:#4E5968;">CPU</span>
      <div class="ru-track"><div style="width:65%;height:100%;background:#3182F6;border-radius:999px;"></div></div>
      <span style="font-size:12px;font-weight:700;">65%</span>
    </div>
    <div class="ru-row">
      <span style="width:44px;text-align:left;font-size:12px;font-weight:700;color:#4E5968;">메모리</span>
      <div class="ru-track"><div style="width:88%;height:100%;background:#333D4B;border-radius:999px;"></div></div>
      <span style="font-size:12px;font-weight:700;">88%</span>
    </div>
    <p style="margin:16px 0 0;font-size:12px;color:#4E5968;">CPU · 메모리</p>
  </div>
</body>
</html>`,
  },
};
