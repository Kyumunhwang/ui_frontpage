import type { PerfPatternId } from './perfTest12Meta';

export interface CodeSnippetPair {
  reactCode: string;
  htmlCode: string;
}

export const SNIPPETS_PART_A: Record<
  Extract<
    PerfPatternId,
    | 'response-time'
    | 'tps'
    | 'concurrent-users'
    | 'throughput'
    | 'load-test'
    | 'stress-test'
  >,
  CodeSnippetPair
> = {
  'response-time': {
    reactCode: `import { useState } from 'react';

export function ResponseTimeGaugeCard() {
  const [latencySec, setLatencySec] = useState(0.6);
  const ratio = Math.min(1, latencySec / 2.5);
  const radius = 56;
  const arcLength = Math.PI * radius;
  const dashOffset = arcLength * (1 - ratio);
  const isSlow = latencySec >= 1.5;

  return (
    <div className="w-full max-w-xs rounded-3xl border border-[#E5E8EB] bg-white p-6 text-center shadow-sm">
      <h3 className="text-lg font-extrabold text-[#191F28]">응답 시간</h3>
      <p className="text-xs font-semibold text-[#3182F6]">Response Time</p>

      <div className="relative mx-auto mt-5 flex h-28 w-44 items-end justify-center">
        <svg viewBox="0 0 140 82" className="h-full w-full overflow-visible">
          <path
            d="M 14 70 A 56 56 0 0 1 126 70"
            fill="none"
            stroke="#E5E8EB"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d="M 14 70 A 56 56 0 0 1 126 70"
            fill="none"
            stroke={isSlow ? '#F04452' : '#3182F6'}
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={arcLength}
            strokeDashoffset={dashOffset}
            className="transition-all duration-300"
          />
        </svg>
        <div className="absolute bottom-1 flex flex-col items-center">
          <span className={\`text-2xl font-extrabold \${isSlow ? 'text-[#F04452]' : 'text-[#191F28]'}\`}>
            {latencySec.toFixed(1)}초
          </span>
          <span className="text-[11px] font-medium text-[#8B95A1]">평균 응답</span>
        </div>
      </div>

      <input
        type="range"
        min="0.1"
        max="2.5"
        step="0.1"
        value={latencySec}
        onChange={(e) => setLatencySec(Number(e.target.value))}
        className="mt-4 w-full accent-[#3182F6]"
        aria-label="응답 시간 조절"
      />
      <p className="mt-3 text-xs font-medium text-[#4E5968]">요청 → 결과</p>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .rt-card { max-width: 280px; padding: 24px; border-radius: 24px; border: 1px solid #E5E8EB; background: #fff; text-align: center; font-family: Pretendard, sans-serif; }
    .rt-title { margin: 0; font-size: 18px; font-weight: 800; color: #191F28; }
    .rt-sub { margin: 2px 0 18px; font-size: 12px; font-weight: 600; color: #3182F6; }
    .rt-gauge { position: relative; width: 176px; height: 104px; margin: 0 auto; }
    .rt-val { position: absolute; left: 0; right: 0; bottom: 4px; font-size: 24px; font-weight: 800; color: #191F28; }
    .rt-caption { font-size: 11px; color: #8B95A1; }
    .rt-foot { margin-top: 12px; font-size: 12px; color: #4E5968; }
  </style>
</head>
<body>
  <div class="rt-card">
    <h3 class="rt-title">응답 시간</h3>
    <p class="rt-sub">Response Time</p>
    <div class="rt-gauge">
      <svg viewBox="0 0 140 82" width="176" height="104">
        <path d="M 14 70 A 56 56 0 0 1 126 70" fill="none" stroke="#E5E8EB" stroke-width="14" stroke-linecap="round"/>
        <path id="rt-arc" d="M 14 70 A 56 56 0 0 1 126 70" fill="none" stroke="#3182F6" stroke-width="14" stroke-linecap="round"/>
      </svg>
      <div class="rt-val"><span id="rt-text">0.6초</span><div class="rt-caption">평균 응답</div></div>
    </div>
    <input id="rt-slider" type="range" min="0.1" max="2.5" step="0.1" value="0.6" style="width:100%;margin-top:14px;" />
    <p class="rt-foot">요청 → 결과</p>
  </div>
  <script>
    const arc = document.getElementById('rt-arc');
    const txt = document.getElementById('rt-text');
    const slider = document.getElementById('rt-slider');
    const len = Math.PI * 56;
    arc.style.strokeDasharray = len;
    const render = (v) => {
      const ratio = Math.min(1, v / 2.5);
      arc.style.strokeDashoffset = len * (1 - ratio);
      arc.style.stroke = v >= 1.5 ? '#F04452' : '#3182F6';
      txt.textContent = v.toFixed(1) + '초';
    };
    slider.addEventListener('input', (e) => render(Number(e.target.value)));
    render(0.6);
  </script>
</body>
</html>`,
  },

  tps: {
    reactCode: `import { useEffect, useState } from 'react';

export function TpsMetricCard() {
  const [targetTps, setTargetTps] = useState(1200);
  const [liveTps, setLiveTps] = useState(1200);

  useEffect(() => {
    const timer = setInterval(() => {
      const jitter = Math.round((Math.random() - 0.5) * targetTps * 0.06);
      setLiveTps(Math.max(100, targetTps + jitter));
    }, 900);
    return () => clearInterval(timer);
  }, [targetTps]);

  return (
    <div className="w-full max-w-xs rounded-3xl border border-[#E5E8EB] bg-white p-6 text-center shadow-sm">
      <h3 className="text-lg font-extrabold text-[#191F28]">TPS</h3>
      <p className="text-xs font-semibold text-[#3182F6]">Transactions Per Second</p>

      <div className="my-7">
        <div className="text-4xl font-extrabold tracking-tight text-[#3182F6]">
          {liveTps.toLocaleString()}
        </div>
        <div className="mt-1.5 text-xs font-medium text-[#4E5968]">요청 / 1초</div>
      </div>

      <div className="flex justify-center gap-1.5">
        {[600, 1200, 2400].map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => setTargetTps(preset)}
            className={\`rounded-lg px-2.5 py-1 text-xs font-bold transition \${
              targetTps === preset
                ? 'bg-[#3182F6] text-white'
                : 'bg-[#F2F4F6] text-[#4E5968] hover:bg-[#E5E8EB]'
            }\`}
          >
            {preset.toLocaleString()}
          </button>
        ))}
      </div>
      <p className="mt-4 text-xs font-medium text-[#4E5968]">초당 처리 요청 수</p>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .tps-card { max-width: 280px; padding: 24px; border-radius: 24px; border: 1px solid #E5E8EB; background: #fff; text-align: center; font-family: Pretendard, sans-serif; }
    .tps-num { margin: 24px 0 6px; font-size: 40px; font-weight: 800; color: #3182F6; letter-spacing: -0.02em; }
    .tps-unit { font-size: 12px; color: #4E5968; margin-bottom: 16px; }
    .tps-btns button { border: 0; border-radius: 8px; padding: 6px 10px; font-size: 12px; font-weight: 700; cursor: pointer; background: #F2F4F6; color: #4E5968; margin: 0 3px; }
    .tps-btns button.active { background: #3182F6; color: #fff; }
  </style>
</head>
<body>
  <div class="tps-card">
    <h3 style="margin:0;font-size:18px;font-weight:800;">TPS</h3>
    <p style="margin:2px 0 0;font-size:12px;font-weight:600;color:#3182F6;">Transactions Per Second</p>
    <div id="tps-val" class="tps-num">1,200</div>
    <div class="tps-unit">요청 / 1초</div>
    <div class="tps-btns">
      <button data-v="600">600</button>
      <button data-v="1200" class="active">1,200</button>
      <button data-v="2400">2,400</button>
    </div>
    <p style="margin:14px 0 0;font-size:12px;color:#4E5968;">초당 처리 요청 수</p>
  </div>
  <script>
    let base = 1200;
    const valEl = document.getElementById('tps-val');
    document.querySelectorAll('.tps-btns button').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tps-btns button').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        base = Number(btn.dataset.v);
        valEl.textContent = base.toLocaleString();
      });
    });
    setInterval(() => {
      const jitter = Math.round((Math.random() - 0.5) * base * 0.05);
      valEl.textContent = (base + jitter).toLocaleString();
    }, 900);
  </script>
</body>
</html>`,
  },

  'concurrent-users': {
    reactCode: `import { useState } from 'react';

export function ConcurrentUsersCard() {
  const [users, setUsers] = useState(5000);
  const maxCapacity = 10000;
  const pct = Math.min(100, Math.round((users / maxCapacity) * 100));
  const isHigh = users >= 8500;

  return (
    <div className="w-full max-w-xs rounded-3xl border border-[#E5E8EB] bg-white p-6 text-center shadow-sm">
      <h3 className="text-lg font-extrabold text-[#191F28]">동시 접속자</h3>
      <p className="text-xs font-semibold text-[#3182F6]">Concurrent Users</p>

      <div className="my-6">
        <div className={\`text-4xl font-extrabold tracking-tight \${isHigh ? 'text-[#F04452]' : 'text-[#3182F6]'}\`}>
          {users.toLocaleString()}명
        </div>
        <div className="mt-1.5 text-xs font-medium text-[#4E5968]">동접 기준 · 수용률 {pct}%</div>
      </div>

      <input
        type="range"
        min="500"
        max="10000"
        step="500"
        value={users}
        onChange={(e) => setUsers(Number(e.target.value))}
        className="w-full accent-[#3182F6]"
        aria-label="동시 접속자 수"
      />
      <p className="mt-4 text-xs font-medium text-[#4E5968]">몰려서 동접</p>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .cu-card { max-width: 280px; padding: 24px; border-radius: 24px; border: 1px solid #E5E8EB; background: #fff; text-align: center; font-family: Pretendard, sans-serif; }
    .cu-num { margin: 22px 0 6px; font-size: 36px; font-weight: 800; color: #3182F6; }
  </style>
</head>
<body>
  <div class="cu-card">
    <h3 style="margin:0;font-size:18px;font-weight:800;">동시 접속자</h3>
    <p style="margin:2px 0 0;font-size:12px;font-weight:600;color:#3182F6;">Concurrent Users</p>
    <div id="cu-val" class="cu-num">5,000명</div>
    <div style="font-size:12px;color:#4E5968;margin-bottom:14px;">동접 기준</div>
    <input id="cu-range" type="range" min="500" max="10000" step="500" value="5000" style="width:100%;" />
    <p style="margin:14px 0 0;font-size:12px;color:#4E5968;">몰려서 동접</p>
  </div>
  <script>
    const range = document.getElementById('cu-range');
    const val = document.getElementById('cu-val');
    range.addEventListener('input', (e) => {
      const n = Number(e.target.value);
      val.textContent = n.toLocaleString() + '명';
      val.style.color = n >= 8500 ? '#F04452' : '#3182F6';
    });
  </script>
</body>
</html>`,
  },

  throughput: {
    reactCode: `import { useState } from 'react';

export function ThroughputCard() {
  const [rpm, setRpm] = useState(72);
  const maxRpm = 100;
  const widthPct = Math.min(100, Math.round((rpm / maxRpm) * 100));

  return (
    <div className="w-full max-w-xs rounded-3xl border border-[#E5E8EB] bg-white p-6 text-center shadow-sm">
      <h3 className="text-lg font-extrabold text-[#191F28]">처리량</h3>
      <p className="text-xs font-semibold text-[#3182F6]">Throughput</p>

      <div className="my-8 flex items-center gap-3">
        <span className="shrink-0 text-xs font-bold text-[#4E5968]">분당</span>
        <div className="h-5 flex-1 overflow-hidden rounded-full bg-[#F2F4F6]">
          <div
            className="h-full rounded-full bg-[#3182F6] transition-all duration-300"
            style={{ width: \`\${widthPct}%\` }}
          />
        </div>
        <span className="shrink-0 text-xs font-extrabold text-[#3182F6]">{rpm}k</span>
      </div>

      <input
        type="range"
        min="10"
        max="100"
        step="2"
        value={rpm}
        onChange={(e) => setRpm(Number(e.target.value))}
        className="w-full accent-[#3182F6]"
        aria-label="분당 처리량 조절"
      />
      <p className="mt-4 text-xs font-medium text-[#4E5968]">시간당 처리한 양</p>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .tp-card { max-width: 280px; padding: 24px; border-radius: 24px; border: 1px solid #E5E8EB; background: #fff; text-align: center; font-family: Pretendard, sans-serif; }
    .tp-row { display: flex; align-items: center; gap: 10px; margin: 28px 0; }
    .tp-track { flex: 1; height: 18px; border-radius: 999px; background: #F2F4F6; overflow: hidden; }
    .tp-fill { height: 100%; width: 72%; border-radius: 999px; background: #3182F6; transition: width 0.2s ease; }
  </style>
</head>
<body>
  <div class="tp-card">
    <h3 style="margin:0;font-size:18px;font-weight:800;">처리량</h3>
    <p style="margin:2px 0 0;font-size:12px;font-weight:600;color:#3182F6;">Throughput</p>
    <div class="tp-row">
      <span style="font-size:12px;font-weight:700;color:#4E5968;">분당</span>
      <div class="tp-track"><div id="tp-fill" class="tp-fill"></div></div>
      <span id="tp-val" style="font-size:12px;font-weight:800;color:#3182F6;">72k</span>
    </div>
    <input id="tp-range" type="range" min="10" max="100" value="72" style="width:100%;" />
    <p style="margin:14px 0 0;font-size:12px;color:#4E5968;">시간당 처리한 양</p>
  </div>
  <script>
    const fill = document.getElementById('tp-fill');
    const val = document.getElementById('tp-val');
    document.getElementById('tp-range').addEventListener('input', (e) => {
      fill.style.width = e.target.value + '%';
      val.textContent = e.target.value + 'k';
    });
  </script>
</body>
</html>`,
  },

  'load-test': {
    reactCode: `import { useState } from 'react';

export function LoadTestCard() {
  const [usersPct, setUsersPct] = useState(70);
  const limitPct = 72;
  const isOver = usersPct > limitPct;
  const cursorX = 20 + (usersPct / 100) * 180;
  const cursorY = usersPct <= limitPct
    ? 95 - (usersPct / limitPct) * 20
    : 75 - ((usersPct - limitPct) / (100 - limitPct)) * 55;

  return (
    <div className="w-full max-w-xs rounded-3xl border border-[#E5E8EB] bg-white p-6 text-center shadow-sm">
      <h3 className="text-lg font-extrabold text-[#191F28]">부하 테스트</h3>
      <p className="text-xs font-semibold text-[#3182F6]">Load Test</p>

      <svg viewBox="0 0 220 120" className="mt-4 w-full">
        <line x1="20" y1="100" x2="205" y2="100" stroke="#333D4B" strokeWidth="1.5" />
        <line x1="20" y1="15" x2="20" y2="100" stroke="#333D4B" strokeWidth="1.5" />
        <line x1="150" y1="15" x2="150" y2="100" stroke="#F04452" strokeWidth="1.5" strokeDasharray="3 2" />
        <path d="M 20 95 L 110 88 L 150 75 L 200 20" fill="none" stroke="#3182F6" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx={cursorX} cy={cursorY} r="4.5" fill={isOver ? '#F04452' : '#3182F6'} />
        <text x="8" y="18" fontSize="9" fill="#4E5968">응답</text>
        <text x="142" y="113" fontSize="9" fontWeight="700" fill="#F04452">한계</text>
        <text x="166" y="113" fontSize="9" fill="#4E5968">사용자 수</text>
      </svg>

      <input
        type="range"
        min="10"
        max="100"
        value={usersPct}
        onChange={(e) => setUsersPct(Number(e.target.value))}
        className="mt-2 w-full accent-[#3182F6]"
        aria-label="부하 사용자 비율"
      />
      <p className="mt-2 text-xs font-medium text-[#4E5968]">예상 사용자로</p>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .lt-card { max-width: 280px; padding: 24px; border-radius: 24px; border: 1px solid #E5E8EB; background: #fff; text-align: center; font-family: Pretendard, sans-serif; }
  </style>
</head>
<body>
  <div class="lt-card">
    <h3 style="margin:0;font-size:18px;font-weight:800;">부하 테스트</h3>
    <p style="margin:2px 0 8px;font-size:12px;font-weight:600;color:#3182F6;">Load Test</p>
    <svg viewBox="0 0 220 120" width="100%">
      <line x1="20" y1="100" x2="205" y2="100" stroke="#333D4B" stroke-width="1.5"/>
      <line x1="20" y1="15" x2="20" y2="100" stroke="#333D4B" stroke-width="1.5"/>
      <line x1="150" y1="15" x2="150" y2="100" stroke="#F04452" stroke-width="1.5"/>
      <path d="M 20 95 L 110 88 L 150 75 L 200 20" fill="none" stroke="#3182F6" stroke-width="2.5"/>
      <text x="142" y="113" font-size="9" font-weight="700" fill="#F04452">한계</text>
      <text x="166" y="113" font-size="9" fill="#4E5968">사용자 수</text>
    </svg>
    <p style="margin:8px 0 0;font-size:12px;color:#4E5968;">예상 사용자로</p>
  </div>
</body>
</html>`,
  },

  'stress-test': {
    reactCode: `import { useState } from 'react';
import { ArrowDown, CheckCircle2, AlertTriangle } from 'lucide-react';

export function StressTestCard() {
  const [multiplier, setMultiplier] = useState<1 | 2 | 3>(3);
  const broken = multiplier >= 3;

  return (
    <div className="w-full max-w-xs rounded-3xl border border-[#E5E8EB] bg-white p-6 text-center shadow-sm">
      <h3 className="text-lg font-extrabold text-[#191F28]">스트레스 테스트</h3>
      <p className="text-xs font-semibold text-[#3182F6]">Stress Test</p>

      <div className="my-5 flex flex-col items-center gap-2">
        <div className="w-full rounded-xl border border-[#191F28] px-3 py-2.5 text-xs font-bold text-[#191F28]">
          예상의 {multiplier}배 사용자
        </div>
        <ArrowDown className="h-4 w-4 text-[#8B95A1]" />
        <div
          className={\`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs font-bold \${
            broken ? 'bg-[#E8F3FF] text-[#1B64DA]' : 'bg-[#F2F4F6] text-[#4E5968]'
          }\`}
        >
          <span>{broken ? '무너지는 지점 확인' : '아직 정상 한계 이내'}</span>
          {broken ? (
            <CheckCircle2 className="h-4 w-4 text-[#3182F6]" />
          ) : (
            <AlertTriangle className="h-4 w-4 text-[#8B95A1]" />
          )}
        </div>
      </div>

      <div className="flex justify-center gap-1.5">
        {([1, 2, 3] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMultiplier(m)}
            className={\`rounded-lg px-3 py-1 text-xs font-bold \${
              multiplier === m ? 'bg-[#3182F6] text-white' : 'bg-[#F2F4F6] text-[#4E5968]'
            }\`}
          >
            {m}배
          </button>
        ))}
      </div>
      <p className="mt-3 text-xs font-medium text-[#4E5968]">한계를 넘겨서</p>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .st-card { max-width: 280px; padding: 24px; border-radius: 24px; border: 1px solid #E5E8EB; background: #fff; text-align: center; font-family: Pretendard, sans-serif; }
    .st-box-top { border: 1.5px solid #191F28; border-radius: 12px; padding: 10px; font-size: 12px; font-weight: 700; }
    .st-box-bot { display: flex; justify-content: space-between; align-items: center; border-radius: 12px; padding: 10px 12px; background: #E8F3FF; color: #1B64DA; font-size: 12px; font-weight: 700; }
  </style>
</head>
<body>
  <div class="st-card">
    <h3 style="margin:0;font-size:18px;font-weight:800;">스트레스 테스트</h3>
    <p style="margin:2px 0 18px;font-size:12px;font-weight:600;color:#3182F6;">Stress Test</p>
    <div class="st-box-top">예상의 3배 사용자</div>
    <div style="margin:6px 0;color:#8B95A1;">↓</div>
    <div class="st-box-bot"><span>무너지는 지점 확인</span><span>✓</span></div>
    <p style="margin:16px 0 0;font-size:12px;color:#4E5968;">한계를 넘겨서</p>
  </div>
</body>
</html>`,
  },
};
