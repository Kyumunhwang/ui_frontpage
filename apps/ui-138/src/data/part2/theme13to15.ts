import type { MotionPattern } from '../types';

export const THEME_13_TO_15_PATTERNS: MotionPattern[] = [
  // ===========================================================================
  // 13. 진행 단계 UI 8종 (13-progress-steps, #93~#100)
  // ===========================================================================
  {
    id: '13-stepper',
    themeId: '13-progress-steps',
    number: '01',
    globalIndex: 93,
    titleKo: '노드 스텝퍼',
    titleEn: 'Stepper',
    shortDef: '원형 노드와 연결선이 순서대로 채워지는 가로 스텝퍼',
    descriptionKo:
      '장바구니 → 배송지 → 결제 → 완료까지 순차적인 4단계를 가로 원형 노드와 연결선으로 표시하고, 완료된 단계는 체크 아이콘으로 바꾸는 패턴입니다.',
    uxGuide: [
      '완료·진행 중·미완료 3가지 상태를 색상과 아이콘(체크 vs 숫자)으로 명확히 구분합니다.',
      '이전 완료 단계 노드를 클릭하면 되돌아가 수정할 수 있게 허용합니다.',
      '단계 명칭은 1~2단어로 간결하게 유지합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 가로 4단계 원형 노드와 연결선이 단계 이동에 따라 채워지는 Stepper 컴포넌트를 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Check } from 'lucide-react';

const STEPS = ['장바구니', '배송지', '결제', '완료'];

export function HorizontalNodeStepper() {
  const [current, setCurrent] = useState(2);

  return (
    <div className="w-full max-w-xs space-y-4 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex items-center justify-between">
        {STEPS.map((label, i) => {
          const done = i < current;
          const active = i === current;
          return (
            <div key={label} className="flex flex-1 items-center last:flex-none">
              <button
                type="button"
                onClick={() => setCurrent(i)}
                className="flex flex-col items-center gap-1"
              >
                <span
                  className={\`flex h-7 w-7 items-center justify-center rounded-full text-xs font-black transition \${
                    done || active ? 'bg-[#60A5FA] text-[#0B1017]' : 'bg-slate-800 text-slate-400'
                  }\`}
                >
                  {done ? <Check className="h-3.5 w-3.5" /> : i + 1}
                </span>
                <span className="text-[10px] text-slate-300">{label}</span>
              </button>
              {i < STEPS.length - 1 && (
                <div className={\`mx-1 h-0.5 flex-1 \${i < current ? 'bg-[#60A5FA]' : 'bg-slate-800'}\`} />
              )}
            </div>
          );
        })}
      </div>
      <button
        type="button"
        onClick={() => setCurrent((c) => (c >= 3 ? 0 : c + 1))}
        className="w-full rounded-xl bg-[#3182F6] py-2 text-xs font-bold"
      >
        {current >= 3 ? '처음으로' : '다음 단계'}
      </button>
    </div>
  );
}`,
    htmlCode: `<div class="hs-row"><span class="on">✓</span><i></i><span class="on">✓</span><i></i><span>3</span></div>
<style>
  .hs-row { display: flex; align-items: center; max-width: 240px; gap: 6px; }
  .hs-row span { width: 26px; height: 26px; border-radius: 999px; background: #1e293b; color: #94a3b8; display: grid; place-items: center; font-size: 11px; font-weight: 800; }
  .hs-row span.on { background: #60a5fa; color: #0b1017; }
  .hs-row i { flex: 1; height: 2px; background: #60a5fa; }
</style>`,
  },
  {
    id: '13-timeline',
    themeId: '13-progress-steps',
    number: '02',
    globalIndex: 94,
    titleKo: '배송 타임라인',
    titleEn: 'Timeline',
    shortDef: '주문부터 배송 완료까지 세로 선으로 연결된 상태 이력',
    descriptionKo:
      '택배 배송 조회나 프로젝트 마일스톤처럼 각 단계의 제목과 시각(타임스탬프)을 세로 타임라인 라인으로 연결해 시간순 경과를 보여주는 패턴입니다.',
    uxGuide: [
      '모바일 좁은 폭에서도 내용이 잘리지 않도록 세로 방향 레이아웃을 사용합니다.',
      '현재 진행 중인 단계 노드에 은은한 외곽 링(`ring-4`)을 두어 시선을 집중시킵니다.',
      '각 단계의 시각과 부가 설명을 함께 표기합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 주문·배송 4단계 이력과 타임스탬프를 세로 선으로 연결한 Timeline 컴포넌트를 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Check } from 'lucide-react';

const EVENTS = [
  { title: '주문 접수', time: '11월 20일 09:12' },
  { title: '상품 발송', time: '11월 20일 15:40' },
  { title: '배송 중', time: '오늘 08:30' },
  { title: '배송 완료', time: '오늘 13:15' },
];

export function VerticalTimelineSteps() {
  const [doneIdx, setDoneIdx] = useState(2);

  return (
    <div className="w-full max-w-xs rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="space-y-3">
        {EVENTS.map((ev, i) => {
          const active = i <= doneIdx;
          return (
            <button
              key={ev.title}
              type="button"
              onClick={() => setDoneIdx(i)}
              className="relative flex w-full items-start gap-3 text-left"
            >
              <div className="flex flex-col items-center">
                <span
                  className={\`flex h-5 w-5 items-center justify-center rounded-full \${
                    active ? 'bg-[#60A5FA] text-[#0B1017]' : 'bg-slate-800 text-slate-500'
                  } \${i === doneIdx ? 'ring-4 ring-[#60A5FA]/25' : ''}\`}
                >
                  <Check className="h-3 w-3" />
                </span>
                {i < EVENTS.length - 1 && (
                  <span className={\`mt-1 h-5 w-0.5 \${i < doneIdx ? 'bg-[#60A5FA]' : 'bg-slate-800'}\`} />
                )}
              </div>
              <div>
                <p className={\`text-xs font-bold \${active ? 'text-white' : 'text-slate-500'}\`}>{ev.title}</p>
                <p className="text-[10px] text-slate-400">{ev.time}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="tl">
  <div class="tl-item on"><b>주문 접수</b><small>09:12</small></div>
  <div class="tl-item on"><b>배송 중</b><small>13:40</small></div>
  <div class="tl-item"><b>배송 완료</b><small>대기</small></div>
</div>
<style>
  .tl { border-left: 2px solid #334155; padding-left: 14px; display: grid; gap: 12px; color: #fff; font-size: 12px; }
  .tl-item small { display: block; color: #94a3b8; font-size: 10px; }
  .tl-item.on b { color: #60a5fa; }
</style>`,
  },
  {
    id: '13-segments',
    themeId: '13-progress-steps',
    number: '03',
    globalIndex: 95,
    titleKo: '세그먼트 진행 바',
    titleEn: 'Segments',
    shortDef: '상단 분할 막대로 스토리·온보딩 단계를 표현',
    descriptionKo:
      'SNS 스토리나 설문 화면 상단에 단계 수만큼 얇은 막대를 나란히 배치해 현재 몇 번째 구획인지 한눈에 파악할 수 있는 세그먼트 바입니다.',
    uxGuide: [
      '각 막대 사이 간격은 4~6px로 두어 단계 개수를 셀 수 있게 합니다.',
      '클릭 또는 이전/다음 버튼으로 앞뒤 세그먼트를 즉시 전환합니다.',
      '카드 본문에 현재 번호(`01`, `02`)를 크게 병기하면 인지 속도가 빨라집니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 상단 4칸 세그먼트 바가 현재 단계에 따라 채워지는 온보딩 카드(Segments)를 만들어줘.',
    reactCode: `import { useState } from 'react';

const CARDS = ['요금제 선택', '팀원 초대', '도메인 연결', '시작 준비 완료'];

export function SegmentedProgressBar() {
  const [step, setStep] = useState(0);

  return (
    <div className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="grid grid-cols-4 gap-1.5">
        {CARDS.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setStep(i)}
            className={\`h-1.5 rounded-full transition-colors \${i <= step ? 'bg-[#60A5FA]' : 'bg-slate-800'}\`}
          />
        ))}
      </div>
      <div className="rounded-2xl bg-[#151D2B] p-4">
        <span className="text-xl font-black text-[#60A5FA]">0{step + 1}</span>
        <p className="mt-1 text-sm font-bold">{CARDS[step]}</p>
        <button
          type="button"
          onClick={() => setStep((s) => (s + 1) % CARDS.length)}
          className="mt-3 rounded-lg bg-[#3182F6] px-3 py-1.5 text-xs font-bold"
        >
          다음 세그먼트
        </button>
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="sg-bars"><span class="on"></span><span class="on"></span><span></span><span></span></div>
<style>
  .sg-bars { display: grid; grid-template-columns: repeat(4,1fr); gap: 6px; max-width: 240px; }
  .sg-bars span { height: 5px; border-radius: 99px; background: #1e293b; }
  .sg-bars span.on { background: #60a5fa; }
</style>`,
  },
  {
    id: '13-pager-dots',
    themeId: '13-progress-steps',
    number: '04',
    globalIndex: 96,
    titleKo: '페이저 도트',
    titleEn: 'Pager dots',
    shortDef: '활성 점만 알약 모양으로 길어지는 인디케이터',
    descriptionKo:
      '슬라이드나 인트로 카드 하단에서 비활성 페이지는 작은 원으로, 현재 활성 페이지는 가로로 길쭉한 알약(Pill)으로 늘어나는 모션 도트입니다.',
    uxGuide: [
      '도트 개수가 6개를 넘어가면 숫자로 전환하거나 축소형 도트를 사용합니다.',
      '도트 자체를 클릭해도 해당 페이지로 점프할 수 있게 터치 영역을 넓힙니다.',
      '`transition-all duration-250`으로 너비 변화를 부드럽게 처리합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 활성 도트만 가로 알약 모양(w-6)으로 늘어나는 Pager Dots 슬라이더를 만들어줘.',
    reactCode: `import { useState } from 'react';

const SLIDES = ['Relax', 'Focus', 'Create', 'Ship'];

export function PagerDotsIndicator() {
  const [page, setPage] = useState(2);

  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-4 rounded-2xl border border-slate-700 bg-[#0B1017] p-5 text-white">
      <div className="flex h-24 w-full items-center justify-center rounded-2xl bg-gradient-to-br from-[#3182F6]/40 to-[#151D2B] text-base font-black">
        {SLIDES[page]}
      </div>
      <div className="flex items-center gap-1.5">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setPage(i)}
            aria-label={\`\${i + 1}번 페이지\`}
            className={\`h-2 rounded-full transition-all duration-250 \${
              page === i ? 'w-6 bg-[#60A5FA]' : 'w-2 bg-slate-700'
            }\`}
          />
        ))}
      </div>
      <button
        type="button"
        onClick={() => setPage((p) => (p + 1) % SLIDES.length)}
        className="w-full rounded-full bg-[#7DD3FC] py-2 text-xs font-black text-[#0B1017]"
      >
        다음 페이지
      </button>
    </div>
  );
}`,
    htmlCode: `<div class="pd-row">
  <button class="pd-dot" onclick="pick(0)"></button>
  <button class="pd-dot on" onclick="pick(1)"></button>
  <button class="pd-dot" onclick="pick(2)"></button>
</div>
<style>
  .pd-row { display: flex; gap: 6px; }
  .pd-dot { width: 8px; height: 8px; border-radius: 999px; border: 0; background: #334155; transition: all 0.25s; cursor: pointer; }
  .pd-dot.on { width: 22px; background: #60a5fa; }
</style>
<script>
  function pick(i) { document.querySelectorAll('.pd-dot').forEach((d, idx) => d.classList.toggle('on', idx === i)); }
</script>`,
  },
  {
    id: '13-ring',
    themeId: '13-progress-steps',
    number: '05',
    globalIndex: 97,
    titleKo: '원형 단계 링',
    titleEn: 'Ring',
    shortDef: '좁은 헤더에 넣기 좋은 원형 스텝 카운터 링',
    descriptionKo:
      '설문이나 가입 절차에서 가로 스테퍼를 놓기 좁은 모바일 화면 중앙에 원형 진행 링(`2/5`)을 배치해 현재 단계와 남은 비율을 직관적으로 보여주는 UI입니다.',
    uxGuide: [
      '원 중앙에 현재 단계 숫자와 "2 / 5"처럼 총 단계를 함께 표기합니다.',
      '링 하단에 현재 단계의 제목("프로필 이름 입력")을 바로 연결합니다.',
      'SVG `stroke-dashoffset` 전환으로 게이지가 부드럽게 차오르게 합니다.',
    ],
    vibePrompt:
      'React + SVG로 단계(1~5) 이동에 따라 원형 링이 채워지고 중앙에 현재 단계 숫자가 표시되는 Step Ring 컴포넌트를 만들어줘.',
    reactCode: `import { useState } from 'react';

const TITLES = ['계정 생성', '이름 입력', '직무 선택', '팀 초대', '완료'];

export function StepProgressRing() {
  const [step, setStep] = useState(2);
  const r = 36;
  const c = 2 * Math.PI * r;
  const offset = c - (step / TITLES.length) * c;

  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-5 text-white">
      <div className="relative h-24 w-24">
        <svg viewBox="0 0 100 100" className="-rotate-90">
          <circle cx="50" cy="50" r={r} fill="none" stroke="#1E293B" strokeWidth="8" />
          <circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke="#60A5FA"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={offset}
            className="transition-all duration-300"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-lg font-black">{step}</span>
          <span className="text-[10px] text-slate-400">of {TITLES.length}</span>
        </div>
      </div>
      <p className="text-xs font-bold">{TITLES[step - 1]}</p>
      <button
        type="button"
        onClick={() => setStep((s) => (s >= TITLES.length ? 1 : s + 1))}
        className="rounded-xl bg-[#3182F6] px-4 py-1.5 text-xs font-bold"
      >
        다음 단계
      </button>
    </div>
  );
}`,
    htmlCode: `<svg viewBox="0 0 100 100" width="90" height="90" style="transform:rotate(-90deg)">
  <circle cx="50" cy="50" r="36" fill="none" stroke="#1e293b" stroke-width="8" />
  <circle cx="50" cy="50" r="36" fill="none" stroke="#60a5fa" stroke-width="8" stroke-dasharray="226" stroke-dashoffset="135" />
</svg>`,
  },
  {
    id: '13-checkout',
    themeId: '13-progress-steps',
    number: '06',
    globalIndex: 98,
    titleKo: '체크아웃 쉐브론',
    titleEn: 'Checkout',
    shortDef: '장바구니 → 배송 → 결제 화살표 블록 탭',
    descriptionKo:
      '커머스 결제 퍼널에서 화살표 쉐브론(Chevron) 블록을 가로로 이어 붙여 진행 방향성과 완료된 단계를 분명히 구분하는 체크아웃 헤더입니다.',
    uxGuide: [
      '완료된 탭과 현재 탭, 대기 탭의 명도 대비를 뚜렷하게 나눕니다.',
      '완료된 단계("✓ Cart")는 다시 클릭해 수정할 수 있게 합니다.',
      '결제 완료 시 감사 요약 카드를 아래에 바로 표시합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 Cart → Ship → Pay 3단계 쉐브론 탭이 전환되는 체크아웃 진행 바(Checkout Steps)를 만들어줘.',
    reactCode: `import { useState } from 'react';

const STAGES = ['Cart', 'Ship', 'Pay'];

export function CheckoutChevronSteps() {
  const [stage, setStage] = useState(2);

  return (
    <div className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="grid grid-cols-3 gap-1">
        {STAGES.map((name, i) => (
          <button
            key={name}
            type="button"
            onClick={() => setStage(i)}
            className={\`rounded-lg py-2 text-xs font-extrabold transition \${
              i <= stage ? 'bg-[#3182F6] text-white' : 'bg-[#151D2B] text-slate-400'
            }\`}
          >
            {i < stage ? \`✓ \${name}\` : name}
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-slate-800 bg-[#151D2B] p-4 text-xs">
        <p className="text-[10px] font-bold text-[#60A5FA]">STEP 0{stage + 1}</p>
        <p className="mt-1 font-extrabold">{STAGES[stage]} 정보 확인</p>
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="ck-tabs">
  <button class="on">✓ Cart</button><button class="on">✓ Ship</button><button>Pay</button>
</div>
<style>
  .ck-tabs { display: grid; grid-template-columns: repeat(3,1fr); gap: 4px; max-width: 260px; }
  .ck-tabs button { border: 0; background: #151d2b; color: #94a3b8; padding: 8px; border-radius: 8px; font-weight: 700; font-size: 12px; }
  .ck-tabs button.on { background: #3182f6; color: #fff; }
</style>`,
  },
  {
    id: '13-counter',
    themeId: '13-progress-steps',
    number: '07',
    globalIndex: 99,
    titleKo: '단계 카운터 바',
    titleEn: 'Counter',
    shortDef: '큰 숫자 카운터(4 / 4)와 얇은 진행 바 결합',
    descriptionKo:
      '설문조사나 퀴즈에서 복잡한 도형 대신 큼직한 숫자(`4 / 4`)와 얇은 수평 진행 바만 배치해 질문 텍스트에 온전히 집중하게 만드는 미니멀 스텝 UI입니다.',
    uxGuide: [
      '분자 숫자를 크게 강조해 현재 위치를 즉각 인지하게 합니다.',
      '진행 바는 질문 바로 위에 배치해 시각적 구분선 역할까지 겸합니다.',
      '마지막 단계에서는 버튼 문구를 "Finish" 또는 "제출하기"로 바꿉니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 큰 숫자 카운터(1 / 4)와 진행 바가 연동되는 설문 단계 UI(Step Counter)를 만들어줘.',
    reactCode: `import { useState } from 'react';

export function StepCounterBar() {
  const [step, setStep] = useState(4);
  const total = 4;

  return (
    <div className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div>
        <p className="text-[10px] text-slate-400">Step</p>
        <p className="text-2xl font-black tabular-nums">
          {step} <span className="text-sm text-slate-400">/ {total}</span>
        </p>
      </div>
      <div className="h-1 w-full overflow-hidden rounded-full bg-slate-800">
        <div style={{ width: \`\${(step / total) * 100}%\` }} className="h-full bg-[#60A5FA] transition-all duration-300" />
      </div>
      <p className="text-xs font-bold">가장 자주 사용하는 플랫폼은 무엇인가요?</p>
      <button
        type="button"
        onClick={() => setStep((s) => (s >= total ? 1 : s + 1))}
        className="w-full rounded-full bg-[#7DD3FC] py-2 text-xs font-black text-[#0B1017]"
      >
        {step >= total ? 'Finish (다시 시작)' : 'Next'}
      </button>
    </div>
  );
}`,
    htmlCode: `<div class="sc-cnt"><strong>4 <small>/ 4</small></strong><div class="bar"><i style="width:100%"></i></div></div>
<style>
  .sc-cnt { max-width: 240px; background: #0b1017; color: #fff; padding: 14px; border-radius: 12px; }
  .sc-cnt strong { font-size: 22px; } .sc-cnt small { color: #94a3b8; font-size: 13px; }
  .bar { height: 4px; background: #1e293b; border-radius: 99px; margin-top: 8px; overflow: hidden; }
  .bar i { display: block; height: 100%; background: #60a5fa; }
</style>`,
  },
  {
    id: '13-checklist',
    themeId: '13-progress-steps',
    number: '08',
    globalIndex: 100,
    titleKo: '완료 체크리스트',
    titleEn: 'Checklist',
    shortDef: '모든 항목을 체크하면 상단 바가 All done!으로 완성',
    descriptionKo:
      '계정 설정, 사진 등록, 팀원 초대 등 다중 과업을 체크리스트로 관리하고 전부 완료되면 상단 요약이 "All done!" 완료 상태로 전환되는 패턴입니다.',
    uxGuide: [
      '비순차적으로 어느 항목부터든 체크 가능하게 열어두어 유연성을 높입니다.',
      '전부 완료 시 진행 바 색상을 밝은 블루/에메랄드로 강조합니다.',
      '체크 토글 시 부드러운 배경 전환으로 완료 피드백을 줍니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 4개 과업을 자유롭게 체크하며 All done! 상태를 확인하는 체크리스트 진행 UI를 만들어줘.',
    reactCode: `import { useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';

const ITEMS = ['계정 만들기', '프로필 사진 추가', '친구 초대하기', '알림 켜기'];

export function AllDoneChecklist() {
  const [checked, setChecked] = useState([true, true, true, true]);
  const doneCnt = checked.filter(Boolean).length;
  const allDone = doneCnt === ITEMS.length;

  return (
    <div className="w-full max-w-xs space-y-2 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <p className="text-xs font-extrabold">{allDone ? 'All done!' : \`\${doneCnt} / \${ITEMS.length} 완료\`}</p>
      <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
        <div
          style={{ width: \`\${(doneCnt / ITEMS.length) * 100}%\` }}
          className={\`h-full transition-all duration-300 \${allDone ? 'bg-emerald-400' : 'bg-[#60A5FA]'}\`}
        />
      </div>
      {ITEMS.map((label, i) => (
        <button
          key={label}
          type="button"
          onClick={() => setChecked((p) => p.map((v, idx) => (idx === i ? !v : v)))}
          className="flex w-full items-center gap-2 rounded-xl bg-[#151D2B] px-3 py-2 text-xs"
        >
          {checked[i] ? <CheckCircle2 className="h-4 w-4 text-[#60A5FA]" /> : <Circle className="h-4 w-4 text-slate-500" />}
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}`,
    htmlCode: `<div class="adc"><strong>All done!</strong><div class="adc-b"></div></div>
<style>
  .adc { max-width: 220px; background: #0b1017; color: #fff; padding: 14px; border-radius: 12px; font-size: 13px; }
  .adc-b { height: 5px; background: #34d399; border-radius: 99px; margin-top: 8px; }
</style>`,
  },

  // ===========================================================================
  // 14. 당겨서 새로고침 Pt.2 8종 (14-pull-refresh-2, #101~#108)
  // ===========================================================================
  {
    id: '14-ios-spokes',
    themeId: '14-pull-refresh-2',
    number: '01',
    globalIndex: 101,
    titleKo: 'iOS 스포크 스피너',
    titleEn: 'iOS spokes',
    shortDef: '당기는 거리만큼 12개 방사형 눈금이 순서대로 점등',
    descriptionKo:
      'iOS 네이티브 리스트를 아래로 당길 때 당긴 거리(0~100%)에 비례해 방사형 스포크 12개가 하나씩 채워지고, 임계점을 넘으면 회전하기 시작하는 패턴입니다.',
    uxGuide: [
      '당기는 거리와 스포크 점등 개수를 비례시켜 손끝의 힘에 반응하는 감각을 줍니다.',
      '임계점 도달 후 놓으면 회전 애니메이션을 시작합니다.',
      '데스크톱에서도 슬라이더/버튼으로 당김 정도를 테스트할 수 있게 합니다.',
    ],
    vibePrompt:
      'React + SVG로 당김 비율에 따라 12개 방사형 스포크가 순차 점등되고 새로고침 시 회전하는 iOS Spokes Pull-to-refresh를 만들어줘.',
    reactCode: `import { useState } from 'react';

export function IosSpokesPullRefresh() {
  const [pull, setPull] = useState(75);
  const [spinning, setSpinning] = useState(false);
  const litCount = Math.round((pull / 100) * 12);

  const trigger = () => {
    setSpinning(true);
    window.setTimeout(() => setSpinning(false), 900);
  };

  return (
    <div className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex flex-col items-center gap-2">
        <svg viewBox="0 0 40 40" className={\`h-8 w-8 \${spinning ? 'animate-spin' : ''}\`}>
          {Array.from({ length: 12 }, (_, i) => (
            <line
              key={i}
              x1="20"
              y1="5"
              x2="20"
              y2="11"
              stroke={i < litCount || spinning ? '#60A5FA' : '#334155'}
              strokeWidth="2.4"
              strokeLinecap="round"
              transform={\`rotate(\${i * 30} 20 20)\`}
            />
          ))}
        </svg>
        <input type="range" min={0} max={100} value={pull} onChange={(e) => setPull(Number(e.target.value))} className="w-full accent-[#60A5FA]" />
        <button type="button" onClick={trigger} className="text-xs font-bold text-[#60A5FA]">
          놓아서 새로고침 ({litCount}/12 스포크)
        </button>
      </div>
    </div>
  );
}`,
    htmlCode: `<svg viewBox="0 0 40 40" width="36" height="36" class="spokes">
  <line x1="20" y1="5" x2="20" y2="11" stroke="#60a5fa" stroke-width="2.5" stroke-linecap="round" />
  <line x1="20" y1="5" x2="20" y2="11" stroke="#60a5fa" stroke-width="2.5" stroke-linecap="round" transform="rotate(90 20 20)" />
  <line x1="20" y1="5" x2="20" y2="11" stroke="#60a5fa" stroke-width="2.5" stroke-linecap="round" transform="rotate(180 20 20)" />
  <line x1="20" y1="5" x2="20" y2="11" stroke="#60a5fa" stroke-width="2.5" stroke-linecap="round" transform="rotate(270 20 20)" />
</svg>
<style>.spokes{animation:sp 1s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}</style>`,
  },
  {
    id: '14-progress-ring',
    themeId: '14-pull-refresh-2',
    number: '02',
    globalIndex: 102,
    titleKo: '원형 진행 링',
    titleEn: 'Progress ring',
    shortDef: '당김 비율만큼 원형 게이지가 감기다 회전 로딩',
    descriptionKo:
      '리스트를 아래로 당기는 동안 원형 고리가 0%에서 100%까지 채워지고, 100%에 도달해 손을 떼면 로딩 스피너로 전환되는 패턴입니다.',
    uxGuide: [
      '게이지가 100%에 도달한 시점에 살짝 크기를 키워 트리거 준비 완료를 알립니다.',
      '로딩이 끝나면 리스트 상단에 최신 아이템을 부드럽게 삽입합니다.',
      'SVG `stroke-dasharray`로 깔끔한 원호를 그립니다.',
    ],
    vibePrompt:
      'React + SVG로 당김 슬라이더에 연동되어 원형 링이 감기다 놓으면 회전하는 Pull Progress Ring을 구현해줘.',
    reactCode: `import { useState } from 'react';

export function PullProgressRing() {
  const [pull, setPull] = useState(80);
  const [loading, setLoading] = useState(false);
  const r = 14;
  const c = 2 * Math.PI * r;

  return (
    <div className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold">당겨서 링 채우기</span>
        <svg viewBox="0 0 36 36" className={\`h-8 w-8 \${loading ? 'animate-spin' : '-rotate-90'}\`}>
          <circle cx="18" cy="18" r={r} fill="none" stroke="#1E293B" strokeWidth="3.5" />
          <circle
            cx="18"
            cy="18"
            r={r}
            fill="none"
            stroke="#60A5FA"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={c - ((loading ? 75 : pull) / 100) * c}
          />
        </svg>
      </div>
      <input type="range" min={0} max={100} value={pull} onChange={(e) => setPull(Number(e.target.value))} className="w-full accent-[#60A5FA]" />
      <button
        type="button"
        onClick={() => {
          setLoading(true);
          window.setTimeout(() => setLoading(false), 900);
        }}
        className="w-full rounded-xl bg-[#151D2B] py-2 text-xs font-bold text-[#60A5FA]"
      >
        새로고침 실행
      </button>
    </div>
  );
}`,
    htmlCode: `<svg viewBox="0 0 36 36" width="36" height="36" style="transform:rotate(-90deg)">
  <circle cx="18" cy="18" r="14" fill="none" stroke="#1e293b" stroke-width="3.5" />
  <circle cx="18" cy="18" r="14" fill="none" stroke="#60a5fa" stroke-width="3.5" stroke-dasharray="88" stroke-dashoffset="22" />
</svg>`,
  },
  {
    id: '14-arrow-flip',
    themeId: '14-pull-refresh-2',
    number: '03',
    globalIndex: 103,
    titleKo: '화살표 플립 전환',
    titleEn: 'Arrow flip',
    shortDef: '임계점 통과 시 ↓ 화살표가 ↑ 로 180도 뒤집힘',
    descriptionKo:
      '"아래로 당기세요 ↓" 안내 화살표가 갱신 기준 높이(60%)를 넘으면 180도 회전해 "놓아서 새로고침 ↑"으로 뒤집히는 직관적인 물리 힌트 패턴입니다.',
    uxGuide: [
      '화살표 회전과 동시에 안내 텍스트도 즉시 교체해 명확도를 높입니다.',
      '회전 시간은 180ms로 짧게 두어 임계점 통과를 즉각 체감하게 합니다.',
      '새로고침 실행 후 다시 초기 상태로 복귀합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 당김 거리가 60%를 넘으면 화살표가 180도 회전하며 문구가 바뀌는 Arrow Flip 새로고침을 만들어줘.',
    reactCode: `import { useState } from 'react';
import { ArrowDown } from 'lucide-react';

export function ArrowFlipPullRefresh() {
  const [pull, setPull] = useState(40);
  const ready = pull >= 60;

  return (
    <div className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex items-center justify-center gap-2 rounded-xl bg-[#151D2B] py-3 text-xs font-bold">
        <ArrowDown className={\`h-4 w-4 text-[#60A5FA] transition-transform duration-200 \${ready ? 'rotate-180' : ''}\`} />
        <span>{ready ? '놓아서 새로고침' : '더 아래로 당기세요'}</span>
      </div>
      <input type="range" min={0} max={100} value={pull} onChange={(e) => setPull(Number(e.target.value))} className="w-full accent-[#60A5FA]" />
    </div>
  );
}`,
    htmlCode: `<div class="af-bar"><span id="afIco">↓</span> <em id="afTxt">당기세요</em></div>
<input type="range" min="0" max="100" oninput="const ok=this.value>=60;afIco.style.transform=ok?'rotate(180deg)':'none';afTxt.textContent=ok?'놓으세요':'당기세요'">
<style>.af-bar{display:flex;gap:8px;color:#fff;font-size:13px}.af-bar span{display:inline-block;transition:transform .2s;color:#60a5fa}</style>`,
  },
  {
    id: '14-logo-fill',
    themeId: '14-pull-refresh-2',
    number: '04',
    globalIndex: 104,
    titleKo: '브랜드 로고 채움',
    titleEn: 'Logo fill',
    shortDef: '당기는 만큼 브랜드 심볼 내부가 차오르는 커스텀 로더',
    descriptionKo:
      '범용 스피너 대신 서비스의 로고나 심볼 윤곽선 안에 당김 비율(0~100%)만큼 아래에서 위로 색상이 차오르게 해 브랜드 개성을 살린 새로고침입니다.',
    uxGuide: [
      '단순하고 식별하기 쉬운 기하학적 로고 심볼일수록 효과가 선명합니다.',
      '100% 채워지면 은은한 펄스 효과로 로딩 중임을 알립니다.',
      'CSS `clip-path` 또는 높이 % 마스크로 쉽게 구현합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 당김 비율만큼 로고 아이콘 내부가 아래에서 위로 차오르는 Logo Fill Pull-to-refresh를 구현해줘.',
    reactCode: `import { useState } from 'react';

export function BrandLogoFillPull() {
  const [pct, setPct] = useState(65);

  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border-2 border-[#60A5FA]/50 bg-[#151D2B]">
        <div
          style={{ height: \`\${pct}%\` }}
          className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3182F6] to-[#7DD3FC] transition-all duration-150"
        />
        <span className="relative z-10 text-lg font-black">U</span>
      </div>
      <input type="range" min={0} max={100} value={pct} onChange={(e) => setPct(Number(e.target.value))} className="w-full accent-[#60A5FA]" />
      <span className="text-[11px] text-slate-400">로고 채움: {pct}%</span>
    </div>
  );
}`,
    htmlCode: `<div class="lf-logo"><div style="height:65%"></div><span>U</span></div>
<style>
  .lf-logo { position: relative; width: 48px; height: 48px; border-radius: 14px; border: 2px solid #60a5fa; overflow: hidden; display: grid; place-items: center; color: #fff; font-weight: 900; }
  .lf-logo div { position: absolute; left: 0; right: 0; bottom: 0; background: #3182f6; }
  .lf-logo span { position: relative; z-index: 1; }
</style>`,
  },
  {
    id: '14-three-dots',
    themeId: '14-pull-refresh-2',
    number: '05',
    globalIndex: 105,
    titleKo: '쓰리 닷 바운스',
    titleEn: 'Three dots',
    shortDef: '상단 여백에 세 점이 리드미컬하게 튀는 경량 로더',
    descriptionKo:
      '무거운 원형 스피너 대신 작은 점 3개가 파도처럼 위아래로 튀어 오르며 메일·피드 목록이 새로고침되고 있음을 가볍게 알리는 패턴입니다.',
    uxGuide: [
      '목록 최상단 카드가 아래로 살짝 밀려난 틈 사이에 배치합니다.',
      '점 색상은 브랜드 포인트 컬러(#60A5FA)로 통일합니다.',
      '로딩 완료 시 높이를 0으로 부드럽게 닫아 리스트가 제자리로 올라오게 합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 당김 버튼 클릭 시 인박스 상단에 3개의 점이 바운스되며 새 메일을 불러오는 Three Dots 새로고침을 만들어줘.',
    reactCode: `import { useState } from 'react';

export function ThreeDotsPullRefresh() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex justify-between text-xs">
        <span className="font-bold">Inbox</span>
        <button type="button" onClick={() => setLoading((v) => !v)} className="text-[#60A5FA] font-bold">
          {loading ? '로딩 중지' : '새로고침'}
        </button>
      </div>
      {loading && (
        <div className="flex justify-center gap-1.5 py-2">
          {[0, 150, 300].map((d) => (
            <span
              key={d}
              style={{ animation: 'motion-dots 1s ease-in-out infinite', animationDelay: \`\${d}ms\` }}
              className="h-2 w-2 rounded-full bg-[#60A5FA]"
            />
          ))}
        </div>
      )}
      <div className="rounded-xl bg-[#151D2B] p-3 text-xs">최신 디자인 리뷰 도착</div>
    </div>
  );
}`,
    htmlCode: `<div class="dots3"><span></span><span></span><span></span></div>
<style>
  .dots3 { display: flex; gap: 6px; justify-content: center; }
  .dots3 span { width: 8px; height: 8px; border-radius: 999px; background: #60a5fa; animation: d3 1s infinite; }
  .dots3 span:nth-child(2) { animation-delay: .15s; } .dots3 span:nth-child(3) { animation-delay: .3s; }
  @keyframes d3 { 0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-6px)} }
</style>`,
  },
  {
    id: '14-skeleton',
    themeId: '14-pull-refresh-2',
    number: '06',
    globalIndex: 106,
    titleKo: '스켈레톤 갱신',
    titleEn: 'Skeleton',
    shortDef: '당겨서 새로고침 시 최상단에 새 스켈레톤 행이 대기',
    descriptionKo:
      '새로고침 트리거 시 상단에 스피너만 띄우는 대신, 곧 들어올 새 콘텐츠 자리만큼 스켈레톤 쉬머 행을 미리 삽입해 기대감을 높이는 방식입니다.',
    uxGuide: [
      '스켈레톤이 실제 추가될 카드 1~2줄과 동일한 높이를 갖도록 맞춥니다.',
      '갱신이 끝나면 스켈레톤 자리에서 실데이터로 부드럽게 교체합니다.',
      '불필요한 화면 전체 깜빡임을 막습니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 새로고침 시 피드 최상단에 스켈레톤 행이 잠시 등장했다가 새 콘텐츠로 교체되는 Skeleton Refresh를 만들어줘.',
    reactCode: `import { useState } from 'react';

export function SkeletonPullRefresh() {
  const [refreshing, setRefreshing] = useState(false);
  const [items, setItems] = useState(['오전 디자인 싱크', '컴포넌트 QA 목록']);

  const refresh = () => {
    if (refreshing) return;
    setRefreshing(true);
    window.setTimeout(() => {
      setItems((p) => [\`새 업데이트 #\${p.length + 1}\`, ...p.slice(0, 2)]);
      setRefreshing(false);
    }, 900);
  };

  return (
    <div className="w-full max-w-xs space-y-2 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex justify-between text-xs">
        <span className="font-bold">Feed</span>
        <button type="button" onClick={refresh} className="text-[#60A5FA] font-bold">↻ 새로고침</button>
      </div>
      {refreshing && (
        <div className="h-9 rounded-xl bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 animate-motion-shimmer" />
      )}
      {items.map((it) => (
        <div key={it} className="rounded-xl bg-[#151D2B] px-3 py-2.5 text-xs">{it}</div>
      ))}
    </div>
  );
}`,
    htmlCode: `<button onclick="skRef()">새로고침</button><div id="skSlot"></div>
<script>
  function skRef() {
    skSlot.innerHTML = '<div style="height:34px;background:#1e293b;border-radius:8px;margin-top:8px"></div>';
    setTimeout(() => skSlot.innerHTML = '<div style="padding:8px;background:#151d2b;color:#fff;border-radius:8px;margin-top:8px">새 항목 로드됨</div>', 700);
  }
</script>`,
  },
  {
    id: '14-stretchy',
    themeId: '14-pull-refresh-2',
    number: '07',
    globalIndex: 107,
    titleKo: '스트레치 배경 헤더',
    titleEn: 'Stretchy',
    shortDef: '리스트를 당기면 상단 커버 이미지가 고무처럼 늘어남',
    descriptionKo:
      '프로필·커뮤니티 헤더 상단에 배너 이미지가 있을 때 아래로 당기면 배너가 찢어지지 않고 고무줄처럼 탄력 있게 확대(`scale`)되며 새로고침되는 모션입니다.',
    uxGuide: [
      '이미지 `object-cover`와 `transform: scale()`을 결합해 비율 왜곡을 방지합니다.',
      '당김을 놓으면 탄성 이징으로 원래 높이로 복귀시킵니다.',
      '오버레이된 프로필 아바타 위치도 함께 자연스럽게 따라 내려오게 합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 당김 슬라이더에 따라 상단 배너 커버 이미지가 탄력 있게 늘어나는 Stretchy Header를 구현해줘.',
    reactCode: `import { useState } from 'react';

export function StretchyHeaderPull() {
  const [pull, setPull] = useState(35);
  const extraHeight = 80 + pull * 0.6;

  return (
    <div className="w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1017] text-white">
      <div
        style={{ height: \`\${extraHeight}px\` }}
        className="relative flex items-end bg-gradient-to-br from-[#38BDF8] via-[#3182F6] to-indigo-900 p-3 transition-all duration-150"
      >
        <div className="h-9 w-9 rounded-full border-2 border-[#0B1017] bg-white" />
      </div>
      <div className="space-y-2.5 p-4">
        <p className="text-xs font-extrabold">Design Club</p>
        <input type="range" min={0} max={100} value={pull} onChange={(e) => setPull(Number(e.target.value))} className="w-full accent-[#60A5FA]" />
      </div>
    </div>
  );
}`,
    htmlCode: `<div id="stHead" style="height:90px;background:linear-gradient(135deg,#38bdf8,#3182f6);border-radius:12px;transition:height .15s"></div>
<input type="range" min="0" max="80" oninput="stHead.style.height=(90+Number(this.value))+'px'">`,
  },
  {
    id: '14-toast',
    themeId: '14-pull-refresh-2',
    number: '08',
    globalIndex: 108,
    titleKo: '갱신 완료 토스트',
    titleEn: 'Toast',
    shortDef: '새로고침이 끝나면 "3개 새 항목" 피드백 배지 표시',
    descriptionKo:
      '데이터 갱신이 끝난 뒤 화면 상단이나 하단에 "새 게시물 3건을 불러왔습니다" 혹은 "이미 최신 상태입니다" 토스트를 잠깐 띄워 결과를 명확히 전달합니다.',
    uxGuide: [
      '변경 사항이 없을 때도 "최신 상태입니다"로 알려 사용자 불안을 해소합니다.',
      '상단 알약 배지로 띄우면 스크롤 시선을 자연스럽게 이어받을 수 있습니다.',
      '2초 뒤 자동으로 사라지게 처리합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 새로고침 완료 후 "새 게시물 N건 업데이트됨" 상단 캡슐 토스트가 잠깐 뜨는 Pull Refresh Toast를 만들어줘.',
    reactCode: `import { useState } from 'react';
import { CheckCircle2, RefreshCw } from 'lucide-react';

export function RefreshCompleteToast() {
  const [toast, setToast] = useState(true);
  const [loading, setLoading] = useState(false);

  const run = () => {
    setLoading(true);
    setToast(false);
    window.setTimeout(() => {
      setLoading(false);
      setToast(true);
    }, 650);
  };

  return (
    <div className="relative flex h-48 w-full max-w-xs flex-col justify-between rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex justify-between text-xs">
        <span className="font-bold">Inbox</span>
        <button type="button" onClick={run} className="inline-flex items-center gap-1 text-[#60A5FA] font-bold">
          <RefreshCw className={\`h-3 w-3 \${loading ? 'animate-spin' : ''}\`} /> 새로고침
        </button>
      </div>
      {toast && (
        <div className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-extrabold text-[#191F28] shadow-xl">
          <CheckCircle2 className="h-3.5 w-3.5 text-[#3182F6]" />
          최신 상태로 업데이트됨
        </div>
      )}
      <div className="rounded-xl bg-[#151D2B] p-3 text-xs text-slate-300">리스트 콘텐츠 영역</div>
    </div>
  );
}`,
    htmlCode: `<div class="rt-pill">✓ 최신 상태로 업데이트됨</div>
<style>.rt-pill{display:inline-block;background:#fff;color:#191f28;padding:6px 14px;border-radius:999px;font-size:12px;font-weight:800}</style>`,
  },

  // ===========================================================================
  // 15. 스크롤 애니메이션 심화 8종 (15-scroll-anim-2, #109~#116)
  // ===========================================================================
  {
    id: '15-zoom-out',
    themeId: '15-scroll-anim-2',
    number: '01',
    globalIndex: 109,
    titleKo: '히어로 줌 아웃',
    titleEn: 'Zoom out',
    shortDef: '크게 시작했던 배너가 스크롤 시 카드로 수렴 축소',
    descriptionKo:
      '화면 최상단에 꽉 차게 보이던 히어로 배너가 아래로 스크롤할수록 `scale(1 → 0.88)`로 자연스럽게 줄어들며 하단 콘텐츠 목록으로 시선을 넘겨주는 모션입니다.',
    uxGuide: [
      '최소 축소 배율은 0.85 이상을 유지해 배너 텍스트가 읽히지 않는 상황을 피합니다.',
      '모서리 라운딩이 함께 늘어나면 카드화되는 느낌이 극대화됩니다.',
      '스크롤 리스너에서 `transform`만 갱신합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 스크롤에 따라 히어로 배너가 1.0배에서 0.88배로 부드럽게 축소되는 Zoom-out 스크롤 효과를 만들어줘.',
    reactCode: `import { useState } from 'react';

export function HeroZoomOutScroll() {
  const [ratio, setRatio] = useState(0);
  const scale = 1 - ratio * 0.14;

  return (
    <div
      onScroll={(e) => {
        const el = e.currentTarget;
        setRatio(Math.min(1, el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight)));
      }}
      className="h-56 w-full max-w-xs overflow-y-auto rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white"
    >
      <div className="h-[380px]">
        <div
          style={{ transform: \`scale(\${scale})\` }}
          className="sticky top-2 flex h-32 flex-col justify-end rounded-2xl bg-gradient-to-br from-[#7DD3FC] to-[#3182F6] p-4 text-[#0B1017]"
        >
          <p className="text-base font-black">Explore</p>
          <p className="text-[11px] font-bold">Scale {Math.round(scale * 100)}%</p>
        </div>
        <div className="mt-6 space-y-2">
          {[1, 2, 3].map((n) => (
            <div key={n} className="rounded-xl bg-[#151D2B] p-3 text-xs">목록 #{n}</div>
          ))}
        </div>
      </div>
    </div>
  );
}`,
    htmlCode: `<div id="zoBox" style="height:180px;overflow:auto;background:#0b1017;padding:12px;border-radius:14px">
  <div style="height:320px"><div id="zoHero" style="position:sticky;top:6px;height:100px;background:#60a5fa;border-radius:14px;padding:12px;font-weight:900">Explore</div></div>
</div>
<script>zoBox.onscroll=()=>{const r=zoBox.scrollTop/(zoBox.scrollHeight-zoBox.clientHeight);zoHero.style.transform=\`scale(\${1-r*0.14})\`;};</script>`,
  },
  {
    id: '15-blur-in',
    themeId: '15-scroll-anim-2',
    number: '02',
    globalIndex: 110,
    titleKo: '포커스 블러 인',
    titleEn: 'Blur in',
    shortDef: '뷰포트 중앙에 들어온 카드만 또렷하게 초점이 맞음',
    descriptionKo:
      '세로 목록을 스크롤할 때 위아래 가장자리 카드는 살짝 흐리게(`blur(2px)`, 투명도 0.45) 두고 현재 중앙에 위치한 카드만 선명하게 초점을 맞추는 포커스 모션입니다.',
    uxGuide: [
      '텍스트가 포함된 카드에는 과한 블러(> 3px)를 쓰지 않아 훑어보기를 방해하지 않습니다.',
      '활성 카드에 얇은 하이라이트 보더를 더해 포커스를 돕습니다.',
      '클릭으로도 해당 카드로 즉시 포커스할 수 있게 합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 리스트 카드 중 선택/중앙 카드만 선명하고 나머지는 blur-xs로 흐려지는 Focus Blur-in 리스트를 만들어줘.',
    reactCode: `import { useState } from 'react';

export function FocusBlurInList() {
  const [focusIdx, setFocusIdx] = useState(1);
  const items = ['디자인 토큰 가이드', '인터랙션 타이밍 곡선', '마이크로 카피 원칙'];

  return (
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      {items.map((title, i) => {
        const focused = focusIdx === i;
        return (
          <button
            key={title}
            type="button"
            onClick={() => setFocusIdx(i)}
            className={\`w-full rounded-2xl border p-3.5 text-left transition-all duration-300 \${
              focused
                ? 'border-[#60A5FA] bg-[#151D2B] blur-0 opacity-100 scale-100'
                : 'border-slate-800 bg-[#151D2B]/50 blur-[1.5px] opacity-50 scale-95'
            }\`}
          >
            <p className="text-xs font-extrabold">{title}</p>
            <p className="mt-0.5 text-[10px] text-slate-400">클릭하여 포커스 전환</p>
          </button>
        );
      })}
    </div>
  );
}`,
    htmlCode: `<div class="fb-card is-dim">이전 카드</div><div class="fb-card">포커스 카드</div>
<style>
  .fb-card { max-width: 240px; padding: 14px; background: #151d2b; color: #fff; border-radius: 12px; margin-bottom: 8px; }
  .fb-card.is-dim { filter: blur(1.5px); opacity: 0.45; }
</style>`,
  },
  {
    id: '15-snap',
    themeId: '15-scroll-anim-2',
    number: '03',
    globalIndex: 111,
    titleKo: '섹션 스냅 스크롤',
    titleEn: 'Snap',
    shortDef: '한 장씩 딱 맞게 멈추는 세로 풀스크린 스냅',
    descriptionKo:
      '쇼츠나 스토리텔링 랜딩 페이지에서 CSS `scroll-snap-type: y mandatory`를 적용해 대충 스크롤해도 항상 각 섹션 경계에 정확히 멈추게 하는 패턴입니다.',
    uxGuide: [
      '우측에 현재 몇 번째 섹션인지 알리는 세로 도트 내비게이터를 둡니다.',
      '컨테이너 높이를 명확히 지정(`h-60`)하고 각 자식에 `snap-start`를 붙입니다.',
      '섹션 수가 너무 많으면 피로할 수 있으므로 3~5장 이내로 구성합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 scroll-snap-y mandatory와 우측 세로 도트 인디케이터가 연동된 풀스크린 스냅 스크롤을 만들어줘.',
    reactCode: `import { useState } from 'react';

const SLIDES = [
  { num: '1', title: 'Think', bg: 'from-slate-800 to-slate-900' },
  { num: '2', title: 'Build', bg: 'from-blue-900 to-slate-900' },
  { num: '3', title: 'Ship', bg: 'from-sky-700 to-slate-900' },
];

export function VerticalSnapScroll() {
  const [active, setActive] = useState(0);

  return (
    <div className="relative h-56 w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 text-white">
      <div
        onScroll={(e) => {
          const idx = Math.round(e.currentTarget.scrollTop / e.currentTarget.clientHeight);
          setActive(idx);
        }}
        className="h-full snap-y snap-mandatory overflow-y-auto"
      >
        {SLIDES.map((s) => (
          <section key={s.num} className={\`flex h-full snap-start flex-col justify-end bg-gradient-to-br \${s.bg} p-5\`}>
            <span className="text-3xl font-black opacity-50">{s.num}</span>
            <h4 className="text-xl font-black">{s.title}</h4>
          </section>
        ))}
      </div>
      <div className="absolute right-3 top-1/2 flex -translate-y-1/2 flex-col gap-1.5">
        {SLIDES.map((_, i) => (
          <span key={i} className={\`w-1.5 rounded-full transition-all \${active === i ? 'h-4 bg-white' : 'h-1.5 bg-white/40'}\`} />
        ))}
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="sn-box"><section>1 Think</section><section>2 Build</section><section>3 Ship</section></div>
<style>
  .sn-box { height: 180px; max-width: 240px; overflow-y: auto; scroll-snap-type: y mandatory; border-radius: 14px; }
  .sn-box section { height: 180px; scroll-snap-align: start; background: #151d2b; color: #fff; display: grid; place-items: center; font-weight: 900; }
</style>`,
  },
  {
    id: '15-stacking',
    themeId: '15-scroll-anim-2',
    number: '04',
    globalIndex: 112,
    titleKo: '카드 스태킹 겹침',
    titleEn: 'Stacking',
    shortDef: '스크롤할수록 카드가 앞선 카드 위로 차례로 포개짐',
    descriptionKo:
      '여러 기능 카드를 모두 `position: sticky`로 두되 `top` 오프셋을 조금씩(`top-2`, `top-5`, `top-8`) 다르게 주면 스크롤할 때 카드 덱처럼 포개지는 효과입니다.',
    uxGuide: [
      '뒤에 깔린 카드의 위쪽 12~16px가 살짝 보이도록 top 값을 14px 간격으로 설정합니다.',
      '각 카드에 미세한 그림자를 주면 층간 경계가 뚜렷해집니다.',
      '3~4장 이내의 요약 카드에 적합합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 CSS sticky와 차등 top 오프셋만으로 스크롤 시 카드가 겹쳐 쌓이는 Stacking Cards 효과를 구현해줘.',
    reactCode: `export function StackingCardsScroll() {
  const cards = [
    { n: '01', title: 'Fast', color: 'bg-[#151D2B]' },
    { n: '02', title: 'Clean', color: 'bg-[#1A2639]' },
    { n: '03', title: 'Simple', color: 'bg-[#21334E]' },
  ];

  return (
    <div className="h-56 w-full max-w-xs space-y-6 overflow-y-auto rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      {cards.map((c, i) => (
        <div
          key={c.n}
          style={{ top: \`\${8 + i * 14}px\` }}
          className={\`sticky h-36 rounded-2xl border border-slate-600 \${c.color} p-4 shadow-2xl\`}
        >
          <span className="text-xs font-black text-[#60A5FA]">{c.n}</span>
          <p className="mt-2 text-lg font-black">{c.title}</p>
        </div>
      ))}
      <div className="h-24" />
    </div>
  );
}`,
    htmlCode: `<div class="stk-s">
  <div style="top:6px">01 Fast</div><div style="top:20px">02 Clean</div><div style="top:34px">03 Simple</div>
</div>
<style>
  .stk-s { height: 180px; max-width: 240px; overflow-y: auto; background: #0b1017; padding: 10px; display: grid; gap: 18px; }
  .stk-s div { position: sticky; height: 110px; background: #151d2b; border: 1px solid #475569; border-radius: 12px; color: #fff; padding: 12px; font-weight: 800; }
</style>`,
  },
  {
    id: '15-shrink-header',
    themeId: '15-scroll-anim-2',
    number: '05',
    globalIndex: 113,
    titleKo: '헤더 축소 고정',
    titleEn: 'Shrink header',
    shortDef: '큰 제목 헤더가 스크롤 시 슬림한 상단 바로 축소',
    descriptionKo:
      'iOS 큰 제목(Large Title)처럼 처음엔 큰 여백과 타이틀로 시작하다가 아래로 스크롤하면 44px 높이의 콤팩트한 고정 바로 전환되는 패턴입니다.',
    uxGuide: [
      '임계점(예: `scrollTop > 24`)을 기준으로 CSS transition을 주면 부드럽게 축소됩니다.',
      '우측 프로필 아바타나 액션 버튼도 헤더 크기에 비례해 함께 줄입니다.',
      '최상단으로 돌아오면 다시 넉넉한 큰 헤더를 복원합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 스크롤 시 큰 제목 헤더가 콤팩트 고정 바 형태로 축소되는 Shrink Header 패턴을 만들어줘.',
    reactCode: `import { useState } from 'react';

export function ShrinkHeaderScroll() {
  const [compact, setCompact] = useState(false);

  return (
    <div className="flex h-56 w-full max-w-xs flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1017] text-white">
      <header
        className={\`flex items-center justify-between border-b border-slate-800 px-4 transition-all duration-200 \${
          compact ? 'py-2 bg-[#0F141D]' : 'py-4 bg-[#0B1017]'
        }\`}
      >
        <h4 className={\`font-black transition-all \${compact ? 'text-xs' : 'text-lg'}\`}>Messages</h4>
        <span className={\`rounded-full bg-[#60A5FA] transition-all \${compact ? 'h-5 w-5' : 'h-7 w-7'}\`} />
      </header>
      <div
        onScroll={(e) => setCompact(e.currentTarget.scrollTop > 20)}
        className="flex-1 space-y-2 overflow-y-auto p-3"
      >
        {[1, 2, 3, 4, 5].map((n) => (
          <div key={n} className="rounded-xl bg-[#151D2B] p-3 text-xs">대화방 #{n}</div>
        ))}
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="sh-w"><header id="shH">Messages</header><div class="sh-b" onscroll="shH.classList.toggle('sm',this.scrollTop>15)"><p>1</p><p>2</p><p>3</p><p>4</p></div></div>
<style>
  .sh-w{height:180px;max-width:240px;display:flex;flex-direction:column;background:#0b1017;color:#fff;overflow:hidden;border-radius:12px}
  #shH{padding:16px;font-size:18px;font-weight:900;transition:all .2s;border-bottom:1px solid #1e293b}
  #shH.sm{padding:8px 16px;font-size:13px}
  .sh-b{flex:1;overflow:auto;padding:10px} .sh-b p{padding:14px;background:#151d2b;border-radius:8px}
</style>`,
  },
  {
    id: '15-tilt-in',
    themeId: '15-scroll-anim-2',
    number: '06',
    globalIndex: 114,
    titleKo: '3D 틸트 인',
    titleEn: 'Tilt in',
    shortDef: '비스듬히 기울어져 있던 카드가 수평으로 바르게 세워짐',
    descriptionKo:
      '쇼케이스 카드가 뷰포트에 진입하기 전 `rotateX(14deg)`로 비스듬히 누워 있다가 스크롤되어 정면에 오면 수평(`0deg`)으로 세워지는 입체 모션입니다.',
    uxGuide: [
      '기울기 각도는 15도 이하로 제한해 텍스트 왜곡을 막습니다.',
      '부모 컨테이너에 `perspective: 800px`을 지정합니다.',
      '마우스 호버 틸트와 달리 스크롤 진입 시 1회 정자세로 안착하게 합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 비스듬히 기울어져 있던 카드가 활성화/스크롤 진입 시 정자세(rotateX 0deg)로 세워지는 Tilt-in 모션을 만들어줘.',
    reactCode: `import { useState } from 'react';

export function TiltInCardDemo() {
  const [active, setActive] = useState(1);

  return (
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white [perspective:800px]">
      {[0, 1, 2].map((i) => (
        <button
          key={i}
          type="button"
          onClick={() => setActive(i)}
          className={\`w-full rounded-xl p-3.5 text-left text-xs font-bold transition-all duration-300 \${
            active === i
              ? 'bg-gradient-to-r from-[#38BDF8] to-[#3182F6] text-[#0B1017] [transform:rotateX(0deg)] opacity-100'
              : 'bg-[#151D2B] text-slate-400 [transform:rotateX(16deg)] opacity-65'
          }\`}
        >
          카드 #{i + 1} · 클릭해 수평 세우기
        </button>
      ))}
    </div>
  );
}`,
    htmlCode: `<div style="perspective:700px"><div class="ti" onclick="this.classList.toggle('flat')">3D Tilt 카드 (클릭)</div></div>
<style>.ti{max-width:220px;padding:18px;background:#3182f6;color:#fff;border-radius:12px;transform:rotateX(18deg);transition:transform .3s;cursor:pointer}.ti.flat{transform:rotateX(0)}</style>`,
  },
  {
    id: '15-count-up',
    themeId: '15-scroll-anim-2',
    number: '07',
    globalIndex: 115,
    titleKo: '스크롤 카운트 업',
    titleEn: 'Count up',
    shortDef: '핵심 성과 숫자가 0에서 목표 수치까지 빠르게 증가',
    descriptionKo:
      '성과 지표 섹션(12.4K, 98%, 4.9★)이 화면에 보일 때 `requestAnimationFrame`으로 0부터 목표값까지 매끄럽게 숫자가 올라가며 게이지가 차는 패턴입니다.',
    uxGuide: [
      '숫자 자리수가 변할 때 레이아웃이 흔들리지 않도록 `tabular-nums`를 적용합니다.',
      '카운트 업 시간은 800~1000ms 이내가 지루하지 않습니다.',
      '다시 재생 버튼을 두어 언제든 재확인이 가능하게 합니다.',
    ],
    vibePrompt:
      'React + requestAnimationFrame으로 0에서 목표 숫자(12,400 / 98%)까지 부드럽게 올라가는 Count-up KPI 카드를 만들어줘.',
    reactCode: `import { useEffect, useState } from 'react';

export function CountUpMetrics() {
  const [progress, setProgress] = useState(0);

  const play = () => {
    setProgress(0);
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / 900);
      setProgress(1 - Math.pow(1 - t, 3));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  useEffect(() => {
    play();
  }, []);

  return (
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex justify-between text-xs">
        <span className="font-bold">성과 요약</span>
        <button type="button" onClick={play} className="text-[#60A5FA] font-bold">다시 카운트</button>
      </div>
      {[
        { label: '활성 사용자', val: \`\${(12.4 * progress).toFixed(1)}K\`, pct: 85 * progress },
        { label: '만족도', val: \`\${Math.round(98 * progress)}%\`, pct: 98 * progress },
      ].map((m) => (
        <div key={m.label} className="rounded-xl bg-[#151D2B] p-3">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">{m.label}</span>
            <strong className="text-[#60A5FA] tabular-nums">{m.val}</strong>
          </div>
          <div className="mt-1.5 h-1 rounded-full bg-slate-800">
            <div style={{ width: \`\${m.pct}%\` }} className="h-full rounded-full bg-[#60A5FA]" />
          </div>
        </div>
      ))}
    </div>
  );
}`,
    htmlCode: `<strong id="cuNum">0</strong> <button onclick="runCu()">카운트</button>
<script>
  function runCu() {
    let v = 0; const id = setInterval(() => { v += 4; cuNum.textContent = v + '%'; if (v >= 98) clearInterval(id); }, 25);
  }
  runCu();
</script>`,
  },
  {
    id: '15-mask-reveal',
    themeId: '15-scroll-anim-2',
    number: '08',
    globalIndex: 116,
    titleKo: '클립 마스크 리빌',
    titleEn: 'Mask reveal',
    shortDef: '커튼이 걷히듯 clip-path 마스크로 이미지가 드러남',
    descriptionKo:
      '포트폴리오 카드나 비주얼 배너가 단순히 페이드인되지 않고 `clip-path: inset(...)` 마스크 경계가 아래→위로 걷히며 극적으로 드러나는 리빌 효과입니다.',
    uxGuide: [
      '`clip-path: inset(0 0 100% 0)`에서 `inset(0 0 0% 0)`으로 전환해 GPU 가속을 활용합니다.',
      '500ms `cubic-bezier(0.22, 1, 0.36, 1)`로 우아하게 걷히게 합니다.',
      '다시 보기 버튼으로 리빌 시점을 제어할 수 있습니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 CSS clip-path inset 마스크가 걷히며 비주얼 카드가 드러나는 Mask Reveal 애니메이션을 만들어줘.',
    reactCode: `import { useState } from 'react';

export function ClipMaskReveal() {
  const [revealed, setRevealed] = useState(true);

  return (
    <div className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex justify-between text-xs">
        <span className="font-bold">Work Showcase</span>
        <button
          type="button"
          onClick={() => {
            setRevealed(false);
            window.setTimeout(() => setRevealed(true), 80);
          }}
          className="text-[#60A5FA] font-bold"
        >
          다시 리빌
        </button>
      </div>
      <div
        style={{ clipPath: revealed ? 'inset(0 0 0% 0)' : 'inset(0 0 100% 0)' }}
        className="flex h-32 items-end rounded-2xl bg-gradient-to-br from-[#7DD3FC] to-[#3182F6] p-4 text-[#0B1017] transition-[clip-path] duration-500 ease-out"
      >
        <div>
          <p className="text-[10px] font-black uppercase">Featured</p>
          <p className="text-base font-black">Brand Identity</p>
        </div>
      </div>
    </div>
  );
}`,
    htmlCode: `<div id="mrBox" class="mr-box is-on">Brand Identity</div>
<button onclick="mrBox.classList.remove('is-on');setTimeout(()=>mrBox.classList.add('is-on'),80)">리빌</button>
<style>
  .mr-box { max-width: 240px; height: 110px; background: linear-gradient(135deg,#7dd3fc,#3182f6); border-radius: 14px; padding: 14px; font-weight: 900; clip-path: inset(0 0 100% 0); transition: clip-path 0.5s ease-out; }
  .mr-box.is-on { clip-path: inset(0 0 0% 0); }
</style>`,
  },
];
