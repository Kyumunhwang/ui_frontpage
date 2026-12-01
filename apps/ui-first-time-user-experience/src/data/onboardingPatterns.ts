export type PatternId =
  | 'splash'
  | 'onboarding'
  | 'permission'
  | 'coach-mark'
  | 'social-login'
  | 'terms'
  | 'profile'
  | 'skeleton'
  | 'welcome';

export interface OnboardingPattern {
  id: PatternId;
  number: string;
  title: string;
  englishTitle: string;
  microCopy: string;
  stage: string;
  summary: string;
  whenToUse: string;
  uxPrinciples: string[];
  avoidPitfalls: string[];
  metricsTip: string;
  reactCode: string;
  htmlCode: string;
}

export const ONBOARDING_PATTERNS: OnboardingPattern[] = [
  {
    id: 'splash',
    number: '01',
    title: '스플래시',
    englishTitle: 'Splash screen',
    microCopy: '앱을 여는 순간',
    stage: '진입 (Launch)',
    summary:
      '앱이 실행되는 초기 0.8~1.5초 동안 브랜드 심볼을 간결하게 노출하고 백그라운드 초기화(세션·원격 설정)를 마무리하는 첫 화면입니다.',
    whenToUse:
      '앱 실행 직후 토큰 검증, 초기 데이터 프리페치, 라우팅 분기(로그인/홈)가 완료되기 전 시각적 공백을 메울 때 사용합니다.',
    uxPrinciples: [
      '심볼과 브랜드 컬러(#3182F6) 중심으로 1초 이내 시선 고정',
      '네트워크 초기화 완료 즉시 페이드아웃으로 자연스럽게 전환',
      '체감 대기 시간을 줄이기 위해 최소 600ms~최대 1,500ms 내 종료',
    ],
    avoidPitfalls: [
      '고정 타이머(3초 이상)로 불필요한 대기 시간 강제',
      '복잡한 일러스트나 긴 문구로 첫 로딩 부하 가중',
    ],
    metricsTip: 'TTI(Time to Interactive)와 스플래시 이탈률(Splash Drop-off)을 함께 측정하세요.',
    reactCode: `import { useEffect, useState } from 'react';

interface SplashScreenProps {
  durationMs?: number;
  onComplete?: () => void;
}

export function SplashScreen({ durationMs = 1500, onComplete }: SplashScreenProps) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDone(true);
      onComplete?.();
    }, durationMs);
    return () => window.clearTimeout(timer);
  }, [durationMs, onComplete]);

  if (done) {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center rounded-3xl bg-white p-8 text-center">
        <span className="rounded-full bg-[#E8F3FF] px-3 py-1 text-xs font-semibold text-[#3182F6]">
          초기화 완료
        </span>
        <h2 className="mt-3 text-lg font-bold text-[#191F28]">홈 화면으로 이동했어요</h2>
        <button
          type="button"
          onClick={() => setDone(false)}
          className="mt-5 rounded-xl bg-[#F2F4F6] px-4 py-2 text-sm font-semibold text-[#4E5968] hover:bg-[#E5E8EB]"
        >
          다시 보기
        </button>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-[420px] flex-col items-center justify-center rounded-3xl bg-[#F9FAFB] p-8">
      <span className="absolute left-6 top-6 text-xs font-medium text-[#8B95A1]">
        앱을 여는 순간
      </span>
      <div className="relative flex items-center justify-center">
        <span className="absolute h-24 w-24 animate-ping rounded-[28px] bg-[#3182F6]/20" />
        <div className="relative flex h-20 w-20 items-center justify-center rounded-[24px] bg-[#3182F6] shadow-lg shadow-[#3182F6]/25">
          <div className="h-8 w-8 rounded-full border-[5px] border-white" />
        </div>
      </div>
      <p className="mt-6 text-sm font-semibold tracking-tight text-[#4E5968]">
        안전한 연결을 준비하고 있어요
      </p>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .splash-wrap {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 420px;
      border-radius: 24px;
      background: #F9FAFB;
      font-family: -apple-system, BlinkMacSystemFont, "Noto Sans KR", sans-serif;
    }
    .splash-caption {
      position: absolute;
      top: 24px;
      left: 24px;
      font-size: 12px;
      color: #8B95A1;
    }
    .brand-mark {
      width: 80px;
      height: 80px;
      border-radius: 24px;
      background: #3182F6;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 12px 24px rgba(49, 130, 246, 0.25);
      animation: pop 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .brand-ring {
      width: 32px;
      height: 32px;
      border-radius: 9999px;
      border: 5px solid #FFFFFF;
      box-sizing: border-box;
    }
    .splash-status {
      margin-top: 20px;
      font-size: 14px;
      font-weight: 600;
      color: #4E5968;
    }
    @keyframes pop {
      from { transform: scale(0.86); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }
  </style>
</head>
<body>
  <div class="splash-wrap" id="splash">
    <span class="splash-caption">앱을 여는 순간</span>
    <div class="brand-mark"><div class="brand-ring"></div></div>
    <p class="splash-status" id="status">서비스를 불러오는 중...</p>
  </div>
  <script>
    setTimeout(() => {
      document.getElementById('status').textContent = '초기화가 완료되었어요!';
    }, 1500);
  </script>
</body>
</html>`,
  },
  {
    id: 'onboarding',
    number: '02',
    title: '온보딩',
    englishTitle: 'Onboarding',
    microCopy: '앱 소개',
    stage: '가치 전달 (Value Prop)',
    summary:
      '신규 사용자에게 서비스의 핵심 가치 2~3가지를 직관적인 카드 슬라이더와 페이지네이션 도트로 전달하여 가입 동기를 높입니다.',
    whenToUse:
      '제품의 핵심 차별점을 첫 실행 시 짧고 명확하게 이해시켜야 할 때(3장 이내) 적합합니다.',
    uxPrinciples: [
      '한 슬라이드당 하나의 핵심 메시지와 시선을 끄는 시각 요소만 배치',
      '언제든 흐름을 이탈하지 않고 바로 진입할 수 있도록 "건너뛰기" 제공',
      '마지막 슬라이드에서는 명확한 프라이머리 CTA("바로 시작해요") 노출',
    ],
    avoidPitfalls: [
      '4장 이상의 긴 슬라이드로 인한 피로도 증가',
      '기능 나열 위주의 설명문(사용자 혜택 중심으로 작성해야 함)',
    ],
    metricsTip: '슬라이드별 완주율(Slide Completion Rate)과 CTA 전환율을 추적하세요.',
    reactCode: `import { useState } from 'react';

const SLIDES = [
  {
    badge: '01 · 간편한 시작',
    title: '복잡한 절차 없이\\n바로 시작해요',
    desc: '꼭 필요한 정보만 입력하면 30초 만에 준비가 끝납니다.',
    bg: 'bg-[#FFF3D6]',
    accent: 'bg-[#FF9F0A]',
  },
  {
    badge: '02 · 맞춤 추천',
    title: '내 취향과 패턴을\\n알아서 정리해요',
    desc: '자주 쓰는 기능을 분석해 첫 화면에 보기 좋게 담아드려요.',
    bg: 'bg-[#E8F3FF]',
    accent: 'bg-[#3182F6]',
  },
  {
    badge: '03 · 안전한 관리',
    title: '중요한 알림만\\n놓치지 않게 챙겨요',
    desc: '필요한 순간에만 가볍게 알려드려 피로감을 줄여줍니다.',
    bg: 'bg-[#E6F9F0]',
    accent: 'bg-[#00B87C]',
  },
];

export function OnboardingCarousel({ onFinish }: { onFinish?: () => void }) {
  const [index, setIndex] = useState(0);
  const current = SLIDES[index];
  const isLast = index === SLIDES.length - 1;

  return (
    <div className="flex min-h-[440px] flex-col justify-between rounded-3xl bg-white p-6">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-[#8B95A1]">앱 소개</span>
        <button
          type="button"
          onClick={() => onFinish?.()}
          className="text-xs font-semibold text-[#8B95A1] hover:text-[#4E5968]"
        >
          건너뛰기
        </button>
      </div>

      <div className={\`mt-4 flex flex-1 flex-col items-center justify-center rounded-2xl p-6 text-center transition-colors \${current.bg}\`}>
        <div className={\`h-14 w-14 rounded-full \${current.accent} shadow-sm\`} />
        <span className="mt-4 text-xs font-semibold text-[#4E5968]">{current.badge}</span>
        <h3 className="mt-2 whitespace-pre-line text-xl font-bold leading-snug text-[#191F28]">
          {current.title}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-[#4E5968]">{current.desc}</p>
      </div>

      <div className="mt-5 flex flex-col items-center gap-4">
        <div className="flex items-center gap-1.5">
          {SLIDES.map((slide, idx) => (
            <button
              key={slide.badge}
              type="button"
              aria-label={\`\${idx + 1}번째 슬라이드\`}
              onClick={() => setIndex(idx)}
              className={\`h-2 rounded-full transition-all \${
                idx === index ? 'w-6 bg-[#3182F6]' : 'w-2 bg-[#D1D6DB]'
              }\`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => (isLast ? onFinish?.() : setIndex((prev) => prev + 1))}
          className="w-full rounded-2xl bg-[#3182F6] py-3.5 text-sm font-bold text-white transition hover:bg-[#1B64DA]"
        >
          {isLast ? '바로 시작해요' : '다음'}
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
    .ob-card {
      max-width: 340px;
      padding: 24px;
      border-radius: 24px;
      background: #FFFFFF;
      font-family: -apple-system, BlinkMacSystemFont, "Noto Sans KR", sans-serif;
    }
    .ob-stage {
      min-height: 220px;
      border-radius: 18px;
      padding: 24px;
      background: #FFF3D6;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      transition: background 0.25s ease;
    }
    .ob-orb {
      width: 52px;
      height: 52px;
      border-radius: 9999px;
      background: #FF9F0A;
      margin-bottom: 14px;
    }
    .ob-title { font-size: 19px; font-weight: 700; color: #191F28; margin: 0; }
    .ob-desc { font-size: 13px; color: #4E5968; margin-top: 8px; line-height: 1.5; }
    .ob-dots { display: flex; justify-content: center; gap: 6px; margin: 18px 0; }
    .ob-dot { width: 8px; height: 8px; border-radius: 9999px; background: #D1D6DB; cursor: pointer; transition: all 0.2s; }
    .ob-dot.active { width: 22px; background: #3182F6; }
    .ob-btn {
      width: 100%; padding: 14px; border: 0; border-radius: 14px;
      background: #3182F6; color: #FFFFFF; font-size: 15px; font-weight: 700; cursor: pointer;
    }
  </style>
</head>
<body>
  <div class="ob-card">
    <div class="ob-stage" id="stage">
      <div class="ob-orb" id="orb"></div>
      <h3 class="ob-title" id="title">바로 시작해요</h3>
      <p class="ob-desc" id="desc">복잡한 절차 없이 30초 만에 준비가 끝납니다.</p>
    </div>
    <div class="ob-dots" id="dots"></div>
    <button class="ob-btn" id="nextBtn">다음</button>
  </div>
  <script>
    const slides = [
      { title: '바로 시작해요', desc: '복잡한 절차 없이 30초 만에 준비가 끝납니다.', bg: '#FFF3D6', orb: '#FF9F0A' },
      { title: '내 취향에 딱 맞게', desc: '자주 쓰는 기능을 첫 화면에 보기 좋게 담아드려요.', bg: '#E8F3FF', orb: '#3182F6' },
      { title: '놓치지 않는 알림', desc: '꼭 필요한 순간에만 가볍게 알려드립니다.', bg: '#E6F9F0', orb: '#00B87C' }
    ];
    let current = 0;
    const render = () => {
      const s = slides[current];
      document.getElementById('stage').style.background = s.bg;
      document.getElementById('orb').style.background = s.orb;
      document.getElementById('title').textContent = s.title;
      document.getElementById('desc').textContent = s.desc;
      document.getElementById('nextBtn').textContent = current === slides.length - 1 ? '바로 시작해요' : '다음';
      const dots = document.getElementById('dots');
      dots.innerHTML = slides.map((_, i) => \`<span class="ob-dot \${i === current ? 'active' : ''}" onclick="go(\${i})"></span>\`).join('');
    };
    window.go = (i) => { current = i; render(); };
    document.getElementById('nextBtn').onclick = () => { current = (current + 1) % slides.length; render(); };
    render();
  </script>
</body>
</html>`,
  },
  {
    id: 'permission',
    number: '03',
    title: '권한 요청',
    englishTitle: 'Permission request',
    microCopy: '처음 한 번만 물어요',
    stage: '시스템 권한 (Pre-Permission)',
    summary:
      'OS 시스템 팝업을 바로 띄우기 전에 "왜 이 권한이 필요한지" 사용자 혜택 중심으로 먼저 설명해 권한 허용률을 극대화합니다.',
    whenToUse:
      '위치, 알림, 카메라 등 OS에서 한 번 거절되면 재요청이 까다로운 민감 권한을 요청할 때 사용합니다.',
    uxPrinciples: [
      '가치 우선 설명: "위치 권한을 주세요" 대신 "내 주변 매장 거리를 계산해드려요"',
      '"나중에" 선택 시에도 앱 핵심 기능은 막히지 않도록 우아한 폴백 제공',
      '권한 버튼은 "허용"에 프라이머리 블루(#3182F6) 강조로 명확한 시각 계층 구성',
    ],
    avoidPitfalls: [
      '앱 실행 직후 맥락 없이 알림/위치/카메라 권한 3개를 연속으로 띄우는 행위',
      '거절 시 설정 화면으로만 강제 이동시키는 막다른 UI',
    ],
    metricsTip: '사전 안내(Pre-permission) 노출 대비 OS 실제 허용률(Opt-in Rate)을 측정하세요.',
    reactCode: `import { useState } from 'react';

export function PermissionRequestModal() {
  const [status, setStatus] = useState<'pending' | 'granted' | 'deferred'>('pending');

  if (status !== 'pending') {
    return (
      <div className="flex min-h-[380px] flex-col items-center justify-center rounded-3xl bg-[#F9FAFB] p-6 text-center">
        <div
          className={\`rounded-full px-3 py-1 text-xs font-semibold \${
            status === 'granted'
              ? 'bg-[#E8F3FF] text-[#3182F6]'
              : 'bg-[#F2F4F6] text-[#4E5968]'
          }\`}
        >
          {status === 'granted' ? '위치 권한 허용됨' : '나중에 설정하기'}
        </div>
        <p className="mt-3 text-base font-bold text-[#191F28]">
          {status === 'granted'
            ? '현재 위치 기준 맞춤 정보를 보여드릴게요!'
            : '원하실 때 설정에서 언제든 켤 수 있어요.'}
        </p>
        <button
          type="button"
          onClick={() => setStatus('pending')}
          className="mt-5 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-[#4E5968] shadow-sm ring-1 ring-[#E5E8EB]"
        >
          권한 팝업 다시 보기
        </button>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-[380px] items-center justify-center rounded-3xl bg-[#F2F4F6] p-6">
      <span className="absolute left-6 top-6 text-xs font-medium text-[#8B95A1]">
        처음 한 번만 물어요
      </span>
      <div className="w-full max-w-[290px] rounded-2xl bg-white p-5 text-center shadow-xl shadow-black/5">
        <h3 className="text-base font-bold text-[#191F28]">위치를 써도 될까요?</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-[#4E5968]">
          내 주변 매장과 빠른 도착 예정 시간을 정확하게 안내하기 위해 필요해요.
        </p>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setStatus('deferred')}
            className="rounded-xl bg-[#F2F4F6] py-2.5 text-sm font-semibold text-[#4E5968] transition hover:bg-[#E5E8EB]"
          >
            나중에
          </button>
          <button
            type="button"
            onClick={() => setStatus('granted')}
            className="rounded-xl bg-[#3182F6] py-2.5 text-sm font-bold text-white transition hover:bg-[#1B64DA]"
          >
            허용
          </button>
        </div>
      </div>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .perm-backdrop {
      position: relative;
      display: flex; align-items: center; justify-content: center;
      min-height: 360px; background: #F2F4F6; border-radius: 24px;
      font-family: -apple-system, BlinkMacSystemFont, "Noto Sans KR", sans-serif;
    }
    .perm-modal {
      width: 280px; background: #FFFFFF; border-radius: 20px;
      padding: 22px; text-align: center;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.08);
    }
    .perm-title { font-size: 16px; font-weight: 700; color: #191F28; margin: 0; }
    .perm-desc { font-size: 12px; color: #4E5968; margin: 8px 0 18px; line-height: 1.5; }
    .perm-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .btn-later {
      border: 0; border-radius: 12px; padding: 11px;
      background: #F2F4F6; color: #4E5968; font-weight: 600; cursor: pointer;
    }
    .btn-allow {
      border: 0; border-radius: 12px; padding: 11px;
      background: #3182F6; color: #FFFFFF; font-weight: 700; cursor: pointer;
    }
  </style>
</head>
<body>
  <div class="perm-backdrop">
    <div class="perm-modal" id="modal">
      <h3 class="perm-title">위치를 써도 될까요?</h3>
      <p class="perm-desc">내 주변 매장과 빠른 도착 정보를 바로 찾아드려요.</p>
      <div class="perm-actions">
        <button class="btn-later" onclick="decide('나중에')">나중에</button>
        <button class="btn-allow" onclick="decide('허용')">허용</button>
      </div>
    </div>
  </div>
  <script>
    function decide(choice) {
      document.getElementById('modal').innerHTML =
        '<p class="perm-title">' + choice + ' 선택 완료</p>' +
        '<p class="perm-desc">사용자 선택에 맞는 다음 화면으로 이동합니다.</p>';
    }
  </script>
</body>
</html>`,
  },
  {
    id: 'coach-mark',
    number: '04',
    title: '코치마크',
    englishTitle: 'Coach mark',
    microCopy: '처음 한 번 짚어 줘요',
    stage: '기능 안내 (Feature Discovery)',
    summary:
      '실제 서비스 UI 위를 어두운 딤드(Dimmed) 레이어로 덮고 핵심 버튼만 스포트라이트로 강조해 첫 사용자가 길을 잃지 않게 짚어 줍니다.',
    whenToUse:
      '새로운 내비게이션 구조, 숨겨진 핵심 액션 버튼, 또는 리뉴얼된 핵심 기능을 첫 진입 시 안내할 때 사용합니다.',
    uxPrinciples: [
      '한 화면에서 최대 1~3개 핵심 포인트만 단계별로 강조',
      '툴팁 문구는 "중요한 건 여기에"처럼 10자 내외 구어체로 짧게 작성',
      '이미 학습한 사용자를 위해 "다시 보지 않기 / 건너뛰기" 항상 지원',
    ],
    avoidPitfalls: [
      '모든 아이콘에 말풍선을 동시에 띄워 화면을 가리는 과잉 안내',
      '타겟 영역과 툴팁 화살표 위치가 어긋나는 반응형 좌표 오류',
    ],
    metricsTip: '코치마크 완료 후 해당 기능 첫 클릭 전환율(Feature Adoption)을 확인하세요.',
    reactCode: `import { useState } from 'react';

const STEPS = [
  { id: 'tab-core', label: '중요한 건 여기에', desc: '자주 쓰는 핵심 메뉴를 3번째 탭에 모아뒀어요.' },
  { id: 'top-search', label: '원하는 걸 바로 찾아요', desc: '상단 검색창에서 메뉴와 혜택을 즉시 찾아보세요.' },
];

export function CoachMarkSpotlight() {
  const [step, setStep] = useState<number>(0);
  const active = step < STEPS.length;

  return (
    <div className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-3xl bg-white p-5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-[#8B95A1]">처음 한 번 짚어 줘요</span>
        <div
          className={\`relative z-20 rounded-full px-3 py-1 text-xs font-semibold transition \${
            step === 1 ? 'bg-white text-[#191F28] ring-4 ring-white/40' : 'bg-[#F2F4F6] text-[#8B95A1]'
          }\`}
        >
          검색하기
        </div>
      </div>

      <div className="my-4 space-y-2.5">
        <div className="h-20 rounded-2xl bg-[#F2F4F6]" />
        <div className="h-14 rounded-2xl bg-[#F9FAFB]" />
      </div>

      <div className="relative z-20 grid grid-cols-4 gap-3 rounded-2xl bg-[#F2F4F6] p-2.5">
        {[0, 1, 2, 3].map((idx) => {
          const isTarget = step === 0 && idx === 2;
          return (
            <div
              key={idx}
              className={\`flex h-11 items-center justify-center rounded-xl transition \${
                isTarget
                  ? 'bg-white ring-4 ring-white/40 shadow-lg'
                  : 'bg-[#E5E8EB]/60'
              }\`}
            >
              <div className={\`h-5 w-5 rounded-md \${idx === 2 ? 'bg-[#3182F6]' : 'bg-[#B0B8C1]'}\`} />
            </div>
          );
        })}
      </div>

      {active && (
        <div className="absolute inset-0 z-10 flex flex-col justify-end bg-black/50 p-5 backdrop-blur-[1px]">
          <div className="mb-20 ml-auto w-60 rounded-2xl bg-white p-4 shadow-xl">
            <span className="text-[11px] font-bold text-[#3182F6]">
              TIP {step + 1}/{STEPS.length}
            </span>
            <p className="mt-1 text-sm font-bold text-[#191F28]">{STEPS[step].label}</p>
            <p className="mt-1 text-xs text-[#4E5968]">{STEPS[step].desc}</p>
            <div className="mt-3 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setStep(STEPS.length)}
                className="text-xs font-semibold text-[#8B95A1]"
              >
                닫기
              </button>
              <button
                type="button"
                onClick={() => setStep((s) => s + 1)}
                className="rounded-lg bg-[#3182F6] px-3 py-1.5 text-xs font-bold text-white"
              >
                {step === STEPS.length - 1 ? '확인' : '다음'}
              </button>
            </div>
          </div>
        </div>
      )}

      {!active && (
        <button
          type="button"
          onClick={() => setStep(0)}
          className="absolute right-5 top-14 rounded-lg bg-[#E8F3FF] px-3 py-1.5 text-xs font-bold text-[#3182F6]"
        >
          코치마크 다시 보기
        </button>
      )}
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .cm-screen {
      position: relative; width: 320px; height: 380px; border-radius: 24px;
      background: #FFFFFF; overflow: hidden; padding: 20px; box-sizing: border-box;
      font-family: -apple-system, BlinkMacSystemFont, "Noto Sans KR", sans-serif;
      display: flex; flex-direction: column; justify-content: flex-end;
    }
    .cm-overlay {
      position: absolute; inset: 0; background: rgba(25, 31, 40, 0.55);
      transition: opacity 0.25s;
    }
    .cm-tabs {
      position: relative; z-index: 2; display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px;
    }
    .cm-tab {
      height: 44px; border-radius: 12px; background: rgba(255,255,255,0.2);
      display: flex; align-items: center; justify-content: center;
    }
    .cm-tab.spotlight {
      background: #FFFFFF; box-shadow: 0 0 0 6px rgba(255,255,255,0.25);
    }
    .cm-icon { width: 20px; height: 20px; border-radius: 6px; background: #B0B8C1; }
    .cm-tab.spotlight .cm-icon { background: #3182F6; }
    .cm-tooltip {
      position: relative; z-index: 2; align-self: flex-end; margin-bottom: 14px;
      background: #FFFFFF; border-radius: 16px; padding: 14px 16px; max-width: 210px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.16);
    }
    .cm-tooltip h4 { margin: 0; font-size: 14px; color: #191F28; }
    .cm-tooltip p { margin: 4px 0 10px; font-size: 12px; color: #4E5968; }
    .cm-tooltip button {
      border: 0; border-radius: 8px; padding: 6px 12px;
      background: #3182F6; color: #FFFFFF; font-size: 12px; font-weight: 700; cursor: pointer;
    }
  </style>
</head>
<body>
  <div class="cm-screen">
    <div class="cm-overlay" id="overlay"></div>
    <div class="cm-tooltip" id="tooltip">
      <h4>중요한 건 여기에</h4>
      <p>핵심 기능을 이 탭에서 바로 실행해요.</p>
      <button onclick="dismiss()">알겠어요</button>
    </div>
    <div class="cm-tabs">
      <div class="cm-tab"><div class="cm-icon"></div></div>
      <div class="cm-tab"><div class="cm-icon"></div></div>
      <div class="cm-tab spotlight" id="target"><div class="cm-icon"></div></div>
      <div class="cm-tab"><div class="cm-icon"></div></div>
    </div>
  </div>
  <script>
    function dismiss() {
      document.getElementById('overlay').style.display = 'none';
      document.getElementById('tooltip').style.display = 'none';
    }
  </script>
</body>
</html>`,
  },
  {
    id: 'social-login',
    number: '05',
    title: '간편 로그인',
    englishTitle: 'Social login',
    microCopy: '버튼 한 번으로 가입',
    stage: '인증 · 가입 (Authentication)',
    summary:
      '복잡한 아이디/비밀번호 입력 대신 원탭 소셜 로그인을 전면에 배치하고, 이메일 등 대체 수단은 보조 버튼으로 분리해 이탈을 최소화합니다.',
    whenToUse:
      '회원가입 전환율이 중요하고 초기 입력 폼 이탈을 줄여야 하는 B2C 웹·모바일 서비스에 필수입니다.',
    uxPrinciples: [
      '가장 전환율이 높은 1개 주력 로그인 버튼을 최상단에 풀-와이드로 배치',
      '보조 옵션("이메일로 시작")은 아웃라인 스타일로 시각적 위계 분리',
      '최근 로그인한 수단이 있다면 "최근 사용" 배지로 재방문 마찰 감소',
    ],
    avoidPitfalls: [
      '5~6개 소셜 버튼을 동일한 크기로 나열해 선택 장애(Hick의 법칙) 유발',
      '로그인 클릭 후 로딩 인디케이터 없이 무응답 상태 방치',
    ],
    metricsTip: '로그인 화면 도달 대비 인증 완료율(Auth Conversion)과 수단별 비율을 모니터링하세요.',
    reactCode: `import { useState } from 'react';

export function SocialLoginCard() {
  const [loadingProvider, setLoadingProvider] = useState<string | null>(null);
  const [signedInWith, setSignedInWith] = useState<string | null>(null);

  const handleLogin = (provider: string) => {
    setLoadingProvider(provider);
    window.setTimeout(() => {
      setLoadingProvider(null);
      setSignedInWith(provider);
    }, 700);
  };

  if (signedInWith) {
    return (
      <div className="flex min-h-[380px] flex-col items-center justify-center rounded-3xl bg-white p-6 text-center">
        <div className="rounded-full bg-[#E8F3FF] px-3 py-1 text-xs font-semibold text-[#3182F6]">
          인증 완료
        </div>
        <h3 className="mt-3 text-lg font-bold text-[#191F28]">{signedInWith}로 시작했어요</h3>
        <button
          type="button"
          onClick={() => setSignedInWith(null)}
          className="mt-5 rounded-xl bg-[#F2F4F6] px-4 py-2 text-xs font-semibold text-[#4E5968]"
        >
          로그아웃 테스트
        </button>
      </div>
    );
  }

  return (
    <div className="flex min-h-[380px] flex-col justify-between rounded-3xl bg-white p-6">
      <div>
        <span className="text-xs font-medium text-[#8B95A1]">버튼 한 번으로 가입</span>
        <h2 className="mt-3 text-xl font-bold leading-snug text-[#191F28]">
          3초 만에 시작하고
          <br />
          모든 기능을 써보세요
        </h2>
      </div>

      <div className="space-y-2.5">
        <button
          type="button"
          disabled={Boolean(loadingProvider)}
          onClick={() => handleLogin('간편 로그인')}
          className="flex w-full items-center justify-center rounded-2xl bg-[#191F28] py-3.5 text-sm font-bold text-white transition hover:bg-[#333D4B] disabled:opacity-60"
        >
          {loadingProvider === '간편 로그인' ? '연결하는 중...' : '간편 로그인'}
        </button>

        <button
          type="button"
          disabled={Boolean(loadingProvider)}
          onClick={() => handleLogin('이메일')}
          className="flex w-full items-center justify-center rounded-2xl border border-[#E5E8EB] bg-white py-3.5 text-sm font-semibold text-[#191F28] transition hover:bg-[#F9FAFB] disabled:opacity-60"
        >
          {loadingProvider === '이메일' ? '이동하는 중...' : '이메일로 시작'}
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
    .login-card {
      max-width: 320px; padding: 28px 24px; border-radius: 24px;
      background: #FFFFFF; font-family: -apple-system, BlinkMacSystemFont, "Noto Sans KR", sans-serif;
    }
    .login-caption { font-size: 12px; color: #8B95A1; }
    .login-title { font-size: 20px; font-weight: 700; color: #191F28; margin: 12px 0 28px; line-height: 1.4; }
    .btn-primary-dark {
      width: 100%; padding: 14px; border: 0; border-radius: 14px;
      background: #191F28; color: #FFFFFF; font-size: 15px; font-weight: 700; cursor: pointer;
    }
    .btn-outline {
      width: 100%; padding: 14px; margin-top: 10px; border: 1px solid #E5E8EB; border-radius: 14px;
      background: #FFFFFF; color: #191F28; font-size: 15px; font-weight: 600; cursor: pointer;
    }
  </style>
</head>
<body>
  <div class="login-card">
    <span class="login-caption">버튼 한 번으로 가입</span>
    <h2 class="login-title">버튼 한 번으로<br/>가볍게 시작하세요</h2>
    <button class="btn-primary-dark" onclick="alert('간편 로그인 진행')">간편 로그인</button>
    <button class="btn-outline" onclick="alert('이메일 입력 이동')">이메일로 시작</button>
  </div>
</body>
</html>`,
  },
  {
    id: 'terms',
    number: '06',
    title: '약관 동의',
    englishTitle: 'Terms agreement',
    microCopy: '필수·선택 한눈에',
    stage: '법적 동의 (Compliance)',
    summary:
      '상단 "전체 동의" 마스터 체크박스와 필수/선택 항목을 양방향으로 연동하고, 모든 필수 항목 체크 시에만 CTA 버튼이 활성화되도록 설계합니다.',
    whenToUse:
      '신규 회원가입, 본인확인, 결제 등록 등 법적 약관 동의가 필요한 모든 온보딩 단계에서 사용합니다.',
    uxPrinciples: [
      '"전체 동의" 클릭 시 모든 하위 항목 즉시 체크/해제 및 상태 동기화',
      '[필수]와 [선택] 라벨을 명확히 구분하고 선택 항목 미체크 시에도 진행 허용',
      '필수 조건 미충족 시 CTA 버튼을 비활성화(#E5E8EB)하여 오조작 방지',
    ],
    avoidPitfalls: [
      '선택 마케팅 동의를 필수 항목처럼 교묘하게 섞어 두는 다크 패턴',
      '약관 전문 보기 버튼이 없어 신뢰를 떨어뜨리는 구성',
    ],
    metricsTip: '약관 단계 이탈률과 [선택] 항목 동의율을 구분해 추적하세요.',
    reactCode: `import { useState } from 'react';

interface TermItem {
  id: string;
  label: string;
  required: boolean;
}

const TERMS: TermItem[] = [
  { id: 'service', label: '서비스 이용약관 동의', required: true },
  { id: 'privacy', label: '개인정보 수집 및 이용 동의', required: true },
  { id: 'marketing', label: '맞춤형 혜택 알림 수신 동의', required: false },
];

export function TermsAgreementSheet({ onAgree }: { onAgree?: () => void }) {
  const [checked, setChecked] = useState<Record<string, boolean>>({
    service: true,
    privacy: true,
    marketing: false,
  });

  const allChecked = TERMS.every((item) => checked[item.id]);
  const requiredSatisfied = TERMS.filter((t) => t.required).every((t) => checked[t.id]);

  const toggleAll = () => {
    const next = !allChecked;
    setChecked(Object.fromEntries(TERMS.map((item) => [item.id, next])));
  };

  const toggleOne = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="flex min-h-[380px] flex-col justify-between rounded-3xl bg-white p-6">
      <div>
        <button
          type="button"
          onClick={toggleAll}
          className="flex w-full items-center gap-3 rounded-2xl bg-[#F9FAFB] p-3.5 text-left"
        >
          <span
            className={\`flex h-5 w-5 items-center justify-center rounded-md text-xs font-bold \${
              allChecked ? 'bg-[#3182F6] text-white' : 'border border-[#D1D6DB] bg-white'
            }\`}
          >
            {allChecked ? '✓' : ''}
          </span>
          <span className="text-sm font-bold text-[#191F28]">전체 동의</span>
        </button>

        <ul className="mt-4 space-y-2.5 px-1">
          {TERMS.map((item) => {
            const isOn = Boolean(checked[item.id]);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => toggleOne(item.id)}
                  className="flex w-full items-center gap-3 py-1 text-left"
                >
                  <span
                    className={\`flex h-5 w-5 items-center justify-center rounded-md text-xs font-bold \${
                      isOn ? 'bg-[#3182F6] text-white' : 'border border-[#D1D6DB] bg-white'
                    }\`}
                  >
                    {isOn ? '✓' : ''}
                  </span>
                  <span className="text-xs font-medium text-[#4E5968]">
                    <strong className={item.required ? 'text-[#3182F6]' : 'text-[#8B95A1]'}>
                      {item.required ? '[필수] ' : '[선택] '}
                    </strong>
                    {item.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <button
        type="button"
        disabled={!requiredSatisfied}
        onClick={() => onAgree?.()}
        className={\`w-full rounded-2xl py-3.5 text-sm font-bold transition \${
          requiredSatisfied
            ? 'bg-[#3182F6] text-white hover:bg-[#1B64DA]'
            : 'cursor-not-allowed bg-[#E5E8EB] text-[#8B95A1]'
        }\`}
      >
        동의하고 시작
      </button>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .terms-card {
      max-width: 320px; padding: 24px; border-radius: 24px;
      background: #FFFFFF; font-family: -apple-system, BlinkMacSystemFont, "Noto Sans KR", sans-serif;
    }
    .terms-all {
      display: flex; align-items: center; gap: 10px; padding: 12px;
      background: #F9FAFB; border-radius: 14px; font-weight: 700; cursor: pointer;
    }
    .terms-list { list-style: none; padding: 8px 4px; margin: 12px 0 24px; }
    .terms-list li { display: flex; align-items: center; gap: 10px; padding: 8px 0; font-size: 13px; color: #4E5968; }
    .terms-btn {
      width: 100%; padding: 14px; border: 0; border-radius: 14px;
      background: #3182F6; color: #FFFFFF; font-size: 15px; font-weight: 700; cursor: pointer;
    }
    .terms-btn:disabled { background: #E5E8EB; color: #8B95A1; cursor: not-allowed; }
  </style>
</head>
<body>
  <div class="terms-card">
    <label class="terms-all"><input type="checkbox" id="all" /> 전체 동의</label>
    <ul class="terms-list">
      <li><input type="checkbox" class="item req" /> [필수] 서비스 이용약관</li>
      <li><input type="checkbox" class="item req" /> [필수] 개인정보 처리방침</li>
      <li><input type="checkbox" class="item" /> [선택] 혜택 알림 수신</li>
    </ul>
    <button class="terms-btn" id="submitBtn" disabled>동의하고 시작</button>
  </div>
  <script>
    const allBox = document.getElementById('all');
    const items = [...document.querySelectorAll('.item')];
    const reqs = [...document.querySelectorAll('.req')];
    const btn = document.getElementById('submitBtn');
    const sync = () => {
      allBox.checked = items.every(i => i.checked);
      btn.disabled = !reqs.every(r => r.checked);
    };
    allBox.onchange = () => { items.forEach(i => i.checked = allBox.checked); sync(); };
    items.forEach(i => i.onchange = sync);
  </script>
</body>
</html>`,
  },
  {
    id: 'profile',
    number: '07',
    title: '프로필 설정',
    englishTitle: 'Profile setup',
    microCopy: '나만의 첫 인상',
    stage: '개인화 (Personalization)',
    summary:
      '아바타 선택과 밑줄형(Underline) 닉네임 입력 필드를 통해 최소한의 마찰로 사용자 정체성을 설정하게 돕습니다.',
    whenToUse:
      '커뮤니티, 협업 툴, 개인화 피드가 핵심인 서비스에서 가입 직후 1~2개 프로필 요소만 빠르게 받을 때 사용합니다.',
    uxPrinciples: [
      '입력 필드는 한 번에 하나(예: 닉네임)에 집중하고 실시간 글자수/유효성 피드백 제공',
      '기본 아바타 + 사진 추가(+) 배지로 선택 부담 완화',
      '포커스 시 프라이머리 블루(#3182F6) 밑줄로 입력 위치 명확화',
    ],
    avoidPitfalls: [
      '생년월일, 성별, 자기소개, 관심사 10개를 한 화면에 요구하는 과도한 폼',
      '제출 버튼을 누른 뒤에야 중복/금칙어 오류를 알려주는 지연 검증',
    ],
    metricsTip: '프로필 설정 스텝 완료율과 소요 시간(평균 15초 이내 권장)을 체크하세요.',
    reactCode: `import { useState } from 'react';

export function ProfileSetupCard({ onSave }: { onSave?: (name: string) => void }) {
  const [nickname, setNickname] = useState('디자인하는우디');
  const [avatarIndex, setAvatarIndex] = useState(0);
  const colors = ['bg-[#3182F6]', 'bg-[#00B87C]', 'bg-[#FF9F0A]', 'bg-[#6B5CE7]'];

  const trimmed = nickname.trim();
  const isValid = trimmed.length >= 2 && trimmed.length <= 12;

  return (
    <div className="flex min-h-[380px] flex-col justify-between rounded-3xl bg-white p-6">
      <div className="flex flex-col items-center pt-4">
        <button
          type="button"
          onClick={() => setAvatarIndex((i) => (i + 1) % colors.length)}
          className="relative flex h-20 w-20 items-center justify-center rounded-full bg-[#E8F3FF] transition hover:scale-105"
          aria-label="프로필 색상 변경"
        >
          <div className={\`h-10 w-10 rounded-full \${colors[avatarIndex]}\`} />
          <span className="absolute bottom-0 right-0 flex h-7 w-7 items-center justify-center rounded-full bg-[#3182F6] text-base font-bold text-white ring-2 ring-white">
            +
          </span>
        </button>

        <div className="mt-8 w-full">
          <input
            type="text"
            value={nickname}
            maxLength={12}
            onChange={(e) => setNickname(e.target.value)}
            placeholder="닉네임을 입력하세요"
            className="w-full border-b-2 border-[#3182F6] pb-2 text-center text-lg font-bold text-[#191F28] outline-none placeholder:text-[#B0B8C1]"
          />
          <p className={\`mt-2 text-center text-xs font-medium \${isValid ? 'text-[#3182F6]' : 'text-[#F04452]'}\`}>
            {isValid ? \`사용 가능한 닉네임이에요 (\${trimmed.length}/12)\` : '2~12자 이내로 입력해 주세요'}
          </p>
        </div>
      </div>

      <button
        type="button"
        disabled={!isValid}
        onClick={() => onSave?.(trimmed)}
        className="w-full rounded-2xl bg-[#3182F6] py-3.5 text-sm font-bold text-white transition hover:bg-[#1B64DA] disabled:bg-[#E5E8EB] disabled:text-[#8B95A1]"
      >
        프로필 저장하기
      </button>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .profile-card {
      max-width: 320px; padding: 28px 24px; border-radius: 24px; background: #FFFFFF;
      text-align: center; font-family: -apple-system, BlinkMacSystemFont, "Noto Sans KR", sans-serif;
    }
    .avatar {
      position: relative; width: 76px; height: 76px; margin: 0 auto 24px;
      border-radius: 9999px; background: #E8F3FF; display: flex; align-items: center; justify-content: center;
    }
    .avatar-plus {
      position: absolute; right: 0; bottom: 0; width: 24px; height: 24px;
      border-radius: 9999px; background: #3182F6; color: #FFFFFF; font-weight: 700; line-height: 24px;
    }
    .name-input {
      width: 100%; border: 0; border-bottom: 2px solid #3182F6; padding: 8px 4px;
      text-align: center; font-size: 17px; font-weight: 700; color: #191F28; outline: none;
    }
    .hint { font-size: 12px; color: #3182F6; margin: 8px 0 24px; }
    .save-btn {
      width: 100%; padding: 14px; border: 0; border-radius: 14px;
      background: #3182F6; color: #FFFFFF; font-weight: 700; cursor: pointer;
    }
  </style>
</head>
<body>
  <div class="profile-card">
    <div class="avatar"><span class="avatar-plus">+</span></div>
    <input class="name-input" id="nick" value="디자인하는우디" maxlength="12" />
    <p class="hint" id="hint">사용 가능한 닉네임이에요</p>
    <button class="save-btn" onclick="alert('저장 완료!')">프로필 저장하기</button>
  </div>
  <script>
    const input = document.getElementById('nick');
    const hint = document.getElementById('hint');
    input.oninput = () => {
      const len = input.value.trim().length;
      hint.textContent = len >= 2 ? '사용 가능한 닉네임이에요 (' + len + '/12)' : '2자 이상 입력해 주세요';
      hint.style.color = len >= 2 ? '#3182F6' : '#F04452';
    };
  </script>
</body>
</html>`,
  },
  {
    id: 'skeleton',
    number: '08',
    title: '스켈레톤',
    englishTitle: 'Skeleton',
    microCopy: '불러오는 중',
    stage: '로딩 UX (Perceived Speed)',
    summary:
      '초기 데이터 패칭 동안 스피너 대신 실제 콘텐츠와 동일한 레이아웃 윤곽에 부드러운 쉬머(Shimmer) 애니메이션을 적용해 체감 대기 시간을 줄입니다.',
    whenToUse:
      '온보딩 직후 개인화 피드, 리스트, 대시보드 카드를 서버에서 처음 불러올 때(300ms 이상 지연 예상 시) 사용합니다.',
    uxPrinciples: [
      '실제 로드될 카드의 아이콘·제목·부제목 비율과 일치하는 플레이스홀더 배치',
      '좌에서 우로 흐르는 은은한 그라데이션 쉬머로 진행 중임을 암시',
      '로딩 완료 시 레이아웃 점프(CLS) 없이 자연스럽게 콘텐츠로 교체',
    ],
    avoidPitfalls: [
      '100ms 미만의 초고속 응답에도 스켈레톤이 깜빡이며 노출되는 현상',
      '실제 화면 구조와 전혀 다른 모양의 스켈레톤 사용',
    ],
    metricsTip: 'CLS(Cumulative Layout Shift) 0.1 이하 유지 여부와 이탈률을 확인하세요.',
    reactCode: `import { useEffect, useState } from 'react';

const ITEMS = [
  { id: 1, title: '오늘의 추천 워크스페이스', subtitle: '방금 업데이트된 3개의 템플릿' },
  { id: 2, title: '초기 설정 체크리스트', subtitle: '남은 단계 1개만 완료하면 끝나요' },
];

export function SkeletonFeed() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!loading) return;
    const timer = window.setTimeout(() => setLoading(false), 1600);
    return () => window.clearTimeout(timer);
  }, [loading]);

  return (
    <div className="flex min-h-[380px] flex-col justify-between rounded-3xl bg-white p-6">
      <div>
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-[#8B95A1]">
            {loading ? '불러오는 중' : '불러오기 완료'}
          </span>
          <button
            type="button"
            onClick={() => setLoading(true)}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-xs font-semibold text-[#4E5968]"
          >
            로딩 재현
          </button>
        </div>

        <div className="mt-5 space-y-3.5">
          {loading
            ? [0, 1, 2].map((row) => (
                <div key={row} className="flex items-center gap-3 rounded-2xl bg-[#F9FAFB] p-3">
                  <div className="h-11 w-11 shrink-0 animate-pulse rounded-xl bg-[#E5E8EB]" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3.5 w-3/4 animate-pulse rounded-full bg-[#E5E8EB]" />
                    <div className="h-3 w-1/2 animate-pulse rounded-full bg-[#EEF1F4]" />
                  </div>
                </div>
              ))
            : ITEMS.map((item) => (
                <div key={item.id} className="flex items-center gap-3 rounded-2xl bg-[#F9FAFB] p-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F3FF] text-sm font-bold text-[#3182F6]">
                    {item.id}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#191F28]">{item.title}</p>
                    <p className="text-xs text-[#4E5968]">{item.subtitle}</p>
                  </div>
                </div>
              ))}
        </div>
      </div>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .sk-wrap {
      max-width: 320px; padding: 24px; border-radius: 24px; background: #FFFFFF;
      font-family: -apple-system, BlinkMacSystemFont, "Noto Sans KR", sans-serif;
    }
    .sk-row { display: flex; gap: 12px; align-items: center; margin-top: 14px; }
    .sk-box, .sk-line {
      background: linear-gradient(90deg, #EEF1F4 25%, #F8FAFC 50%, #EEF1F4 75%);
      background-size: 200% 100%;
      animation: shimmer 1.4s infinite linear;
    }
    .sk-box { width: 44px; height: 44px; border-radius: 12px; flex-shrink: 0; }
    .sk-lines { flex: 1; }
    .sk-line { height: 12px; border-radius: 9999px; margin-bottom: 8px; }
    .sk-line.short { width: 60%; margin-bottom: 0; }
    @keyframes shimmer {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }
  </style>
</head>
<body>
  <div class="sk-wrap">
    <span style="font-size:12px;color:#8B95A1;">불러오는 중</span>
    <div class="sk-row">
      <div class="sk-box"></div>
      <div class="sk-lines"><div class="sk-line"></div><div class="sk-line short"></div></div>
    </div>
    <div class="sk-row">
      <div class="sk-box"></div>
      <div class="sk-lines"><div class="sk-line"></div><div class="sk-line short"></div></div>
    </div>
  </div>
</body>
</html>`,
  },
  {
    id: 'welcome',
    number: '09',
    title: '웰컴 화면',
    englishTitle: 'Welcome screen',
    microCopy: '환영의 첫 인사',
    stage: '완료 전환 (Activation)',
    summary:
      '가입과 초기 설정을 모두 마친 사용자에게 경쾌한 콘페티 축하 연출과 함께 "환영해요!" 메시지를 전하고 메인 서비스로 연결합니다.',
    whenToUse:
      '회원가입, 결제 등록, 초기 온보딩 플로우의 마지막 마침표로 성취감과 다음 행동(시작하기)을 연결할 때 사용합니다.',
    uxPrinciples: [
      '과하지 않은 가벼운 콘페티 모션(1.5초 이내)으로 긍정적 감정 피크 생성',
      '사용자가 방금 완료한 상태(예: 닉네임 반영)를 짧게 환기',
      '단일 프라이머리 버튼("시작하기")으로 메인 행동 유도',
    ],
    avoidPitfalls: [
      '축하 화면 뒤에 또 다른 설문이나 팝업을 덧붙여 모멘텀을 끊는 행위',
      '모션이 무한 반복되어 시선을 분산시키는 과도한 애니메이션',
    ],
    metricsTip: '온보딩 완료 후 첫 핵심 행동(Aha! Moment) 도달 시간을 측정하세요.',
    reactCode: `import { useState } from 'react';

const CONFETTI = [
  { left: '16%', color: '#3182F6', delay: '0s' },
  { left: '28%', color: '#FF5A5F', delay: '0.1s' },
  { left: '44%', color: '#FFB400', delay: '0.05s' },
  { left: '62%', color: '#00B87C', delay: '0.15s' },
  { left: '78%', color: '#3182F6', delay: '0.08s' },
  { left: '86%', color: '#FF9F0A', delay: '0.18s' },
];

export function WelcomeCelebration({ userName = '우디', onStart }: { userName?: string; onStart?: () => void }) {
  const [burstKey, setBurstKey] = useState(0);

  return (
    <div className="relative flex min-h-[380px] flex-col items-center justify-center overflow-hidden rounded-3xl bg-white p-6 text-center">
      <div key={burstKey} className="pointer-events-none absolute inset-x-0 top-6">
        {CONFETTI.map((item, idx) => (
          <span
            key={idx}
            style={{ left: item.left, backgroundColor: item.color, animationDelay: item.delay }}
            className="absolute top-0 h-2.5 w-2.5 animate-bounce rounded-sm"
          />
        ))}
      </div>

      <h2 className="text-2xl font-extrabold tracking-tight text-[#191F28]">환영해요!</h2>
      <p className="mt-2 text-sm text-[#4E5968]">
        {userName}님을 위한 첫 화면 준비가 모두 끝났어요.
      </p>

      <div className="mt-8 w-full space-y-2">
        <button
          type="button"
          onClick={() => onStart?.()}
          className="w-full rounded-2xl bg-[#3182F6] py-3.5 text-sm font-bold text-white transition hover:bg-[#1B64DA]"
        >
          시작하기
        </button>
        <button
          type="button"
          onClick={() => setBurstKey((k) => k + 1)}
          className="w-full rounded-xl py-2 text-xs font-semibold text-[#8B95A1] hover:text-[#4E5968]"
        >
          축하 효과 다시 보기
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
    .welcome-card {
      position: relative; max-width: 320px; padding: 48px 24px 28px; border-radius: 24px;
      background: #FFFFFF; text-align: center; overflow: hidden;
      font-family: -apple-system, BlinkMacSystemFont, "Noto Sans KR", sans-serif;
    }
    .dot {
      position: absolute; width: 8px; height: 8px; border-radius: 2px;
      animation: drop 1.4s ease-out forwards;
    }
    .welcome-title { font-size: 24px; font-weight: 800; color: #191F28; margin: 12px 0 8px; }
    .welcome-desc { font-size: 13px; color: #4E5968; margin: 0 0 28px; }
    .start-btn {
      width: 100%; padding: 14px; border: 0; border-radius: 14px;
      background: #3182F6; color: #FFFFFF; font-size: 15px; font-weight: 700; cursor: pointer;
    }
    @keyframes drop {
      0% { transform: translateY(-10px) rotate(0deg); opacity: 1; }
      100% { transform: translateY(90px) rotate(220deg); opacity: 0; }
    }
  </style>
</head>
<body>
  <div class="welcome-card">
    <span class="dot" style="left:18%;top:18px;background:#3182F6"></span>
    <span class="dot" style="left:36%;top:10px;background:#FF5A5F"></span>
    <span class="dot" style="left:64%;top:14px;background:#FFB400"></span>
    <span class="dot" style="left:82%;top:22px;background:#00B87C"></span>
    <h2 class="welcome-title">환영해요!</h2>
    <p class="welcome-desc">모든 준비가 끝났어요. 지금 바로 시작해 보세요.</p>
    <button class="start-btn" onclick="alert('메인 화면으로 이동합니다!')">시작하기</button>
  </div>
</body>
</html>`,
  },
];
