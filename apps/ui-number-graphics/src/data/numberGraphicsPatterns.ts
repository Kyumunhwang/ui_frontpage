export type PurposeTag = '비교' | '추이' | '비율' | '달성도' | '빈도';

export type PatternId =
  | 'bar-chart'
  | 'line-chart'
  | 'donut-chart'
  | 'sparkline'
  | 'gauge'
  | 'progress-ring'
  | 'heatmap'
  | 'kpi-card'
  | 'stacked-bar';

export interface NumberGraphicPattern {
  id: PatternId;
  index: string;
  titleKo: string;
  titleEn: string;
  purpose: PurposeTag;
  tags: PurposeTag[];
  oneLiner: string;
  questionPrompt: string;
  whenToUse: string[];
  avoidWhen: string[];
  uxTips: string[];
  reactCode: string;
  htmlCode: string;
}

export const PURPOSE_FILTERS: Array<{ label: '전체' | PurposeTag; description: string }> = [
  { label: '전체', description: '9가지 숫자 그림 패턴 모두 보기' },
  { label: '비교', description: '항목 간 크기·성과 차이 비교' },
  { label: '추이', description: '시간 흐름에 따른 변화·방향성' },
  { label: '비율', description: '전체 대비 부분의 비중·구성' },
  { label: '달성도', description: '목표치 대비 현재 진행 상태' },
  { label: '빈도', description: '시간·요일별 밀도와 집중 구간' },
];

