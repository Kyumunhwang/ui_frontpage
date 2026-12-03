import type { MotionPattern } from '../types';

export const THEME_10_TO_12_PATTERNS: MotionPattern[] = [
  // ===========================================================================
  // 10. 온보딩 UX 디자인 8종 (10-onboarding-ux, #69~#76)
  // ===========================================================================
  {
    id: '10-carousel',
    themeId: '10-onboarding-ux',
    number: '01',
    globalIndex: 69,
    titleKo: '온보딩 캐러셀',
    titleEn: 'Carousel',
    shortDef: '핵심 가치를 3장 슬라이드와 도트 인디케이터로 소개',
    descriptionKo:
      '앱 첫 실행 시 서비스의 핵심 가치 3가지를 아이콘·짧은 헤드라인·페이지네이션 도트와 함께 좌우 슬라이드로 전달하는 클래식 온보딩 패턴입니다.',
    uxGuide: [
      '슬라이드는 3~4장 이내로 제한하고, 우측 상단 "건너뛰기"를 항상 노출합니다.',
      '마지막 슬라이드에서는 CTA 라벨을 "다음"에서 "시작하기"로 전환합니다.',
      '카피는 기능 나열보다 사용자가 얻을 혜택 1문장으로 작성합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 3단계 슬라이드 전환, 페이저 도트, 건너뛰기/시작하기 버튼을 갖춘 온보딩 캐러셀(Onboarding Carousel)을 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Check, Sparkles, Zap } from 'lucide-react';

const SLIDES = [
  { title: '빠른 일정 정리', desc: '흩어진 메모를 3초 만에 정리합니다.', icon: Zap },
  { title: '스마트 요약', desc: 'AI가 오늘 할 일을 자동으로 추천합니다.', icon: Sparkles },
  { title: 'Ship It', desc: '실시간 진행 현황을 한눈에 확인하세요.', icon: Check },
];

export function OnboardingCarousel() {
  const [step, setStep] = useState(2);
  const CurrentIcon = SLIDES[step].icon;

  return (
    <div className="flex w-full max-w-xs flex-col items-center rounded-3xl border border-slate-700 bg-[#0B1017] p-5 text-center text-white">
      <button type="button" onClick={() => setStep(2)} className="ml-auto text-[11px] text-slate-400 hover:text-white">
        건너뛰기
      </button>
      <div className="my-5 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#60A5FA]/40 to-[#3182F6]/20 text-[#7DD3FC]">
        <CurrentIcon className="h-10 w-10" />
      </div>
      <h4 className="text-base font-black">{SLIDES[step].title}</h4>
      <p className="mt-1 text-xs text-slate-400">{SLIDES[step].desc}</p>
      <div className="my-5 flex gap-1.5">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setStep(i)}
            className={\`h-1.5 rounded-full transition-all \${step === i ? 'w-5 bg-[#60A5FA]' : 'w-1.5 bg-slate-700'}\`}
          />
        ))}
      </div>
      <button
        type="button"
        onClick={() => setStep((s) => (s >= 2 ? 0 : s + 1))}
        className="w-full rounded-full bg-[#7DD3FC] py-2.5 text-xs font-black text-[#0B1017]"
      >
        {step === 2 ? 'Get started' : '다음'}
      </button>
    </div>
  );
}`,
    htmlCode: `<div class="ob-card">
  <h4 id="obTitle">Ship It</h4>
  <p id="obDesc">진행 현황을 실시간으로 확인하세요.</p>
  <button onclick="nextSlide()">Get started</button>
</div>
<style>
  .ob-card { max-width: 260px; background: #0b1017; color: #fff; padding: 20px; border-radius: 20px; text-align: center; }
  .ob-card button { width: 100%; border: 0; border-radius: 999px; background: #7dd3fc; color: #0b1017; padding: 10px; font-weight: 800; cursor: pointer; }
</style>
<script>
  let idx = 0;
  const titles = ['빠른 정리', '스마트 요약', 'Ship It'];
  function nextSlide() { idx = (idx + 1) % 3; document.getElementById('obTitle').textContent = titles[idx]; }
</script>`,
  },
  {
    id: '10-coach-mark',
    themeId: '10-onboarding-ux',
    number: '02',
    globalIndex: 70,
    titleKo: '코치 마크',
    titleEn: 'Coach mark',
    shortDef: '어두운 딤 위로 핵심 버튼만 스포트라이트 강조',
    descriptionKo:
      '복잡한 첫 화면에서 나머지 영역을 반투명 어둡게 덮고, 사용자가 가장 먼저 눌러야 할 핵심 버튼 하나만 밝게 비추며 말풍선으로 안내하는 패턴입니다.',
    uxGuide: [
      '한 번에 1개의 기능만 짚어주어 인지 과부하를 막습니다.',
      '스포트라이트 대상 버튼을 직접 클릭해도 온보딩이 완료되도록 연결합니다.',
      '"다시 보지 않기" 또는 닫기 경로를 반드시 제공합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 화면 전체를 딤 처리하고 하단 중앙 + 버튼만 펄싱 링으로 스포트라이트하는 코치마크(Coach mark) UI를 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Plus } from 'lucide-react';

export function CoachMarkSpotlight() {
  const [active, setActive] = useState(true);

  return (
    <div className="relative flex h-64 w-full max-w-xs flex-col justify-between overflow-hidden rounded-3xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="space-y-2">
        <div className="h-12 rounded-xl bg-[#151D2B]" />
        <div className="h-12 rounded-xl bg-[#151D2B]" />
      </div>
      {active && <div onClick={() => setActive(false)} className="absolute inset-0 bg-black/65" />}
      <div className="relative z-10 flex flex-col items-center">
        {active && (
          <div className="mb-3 rounded-xl bg-white px-3.5 py-2 text-center text-[11px] font-bold text-[#191F28] shadow-xl">
            여기를 눌러 첫 프로젝트를 만들어보세요!
          </div>
        )}
        <button
          type="button"
          onClick={() => setActive((v) => !v)}
          className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#7DD3FC] text-[#0B1017] shadow-[0_0_24px_rgba(125,211,252,0.7)]"
        >
          {active && <span className="animate-motion-pulse-ring absolute inset-0 rounded-full bg-[#7DD3FC]" />}
          <Plus className="relative h-5 w-5" />
        </button>
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="cm-box">
  <div id="cmDim" class="cm-dim" onclick="this.style.display='none'"></div>
  <div class="cm-tip">여기를 눌러 시작하세요!</div>
  <button class="cm-fab" onclick="document.getElementById('cmDim').style.display='none'">+</button>
</div>
<style>
  .cm-box { position: relative; height: 220px; max-width: 260px; background: #0b1017; border-radius: 18px; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; padding: 16px; overflow: hidden; }
  .cm-dim { position: absolute; inset: 0; background: rgba(0,0,0,0.65); }
  .cm-tip { position: relative; z-index: 2; background: #fff; color: #191f28; padding: 8px 12px; border-radius: 10px; font-size: 11px; font-weight: 700; margin-bottom: 10px; }
  .cm-fab { position: relative; z-index: 2; width: 42px; height: 42px; border-radius: 999px; border: 0; background: #7dd3fc; font-size: 20px; font-weight: 900; }
</style>`,
  },
  {
    id: '10-checklist',
    themeId: '10-onboarding-ux',
    number: '03',
    globalIndex: 71,
    titleKo: '시작 체크리스트',
    titleEn: 'Checklist',
    shortDef: '초기 설정 완료율 게이지와 4개 할 일 목록',
    descriptionKo:
      '가입 직후 사용자가 핵심 기능을 체험하도록 3~5개의 간단한 미션을 제시하고, 완료할 때마다 진행률 바(예: 75%)가 차오르며 성취감을 주는 패턴입니다.',
    uxGuide: [
      '첫 1개 항목(예: "계정 생성")은 이미 완료된 상태로 두어 자이가르닉 효과로 시작 부담을 줄입니다.',
      '각 행을 클릭하면 해당 설정 화면으로 바로 이동하거나 즉시 완료 토글이 되어야 합니다.',
      '100% 완료 시 축하 배지와 함께 카드 접기 옵션을 제공합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 항목 체크에 따라 진행률 바와 완료 개수가 실시간 계산되는 온보딩 체크리스트 카드를 만들어줘.',
    reactCode: `import { useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';

const INIT = [
  { id: 1, label: '계정 생성하기', done: true },
  { id: 2, label: '프로필 사진 등록', done: true },
  { id: 3, label: '팀원 초대하기', done: true },
  { id: 4, label: '캘린더 연동하기', done: false },
];

export function OnboardingChecklist() {
  const [tasks, setTasks] = useState(INIT);
  const doneCount = tasks.filter((t) => t.done).length;
  const pct = Math.round((doneCount / tasks.length) * 100);

  return (
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="rounded-xl bg-[#151D2B] p-3">
        <div className="flex justify-between text-xs font-bold">
          <span>{doneCount} of {tasks.length} done</span>
          <span className="text-[#60A5FA]">{pct}%</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-800">
          <div style={{ width: \`\${pct}%\` }} className="h-full bg-[#60A5FA] transition-all duration-300" />
        </div>
      </div>
      {tasks.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => setTasks((p) => p.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))}
          className="flex w-full items-center gap-2.5 rounded-xl bg-[#151D2B] px-3 py-2.5 text-left text-xs"
        >
          {t.done ? <CheckCircle2 className="h-4 w-4 text-[#60A5FA]" /> : <Circle className="h-4 w-4 text-slate-500" />}
          <span className={t.done ? 'text-slate-300 line-through' : 'font-semibold'}>{t.label}</span>
        </button>
      ))}
    </div>
  );
}`,
    htmlCode: `<div class="cl-card">
  <div class="cl-top"><span>진행률</span><strong id="clPct">50%</strong></div>
  <label><input type="checkbox" checked onchange="calc()"> 계정 생성</label>
  <label><input type="checkbox" onchange="calc()"> 캘린더 연동</label>
</div>
<style>
  .cl-card { max-width: 240px; background: #0b1017; color: #fff; padding: 14px; border-radius: 14px; display: grid; gap: 8px; font-size: 12px; }
  .cl-top { display: flex; justify-content: space-between; color: #60a5fa; }
</style>
<script>
  function calc() {
    const boxes = [...document.querySelectorAll('.cl-card input')];
    const done = boxes.filter((b) => b.checked).length;
    document.getElementById('clPct').textContent = Math.round((done / boxes.length) * 100) + '%';
  }
</script>`,
  },
  {
    id: '10-product-tour',
    themeId: '10-onboarding-ux',
    number: '04',
    globalIndex: 72,
    titleKo: '프로덕트 투어',
    titleEn: 'Product tour',
    shortDef: '대시보드 요소를 순서대로 짚어주는 단계별 말풍선',
    descriptionKo:
      '차트·필터·내보내기 버튼 등 실제 화면의 UI 요소에 포커스 테두리와 꼬리 말풍선(Tooltip Tour)을 이동시키며 기능을 설명하는 패턴입니다.',
    uxGuide: [
      '현재 몇 번째 단계인지("1 of 3")와 "다음" 버튼을 말풍선 안에 함께 배치합니다.',
      '투어 중에도 언제든 중단("Skip")할 수 있어야 합니다.',
      '하이라이트 대상 영역 주변에 반투명 포커스 링을 둘러 시선을 모읍니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 대시보드의 필터·차트·내보내기 영역을 1/3 → 2/3 → 3/3 순으로 포커스 링 이동하며 안내하는 Product Tour를 만들어줘.',
    reactCode: `import { useState } from 'react';

const TOUR = [
  { target: 'filter', title: '기간 필터', desc: '주간·월간 단위로 지표를 전환할 수 있습니다.' },
  { target: 'chart', title: '주간 성과 차트', desc: '막대를 눌러 일별 세부 수치를 확인하세요.' },
  { target: 'export', title: '리포트 내보내기', desc: 'CSV 또는 PDF로 즉시 다운로드합니다.' },
];

export function ProductTourDemo() {
  const [step, setStep] = useState(1);
  const curr = TOUR[step];

  return (
    <div className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex items-center justify-between">
        <span className={\`rounded-lg px-2 py-1 text-[11px] \${curr.target === 'filter' ? 'ring-2 ring-[#7DD3FC] bg-[#151D2B]' : 'bg-[#151D2B] text-slate-400'}\`}>
          This week ▾
        </span>
        <span className={\`rounded-lg px-2 py-1 text-[11px] \${curr.target === 'export' ? 'ring-2 ring-[#7DD3FC] bg-[#151D2B]' : 'bg-[#151D2B] text-slate-400'}\`}>
          Export
        </span>
      </div>
      <div className={\`flex h-20 items-end gap-2 rounded-xl bg-[#151D2B] p-3 \${curr.target === 'chart' ? 'ring-2 ring-[#7DD3FC]' : ''}\`}>
        {[35, 65, 50, 85, 70, 95].map((h, i) => (
          <div key={i} style={{ height: \`\${h}%\` }} className="flex-1 rounded-t bg-[#60A5FA]" />
        ))}
      </div>
      <div className="rounded-xl bg-white p-3 text-[#191F28] shadow-xl">
        <p className="text-xs font-extrabold">{curr.title}</p>
        <p className="mt-0.5 text-[11px] text-[#4E5968]">{curr.desc}</p>
        <div className="mt-2.5 flex items-center justify-between">
          <span className="text-[10px] font-bold text-[#8B95A1]">{step + 1} of 3</span>
          <button
            type="button"
            onClick={() => setStep((s) => (s + 1) % 3)}
            className="rounded-lg bg-[#191F28] px-3 py-1 text-[11px] font-bold text-white"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="pt-box">
  <div class="pt-pop"><strong id="ptT">주간 성과 차트</strong><p id="ptD">클릭해 다음 단계로 이동</p><button onclick="nextT()">Next (1/3)</button></div>
</div>
<style>
  .pt-box { max-width: 260px; background: #0b1017; padding: 14px; border-radius: 14px; }
  .pt-pop { background: #fff; color: #191f28; padding: 12px; border-radius: 12px; font-size: 12px; }
  .pt-pop button { margin-top: 8px; border: 0; border-radius: 8px; background: #191f28; color: #fff; padding: 6px 10px; cursor: pointer; }
</style>
<script>
  let s = 0; const list = ['기간 필터', '주간 성과 차트', '내보내기'];
  function nextT() { s = (s + 1) % 3; document.getElementById('ptT').textContent = list[s]; }
</script>`,
  },
  {
    id: '10-permission',
    themeId: '10-onboarding-ux',
    number: '05',
    globalIndex: 73,
    titleKo: '권한 사전 안내',
    titleEn: 'Permission',
    shortDef: 'OS 권한 팝업 전 알림 수신 혜택을 먼저 설명',
    descriptionKo:
      'iOS/안드로이드 시스템 알림·위치 권한 팝업을 무작정 띄우기 전, 커스텀 프리-프롬프트 화면으로 "왜 필요한지"를 설명해 허용률을 높이는 패턴입니다.',
    uxGuide: [
      '부정 버튼("나중에 하기")을 제공해야 사용자가 시스템 레벨에서 영구 거부하는 것을 막습니다.',
      '중앙 아이콘 주변에 은은한 글로우 원형을 두어 긍정적 인상을 줍니다.',
      '스팸 알림을 보내지 않겠다는 한 줄 약속 문구를 포함합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 OS 권한 요청 전 사용자에게 혜택을 설명하고 "알림 켜기 / 나중에" 선택을 받는 Permission Priming 화면을 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Bell, CheckCircle2 } from 'lucide-react';

export function PermissionPrimingCard() {
  const [status, setStatus] = useState<'ask' | 'granted' | 'later'>('ask');

  return (
    <div className="flex w-full max-w-xs flex-col items-center rounded-3xl border border-slate-700 bg-[#0B1017] p-5 text-center text-white">
      <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#3182F6]/20 text-[#60A5FA] ring-4 ring-[#3182F6]/10">
        {status === 'granted' ? <CheckCircle2 className="h-7 w-7 text-emerald-400" /> : <Bell className="h-7 w-7" />}
      </div>
      <h4 className="text-sm font-black">중요한 업데이트만 놓치지 마세요</h4>
      <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
        마감 임박과 팀원의 멘션 알림만 꼭 필요한 순간에 보내드립니다.
      </p>
      <button
        type="button"
        onClick={() => setStatus('granted')}
        className="mt-4 w-full rounded-full bg-[#3182F6] py-2 text-xs font-extrabold text-white"
      >
        {status === 'granted' ? '알림 허용 완료' : '알림 켜기'}
      </button>
      <button
        type="button"
        onClick={() => setStatus('later')}
        className="mt-2 text-[11px] font-semibold text-slate-400 hover:text-white"
      >
        {status === 'later' ? '나중에 설정에서 켤 수 있어요' : '나중에 하기'}
      </button>
    </div>
  );
}`,
    htmlCode: `<div class="pm-card">
  <div class="pm-ico">🔔</div>
  <h4>중요한 알림만 받아보세요</h4>
  <button class="pm-yes" onclick="this.textContent='허용 완료 ✓'">알림 켜기</button>
  <button class="pm-no">나중에 하기</button>
</div>
<style>
  .pm-card { max-width: 240px; background: #0b1017; color: #fff; padding: 20px; border-radius: 18px; text-align: center; }
  .pm-ico { font-size: 26px; margin-bottom: 8px; }
  .pm-yes { width: 100%; border: 0; border-radius: 999px; background: #3182f6; color: #fff; padding: 9px; font-weight: 700; margin-top: 10px; cursor: pointer; }
  .pm-no { border: 0; background: transparent; color: #94a3b8; margin-top: 8px; font-size: 11px; cursor: pointer; }
</style>`,
  },
  {
    id: '10-interests',
    themeId: '10-onboarding-ux',
    number: '06',
    globalIndex: 74,
    titleKo: '관심사 칩 선택',
    titleEn: 'Interests',
    shortDef: '최소 3개 선택 시 계속하기 버튼이 활성화되는 칩 그리드',
    descriptionKo:
      '개인화 피드 구성을 위해 UI 디자인, 모션, iOS, AI 등 관심 주제를 칩 형태로 다중 선택하게 하고 최소 기준(3개) 충족 시 CTA를 활성화하는 온보딩입니다.',
    uxGuide: [
      '선택된 개수를 "3개 이상 선택하세요 (2/3)"처럼 실시간으로 안내합니다.',
      '선택된 칩은 채워진 블루 배경과 살짝 커지는 scale 효과로 즉각 피드백을 줍니다.',
      '언제든 건너뛰거나 추후 설정에서 바꿀 수 있음을 안심시킵니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 관심사 태그를 다중 선택하고 3개 이상 선택되면 Continue 버튼이 활성화되는 Interests 온보딩을 구현해줘.',
    reactCode: `import { useState } from 'react';

const TOPICS = ['UI Design', 'Motion', 'iOS', 'AI', 'React', 'Typography', 'SaaS', '3D'];

export function InterestsPicker() {
  const [picked, setPicked] = useState<string[]>(['UI Design', 'Motion']);

  const toggle = (t: string) =>
    setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));

  const ready = picked.length >= 3;

  return (
    <div className="w-full max-w-xs rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <h4 className="text-sm font-black">어떤 주제에 관심이 있나요?</h4>
      <p className="mt-0.5 text-[11px] text-slate-400">최소 3개 선택 ({picked.length}/3)</p>
      <div className="my-3 flex flex-wrap gap-1.5">
        {TOPICS.map((t) => {
          const on = picked.includes(t);
          return (
            <button
              key={t}
              type="button"
              onClick={() => toggle(t)}
              className={\`rounded-full border px-3 py-1 text-xs font-bold transition \${
                on ? 'border-[#60A5FA] bg-[#3182F6]/25 text-[#60A5FA]' : 'border-slate-700 bg-[#151D2B] text-slate-300'
              }\`}
            >
              {t}
            </button>
          );
        })}
      </div>
      <button
        type="button"
        disabled={!ready}
        className={\`w-full rounded-full py-2 text-xs font-black transition \${
          ready ? 'bg-[#7DD3FC] text-[#0B1017]' : 'bg-slate-800 text-slate-500'
        }\`}
      >
        {ready ? '계속하기' : '3개 이상 선택하세요'}
      </button>
    </div>
  );
}`,
    htmlCode: `<div class="int-box">
  <button class="int-chip" onclick="this.classList.toggle('on')">UI Design</button>
  <button class="int-chip on" onclick="this.classList.toggle('on')">Motion</button>
  <button class="int-chip" onclick="this.classList.toggle('on')">React</button>
</div>
<style>
  .int-box { display: flex; flex-wrap: wrap; gap: 6px; }
  .int-chip { border: 1px solid #334155; background: #151d2b; color: #cbd5e1; padding: 6px 12px; border-radius: 999px; font-size: 12px; cursor: pointer; }
  .int-chip.on { border-color: #60a5fa; background: rgba(49,130,246,0.25); color: #60a5fa; font-weight: 700; }
</style>`,
  },
  {
    id: '10-empty-state',
    themeId: '10-onboarding-ux',
    number: '07',
    globalIndex: 75,
    titleKo: '첫 생성 빈 상태',
    titleEn: 'Empty state',
    shortDef: '데이터가 없을 때 첫 행동을 유도하는 빈 상태 카드',
    descriptionKo:
      '첫 가입 후 프로젝트가 하나도 없을 때 백지 대신 샘플 프로젝트 카드 미리보기와 점선 `+ 새 프로젝트 추가` 버튼을 배치해 첫 행동을 유도합니다.',
    uxGuide: [
      '빈 상태에는 명확한 주 액션 버튼(CTA) 1개를 가장 잘 보이는 위치에 둡니다.',
      '빈 화면 예시 템플릿을 1개 미리 보여주어 완성된 모습을 상상하게 합니다.',
      '실제 생성 버튼을 누르면 즉시 목록에 새 프로젝트가 추가되도록 반응합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 빈 프로젝트 상태에서 점선 추가 버튼 클릭 시 즉시 프로젝트 카드가 생성되는 Empty State 온보딩 UI를 만들어줘.',
    reactCode: `import { useState } from 'react';
import { FolderPlus } from 'lucide-react';

export function EmptyStateOnboarding() {
  const [projects, setProjects] = useState<string[]>([]);

  return (
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <p className="text-[11px] font-bold text-slate-400">PROJECTS ({projects.length})</p>
      {projects.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-[#151D2B] p-4 text-center">
          <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-[#3182F6]/20 text-[#60A5FA]">
            <FolderPlus className="h-5 w-5" />
          </div>
          <p className="text-xs font-bold">아직 프로젝트가 없습니다</p>
          <p className="mt-0.5 text-[11px] text-slate-400">첫 공간을 만들어 팀과 공유해보세요.</p>
        </div>
      ) : (
        projects.map((p) => (
          <div key={p} className="rounded-xl bg-[#151D2B] p-3 text-xs font-bold">{p}</div>
        ))
      )}
      <button
        type="button"
        onClick={() => setProjects((p) => [...p, \`새 프로젝트 #\${p.length + 1}\`])}
        className="w-full rounded-xl border border-dashed border-[#60A5FA]/60 py-2.5 text-xs font-bold text-[#60A5FA] hover:bg-[#3182F6]/10"
      >
        + 프로젝트 추가
      </button>
    </div>
  );
}`,
    htmlCode: `<div class="es-box">
  <div id="esList">아직 프로젝트가 없습니다.</div>
  <button onclick="document.getElementById('esList').textContent='✓ 첫 프로젝트 생성됨'">+ 프로젝트 추가</button>
</div>
<style>
  .es-box { max-width: 240px; background: #0b1017; color: #fff; padding: 16px; border-radius: 14px; text-align: center; font-size: 12px; }
  .es-box button { width: 100%; margin-top: 10px; border: 1px dashed #60a5fa; background: transparent; color: #60a5fa; padding: 9px; border-radius: 10px; cursor: pointer; }
</style>`,
  },
  {
    id: '10-setup-wizard',
    themeId: '10-onboarding-ux',
    number: '08',
    globalIndex: 76,
    titleKo: '단계별 설정 마법사',
    titleEn: 'Setup wizard',
    shortDef: '상단 진행 세그먼트와 함께 한 화면에 1문항씩 입력',
    descriptionKo:
      '긴 회원가입·프로필 폼을 한 번에 보여주지 않고 상단 세그먼트 바(1/3)와 함께 "이름 입력 → 직무 선택 → 완료" 순으로 한 질문씩 집중시키는 마법사입니다.',
    uxGuide: [
      '상단에 3~4칸 세그먼트 바를 두어 현재 남은 단계를 명확히 보여줍니다.',
      '이전 단계로 돌아가 수정할 수 있는 뒤로 가기 버튼을 제공합니다.',
      '현재 질문에 입력값이 있을 때만 다음 단계로 진행하도록 검증합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 상단 3칸 세그먼트 진행 바가 연동되며 한 번에 1개 질문씩 답하는 Setup Wizard 온보딩을 구현해줘.',
    reactCode: `import { useState } from 'react';

export function SetupWizardDemo() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [role, setRole] = useState('Product Designer');

  return (
    <div className="w-full max-w-xs space-y-4 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="grid grid-cols-3 gap-1.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className={\`h-1 rounded-full \${i <= step ? 'bg-[#60A5FA]' : 'bg-slate-800'}\`} />
        ))}
      </div>
      {step === 0 && (
        <div>
          <p className="text-sm font-black">이름이 무엇인가요?</p>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="이름 입력..."
            className="mt-2.5 w-full rounded-xl border border-slate-700 bg-[#151D2B] px-3 py-2 text-xs outline-none focus:border-[#60A5FA]"
          />
        </div>
      )}
      {step === 1 && (
        <div className="space-y-1.5">
          <p className="text-sm font-black">역할을 선택하세요</p>
          {['Product Designer', 'Frontend Engineer', 'PM'].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={\`w-full rounded-xl border px-3 py-2 text-left text-xs \${role === r ? 'border-[#60A5FA] bg-[#3182F6]/20' : 'border-slate-800 bg-[#151D2B]'}\`}
            >
              {r}
            </button>
          ))}
        </div>
      )}
      {step === 2 && (
        <div className="rounded-xl bg-[#151D2B] p-3 text-xs">
          <p className="font-black text-[#60A5FA]">설정 완료!</p>
          <p className="mt-1 text-slate-300">{name || '게스트'}님 ({role}) 환영합니다.</p>
        </div>
      )}
      <button
        type="button"
        onClick={() => setStep((s) => (s >= 2 ? 0 : s + 1))}
        className="w-full rounded-full bg-[#7DD3FC] py-2 text-xs font-black text-[#0B1017]"
      >
        {step >= 2 ? '처음으로' : '계속하기'}
      </button>
    </div>
  );
}`,
    htmlCode: `<div class="wz-card">
  <div class="wz-bars"><span class="on"></span><span></span><span></span></div>
  <p>이름을 입력하세요</p>
  <input placeholder="홍길동" />
  <button>Continue</button>
</div>
<style>
  .wz-card { max-width: 240px; background: #0b1017; color: #fff; padding: 16px; border-radius: 14px; display: grid; gap: 10px; }
  .wz-bars { display: grid; grid-template-columns: repeat(3,1fr); gap: 4px; }
  .wz-bars span { height: 4px; border-radius: 99px; background: #1e293b; }
  .wz-bars span.on { background: #60a5fa; }
  .wz-card input { padding: 8px; border-radius: 8px; border: 1px solid #334155; background: #151d2b; color: #fff; }
  .wz-card button { border: 0; border-radius: 999px; background: #7dd3fc; color: #0b1017; padding: 8px; font-weight: 800; }
</style>`,
  },

  // ===========================================================================
  // 11. 팝업 애니메이션 8종 (11-popup-anim, #77~#84)
  // ===========================================================================
  {
    id: '11-scale-fade',
    themeId: '11-popup-anim',
    number: '01',
    globalIndex: 77,
    titleKo: '스케일 & 페이드',
    titleEn: 'Scale & fade',
    shortDef: '0.92배에서 1.0배로 부드럽게 떠오르는 표준 모달',
    descriptionKo:
      '모달이 갑작스레 툭 뜨지 않고 `scale(0.92) + opacity(0)` 상태에서 180ms 만에 제 크기로 안착하는 가장 세련된 기본 팝업 전환입니다.',
    uxGuide: [
      '초기 축소 비율은 0.90~0.95 사이를 써야 시선 튐 없이 부드럽습니다.',
      '배경 딤(opacity)과 모달 스케일이 동시에 진행되도록 맞춥니다.',
      '파괴적 액션("변경사항 버리기") 버튼은 붉은색으로 구분합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 scale(0.92)→1과 opacity 0→1 전환을 사용하는 확인 모달 팝업(Scale & Fade)을 구현해줘.',
    reactCode: `import { useState } from 'react';

export function ScaleFadePopup() {
  const [open, setOpen] = useState(true);

  return (
    <div className="relative flex h-56 w-full max-w-xs items-center justify-center overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <button type="button" onClick={() => setOpen(true)} className="rounded-xl bg-[#3182F6] px-3.5 py-2 text-xs font-bold">
        팝업 열기
      </button>
      <div
        className={\`absolute inset-0 flex items-center justify-center bg-black/60 p-4 transition-opacity duration-200 \${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }\`}
      >
        <div
          className={\`w-full rounded-2xl border border-slate-700 bg-[#151D2B] p-4 shadow-2xl transition-all duration-200 \${
            open ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
          }\`}
        >
          <p className="text-xs font-extrabold">변경사항을 버릴까요?</p>
          <p className="mt-1 text-[11px] text-slate-400">저장하지 않은 내용은 복구할 수 없습니다.</p>
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs font-bold">
            <button type="button" onClick={() => setOpen(false)} className="rounded-lg bg-slate-800 py-1.5">계속 편집</button>
            <button type="button" onClick={() => setOpen(false)} className="rounded-lg bg-rose-500 py-1.5">버리기</button>
          </div>
        </div>
      </div>
    </div>
  );
}`,
    htmlCode: `<div id="sfDim" class="sf-dim is-on"><div class="sf-box"><p>변경사항을 버릴까요?</p><button onclick="sfDim.classList.remove('is-on')">닫기</button></div></div>
<style>
  .sf-dim { display: grid; place-items: center; padding: 20px; background: rgba(0,0,0,0.6); opacity: 0; pointer-events: none; transition: opacity 0.2s; border-radius: 14px; }
  .sf-dim.is-on { opacity: 1; pointer-events: auto; }
  .sf-box { background: #151d2b; color: #fff; padding: 16px; border-radius: 14px; transform: scale(0.92); transition: transform 0.2s; }
  .sf-dim.is-on .sf-box { transform: scale(1); }
</style>`,
  },
  {
    id: '11-bottom-sheet',
    themeId: '11-popup-anim',
    number: '02',
    globalIndex: 78,
    titleKo: '바텀 시트 슬라이드',
    titleEn: 'Bottom sheet',
    shortDef: '화면 아래에서 부드럽게 솟아오르는 모바일 팝업',
    descriptionKo:
      '모바일 화면에서 중앙 팝업 대신 하단 모서리를 둥글게 감싼 시트가 아래에서 위로 슬라이드되며 재생 옵션이나 공유 액션을 제공하는 패턴입니다.',
    uxGuide: [
      '시트 상단 핸들 바를 눌러도 닫히도록 클릭 핸들러를 연결합니다.',
      '전환 곡선은 `cubic-bezier(0.22, 1, 0.36, 1)`로 감속감을 살립니다.',
      '하단 여백을 충분히 확보합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 하단에서 부드럽게 슬라이드 업되는 음악/액션 바텀 시트 팝업을 만들어줘.',
    reactCode: `import { useState } from 'react';

export function BottomSheetPopup() {
  const [open, setOpen] = useState(true);

  return (
    <div className="relative h-56 w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <button type="button" onClick={() => setOpen(true)} className="rounded-xl bg-[#3182F6] px-3 py-1.5 text-xs font-bold">
        시트 열기
      </button>
      {open && <div onClick={() => setOpen(false)} className="absolute inset-0 bg-black/55" />}
      <div
        className={\`absolute inset-x-0 bottom-0 rounded-t-3xl border-t border-slate-700 bg-[#151D2B] p-4 transition-transform duration-300 ease-out \${
          open ? 'translate-y-0' : 'translate-y-full'
        }\`}
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-600" />
        <p className="text-xs font-extrabold">옵션 선택</p>
        <div className="mt-2.5 space-y-1.5 text-xs">
          <button type="button" onClick={() => setOpen(false)} className="w-full rounded-xl bg-[#1E293B] py-2 text-left px-3">링크 복사</button>
          <button type="button" onClick={() => setOpen(false)} className="w-full rounded-xl bg-[#1E293B] py-2 text-left px-3">플레이리스트 추가</button>
        </div>
      </div>
    </div>
  );
}`,
    htmlCode: `<div id="bsP" class="bs-p is-on"><div class="grab"></div><button onclick="bsP.classList.remove('is-on')">닫기</button></div>
<style>
  .bs-p { position: fixed; inset: auto 0 0 0; background: #151d2b; color: #fff; padding: 16px; border-radius: 20px 20px 0 0; transform: translateY(100%); transition: transform 0.3s cubic-bezier(0.22,1,0.36,1); }
  .bs-p.is-on { transform: translateY(0); }
  .grab { width: 38px; height: 4px; margin: 0 auto 12px; border-radius: 99px; background: #475569; }
</style>`,
  },
  {
    id: '11-spring-pop',
    themeId: '11-popup-anim',
    number: '03',
    globalIndex: 79,
    titleKo: '스프링 탄성 팝',
    titleEn: 'Spring pop',
    shortDef: '오버슈트 바운스로 생동감 있게 튀어오르는 완료 팝업',
    descriptionKo:
      '예약 확정, 결제 성공, 배지 획득처럼 긍정적인 성취 순간에 `cubic-bezier(0.34, 1.56, 0.64, 1)` 스프링 곡선으로 통통 튀며 등장하는 팝업입니다.',
    uxGuide: [
      '성공 아이콘(초록 체크)에도 살짝 지연된 팝 효과를 주면 생동감이 배가됩니다.',
      '경고·오류 모달에는 과한 탄성을 쓰지 않고 긍정적 피드백에만 사용합니다.',
      '다시 재생 버튼으로 바운스 느낌을 즉시 테스트할 수 있게 합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 오버슈트 스프링 곡선(cubic-bezier(0.34, 1.56, 0.64, 1))으로 통통 튀며 나타나는 완료 팝업을 구현해줘.',
    reactCode: `import { useState } from 'react';
import { Check } from 'lucide-react';

export function SpringPopPopup() {
  const [open, setOpen] = useState(true);

  return (
    <div className="relative flex h-56 w-full max-w-xs items-center justify-center overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <button type="button" onClick={() => setOpen(true)} className="rounded-xl bg-[#3182F6] px-3.5 py-2 text-xs font-bold">
        성공 팝업 보기
      </button>
      <div
        className={\`absolute inset-0 flex items-center justify-center bg-black/60 p-4 transition-opacity \${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }\`}
      >
        <div
          className={\`w-full rounded-2xl border border-slate-700 bg-[#151D2B] p-5 text-center transition-all duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)] \${
            open ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
          }\`}
        >
          <div className="mx-auto mb-2.5 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-400 text-[#0B1017]">
            <Check className="h-5 w-5" />
          </div>
          <p className="text-sm font-black">티켓 예약 완료!</p>
          <button type="button" onClick={() => setOpen(false)} className="mt-3 w-full rounded-xl bg-[#7DD3FC] py-2 text-xs font-black text-[#0B1017]">
            확인
          </button>
        </div>
      </div>
    </div>
  );
}`,
    htmlCode: `<div id="spPop" class="sp-pop is-on">✓ 예약 완료!</div>
<style>
  .sp-pop { max-width: 220px; background: #151d2b; color: #fff; padding: 20px; border-radius: 16px; text-align: center; transform: scale(0.5); opacity: 0; transition: all 0.4s cubic-bezier(0.34,1.56,0.64,1); }
  .sp-pop.is-on { transform: scale(1); opacity: 1; }
</style>`,
  },
  {
    id: '11-zoom-from-tap',
    themeId: '11-popup-anim',
    number: '04',
    globalIndex: 80,
    titleKo: '탭 위치 줌 확장',
    titleEn: 'Zoom from tap',
    shortDef: '우측 하단 + 버튼을 누른 지점에서 모달이 뻗어나옴',
    descriptionKo:
      '`transform-origin: bottom right`을 지정해 우측 하단 FAB 버튼을 누르면 바로 그 버튼 위치에서 화면 중앙 모달로 펼쳐지고 다시 접혀 들어가는 공간 연속성 모션입니다.',
    uxGuide: [
      '`transform-origin`을 트리거 버튼의 방향에 맞추면 물리적 인과관계가 명확해집니다.',
      '열기와 닫기 모두 같은 origin을 유지해 버튼 속으로 돌아가게 합니다.',
      '전환 시간은 260ms 내외가 가장 매끄럽습니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 transform-origin-bottom-right를 사용해 우측 하단 + 버튼에서 시작해 펼쳐지는 Zoom-from-tap 팝업을 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Plus, X } from 'lucide-react';

export function ZoomFromTapPopup() {
  const [open, setOpen] = useState(true);

  return (
    <div className="relative h-56 w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <p className="text-xs font-bold text-slate-300">Projects</p>
      <div
        className={\`absolute inset-4 origin-bottom-right rounded-2xl border border-slate-700 bg-[#151D2B] p-4 shadow-2xl transition-all duration-300 \${
          open ? 'scale-100 opacity-100' : 'pointer-events-none scale-0 opacity-0'
        }\`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-black">새 프로젝트 생성</span>
          <button type="button" onClick={() => setOpen(false)} className="text-slate-400 hover:text-white">
            <X className="h-4 w-4" />
          </button>
        </div>
        <input placeholder="프로젝트 이름..." className="mt-3 w-full rounded-xl bg-[#0B1017] px-3 py-2 text-xs outline-none" />
        <button type="button" onClick={() => setOpen(false)} className="mt-3 w-full rounded-xl bg-[#60A5FA] py-2 text-xs font-black text-[#0B1017]">
          만들기
        </button>
      </div>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#7DD3FC] text-[#0B1017] shadow-lg"
      >
        <Plus className="h-5 w-5" />
      </button>
    </div>
  );
}`,
    htmlCode: `<div class="zft-box">
  <div id="zftPop" class="zft-pop is-on">새 항목 <button onclick="zftPop.classList.remove('is-on')">✕</button></div>
  <button class="zft-fab" onclick="zftPop.classList.add('is-on')">+</button>
</div>
<style>
  .zft-box { position: relative; height: 190px; max-width: 260px; background: #0b1017; border-radius: 14px; padding: 14px; color: #fff; }
  .zft-pop { position: absolute; inset: 16px; transform-origin: bottom right; background: #151d2b; border-radius: 14px; padding: 14px; transform: scale(0); transition: transform 0.28s; }
  .zft-pop.is-on { transform: scale(1); }
  .zft-fab { position: absolute; right: 14px; bottom: 14px; width: 38px; height: 38px; border-radius: 999px; border: 0; background: #7dd3fc; }
</style>`,
  },
  {
    id: '11-blur-in',
    themeId: '11-popup-anim',
    number: '05',
    globalIndex: 81,
    titleKo: '배경 블러 인',
    titleEn: 'Blur in',
    shortDef: '배경이 흐려지며 권한·알림 카드가 선명히 초점 맞춤',
    descriptionKo:
      '지도나 사진 피드 위에서 권한 요청이나 보안 안내를 띄울 때 배경 레이어에 `backdrop-blur`를 서서히 입혀 전경 카드의 가독성을 극대화하는 효과입니다.',
    uxGuide: [
      '배경 블러(`backdrop-blur-md`)와 반투명 다크 오버레이를 함께 써야 밝은 배경에서도 글씨가 또렷합니다.',
      '카드가 나타날 때 미세한 `blur(4px) → blur(0)`을 주면 카메라 초점이 맞는 느낌을 줍니다.',
      '저사양 모바일에서는 블러 반경을 8~12px 이내로 제한합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 backdrop-blur-md 배경 흐림과 함께 권한 안내 카드가 초점 맞추듯 등장하는 Blur-in 팝업을 만들어줘.',
    reactCode: `import { useState } from 'react';
import { MapPin } from 'lucide-react';

export function BlurInPopup() {
  const [open, setOpen] = useState(true);

  return (
    <div className="relative h-56 w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 bg-gradient-to-br from-sky-900 via-[#0B1017] to-emerald-900 p-4 text-white">
      <div className="grid grid-cols-2 gap-2 opacity-60">
        <div className="h-20 rounded-xl bg-white/10" />
        <div className="h-20 rounded-xl bg-white/10" />
      </div>
      <button type="button" onClick={() => setOpen(true)} className="mt-3 rounded-lg bg-[#3182F6] px-3 py-1.5 text-xs font-bold">
        위치 권한 팝업
      </button>
      <div
        className={\`absolute inset-0 flex items-center justify-center bg-black/45 p-4 backdrop-blur-md transition-all duration-300 \${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }\`}
      >
        <div className={\`w-full rounded-2xl border border-white/15 bg-[#151D2B]/90 p-4 text-center transition-all duration-300 \${open ? 'blur-0 scale-100' : 'blur-xs scale-95'}\`}>
          <MapPin className="mx-auto mb-2 h-5 w-5 text-[#60A5FA]" />
          <p className="text-xs font-bold">현재 위치 접근을 허용할까요?</p>
          <div className="mt-3 space-y-1.5 text-xs font-bold">
            <button type="button" onClick={() => setOpen(false)} className="w-full rounded-lg bg-[#7DD3FC] py-1.5 text-[#0B1017]">앱 사용 중 허용</button>
            <button type="button" onClick={() => setOpen(false)} className="w-full rounded-lg bg-slate-800 py-1.5 text-slate-300">허용 안 함</button>
          </div>
        </div>
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="bl-dim" id="blDim"><div class="bl-card">위치 접근 허용? <button onclick="blDim.style.display='none'">확인</button></div></div>
<style>
  .bl-dim { display: grid; place-items: center; padding: 24px; background: rgba(0,0,0,0.45); backdrop-filter: blur(8px); border-radius: 14px; }
  .bl-card { background: rgba(21,29,43,0.9); color: #fff; padding: 16px; border-radius: 12px; font-size: 12px; }
</style>`,
  },
  {
    id: '11-top-banner',
    themeId: '11-popup-anim',
    number: '06',
    globalIndex: 82,
    titleKo: '상단 플로팅 배너',
    titleEn: 'Top banner',
    shortDef: '대화를 방해하지 않고 상단에서 내려오는 상태 배너',
    descriptionKo:
      '채팅 중 새 메시지 알림이나 "오프라인 모드로 전환됨" 안내를 화면 상단 가장자리에서 슬라이드 다운시켜 본문 조작을 방해하지 않는 배너형 팝업입니다.',
    uxGuide: [
      '화면 중앙을 가리지 않으므로 사용자가 아래 입력창에 계속 타이핑할 수 있습니다.',
      '닫기 버튼 또는 자동 타이머로 자연스럽게 위로 퇴장합니다.',
      '클릭 시 해당 알림의 상세 위치로 이동하도록 구성할 수 있습니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 채팅 UI 상단에서 내려오며 본문 조작을 막지 않는 Top Banner 알림 팝업을 만들어줘.',
    reactCode: `import { useState } from 'react';

export function TopFloatingBannerPopup() {
  const [show, setShow] = useState(true);

  return (
    <div className="relative h-56 w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div
        className={\`flex items-center justify-between rounded-xl border border-slate-700 bg-[#151D2B] px-3 py-2 text-xs shadow-xl transition-transform duration-300 \${
          show ? 'translate-y-0' : '-translate-y-16'
        }\`}
      >
        <span>💬 새 메시지 2건 도착</span>
        <button type="button" onClick={() => setShow(false)} className="text-[#60A5FA] font-bold">닫기</button>
      </div>
      <div className="mt-4 space-y-2 text-xs">
        <div className="w-fit rounded-xl bg-[#1E293B] px-3 py-1.5">시안 확인 부탁드려요!</div>
        <div className="ml-auto w-fit rounded-xl bg-[#60A5FA] px-3 py-1.5 font-bold text-[#0B1017]">네 지금 봅니다 👍</div>
      </div>
      {!show && (
        <button type="button" onClick={() => setShow(true)} className="mt-4 text-xs font-bold text-[#60A5FA]">
          배너 다시 보기
        </button>
      )}
    </div>
  );
}`,
    htmlCode: `<div id="tb" class="tb-bar">💬 새 메시지 도착 <button onclick="tb.style.transform='translateY(-130%)'">닫기</button></div>
<style>
  .tb-bar { display: flex; justify-content: space-between; max-width: 260px; background: #151d2b; color: #fff; padding: 10px 12px; border-radius: 12px; font-size: 12px; transition: transform 0.25s; }
</style>`,
  },
  {
    id: '11-3d-flip',
    themeId: '11-popup-anim',
    number: '07',
    globalIndex: 83,
    titleKo: '3D 카드 플립',
    titleEn: '3D flip',
    shortDef: 'Y축 회전과 원근감으로 뒤집히며 등장하는 리워드 카드',
    descriptionKo:
      '포인트 적립, 업적 배지 해금, 기프트 카드 오픈처럼 특별한 보상 순간에 `perspective: 900px`와 `rotateY` 회전으로 입체감 있게 뒤집혀 나타나는 팝업입니다.',
    uxGuide: [
      '일반 시스템 다이얼로그가 아닌 게이미피케이션·보상 이벤트에만 절제하여 사용합니다.',
      'CSS `perspective`를 부모 컨테이너에 두어야 3D 원근감이 살아납니다.',
      '중앙 배지 아이콘에 골드/앰버 포인트를 주어 보상 가치를 강조합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 perspective와 rotateY 3D 플립 전환으로 등장하는 업적 배지 해금 팝업을 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Award } from 'lucide-react';

export function Flip3dRewardPopup() {
  const [flipped, setFlipped] = useState(true);

  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white [perspective:900px]">
      <div
        className={\`w-full rounded-2xl border border-amber-400/40 bg-[#151D2B] p-5 text-center shadow-2xl transition-transform duration-500 \${
          flipped ? '[transform:rotateY(0deg)]' : '[transform:rotateY(180deg)]'
        }\`}
      >
        <div className="mx-auto mb-2.5 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400 text-[#0B1017]">
          <Award className="h-6 w-6" />
        </div>
        <p className="text-sm font-black">배지 해금 완료!</p>
        <p className="mt-1 text-[11px] text-slate-400">연속 7일 출석 보상을 받았습니다.</p>
      </div>
      <button type="button" onClick={() => setFlipped((v) => !v)} className="text-xs font-bold text-[#60A5FA]">
        3D 플립 다시 보기
      </button>
    </div>
  );
}`,
    htmlCode: `<div class="fl-stage"><div id="flCard" class="fl-card">🏆 배지 해금!</div></div>
<button onclick="document.getElementById('flCard').classList.toggle('spin')">뒤집기</button>
<style>
  .fl-stage { perspective: 800px; max-width: 220px; }
  .fl-card { background: #151d2b; color: #fff; padding: 24px; border-radius: 16px; text-align: center; transition: transform 0.5s; }
  .fl-card.spin { transform: rotateY(180deg); }
</style>`,
  },
  {
    id: '11-morph',
    themeId: '11-popup-anim',
    number: '08',
    globalIndex: 84,
    titleKo: '컨테이너 모핑',
    titleEn: 'Morph',
    shortDef: '작은 CTA 버튼이 요금제 모달 카드로 확장 변형',
    descriptionKo:
      '하단 "업그레이드" 버튼이 별도 화면 전환 없이 그 자체로 높이와 너비·라운딩이 늘어나며 요금제 비교 카드로 자연스럽게 변형(Container Morph)되는 패턴입니다.',
    uxGuide: [
      '버튼과 확장된 카드의 배경색/테두리를 연결하면 끊김 없는 변형이 됩니다.',
      '확장 시 내부 요금제 항목을 짧은 fade-in으로 뒤이어 노출합니다.',
      '우측 상단 닫기 버튼으로 다시 원래 CTA 버튼 크기로 접습니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 작은 업그레이드 버튼이 클릭 시 부드럽게 요금제 카드 형태로 커지는 Container Morph 팝업을 만들어줘.',
    reactCode: `import { useState } from 'react';
import { X } from 'lucide-react';

export function ContainerMorphPopup() {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="flex h-56 w-full max-w-xs flex-col items-end justify-end rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div
        className={\`overflow-hidden border border-slate-700 bg-[#151D2B] transition-all duration-300 \${
          expanded ? 'h-48 w-full rounded-2xl p-4' : 'h-9 w-28 rounded-full p-0'
        }\`}
      >
        {expanded ? (
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black">Pro 요금제</span>
              <button type="button" onClick={() => setExpanded(false)} className="text-slate-400 hover:text-white">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-1.5 text-[11px] text-slate-300">
              <div className="rounded-lg bg-[#0B1017] px-2.5 py-1.5">무제한 프로젝트</div>
              <div className="rounded-lg bg-[#0B1017] px-2.5 py-1.5">팀 공유 &amp; 버전 기록</div>
            </div>
            <button type="button" onClick={() => setExpanded(false)} className="w-full rounded-xl bg-[#7DD3FC] py-2 text-xs font-black text-[#0B1017]">
              월 12,000원 시작
            </button>
          </div>
        ) : (
          <button type="button" onClick={() => setExpanded(true)} className="h-full w-full bg-[#7DD3FC] text-xs font-black text-[#0B1017]">
            Upgrade
          </button>
        )}
      </div>
    </div>
  );
}`,
    htmlCode: `<div id="mpCard" class="mp-card is-open" onclick="this.classList.toggle('is-open')">Upgrade / Pro 요금제</div>
<style>
  .mp-card { width: 100px; height: 36px; border-radius: 999px; background: #7dd3fc; color: #0b1017; font-weight: 800; display: grid; place-items: center; transition: all 0.3s; cursor: pointer; font-size: 12px; }
  .mp-card.is-open { width: 240px; height: 140px; border-radius: 16px; background: #151d2b; color: #fff; }
</style>`,
  },

  // ===========================================================================
  // 12. 팝오버 UI 디자인 8종 (12-popover-ui, #85~#92)
  // ===========================================================================
  {
    id: '12-tooltip',
    themeId: '12-popover-ui',
    number: '01',
    globalIndex: 85,
    titleKo: '말풍선 툴팁',
    titleEn: 'Tooltip',
    shortDef: '호버·포커스 시 짧은 단축키와 설명을 띄우는 툴팁',
    descriptionKo:
      '아이콘 버튼이나 축약 라벨 위에 마우스를 올리거나 키보드 포커스 시 작은 화살표 꼬리가 달린 말풍선으로 기능과 단축키(`⌘E`)를 알려줍니다.',
    uxGuide: [
      '1줄 이하의 아주 짧은 라벨이나 단축키 힌트만 담고 클릭 가능한 버튼은 넣지 않습니다.',
      '`role="tooltip"`을 부여하고 모바일에서는 탭 토글도 보조합니다.',
      '150ms 내외로 가볍게 페이드인 되도록 합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 hover 및 focus 시 버튼 상단에 화살표 꼬리가 달린 말풍선 툴팁이 나타나는 Tooltip 컴포넌트를 만들어줘.',
    reactCode: `import { useState } from 'react';

export function TooltipPopoverDemo() {
  const [open, setOpen] = useState(true);

  return (
    <div className="flex h-44 w-full max-w-xs items-center justify-center rounded-2xl border border-slate-700 bg-[#0B1017] text-white">
      <div className="relative">
        <div
          role="tooltip"
          className={\`absolute bottom-full left-1/2 mb-2.5 -translate-x-1/2 whitespace-nowrap rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-[#191F28] shadow-xl transition-all duration-150 \${
            open ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-1 opacity-0'
          }\`}
        >
          CSV로 내보내기 <kbd className="ml-1 rounded bg-slate-200 px-1 text-[10px]">⌘E</kbd>
        </div>
        <button
          type="button"
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
          onClick={() => setOpen((v) => !v)}
          className="rounded-xl border border-slate-700 bg-[#151D2B] px-4 py-2 text-xs font-bold hover:border-[#60A5FA]"
        >
          Export
        </button>
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="tt-wrap">
  <span class="tt-tip">내보내기 ⌘E</span>
  <button class="tt-btn">Export</button>
</div>
<style>
  .tt-wrap { position: relative; display: inline-block; margin-top: 30px; }
  .tt-tip { position: absolute; bottom: 120%; left: 50%; transform: translateX(-50%); background: #fff; color: #191f28; padding: 4px 8px; border-radius: 6px; font-size: 11px; font-weight: 700; white-space: nowrap; opacity: 0; transition: opacity 0.15s; }
  .tt-wrap:hover .tt-tip { opacity: 1; }
  .tt-btn { border: 1px solid #334155; background: #151d2b; color: #fff; padding: 8px 14px; border-radius: 10px; }
</style>`,
  },
  {
    id: '12-dropdown',
    themeId: '12-popover-ui',
    number: '02',
    globalIndex: 86,
    titleKo: '정렬 드롭다운',
    titleEn: 'Dropdown',
    shortDef: '정렬·필터 옵션을 단일 선택하는 드롭다운 메뉴',
    descriptionKo:
      '트리거 버튼을 누르면 바로 아래에 선택지 목록이 펼쳐지고, 현재 선택된 항목 옆에 체크 표시와 함께 선택 시 즉시 메뉴가 닫히는 패턴입니다.',
    uxGuide: [
      '트리거 버튼 너비와 드롭다운 패널 최소 너비를 맞춰 시각적 일체감을 줍니다.',
      '`aria-expanded` 상태를 명시하고 Esc 키로 닫히게 합니다.',
      '선택한 값이 버튼 라벨에 즉시 반영되도록 합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 선택 체크 표시와 쉐브론 회전 애니메이션이 포함된 정렬 드롭다운 팝오버를 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

const OPTIONS = ['인기순', '최신 등록순', '낮은 가격순', '평점 높은순'];

export function SortDropdownPopover() {
  const [open, setOpen] = useState(true);
  const [selected, setSelected] = useState(OPTIONS[0]);

  return (
    <div className="h-52 w-full max-w-xs rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between rounded-xl border border-slate-700 bg-[#151D2B] px-3 py-2 text-xs font-bold"
        >
          <span>정렬: {selected}</span>
          <ChevronDown className={\`h-4 w-4 transition-transform \${open ? 'rotate-180' : ''}\`} />
        </button>
        {open && (
          <ul className="mt-1.5 rounded-xl border border-slate-700 bg-[#151D2B] p-1 shadow-2xl">
            {OPTIONS.map((opt) => (
              <li key={opt}>
                <button
                  type="button"
                  onClick={() => {
                    setSelected(opt);
                    setOpen(false);
                  }}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs hover:bg-[#3182F6]/20"
                >
                  <span>{opt}</span>
                  {selected === opt && <Check className="h-3.5 w-3.5 text-[#60A5FA]" />}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="dd-box">
  <button onclick="ddList.hidden=!ddList.hidden">정렬: 인기순 ▾</button>
  <ul id="ddList"><li>인기순</li><li>최신순</li><li>가격순</li></ul>
</div>
<style>
  .dd-box { max-width: 200px; color: #fff; font-size: 12px; }
  .dd-box button { width: 100%; background: #151d2b; color: #fff; border: 1px solid #334155; padding: 8px 10px; border-radius: 10px; text-align: left; }
  .dd-box ul { list-style: none; padding: 4px; margin: 6px 0 0; background: #151d2b; border-radius: 10px; }
  .dd-box li { padding: 7px 8px; border-radius: 6px; cursor: pointer; }
  .dd-box li:hover { background: rgba(49,130,246,0.2); }
</style>`,
  },
  {
    id: '12-context',
    themeId: '12-popover-ui',
    number: '03',
    globalIndex: 87,
    titleKo: '컨텍스트 메뉴',
    titleEn: 'Context',
    shortDef: '항목 우클릭·더보기 시 곁에 뜨는 빠른 실행 메뉴',
    descriptionKo:
      '파일이나 카드 행을 우클릭(`onContextMenu`)하거나 더보기 버튼을 눌렀을 때 이름 바꾸기·복제·공유·삭제 등 문맥 액션을 그 자리 옆에 띄우는 메뉴입니다.',
    uxGuide: [
      '삭제 등 위험한 액션은 구분선 아래에 배치하고 붉은색 텍스트로 표시합니다.',
      '컨텍스트 메뉴가 화면 오른쪽/하단 경계를 넘지 않도록 위치를 보정합니다.',
      '항목 클릭 시 실행 피드백 후 메뉴를 즉시 닫습니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 파일 행 우클릭 또는 클릭 시 이름변경·복제·공유·삭제 컨텍스트 메뉴가 뜨는 Context Menu를 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Copy, Edit3, Share2, Trash2 } from 'lucide-react';

export function ContextMenuPopover() {
  const [open, setOpen] = useState(true);
  const [lastAction, setLastAction] = useState('항목을 우클릭/클릭해보세요');

  const actions = [
    { label: '이름 바꾸기', icon: Edit3, danger: false },
    { label: '복제하기', icon: Copy, danger: false },
    { label: '공유 링크', icon: Share2, danger: false },
    { label: '삭제', icon: Trash2, danger: true },
  ];

  return (
    <div className="relative h-56 w-full max-w-xs rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div
        onContextMenu={(e) => { e.preventDefault(); setOpen(true); }}
        onClick={() => setOpen((v) => !v)}
        className="cursor-pointer rounded-xl border border-[#60A5FA]/50 bg-[#151D2B] px-3.5 py-2.5 text-xs font-bold"
      >
        design_tokens.fig
      </div>
      <p className="mt-2 text-[11px] text-slate-400">{lastAction}</p>
      {open && (
        <div className="absolute right-4 top-14 z-10 w-40 rounded-xl border border-slate-700 bg-[#151D2B] p-1.5 shadow-2xl">
          {actions.map(({ label, icon: Icon, danger }) => (
            <button
              key={label}
              type="button"
              onClick={() => {
                setLastAction(\`실행됨: \${label}\`);
                setOpen(false);
              }}
              className={\`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs \${
                danger ? 'text-rose-400 hover:bg-rose-500/15' : 'text-slate-200 hover:bg-slate-800'
              }\`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}`,
    htmlCode: `<div class="ctx-row" oncontextmenu="event.preventDefault();ctxMenu.hidden=false" onclick="ctxMenu.hidden=!ctxMenu.hidden">design_tokens.fig</div>
<div id="ctxMenu" class="ctx-menu">
  <button>이름 바꾸기</button><button>복제</button><button class="danger">삭제</button>
</div>
<style>
  .ctx-row { max-width: 240px; background: #151d2b; color: #fff; padding: 10px; border-radius: 10px; font-size: 12px; cursor: pointer; }
  .ctx-menu { width: 150px; background: #151d2b; border: 1px solid #334155; border-radius: 10px; padding: 4px; margin-top: 6px; display: grid; }
  .ctx-menu button { border: 0; background: transparent; color: #fff; text-align: left; padding: 6px 8px; border-radius: 6px; font-size: 12px; }
  .ctx-menu .danger { color: #fb7185; }
</style>`,
  },
  {
    id: '12-info-card',
    themeId: '12-popover-ui',
    number: '04',
    globalIndex: 88,
    titleKo: '저장공간 인포 카드',
    titleEn: 'Info card',
    shortDef: 'ⓘ 버튼 클릭 시 세부 정책을 설명하는 리치 팝오버',
    descriptionKo:
      '설정 화면의 `ⓘ` 도움말 아이콘을 눌렀을 때 단순 툴팁에 담기 어려운 2~3줄 정책 안내와 확인/자세히 보기 버튼을 제공하는 인포 카드입니다.',
    uxGuide: [
      '툴팁과 달리 내부에 버튼이나 링크가 있으므로 클릭/탭으로 열고 닫히게 합니다.',
      '아이콘과 맞닿은 모서리에 작은 삼각형 포인터를 두어 출처를 명확히 합니다.',
      '핵심 결론을 볼드 제목 1줄로 요약합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 설정 항목 옆 ⓘ 버튼을 누르면 설명과 "알겠어요" 버튼이 담긴 인포 카드 팝오버가 뜨는 UI를 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Info } from 'lucide-react';

export function InfoCardPopover() {
  const [open, setOpen] = useState(true);

  return (
    <div className="flex h-52 w-full max-w-xs flex-col justify-end rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      {open && (
        <div className="mb-2.5 rounded-2xl border border-slate-700 bg-[#151D2B] p-3.5 shadow-2xl">
          <p className="text-xs font-extrabold">저장 공간 계산 기준</p>
          <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
            클라우드에 동기화된 파일 용량만 포함되며, 휴지통 파일은 30일 뒤 자동 삭제됩니다.
          </p>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="mt-2.5 rounded-lg bg-[#3182F6]/20 px-2.5 py-1 text-[11px] font-bold text-[#60A5FA]"
          >
            확인했어요
          </button>
        </div>
      )}
      <div className="flex items-center justify-between rounded-xl bg-[#151D2B] px-3.5 py-2.5 text-xs">
        <span className="flex items-center gap-1.5 font-bold">
          저장 공간
          <button type="button" onClick={() => setOpen((v) => !v)} className="text-[#60A5FA]">
            <Info className="h-3.5 w-3.5" />
          </button>
        </span>
        <span className="text-slate-300">14 GB</span>
      </div>
    </div>
  );
}`,
    htmlCode: `<div id="icPop" class="ic-pop"><strong>저장 공간 안내</strong><p>휴지통 파일은 30일 후 삭제됩니다.</p><button onclick="icPop.hidden=true">확인</button></div>
<button onclick="icPop.hidden=!icPop.hidden">저장 공간 ⓘ</button>
<style>
  .ic-pop { max-width: 240px; background: #151d2b; color: #fff; padding: 12px; border-radius: 12px; font-size: 12px; margin-bottom: 8px; }
  .ic-pop p { color: #94a3b8; font-size: 11px; margin: 4px 0 8px; }
  .ic-pop button { border: 0; border-radius: 6px; background: #3182f6; color: #fff; padding: 4px 10px; font-size: 11px; }
</style>`,
  },
  {
    id: '12-date-picker',
    themeId: '12-popover-ui',
    number: '05',
    globalIndex: 89,
    titleKo: '달력 팝오버',
    titleEn: 'Date picker',
    shortDef: '날짜 입력 필드 아래에 뜨는 미니 달력 그리드',
    descriptionKo:
      '체크인·예약일 입력 필드를 클릭하면 바로 아래 팝오버로 7열 달력 그리드가 펼쳐지고 날짜를 탭하는 즉시 선택 값이 반영되는 컴포넌트입니다.',
    uxGuide: [
      '오늘 날짜와 선택된 날짜의 시각적 스타일(아웃라인 vs 채움)을 명확히 구분합니다.',
      '선택 즉시 팝오버를 닫거나 범위 선택 시 종료일까지 기다립니다.',
      '월 이동 버튼과 요일 헤더(일~토)를 상단에 고정합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 날짜 버튼 클릭 시 미니 달력 그리드 팝오버가 열리고 날짜 선택 시 즉시 반영되는 Date Picker를 구현해줘.',
    reactCode: `import { useState } from 'react';
import { Calendar } from 'lucide-react';

export function DatePickerPopover() {
  const [open, setOpen] = useState(true);
  const [day, setDay] = useState(14);

  return (
    <div className="w-full max-w-xs rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between rounded-xl border border-slate-700 bg-[#151D2B] px-3 py-2 text-xs font-bold"
      >
        <span>체크인 날짜</span>
        <span className="flex items-center gap-1.5 text-[#60A5FA]">
          <Calendar className="h-3.5 w-3.5" /> 11월 {day}일
        </span>
      </button>
      {open && (
        <div className="mt-2 rounded-xl border border-slate-700 bg-[#151D2B] p-3 shadow-2xl">
          <p className="mb-2 text-xs font-bold">2026년 11월</p>
          <div className="grid grid-cols-7 gap-1 text-center text-[11px]">
            {Array.from({ length: 21 }, (_, i) => i + 1).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => {
                  setDay(d);
                  setOpen(false);
                }}
                className={\`rounded-lg py-1 font-bold \${
                  day === d ? 'bg-[#60A5FA] text-[#0B1017]' : 'text-slate-300 hover:bg-slate-800'
                }\`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}`,
    htmlCode: `<button onclick="calPop.hidden=!calPop.hidden">체크인: <span id="pickedDay">11월 14일</span></button>
<div id="calPop" class="cal-pop"></div>
<style>
  .cal-pop { display: grid; grid-template-columns: repeat(7, 28px); gap: 4px; background: #151d2b; padding: 10px; border-radius: 12px; width: fit-content; margin-top: 6px; }
  .cal-pop button { border: 0; background: transparent; color: #fff; padding: 5px 0; border-radius: 6px; cursor: pointer; font-size: 11px; }
  .cal-pop button:hover { background: #60a5fa; color: #0b1017; }
</style>
<script>
  calPop.innerHTML = Array.from({ length: 14 }, (_, i) => \`<button onclick="pickedDay.textContent='11월 \${i+1}일';calPop.hidden=true">\${i+1}</button>\`).join('');
</script>`,
  },
  {
    id: '12-reactions',
    themeId: '12-popover-ui',
    number: '06',
    globalIndex: 90,
    titleKo: '이모지 리액션 바',
    titleEn: 'Reactions',
    shortDef: '메시지 말풍선 위에 둥실 뜨는 빠른 이모지 선택 바',
    descriptionKo:
      '채팅 메시지나 피드 댓글을 눌렀을 때 상단에 캡슐형 이모지 피커가 팝오버로 뜨며, 선택 즉시 말풍선 하단 모서리에 리액션 배지가 달리는 패턴입니다.',
    uxGuide: [
      '기본 5~6개 대표 이모지를 고정 배치해 스크롤 없이 원탭 반응이 가능하게 합니다.',
      '이모지 호버 시 1.25배 확대되는 마이크로 인터랙션으로 선택감을 줍니다.',
      '이미 선택한 이모지를 다시 누르면 리액션이 취소되도록 토글 처리합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 말풍선 상단에 이모지 리액션 캡슐이 뜨고 선택 시 메시지 아래에 반응 배지가 달리는 Reactions 팝오버를 만들어줘.',
    reactCode: `import { useState } from 'react';

const EMOJIS = ['👍', '❤️', '😂', '😮', '🎉'];

export function EmojiReactionsPopover() {
  const [open, setOpen] = useState(true);
  const [reaction, setReaction] = useState<string | null>('❤️');

  return (
    <div className="flex h-48 w-full max-w-xs flex-col items-start justify-center rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      {open && (
        <div className="mb-2 flex gap-1.5 rounded-full border border-slate-700 bg-[#151D2B] px-3 py-1.5 shadow-xl">
          {EMOJIS.map((em) => (
            <button
              key={em}
              type="button"
              onClick={() => {
                setReaction((prev) => (prev === em ? null : em));
                setOpen(false);
              }}
              className="text-base transition-transform hover:scale-125"
            >
              {em}
            </button>
          ))}
        </div>
      )}
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-2xl rounded-bl-sm bg-[#1E293B] px-3.5 py-2 text-xs font-medium"
        >
          이번 주말 런칭 준비 다 끝났어요! (클릭해 반응)
        </button>
        {reaction && (
          <span className="absolute -bottom-3 right-2 rounded-full border border-slate-700 bg-[#151D2B] px-2 py-0.5 text-xs shadow">
            {reaction}
          </span>
        )}
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="rx-bar">
  <button onclick="setRx('👍')">👍</button><button onclick="setRx('❤️')">❤️</button><button onclick="setRx('🎉')">🎉</button>
</div>
<div class="rx-msg">런칭 준비 완료! <span id="rxBadge">❤️</span></div>
<style>
  .rx-bar { display: inline-flex; gap: 6px; background: #151d2b; padding: 6px 10px; border-radius: 999px; margin-bottom: 8px; }
  .rx-bar button { border: 0; background: transparent; font-size: 16px; cursor: pointer; }
  .rx-msg { position: relative; max-width: 220px; background: #1e293b; color: #fff; padding: 10px 12px; border-radius: 12px; font-size: 12px; }
  #rxBadge { position: absolute; right: 8px; bottom: -10px; background: #0b1017; padding: 2px 6px; border-radius: 999px; }
</style>
<script>function setRx(e){ document.getElementById('rxBadge').textContent = e; }</script>`,
  },
  {
    id: '12-hover-card',
    themeId: '12-popover-ui',
    number: '07',
    globalIndex: 91,
    titleKo: '프로필 호버 카드',
    titleEn: 'Hover card',
    shortDef: '작성자 이름 위에 올리면 미니 프로필 카드 표시',
    descriptionKo:
      '피드나 댓글에서 `@작성자` 이름 위에 마우스를 올리거나 포커스하면 페이지 이동 없이 아바타·소개·팔로워 수·팔로우 버튼이 담긴 프리뷰 카드를 띄우는 패턴입니다.',
    uxGuide: [
      '우발적인 스쳐 지나감에 깜빡이지 않도록 150~250ms 지연을 두면 자연스럽습니다.',
      '호버 카드 내부에 팔로우 버튼이 있을 때는 카드 위로 마우스를 옮겨도 닫히지 않게 합니다.',
      '터치 디바이스에서는 탭으로 열 수 있게 보조합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 작성자 링크 위에 마우스를 올리거나 클릭하면 아바타·팔로워·팔로우 버튼이 담긴 미니 프로필 호버 카드가 뜨는 UI를 만들어줘.',
    reactCode: `import { useState } from 'react';

export function ProfileHoverCard() {
  const [open, setOpen] = useState(true);
  const [following, setFollowing] = useState(false);

  return (
    <div className="relative flex h-56 w-full max-w-xs flex-col justify-end rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      {open && (
        <div
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
          className="mb-2.5 rounded-2xl border border-slate-700 bg-[#151D2B] p-3.5 shadow-2xl"
        >
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-[#7DD3FC] to-[#3182F6]" />
            <div>
              <p className="text-xs font-extrabold">Lena Park</p>
              <p className="text-[10px] text-slate-400">Motion Designer · 3.8k followers</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setFollowing((f) => !f)}
            className={\`mt-3 w-full rounded-xl py-1.5 text-xs font-bold transition \${
              following ? 'bg-slate-800 text-slate-200' : 'bg-[#3182F6] text-white'
            }\`}
          >
            {following ? '팔로잉 ✓' : '팔로우'}
          </button>
        </div>
      )}
      <p className="text-xs text-slate-300">
        새 글 작성자:{' '}
        <button
          type="button"
          onMouseEnter={() => setOpen(true)}
          onClick={() => setOpen((v) => !v)}
          className="font-bold text-[#60A5FA] underline"
        >
          @lena
        </button>
      </p>
    </div>
  );
}`,
    htmlCode: `<div class="hc-wrap">
  <div class="hc-card"><strong>Lena Park</strong><p>Motion Designer · 3.8k</p><button>팔로우</button></div>
  <span>작성자: <u class="hc-trigger">@lena</u></span>
</div>
<style>
  .hc-wrap { color: #fff; font-size: 12px; }
  .hc-card { max-width: 210px; background: #151d2b; border: 1px solid #334155; padding: 12px; border-radius: 12px; margin-bottom: 8px; }
  .hc-card button { width: 100%; margin-top: 8px; border: 0; border-radius: 8px; background: #3182f6; color: #fff; padding: 6px; }
  .hc-trigger { color: #60a5fa; cursor: pointer; }
</style>`,
  },
  {
    id: '12-share-sheet',
    themeId: '12-popover-ui',
    number: '08',
    globalIndex: 92,
    titleKo: '공유 시트',
    titleEn: 'Share sheet',
    shortDef: '상단 공유 아이콘 아래에 채널·링크 복사 팝오버 전개',
    descriptionKo:
      '아티클이나 결과 화면 우측 상단의 공유 버튼을 누르면 링크 원클릭 복사와 SNS·메신저 공유 채널을 한 번에 제공하는 팝오버입니다.',
    uxGuide: [
      '링크 복사 버튼 클릭 시 "복사 완료!" 피드백으로 즉시 확인시켜 줍니다.',
      '자주 쓰는 3~4개 채널 아이콘을 상단에 두고, 아래에 URL 복사 줄을 배치합니다.',
      '복사 후 짧은 지연 뒤 자동으로 닫거나 사용자가 닫을 수 있게 합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 우측 상단 공유 버튼 아래에 URL 원클릭 복사와 공유 채널 버튼이 있는 Share Sheet 팝오버를 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Check, Copy, Mail, MessageCircle, Share } from 'lucide-react';

export function ShareSheetPopover() {
  const [open, setOpen] = useState(true);
  const [copied, setCopied] = useState(false);

  return (
    <div className="relative h-52 w-full max-w-xs rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-slate-400">ARTICLE</span>
        <button type="button" onClick={() => setOpen((v) => !v)} className="rounded-lg bg-[#151D2B] p-1.5 text-[#60A5FA]">
          <Share className="h-4 w-4" />
        </button>
      </div>
      {open && (
        <div className="mt-2.5 rounded-2xl border border-slate-700 bg-[#151D2B] p-3 shadow-2xl">
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button type="button" className="flex items-center justify-center gap-1.5 rounded-xl bg-[#1E293B] py-2"><MessageCircle className="h-3.5 w-3.5 text-[#60A5FA]" /> 메시지</button>
            <button type="button" className="flex items-center justify-center gap-1.5 rounded-xl bg-[#1E293B] py-2"><Mail className="h-3.5 w-3.5 text-[#60A5FA]" /> 이메일</button>
          </div>
          <button
            type="button"
            onClick={() => {
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1500);
            }}
            className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#3182F6] py-2 text-xs font-bold"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? '링크 복사됨!' : 'URL 링크 복사'}
          </button>
        </div>
      )}
    </div>
  );
}`,
    htmlCode: `<div class="sh-pop">
  <button onclick="this.textContent='복사 완료 ✓'">🔗 URL 링크 복사</button>
</div>
<style>
  .sh-pop { max-width: 220px; background: #151d2b; padding: 12px; border-radius: 12px; }
  .sh-pop button { width: 100%; border: 0; border-radius: 8px; background: #3182f6; color: #fff; padding: 8px; font-weight: 700; cursor: pointer; font-size: 12px; }
</style>`,
  },
];