export const NUMBER_GRAPHICS_PATTERNS: NumberGraphicPattern[] = [
  {
    id: 'bar-chart',
    index: '01',
    titleKo: '막대 그래프',
    titleEn: 'Bar chart',
    purpose: '비교',
    tags: ['비교'],
    oneLiner: '서로 다른 항목의 크기를 한눈에 비교하고, 가장 높은 1개 항목을 강조할 때 사용합니다.',
    questionPrompt: '“어떤 항목이 가장 크고 작은지 바로 비교하고 싶어요”',
    whenToUse: [
      '요일별 매출, 카테고리별 판매량처럼 3~7개 이산 항목을 비교할 때',
      '최고치나 현재 선택된 항목 하나를 컬러(#3182F6)로 부각하고 싶을 때',
      '순서나 격차를 사용자가 0.5초 만에 직관적으로 인지해야 할 때',
    ],
    avoidWhen: [
      '항목이 12개 이상으로 많아 막대 폭이 좁아지고 라벨이 겹칠 때',
      '연속된 시계열의 미세한 기울기 변화를 보여줄 때 (선 그래프 권장)',
    ],
    uxTips: [
      '비활성 막대는 연한 블루 틴트(#E8F3FF)로 톤을 낮추고, 강조 대상 1개만 #3182F6을 사용해 시선을 집중시킵니다.',
      '상단 모서리만 둥글게(rx=6) 처리하고 기준선(baseline)을 얇게 두면 토스 스타일의 정돈된 인상을 줍니다.',
    ],
    reactCode: `import React, { useState } from 'react';

interface BarItem {
  label: string;
  value: number;
}

const DEFAULT_DATA: BarItem[] = [
  { label: '월', value: 44 },
  { label: '화', value: 68 },
  { label: '수', value: 52 },
  { label: '목', value: 94 },
  { label: '금', value: 62 },
];

export function BarChartCard({ data = DEFAULT_DATA }: { data?: BarItem[] }) {
  const maxVal = Math.max(...data.map((d) => d.value), 1);
  const maxIdx = data.findIndex((d) => d.value === maxVal);
  const [activeIdx, setActiveIdx] = useState<number>(maxIdx);

  const width = 280;
  const height = 160;
  const padBottom = 24;
  const chartH = height - padBottom - 16;
  const barW = 28;
  const gap = (width - data.length * barW) / (data.length + 1);

  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-sm border border-slate-100">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-slate-500">주간 방문자 비교</span>
        <span className="text-xs font-bold text-[#3182F6] tabular-nums">
          {data[activeIdx]?.label} · {data[activeIdx]?.value}만
        </span>
      </div>
      <svg viewBox={\`0 0 \${width} \${height}\`} className="w-full overflow-visible">
        <line
          x1={8}
          y1={height - padBottom}
          x2={width - 8}
          y2={height - padBottom}
          stroke="#F2F4F6"
          strokeWidth={1.5}
        />
        {data.map((item, idx) => {
          const barH = Math.max(8, (item.value / maxVal) * chartH);
          const x = gap + idx * (barW + gap);
          const y = height - padBottom - barH;
          const isActive = idx === activeIdx;

          return (
            <g
              key={item.label}
              className="cursor-pointer"
              onClick={() => setActiveIdx(idx)}
              onMouseEnter={() => setActiveIdx(idx)}
            >
              <path
                d={\`M\${x},\${y + 6} a6,6 0 0 1 6,-6 h\${barW - 12} a6,6 0 0 1 6,6 v\${barH - 6} h-\${barW} z\`}
                fill={isActive ? '#3182F6' : '#E8F3FF'}
                className="transition-all duration-300"
              />
              <text
                x={x + barW / 2}
                y={height - 6}
                textAnchor="middle"
                fontSize={11}
                fontWeight={isActive ? 700 : 500}
                fill={isActive ? '#191F28' : '#8B95A1'}
              >
                {item.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: -apple-system, sans-serif; background: #F2F4F6; padding: 24px; }
    .card { width: 320px; background: #fff; border-radius: 20px; padding: 20px; box-shadow: 0 2px 10px rgba(0,0,0,.04); }
    .head { display: flex; justify-content: space-between; margin-bottom: 12px; font-size: 13px; }
    .title { color: #6B7684; font-weight: 600; }
    .value { color: #3182F6; font-weight: 700; font-variant-numeric: tabular-nums; }
    .bar { cursor: pointer; transition: fill 0.2s ease; }
  </style>
</head>
<body>
  <div class="card">
    <div class="head">
      <span class="title">주간 방문자 비교</span>
      <span id="bar-status" class="value">목 · 94만</span>
    </div>
    <svg id="bar-svg" viewBox="0 0 280 160" width="100%"></svg>
  </div>
  <script>
    const data = [
      { label: '월', value: 44 }, { label: '화', value: 68 },
      { label: '수', value: 52 }, { label: '목', value: 94 }, { label: '금', value: 62 }
    ];
    let activeIdx = 3;
    const svg = document.getElementById('bar-svg');
    const status = document.getElementById('bar-status');
    const maxVal = Math.max(...data.map(d => d.value));

    function render() {
      svg.innerHTML = '<line x1="8" y1="136" x2="272" y2="136" stroke="#F2F4F6" stroke-width="1.5"/>';
      data.forEach((d, i) => {
        const barW = 28, gap = (280 - 5 * barW) / 6;
        const h = Math.max(8, (d.value / maxVal) * 120);
        const x = gap + i * (barW + gap), y = 136 - h;
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', \`M\${x},\${y+6} a6,6 0 0 1 6,-6 h16 a6,6 0 0 1 6,6 v\${h-6} h-28 z\`);
        path.setAttribute('fill', i === activeIdx ? '#3182F6' : '#E8F3FF');
        path.setAttribute('class', 'bar');
        path.onclick = () => { activeIdx = i; status.textContent = \`\${d.label} · \${d.value}만\`; render(); };
        svg.appendChild(path);

        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', x + barW / 2); text.setAttribute('y', 154);
        text.setAttribute('text-anchor', 'middle'); text.setAttribute('font-size', '11');
        text.setAttribute('fill', i === activeIdx ? '#191F28' : '#8B95A1');
        text.textContent = d.label;
        svg.appendChild(text);
      });
    }
    render();
  </script>
</body>
</html>`,
  },
  {
    id: 'line-chart',
    index: '02',
    titleKo: '선 그래프',
    titleEn: 'Line chart',
    purpose: '추이',
    tags: ['추이'],
    oneLiner: '시간이 지남에 따라 숫자가 올라가는지 내려가는지 흐름과 변곡점을 보여줍니다.',
    questionPrompt: '“최근 며칠·몇 주간 추세가 어떻게 변하고 있나요?”',
    whenToUse: [
      '이번 주 주문 건수, 일별 활성 사용자(DAU), 주가/환율 등 연속 시계열 변화',
      '상승·하락 추세와 급등/급락 구간을 동시에 파악해야 할 때',
      '마지막(최신) 시점의 값을 강조 포인트로 찍어주고 싶을 때',
    ],
    avoidWhen: [
      '시간 순서가 없는 독립적인 카테고리(예: 상품별, 부서별)를 나열할 때',
      '데이터 포인트가 2개 이하로 너무 적을 때',
    ],
    uxTips: [
      '선 아래쪽에 연한 블루 그라데이션(#3182F6 → 투명) 영역을 채우면 시선이 안정되고 변화 폭이 잘 읽힙니다.',
      '가장 마지막 데이터 포인트에 흰 테두리가 있는 강조 점을 두어 "현재 상태"를 명확히 짚어주세요.',
    ],
    reactCode: `import React, { useState } from 'react';

const POINTS = [
  { label: '월', value: 18 },
  { label: '화', value: 34 },
  { label: '수', value: 29 },
  { label: '목', value: 58 },
  { label: '금', value: 51 },
  { label: '토', value: 78 },
  { label: '일', value: 74 },
];

export function LineChartCard() {
  const [hoverIdx, setHoverIdx] = useState<number>(POINTS.length - 1);
  const w = 280;
  const h = 150;
  const padX = 16;
  const padY = 18;
  const max = Math.max(...POINTS.map((p) => p.value));
  const min = Math.min(...POINTS.map((p) => p.value)) * 0.7;

  const coords = POINTS.map((p, i) => {
    const x = padX + (i / (POINTS.length - 1)) * (w - padX * 2);
    const y = h - padY - ((p.value - min) / (max - min)) * (h - padY * 2);
    return { ...p, x, y };
  });

  const linePath = coords.map((c, i) => \`\${i === 0 ? 'M' : 'L'}\${c.x},\${c.y}\`).join(' ');
  const areaPath = \`\${linePath} L\${coords[coords.length - 1].x},\${h - padY} L\${coords[0].x},\${h - padY} Z\`;
  const active = coords[hoverIdx];

  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-sm border border-slate-100">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-slate-500">이번 주 주문</span>
        <span className="text-sm font-bold text-[#3182F6] tabular-nums">
          {active.label}요일 · {active.value}건
        </span>
      </div>
      <svg viewBox={\`0 0 \${w} \${h}\`} className="w-full overflow-visible">
        <defs>
          <linearGradient id="lineAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3182F6" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#3182F6" stopOpacity="0.0" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill="url(#lineAreaGrad)" />
        <path
          d={linePath}
          fill="none"
          stroke="#3182F6"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1={active.x}
          y1={padY}
          x2={active.x}
          y2={h - padY}
          stroke="#3182F6"
          strokeOpacity={0.25}
          strokeDasharray="3 3"
        />
        <circle cx={active.x} cy={active.y} r={5} fill="#3182F6" stroke="#FFFFFF" strokeWidth={2.5} />
        {coords.map((c, i) => (
          <rect
            key={c.label}
            x={c.x - 16}
            y={0}
            width={32}
            height={h}
            fill="transparent"
            className="cursor-pointer"
            onMouseEnter={() => setHoverIdx(i)}
          />
        ))}
      </svg>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: -apple-system, sans-serif; background: #F2F4F6; padding: 24px; }
    .card { width: 320px; background: #fff; border-radius: 20px; padding: 20px; box-shadow: 0 2px 10px rgba(0,0,0,.04); }
    .head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
    .label { font-size: 12px; color: #6B7684; font-weight: 600; }
    .val { font-size: 14px; color: #3182F6; font-weight: 700; }
  </style>
</head>
<body>
  <div class="card">
    <div class="head">
      <span class="label">이번 주 주문</span>
      <span id="line-val" class="val">일요일 · 74건</span>
    </div>
    <svg viewBox="0 0 280 150" width="100%">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3182F6" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#3182F6" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <path d="M16,120 L57,96 L98,104 L140,60 L181,72 L222,30 L264,36 L264,132 L16,132 Z" fill="url(#g)"/>
      <path d="M16,120 L57,96 L98,104 L140,60 L181,72 L222,30 L264,36" fill="none" stroke="#3182F6" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="264" cy="36" r="5" fill="#3182F6" stroke="#fff" stroke-width="2.5"/>
    </svg>
  </div>
</body>
</html>`,
  },
  {
    id: 'donut-chart',
    index: '03',
    titleKo: '도넛 차트',
    titleEn: 'Donut chart',
    purpose: '비율',
    tags: ['비율'],
    oneLiner: '전체(100%) 중에서 핵심 카테고리가 차지하는 비중을 중앙 수치와 함께 보여줍니다.',
    questionPrompt: '“전체 매출이나 예산 중 A 항목이 몇 %를 차지하나요?”',
    whenToUse: [
      '결제 수단 비중, 채널별 유입 비율, 자산 포트폴리오 구성',
      '전체 합계 중 가장 큰 비중 1~3개 항목을 직관적으로 강조할 때',
      '도넛 중앙 공간에 핵심 비율(%)이나 총액을 함께 배치하고 싶을 때',
    ],
    avoidWhen: [
      '조각이 5개 이상으로 쪼개져 각도 차이를 구분하기 어려울 때',
      '비슷한 비율(예: 24%, 25%, 26%, 25%)을 정밀 비교해야 할 때 (막대 그래프 권장)',
    ],
    uxTips: [
      '카테고리는 3개 이내(주요 항목 1 + 보조 1 + 기타)로 묶고, 가장 중요한 수치를 도넛 정중앙에 크게 적습니다.',
      'SVG `stroke-dasharray`와 `stroke-dashoffset`을 활용하면 CSS transition만으로 부드러운 원형 애니메이션을 구현할 수 있습니다.',
    ],
    reactCode: `import React, { useState } from 'react';

const SEGMENTS = [
  { name: '간편결제', value: 62, color: '#3182F6' },
  { name: '신용카드', value: 24, color: '#90C2FF' },
  { name: '계좌이체', value: 14, color: '#E5E8EB' },
];

export function DonutChartCard() {
  const [selected, setSelected] = useState(0);
  const r = 46;
  const c = 2 * Math.PI * r;
  let acc = 0;

  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-sm border border-slate-100 flex items-center gap-5">
      <div className="relative w-32 h-32 shrink-0">
        <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
          {SEGMENTS.map((seg, i) => {
            const dash = (seg.value / 100) * c;
            const offset = -((acc / 100) * c);
            acc += seg.value;
            return (
              <circle
                key={seg.name}
                cx={60}
                cy={60}
                r={r}
                fill="none"
                stroke={seg.color}
                strokeWidth={selected === i ? 18 : 15}
                strokeDasharray={\`\${dash} \${c}\`}
                strokeDashoffset={offset}
                className="cursor-pointer transition-all duration-300"
                onMouseEnter={() => setSelected(i)}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-xl font-bold text-[#191F28] tabular-nums">
            {SEGMENTS[selected].value}%
          </span>
          <span className="text-[11px] text-slate-400">{SEGMENTS[selected].name}</span>
        </div>
      </div>

      <div className="flex-1 space-y-2">
        {SEGMENTS.map((seg, i) => (
          <button
            key={seg.name}
            type="button"
            onClick={() => setSelected(i)}
            className="w-full flex items-center justify-between text-xs py-1 px-2 rounded-lg hover:bg-slate-50"
          >
            <span className="flex items-center gap-2 text-slate-600 font-medium">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: seg.color }} />
              {seg.name}
            </span>
            <span className="font-bold text-slate-900 tabular-nums">{seg.value}%</span>
          </button>
        ))}
      </div>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: -apple-system, sans-serif; background: #F2F4F6; padding: 24px; }
    .card { width: 220px; background: #fff; border-radius: 20px; padding: 24px; text-align: center; box-shadow: 0 2px 10px rgba(0,0,0,.04); }
    .ring-wrap { position: relative; width: 128px; height: 128px; margin: 0 auto; }
    .center { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 22px; font-weight: 800; color: #191F28; }
  </style>
</head>
<body>
  <div class="card">
    <div class="ring-wrap">
      <svg viewBox="0 0 120 120" width="128" height="128" style="transform: rotate(-90deg)">
        <circle cx="60" cy="60" r="46" fill="none" stroke="#E5E8EB" stroke-width="16"/>
        <circle cx="60" cy="60" r="46" fill="none" stroke="#90C2FF" stroke-width="16" stroke-dasharray="248.6 289" stroke-dashoffset="0"/>
        <circle cx="60" cy="60" r="46" fill="none" stroke="#3182F6" stroke-width="16" stroke-dasharray="179.2 289" stroke-dashoffset="0"/>
      </svg>
      <div class="center">62%</div>
    </div>
  </div>
</body>
</html>`,
  },
  {
    id: 'sparkline',
    index: '04',
    titleKo: '스파크라인',
    titleEn: 'Sparkline',
    purpose: '추이',
    tags: ['추이', '비교'],
    oneLiner: '리스트나 테이블 한 줄 안에서 숫자 옆에 미니 추세선을 붙여 방향성을 즉시 전달합니다.',
    questionPrompt: '“여러 상품·지표의 가격과 최근 등락 흐름을 목록에서 한 번에 보고 싶어요”',
    whenToUse: [
      '인기 상품 리스트, 관심 종목 목록, 대시보드 테이블의 각 행(Row)',
      '축이나 눈금 없이 "오르고 있는지, 내리고 있는지" 방향만 빠르게 스캔할 때',
      '등락률(+12%, -8%) 배지와 나란히 배치해 신뢰도를 높일 때',
    ],
    avoidWhen: [
      '정확한 날짜별 Y축 수치를 읽고 계산해야 하는 분석 차트',
      '한 행의 세로 높이가 너무 작아 선의 굴곡이 뭉개질 때',
    ],
    uxTips: [
      '축 라벨, 격자선, 툴팁을 과감히 생략하고 선의 굵기(1.8~2px)와 상승(#3182F6)/하락(#F04452) 색상만 남깁니다.',
      '가격이나 핵심 수치는 좌측에, 미니 선 그래프는 중앙에, 증감 퍼센트는 우측에 정렬하면 시선 동선이 가장 매끄럽습니다.',
    ],
    reactCode: `import React from 'react';

interface SparkItem {
  name: string;
  price: string;
  delta: number;
  series: number[];
}

const ITEMS: SparkItem[] = [
  { name: '니트 가디건', price: '32,000원', delta: 12, series: [20, 26, 23, 35, 33, 42, 48] },
  { name: '캠핑 의자', price: '58,000원', delta: -8, series: [48, 45, 47, 36, 39, 30, 26] },
];

function MiniLine({ data, positive }: { data: number[]; positive: boolean }) {
  const w = 84;
  const h = 28;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const d = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - 4 - ((v - min) / (max - min || 1)) * (h - 8);
      return \`\${i === 0 ? 'M' : 'L'}\${x.toFixed(1)},\${y.toFixed(1)}\`;
    })
    .join(' ');

  return (
    <svg viewBox={\`0 0 \${w} \${h}\`} className="w-20 h-7 overflow-visible">
      <path
        d={d}
        fill="none"
        stroke={positive ? '#3182F6' : '#F04452'}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SparklineCard() {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-sm border border-slate-100">
      <div className="text-[11px] font-semibold text-slate-400 mb-3">인기 사례</div>
      <div className="divide-y divide-slate-100">
        {ITEMS.map((item) => {
          const pos = item.delta >= 0;
          return (
            <div key={item.name} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
              <div>
                <div className="text-sm font-bold text-[#191F28]">{item.name}</div>
                <div className="text-xs text-slate-400 tabular-nums mt-0.5">{item.price}</div>
              </div>
              <MiniLine data={item.series} positive={pos} />
              <span className={\`text-xs font-bold tabular-nums \${pos ? 'text-[#3182F6]' : 'text-[#F04452]'}\`}>
                {pos ? \`+\${item.delta}%\` : \`\${item.delta}%\`}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: -apple-system, sans-serif; background: #F2F4F6; padding: 24px; }
    .card { width: 320px; background: #fff; border-radius: 20px; padding: 20px; box-shadow: 0 2px 10px rgba(0,0,0,.04); }
    .cap { font-size: 11px; color: #8B95A1; font-weight: 600; margin-bottom: 12px; }
    .row { display: flex; align-items: center; justify-content: space-between; padding: 12px 0; border-top: 1px solid #F2F4F6; }
    .row:first-of-type { border-top: none; padding-top: 0; }
    .name { font-size: 14px; font-weight: 700; color: #191F28; }
    .price { font-size: 12px; color: #8B95A1; margin-top: 2px; }
    .up { color: #3182F6; font-size: 12px; font-weight: 700; }
    .down { color: #F04452; font-size: 12px; font-weight: 700; }
  </style>
</head>
<body>
  <div class="card">
    <div class="cap">인기 사례</div>
    <div class="row">
      <div><div class="name">니트 가디건</div><div class="price">32,000원</div></div>
      <svg width="84" height="28" viewBox="0 0 84 28"><path d="M0,22 L14,17 L28,19 L42,11 L56,13 L70,6 L84,3" fill="none" stroke="#3182F6" stroke-width="2" stroke-linecap="round"/></svg>
      <span class="up">+12%</span>
    </div>
    <div class="row">
      <div><div class="name">캠핑 의자</div><div class="price">58,000원</div></div>
      <svg width="84" height="28" viewBox="0 0 84 28"><path d="M0,4 L14,7 L28,5 L42,15 L56,12 L70,21 L84,24" fill="none" stroke="#F04452" stroke-width="2" stroke-linecap="round"/></svg>
      <span class="down">-8%</span>
    </div>
  </div>
</body>
</html>`,
  },
  {
    id: 'gauge',
    index: '05',
    titleKo: '게이지',
    titleEn: 'Gauge',
    purpose: '달성도',
    tags: ['달성도'],
    oneLiner: '점수나 등급처럼 정해진 최소~최대 범위 안에서 현재 수준이 어디쯤인지 직관적으로 나타냅니다.',
    questionPrompt: '“만족도 점수나 신용점수가 100점 만점 중 어느 수준인가요?”',
    whenToUse: [
      '판매 만족도, 서비스 안정성 지수, 신용점수, 응답 속도 등급',
      '0~100 범위의 절대적 평가 점수를 계기판 바늘과 함께 직관화할 때',
      '단일 지표에 무게감을 실어 카드 중앙에 배치할 때',
    ],
    avoidWhen: [
      '여러 지표를 한 화면에 빽빽하게 비교할 때 (게이지는 면적을 많이 차지함)',
      '상한선이 없는 누적 매출액이나 방문자 수',
    ],
    uxTips: [
      '반원(180도) 트랙은 #E5E8EB, 채워진 호는 #3182F6, 바늘과 중심 원은 짙은 차콜(#333D4B)로 대비를 줍니다.',
      '하단에 "판매만족도 86점"처럼 레이블과 파란색 강조 수치를 한 줄로 정리해 인지 부하를 줄입니다.',
    ],
    reactCode: `import React, { useState } from 'react';

export function GaugeCard() {
  const [score, setScore] = useState(86);
  const cx = 110;
  const cy = 96;
  const r = 68;
  const semiLen = Math.PI * r;
  const filledLen = (score / 100) * semiLen;
  const angleDeg = -90 + (score / 100) * 180;

  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-sm border border-slate-100 flex flex-col items-center">
      <svg viewBox="0 0 220 120" className="w-52 overflow-visible">
        <path
          d={\`M \${cx - r} \${cy} A \${r} \${r} 0 0 1 \${cx + r} \${cy}\`}
          fill="none"
          stroke="#E5E8EB"
          strokeWidth={16}
          strokeLinecap="round"
        />
        <path
          d={\`M \${cx - r} \${cy} A \${r} \${r} 0 0 1 \${cx + r} \${cy}\`}
          fill="none"
          stroke="#3182F6"
          strokeWidth={16}
          strokeLinecap="round"
          strokeDasharray={\`\${filledLen} \${semiLen}\`}
          className="transition-all duration-300"
        />
        <g transform={\`translate(\${cx}, \${cy}) rotate(\${angleDeg})\`} className="transition-transform duration-300">
          <line x1={0} y1={0} x2={0} y2={-46} stroke="#333D4B" strokeWidth={3.5} strokeLinecap="round" />
          <circle cx={0} cy={0} r={6} fill="#333D4B" />
        </g>
      </svg>
      <p className="text-sm font-semibold text-[#191F28] mt-1 tabular-nums">
        판매만족도 <span className="text-[#3182F6] font-bold">{score}점</span>
      </p>
      <input
        type="range"
        min={0}
        max={100}
        value={score}
        onChange={(e) => setScore(Number(e.target.value))}
        className="mt-4 w-44 accent-[#3182F6]"
      />
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: -apple-system, sans-serif; background: #F2F4F6; padding: 24px; }
    .card { width: 260px; background: #fff; border-radius: 20px; padding: 24px; text-align: center; box-shadow: 0 2px 10px rgba(0,0,0,.04); }
    .label { font-size: 14px; font-weight: 600; color: #191F28; margin-top: 6px; }
    .score { color: #3182F6; font-weight: 800; }
  </style>
</head>
<body>
  <div class="card">
    <svg viewBox="0 0 220 120" width="210">
      <path d="M 42 96 A 68 68 0 0 1 178 96" fill="none" stroke="#E5E8EB" stroke-width="16" stroke-linecap="round"/>
      <path id="arc" d="M 42 96 A 68 68 0 0 1 178 96" fill="none" stroke="#3182F6" stroke-width="16" stroke-linecap="round"/>
      <g id="needle" transform="translate(110,96) rotate(64.8)">
        <line x1="0" y1="0" x2="0" y2="-46" stroke="#333D4B" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="0" cy="0" r="6" fill="#333D4B"/>
      </g>
    </svg>
    <div class="label">판매만족도 <span id="val" class="score">86점</span></div>
    <input id="range" type="range" min="0" max="100" value="86" style="margin-top:12px;width:160px;accent-color:#3182F6"/>
  </div>
  <script>
    const len = Math.PI * 68;
    const arc = document.getElementById('arc');
    const needle = document.getElementById('needle');
    const val = document.getElementById('val');
    function update(s) {
      arc.setAttribute('stroke-dasharray', \`\${(s/100)*len} \${len}\`);
      needle.setAttribute('transform', \`translate(110,96) rotate(\${-90 + (s/100)*180})\`);
      val.textContent = s + '점';
    }
    update(86);
    document.getElementById('range').oninput = (e) => update(+e.target.value);
  </script>
</body>
</html>`,
  },
  {
    id: 'progress-ring',
    index: '06',
    titleKo: '진행 링',
    titleEn: 'Progress ring',
    purpose: '달성도',
    tags: ['달성도', '비율'],
    oneLiner: '목표 건수 대비 현재 완료율을 링 모양으로 시각화해 다음 행동(완료)을 유도합니다.',
    questionPrompt: '“목표한 미션·판매 건수 중 지금까지 얼마나 달성했나요?”',
    whenToUse: [
      '온보딩 체크리스트 진행률, 월간 목표 판매 건수, 파일 업로드/학습 진도율',
      '좌측 진행 링(%) + 우측 구체적 분수 표기("5건 중 4건")를 짝지을 때',
      '모바일 카드 리스트에서 깔끔한 상태 요약을 제공할 때',
    ],
    avoidWhen: [
      '목표치 없이 여러 항목의 점유율을 나눠 보여줄 때 (도넛 차트 사용)',
      '100%를 자주 초과하여 달성률이 300%, 500%까지 올라가는 지표',
    ],
    uxTips: [
      '링 두께는 도넛 차트보다 얇게(8~10px) 하고, 끝부분에 `strokeLinecap="round"`를 적용하면 경쾌한 진행감을 줍니다.',
      '퍼센트 숫자 옆에 "5건 중 4건"처럼 실제 단위 숫자를 병기하면 사용자가 체감하기 훨씬 좋습니다.',
    ],
    reactCode: `import React, { useState } from 'react';

export function ProgressRingCard() {
  const [done, setDone] = useState(4);
  const total = 5;
  const pct = Math.round((done / total) * 100);
  const r = 34;
  const c = 2 * Math.PI * r;
  const dash = (pct / 100) * c;

  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-sm border border-slate-100 flex items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className="relative w-20 h-20 shrink-0">
          <svg viewBox="0 0 88 88" className="w-full h-full -rotate-90">
            <circle cx={44} cy={44} r={r} fill="none" stroke="#E5E8EB" strokeWidth={8} />
            <circle
              cx={44}
              cy={44}
              r={r}
              fill="none"
              stroke="#3182F6"
              strokeWidth={8}
              strokeLinecap="round"
              strokeDasharray={\`\${dash} \${c}\`}
              className="transition-all duration-300"
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-[#191F28] tabular-nums">
            {pct}%
          </span>
        </div>
        <div>
          <div className="text-xs font-medium text-slate-400">이번 달 판매</div>
          <div className="text-base font-bold text-[#191F28] mt-0.5 tabular-nums">
            {total}건 중 {done}건
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setDone((v) => Math.max(0, v - 1))}
          className="w-7 h-7 rounded-lg bg-slate-100 text-slate-600 font-bold hover:bg-slate-200"
        >
          -
        </button>
        <button
          type="button"
          onClick={() => setDone((v) => Math.min(total, v + 1))}
          className="w-7 h-7 rounded-lg bg-[#E8F3FF] text-[#3182F6] font-bold hover:bg-[#D0E4FF]"
        >
          +
        </button>
      </div>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: -apple-system, sans-serif; background: #F2F4F6; padding: 24px; }
    .card { width: 290px; background: #fff; border-radius: 20px; padding: 20px; display: flex; align-items: center; gap: 18px; box-shadow: 0 2px 10px rgba(0,0,0,.04); }
    .ring { position: relative; width: 84px; height: 84px; }
    .pct { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 15px; color: #191F28; }
    .sub { font-size: 12px; color: #8B95A1; }
    .main { font-size: 16px; font-weight: 700; color: #191F28; margin-top: 4px; }
  </style>
</head>
<body>
  <div class="card">
    <div class="ring">
      <svg viewBox="0 0 88 88" width="84" height="84" style="transform: rotate(-90deg)">
        <circle cx="44" cy="44" r="34" fill="none" stroke="#E5E8EB" stroke-width="8"/>
        <circle cx="44" cy="44" r="34" fill="none" stroke="#3182F6" stroke-width="8" stroke-linecap="round" stroke-dasharray="170.9 213.6"/>
      </svg>
      <div class="pct">80%</div>
    </div>
    <div>
      <div class="sub">이번 달 판매</div>
      <div class="main">5건 중 4건</div>
    </div>
  </div>
</body>
</html>`,
  },
  {
    id: 'heatmap',
    index: '07',
    titleKo: '히트맵',
    titleEn: 'Heatmap',
    purpose: '빈도',
    tags: ['빈도'],
    oneLiner: '요일×시간대 또는 날짜별 활동 밀도를 색상 농도로 표현해 몰리는 구간을 찾아냅니다.',
    questionPrompt: '“언제 주문이나 접속이 가장 많이 몰리는지 패턴을 찾고 싶어요”',
    whenToUse: [
      '요일×시간대별 트래픽·주문 집중도, GitHub 잔디형 일일 활동 기록',
      '2차원(행×열) 조합에서 핫스팟(최고 빈도 구간)을 빠르게 발견할 때',
      '개별 숫자보다 전체적인 밀집 패턴이 중요할 때',
    ],
    avoidWhen: [
      '단일 숫자의 정확한 비교나 순위 매기기가 목적일 때',
      '색상 단계가 6단계를 넘어 눈으로 농도 구분이 어려워질 때',
    ],
    uxTips: [
      '단일 색상(#3182F6)의 투명도 4~5단계(#F2F4F6 → #D0E4FF → #8BB9FE → #3182F6)만 사용하면 복잡하지 않고 세련됩니다.',
      '셀 간격(gap)과 둥근 모서리(rx=4)를 균일하게 유지하고, 마우스를 올렸을 때 정확한 건수를 툴팁으로 보여주세요.',
    ],
    reactCode: `import React, { useState } from 'react';

const DAYS = ['월', '화', '수', '목', '금', '토', '일'];
const MATRIX = [
  [3, 2, 2, 1, 1, 0, 3],
  [2, 2, 2, 1, 1, 0, 2],
  [2, 2, 1, 1, 1, 3, 2],
  [2, 1, 1, 0, 3, 3, 2],
];
const LEVELS = ['#F2F4F6', '#CFE3FF', '#8BB9FE', '#3182F6'];

export function HeatmapCard() {
  const [hovered, setHovered] = useState<{ r: number; c: number; level: number } | null>(null);

  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-sm border border-slate-100">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-slate-500">주간 주문 밀도</span>
        <span className="text-xs font-bold text-[#3182F6] tabular-nums">
          {hovered ? \`\${DAYS[hovered.c]}요일 \${hovered.r + 1}주차 · 활성 \${hovered.level * 12 + 4}건\` : '셀에 마우스를 올려보세요'}
        </span>
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {MATRIX.map((row, rIdx) =>
          row.map((level, cIdx) => (
            <button
              key={\`\${rIdx}-\${cIdx}\`}
              type="button"
              onMouseEnter={() => setHovered({ r: rIdx, c: cIdx, level })}
              onMouseLeave={() => setHovered(null)}
              className="aspect-square rounded-md transition-transform duration-150 hover:scale-110"
              style={{ backgroundColor: LEVELS[level] }}
              aria-label={\`\${DAYS[cIdx]} \${rIdx + 1}주차\`}
            />
          ))
        )}
      </div>
      <div className="grid grid-cols-7 gap-1.5 mt-2 text-center text-[10px] text-slate-400 font-medium">
        {DAYS.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: -apple-system, sans-serif; background: #F2F4F6; padding: 24px; }
    .card { width: 280px; background: #fff; border-radius: 20px; padding: 20px; box-shadow: 0 2px 10px rgba(0,0,0,.04); }
    .grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; }
    .cell { aspect-ratio: 1; border-radius: 6px; transition: transform .15s; cursor: pointer; }
    .cell:hover { transform: scale(1.1); }
  </style>
</head>
<body>
  <div class="card">
    <div id="grid" class="grid"></div>
  </div>
  <script>
    const levels = ['#F2F4F6', '#CFE3FF', '#8BB9FE', '#3182F6'];
    const matrix = [3,2,2,1,1,0,3, 2,2,2,1,1,0,2, 2,2,1,1,1,3,2, 2,1,1,0,3,3,2];
    const grid = document.getElementById('grid');
    matrix.forEach((lv) => {
      const div = document.createElement('div');
      div.className = 'cell';
      div.style.background = levels[lv];
      grid.appendChild(div);
    });
  </script>
</body>
</html>`,
  },
  {
    id: 'kpi-card',
    index: '08',
    titleKo: 'KPI 카드',
    titleEn: 'KPI card',
    purpose: '비교',
    tags: ['비교', '추이'],
    oneLiner: '가장 중요한 핵심 숫자와 직전 기간 대비 증감 배지를 가장 크게 띄워 즉시 보고합니다.',
    questionPrompt: '“대시보드 첫 화면에서 오늘 매출과 주문 건수만 딱 보여주고 싶어요”',
    whenToUse: [
      '관리자 대시보드 최상단 요약 카드 (오늘 매출, 신규 주문, 전환율)',
      '그래프보다 "정확한 숫자"와 "어제/지난주 대비 증감(%)"가 중요할 때',
      '2~4개의 핵심 지표를 나란히 배치할 때',
    ],
    avoidWhen: [
      '변동 원인이나 시간대별 세부 분포를 함께 설명해야 할 때 (선/막대 그래프 병행)',
      '카드 한 개에 3개 이상의 숫자를 우겨넣어 가독성이 떨어질 때',
    ],
    uxTips: [
      '단위(백만, 건, %)와 숫자 사이의 위계를 확실히 두고 `tabular-nums`를 적용해 숫자가 흔들리지 않게 합니다.',
      '증감 배지는 연한 배경 pill(`#E8F3FF` / `#FFECEE`) 안에 삼각형(`▲`/`▼`)과 퍼센트만 넣어 시각적 부담을 낮춥니다.',
    ],
    reactCode: `import React from 'react';

interface KpiItem {
  label: string;
  value: string;
  delta: number;
}

const KPIS: KpiItem[] = [
  { label: '오늘 매출', value: '4.8백만', delta: 12 },
  { label: '주문', value: '312건', delta: 8 },
];

export function KpiCardGrid() {
  return (
    <div className="w-full max-w-md rounded-2xl bg-[#F2F4F6] p-3 grid grid-cols-2 gap-3">
      {KPIS.map((kpi) => {
        const up = kpi.delta >= 0;
        return (
          <div key={kpi.label} className="rounded-2xl bg-white p-4 shadow-xs border border-slate-100">
            <div className="text-xs font-medium text-slate-400">{kpi.label}</div>
            <div className="text-2xl font-extrabold text-[#191F28] tracking-tight mt-2 tabular-nums">
              {kpi.value}
            </div>
            <div className="mt-3">
              <span
                className={\`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold tabular-nums \${
                  up ? 'bg-[#E8F3FF] text-[#3182F6]' : 'bg-[#FFECEE] text-[#F04452]'
                }\`}
              >
                {up ? '▲' : '▼'} {Math.abs(kpi.delta)}%
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: -apple-system, sans-serif; background: #fff; padding: 24px; }
    .wrap { width: 320px; background: #F2F4F6; padding: 12px; border-radius: 20px; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .kpi { background: #fff; border-radius: 16px; padding: 16px; }
    .label { font-size: 12px; color: #8B95A1; font-weight: 500; }
    .num { font-size: 22px; font-weight: 800; color: #191F28; margin-top: 8px; font-variant-numeric: tabular-nums; }
    .badge { display: inline-block; margin-top: 12px; padding: 3px 8px; border-radius: 6px; background: #E8F3FF; color: #3182F6; font-size: 11px; font-weight: 700; }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="kpi">
      <div class="label">오늘 매출</div>
      <div class="num">4.8백만</div>
      <div class="badge">▲ 12%</div>
    </div>
    <div class="kpi">
      <div class="label">주문</div>
      <div class="num">312건</div>
      <div class="badge">▲ 8%</div>
    </div>
  </div>
</body>
</html>`,
  },
  {
    id: 'stacked-bar',
    index: '09',
    titleKo: '누적 막대',
    titleEn: 'Stacked bar',
    purpose: '비율',
    tags: ['비율', '비교'],
    oneLiner: '전체 합계의 크기 비교와 동시에 각 항목 내부의 세부 구성 비율까지 한 막대에 담아냅니다.',
    questionPrompt: '“분기별 총매출을 비교하면서 그 안의 상품군 비중도 같이 보고 싶어요”',
    whenToUse: [
      '분기별·월별 총합과 채널별(웹/앱/오프라인) 기여도를 동시에 비교할 때',
      '구성 요소가 2~4개로 명확하게 나뉠 때',
      '전체 규모 변화와 내부 구성 변화를 한 장의 차트에 담고 싶을 때',
    ],
    avoidWhen: [
      '누적 단계가 5개 이상이라 중간 블록의 크기를 비교하기 어려울 때',
      '음수(-) 값이 섞여 있어 막대 누적 기준이 무너질 때',
    ],
    uxTips: [
      '가장 비중이 크거나 핵심인 시리즈를 맨 아래(#1B64DA / #3182F6)에 두고 위로 갈수록 밝은 톤(#73AEFF → #CFE3FF)을 쌓으면 시각적으로 안정적입니다.',
      '맨 위 블록의 상단 모서리만 둥글게(rx=5) 마감해 전체 막대가 하나의 단위로 보이게 합니다.',
    ],
    reactCode: `import React, { useState } from 'react';

const DATA = [
  { label: '1분기', app: 24, web: 30, offline: 18 },
  { label: '2분기', app: 38, web: 34, offline: 22 },
  { label: '3분기', app: 20, web: 38, offline: 24 },
  { label: '4분기', app: 48, web: 28, offline: 26 },
];

const SERIES = [
  { key: 'app' as const, name: '모바일 앱', color: '#1B64DA' },
  { key: 'web' as const, name: '웹', color: '#73AEFF' },
  { key: 'offline' as const, name: '오프라인', color: '#CFE3FF' },
];

export function StackedBarCard() {
  const [focusKey, setFocusKey] = useState<'app' | 'web' | 'offline' | null>(null);
  const maxTotal = Math.max(...DATA.map((d) => d.app + d.web + d.offline));
  const w = 260;
  const h = 150;
  const base = 128;
  const barW = 32;
  const gap = (w - DATA.length * barW) / (DATA.length + 1);

  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-sm border border-slate-100">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-slate-500">채널별 분기 매출</span>
        <div className="flex items-center gap-2">
          {SERIES.map((s) => (
            <button
              key={s.key}
              type="button"
              onMouseEnter={() => setFocusKey(s.key)}
              onMouseLeave={() => setFocusKey(null)}
              className="flex items-center gap-1 text-[11px] text-slate-500"
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
              {s.name}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox={\`0 0 \${w} \${h}\`} className="w-full overflow-visible">
        <line x1={8} y1={base} x2={w - 8} y2={base} stroke="#F2F4F6" strokeWidth={1.5} />
        {DATA.map((d, idx) => {
          const x = gap + idx * (barW + gap);
          let currentY = base;
          return (
            <g key={d.label}>
              {SERIES.map((s, sIdx) => {
                const segH = (d[s.key] / maxTotal) * 108;
                const y = currentY - segH;
                currentY = y;
                const isTop = sIdx === SERIES.length - 1;
                const dimmed = focusKey && focusKey !== s.key;
                return (
                  <path
                    key={s.key}
                    d={
                      isTop
                        ? \`M\${x},\${y + 5} a5,5 0 0 1 5,-5 h\${barW - 10} a5,5 0 0 1 5,5 v\${Math.max(0, segH - 5)} h-\${barW} z\`
                        : \`M\${x},\${y} h\${barW} v\${segH} h-\${barW} z\`
                    }
                    fill={s.color}
                    opacity={dimmed ? 0.3 : 1}
                    className="transition-opacity duration-200"
                  />
                );
              })}
              <text x={x + barW / 2} y={144} textAnchor="middle" fontSize={11} fill="#8B95A1">
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: -apple-system, sans-serif; background: #F2F4F6; padding: 24px; }
    .card { width: 300px; background: #fff; border-radius: 20px; padding: 20px; box-shadow: 0 2px 10px rgba(0,0,0,.04); }
    .title { font-size: 12px; font-weight: 600; color: #6B7684; margin-bottom: 12px; }
  </style>
</head>
<body>
  <div class="card">
    <div class="title">채널별 분기 매출</div>
    <svg viewBox="0 0 260 140" width="100%">
      <line x1="8" y1="120" x2="252" y2="120" stroke="#F2F4F6" stroke-width="1.5"/>
      <!-- 1분기 -->
      <rect x="26" y="92" width="32" height="28" fill="#1B64DA"/>
      <rect x="26" y="60" width="32" height="32" fill="#73AEFF"/>
      <path d="M26,45 a5,5 0 0 1 5,-5 h22 a5,5 0 0 1 5,5 v15 h-32 z" fill="#CFE3FF"/>
      <!-- 2분기 -->
      <rect x="84" y="78" width="32" height="42" fill="#1B64DA"/>
      <rect x="84" y="42" width="32" height="36" fill="#73AEFF"/>
      <path d="M84,26 a5,5 0 0 1 5,-5 h22 a5,5 0 0 1 5,5 v16 h-32 z" fill="#CFE3FF"/>
      <!-- 3분기 -->
      <rect x="142" y="96" width="32" height="24" fill="#1B64DA"/>
      <rect x="142" y="54" width="32" height="42" fill="#73AEFF"/>
      <path d="M142,33 a5,5 0 0 1 5,-5 h22 a5,5 0 0 1 5,5 v21 h-32 z" fill="#CFE3FF"/>
      <!-- 4분기 -->
      <rect x="200" y="66" width="32" height="54" fill="#1B64DA"/>
      <rect x="200" y="34" width="32" height="32" fill="#73AEFF"/>
      <path d="M200,15 a5,5 0 0 1 5,-5 h22 a5,5 0 0 1 5,5 v19 h-32 z" fill="#CFE3FF"/>
    </svg>
  </div>
</body>
</html>`,
  },
];
