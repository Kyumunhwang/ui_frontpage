export type ButtonStateId =
  | 'default'
  | 'hover'
  | 'pressed'
  | 'focus'
  | 'disabled'
  | 'loading'
  | 'success'
  | 'error'
  | 'selected';

export interface CssTokenItem {
  label: string;
  value: string;
  swatch?: string;
}

export interface ButtonStatePattern {
  id: ButtonStateId;
  number: string;
  titleKo: string;
  titleEn: string;
  categoryLabel: string;
  summary: string;
  description: string;
  cssTokens: CssTokenItem[];
  accessibility: {
    role: string;
    attributes: string[];
    keyboard: string;
    contrastNote: string;
  };
  uxGuidelines: {
    timingNote: string;
    doList: string[];
    dontList: string[];
  };
  codeSnippets: {
    reactTailwind: string;
    htmlCssJs: string;
  };
}

export const BUTTON_STATE_PATTERNS: ButtonStatePattern[] = [
  {
    id: 'default',
    number: '01',
    titleKo: '기본',
    titleEn: 'Default',
    categoryLabel: '대기 상태',
    summary: '사용자의 시선을 끄는 가장 명확한 기본 클릭 유도 상태',
    description:
      '버튼이 클릭 가능한 요소임을 즉각 인지시키는 초기 상태입니다. 높은 명도 대비의 프라이머리 블루(#3182F6)와 미세한 그림자를 통해 평면적 레이아웃 위에서 행동 유도성(Affordance)을 확보합니다.',
    cssTokens: [
      { label: 'Background', value: '#3182F6', swatch: '#3182F6' },
      { label: 'Text', value: '#FFFFFF', swatch: '#FFFFFF' },
      { label: 'Radius', value: '12px (rounded-xl)' },
      { label: 'Shadow', value: '0 4px 12px rgba(49, 130, 246, 0.24)' },
      { label: 'Cursor', value: 'pointer' },
    ],
    accessibility: {
      role: 'button (네이티브 <button type="button"> 권장)',
      attributes: ['type="button" (폼 제출 의도가 아닐 때 필수)'],
      keyboard: 'Tab으로 포커스 이동, Enter 또는 Space로 실행',
      contrastNote: '#FFFFFF 텍스트 / #3182F6 배경 대비율 약 3.68:1 (큰 굵은 텍스트 기준 AA 충족, 15px Bold 이상 권장)',
    },
    uxGuidelines: {
      timingNote: '전환 기본값: transition: all 150ms cubic-bezier(0.2, 0, 0, 1)',
      doList: [
        '행동을 직관적으로 예측할 수 있는 동사/명사형 레이블("확인", "저장하기")을 사용하세요.',
        '한 화면의 주요 영역에는 프라이머리 기본 버튼을 1개만 배치해 시선 분산을 막으세요.',
        '최소 터치 타깃 44×44px 이상(모바일 기준)을 확보하세요.',
      ],
      dontList: [
        '클릭 가능한 요소에 <div>나 <span>을 사용해 키보드 접근성을 잃지 마세요.',
        '기본 상태에서 과도한 네온 그림자나 반복 애니메이션을 넣지 마세요.',
      ],
    },
    codeSnippets: {
      reactTailwind: `import React from 'react';

interface PrimaryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
}

export function DefaultButton({
  children = '확인',
  className = '',
  ...props
}: PrimaryButtonProps) {
  return (
    <button
      type="button"
      className={\`inline-flex min-h-[44px] min-w-[116px] items-center justify-center rounded-xl bg-[#3182F6] px-6 py-2.5 text-[15px] font-semibold tracking-[-0.01em] text-white shadow-[0_4px_12px_rgba(49,130,246,0.24)] transition-all duration-150 ease-out hover:bg-[#1B64DA] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3182F6] focus-visible:ring-offset-2 \${className}\`}
      {...props}
    >
      {children}
    </button>
  );
}`,
      htmlCssJs: `<button type="button" class="btn-primary">확인</button>

<style>
  .btn-primary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 116px;
    min-height: 44px;
    padding: 10px 24px;
    border: none;
    border-radius: 12px;
    background-color: #3182f6;
    color: #ffffff;
    font-size: 15px;
    font-weight: 600;
    letter-spacing: -0.01em;
    box-shadow: 0 4px 12px rgba(49, 130, 246, 0.24);
    cursor: pointer;
    transition: background-color 150ms ease, transform 120ms ease, box-shadow 150ms ease;
  }
</style>`,
    },
  },
  {
    id: 'hover',
    number: '02',
    titleKo: '호버',
    titleEn: 'Hover',
    categoryLabel: '포인터 반응',
    summary: '마우스 커서 진입 시 즉각적인 반응성을 알리는 피드백 상태',
    description:
      '포인터가 버튼 영역에 올라왔을 때 배경색을 한 톤 깊게(#1B64DA) 낮추고 그림자와 미세한 상향 이동(-1px)을 주어 버튼이 입력에 반응하고 있음을 전달합니다.',
    cssTokens: [
      { label: 'Background', value: '#1B64DA', swatch: '#1B64DA' },
      { label: 'Text', value: '#FFFFFF', swatch: '#FFFFFF' },
      { label: 'Transform', value: 'translateY(-1px)' },
      { label: 'Shadow', value: '0 8px 18px rgba(27, 100, 218, 0.28)' },
      { label: 'Transition', value: '150ms cubic-bezier(0.2, 0, 0, 1)' },
    ],
    accessibility: {
      role: 'button (마우스 및 포인터 장치 전용 보조 피드백)',
      attributes: ['@media (hover: hover) 환경에서 최적 동작'],
      keyboard: '터치 기기에서는 hover가 고착되지 않도록 미디어 쿼리 고려',
      contrastNote: '#FFFFFF / #1B64DA 대비율 약 5.29:1로 WCAG AA 일반 텍스트 기준까지 완벽 충족',
    },
    uxGuidelines: {
      timingNote: '진입 150ms ease-out / 이탈 시 부드러운 복귀로 어색함 방지',
      doList: [
        '색상 명도 변화와 함께 cursor: pointer를 명확히 지정하세요.',
        '레이아웃 시프트가 발생하지 않도록 transform과 box-shadow만 변경하세요.',
      ],
      dontList: [
        '호버 시 버튼의 width나 padding을 변경해 주변 요소가 밀리게 만들지 마세요.',
        '모바일 터치 전용 환경에서 hover 상태에 핵심 정보를 숨기지 마세요.',
      ],
    },
    codeSnippets: {
      reactTailwind: `import React from 'react';

export function HoverButton({
  label = '확인',
  onClick,
}: {
  label?: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex min-h-[44px] min-w-[116px] items-center justify-center rounded-xl bg-[#3182F6] px-6 py-2.5 text-[15px] font-semibold text-white shadow-[0_4px_12px_rgba(49,130,246,0.24)] transition-all duration-150 ease-out hover:-translate-y-0.5 hover:bg-[#1B64DA] hover:shadow-[0_8px_18px_rgba(27,100,218,0.28)] active:translate-y-0 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3182F6] focus-visible:ring-offset-2"
    >
      {label}
    </button>
  );
}`,
      htmlCssJs: `<button type="button" class="btn-hover-demo">확인</button>

<style>
  .btn-hover-demo {
    min-width: 116px;
    min-height: 44px;
    padding: 10px 24px;
    border: none;
    border-radius: 12px;
    background-color: #3182f6;
    color: #ffffff;
    font-size: 15px;
    font-weight: 600;
    box-shadow: 0 4px 12px rgba(49, 130, 246, 0.24);
    cursor: pointer;
    transition: background-color 150ms ease-out, transform 150ms ease-out, box-shadow 150ms ease-out;
  }

  @media (hover: hover) {
    .btn-hover-demo:hover {
      background-color: #1b64da;
      transform: translateY(-1px);
      box-shadow: 0 8px 18px rgba(27, 100, 218, 0.28);
    }
  }
</style>`,
    },
  },
  {
    id: 'pressed',
    number: '03',
    titleKo: '눌림',
    titleEn: 'Pressed',
    categoryLabel: '물리적 피드백',
    summary: '클릭·터치 순간 물리적으로 눌리는 촉각적 피드백',
    description:
      '사용자가 버튼을 누르는 순간(Active) 크기를 96%로 미세하게 축소하고 그림자 깊이를 줄여 실제 물리 버튼을 누르는 듯한 탄력 있는 손맛을 제공합니다.',
    cssTokens: [
      { label: 'Background', value: '#195EC8', swatch: '#195EC8' },
      { label: 'Scale', value: 'scale(0.96)' },
      { label: 'Shadow', value: '0 1px 4px rgba(25, 94, 200, 0.24)' },
      { label: 'Duration', value: '90ms ~ 120ms' },
      { label: 'Cursor', value: 'pointer' },
    ],
    accessibility: {
      role: 'button (마우스 다운 및 키보드 Space/Enter 누름 시 활성)',
      attributes: ['prefers-reduced-motion: reduce 환경에서는 스케일 축소 최소화 권장'],
      keyboard: 'Space 키를 누르고 있는 동안에도 눌림 시각 피드백이 유지되도록 상태 동기화 가능',
      contrastNote: '더 진해진 블루(#195EC8)로 대비율 약 5.91:1 유지',
    },
    uxGuidelines: {
      timingNote: '눌림 진입은 빠르게(90ms), 복원은 탄성 있게(150ms) 설정',
      doList: [
        '모바일 터치 환경에서 탭 반응 지연(300ms) 없이 즉각적인 눌림을 보여주세요.',
        'scale 값은 0.95 ~ 0.97 범위로 절제해 텍스트 번짐을 방지하세요.',
      ],
      dontList: [
        '0.85 이하의 과도한 축소로 레이아웃이 비어 보이게 만들지 마세요.',
        '비활성(disabled) 상태의 버튼에서 active 스케일이 작동하지 않도록 막으세요.',
      ],
    },
    codeSnippets: {
      reactTailwind: `import React from 'react';

export function PressedButton({
  label = '확인',
  onClick,
}: {
  label?: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex min-h-[44px] min-w-[116px] select-none items-center justify-center rounded-xl bg-[#3182F6] px-6 py-2.5 text-[15px] font-semibold text-white shadow-[0_4px_12px_rgba(49,130,246,0.24)] transition-all duration-100 ease-out hover:bg-[#1B64DA] active:scale-[0.96] active:bg-[#195EC8] active:shadow-[0_1px_4px_rgba(25,94,200,0.24)] motion-reduce:active:scale-100"
    >
      {label}
    </button>
  );
}`,
      htmlCssJs: `<button type="button" class="btn-pressed">확인</button>

<style>
  .btn-pressed {
    min-width: 116px;
    min-height: 44px;
    padding: 10px 24px;
    border: none;
    border-radius: 12px;
    background-color: #3182f6;
    color: #ffffff;
    font-size: 15px;
    font-weight: 600;
    box-shadow: 0 4px 12px rgba(49, 130, 246, 0.24);
    cursor: pointer;
    user-select: none;
    transition: transform 100ms ease-out, background-color 100ms ease-out, box-shadow 100ms ease-out;
  }

  .btn-pressed:hover {
    background-color: #1b64da;
  }

  .btn-pressed:active {
    background-color: #195ec8;
    transform: scale(0.96);
    box-shadow: 0 1px 4px rgba(25, 94, 200, 0.24);
  }
</style>`,
    },
  },
  {
    id: 'focus',
    number: '04',
    titleKo: '포커스',
    titleEn: 'Focus',
    categoryLabel: '키보드 접근성',
    summary: 'Tab 키 탐색 시 현재 선택된 버튼을 명확히 알리는 이중 포커스 링',
    description:
      '마우스를 사용하지 않는 키보드 및 스크린 리더 사용자를 위해 버튼 외곽에 2px 흰색 오프셋과 #3182F6 포커스 링을 선명하게 표시합니다. 마우스 클릭 시에는 불필요한 링이 뜨지 않도록 :focus-visible을 사용합니다.',
    cssTokens: [
      { label: 'Ring Color', value: '#3182F6 (2px solid)', swatch: '#3182F6' },
      { label: 'Ring Offset', value: '2px (#FFFFFF)', swatch: '#FFFFFF' },
      { label: 'Pseudo-class', value: ':focus-visible' },
      { label: 'Outline', value: 'none (커스텀 링 사용)' },
      { label: 'Key Trigger', value: 'Tab / Shift + Tab' },
    ],
    accessibility: {
      role: 'button (WCAG 2.2 Focus Appearance 권고 충족)',
      attributes: ['focus-visible:ring-2', 'focus-visible:ring-offset-2'],
      keyboard: 'Tab으로 다음 버튼 이동, Shift+Tab으로 이전 버튼 이동, Enter/Space로 실행',
      contrastNote: '흰색 오프셋(2px) 덕분에 파란색 버튼 자체와 포커스 링이 겹치지 않고 3:1 이상 대비 확보',
    },
    uxGuidelines: {
      timingNote: '포커스 링은 지연 없이 즉시(0ms~80ms) 나타나야 탐색 흐름이 끊기지 않음',
      doList: [
        ':focus 대신 :focus-visible(Tailwind의 focus-visible:)을 사용해 마우스 클릭 노이즈를 제거하세요.',
        '배경색과 버튼색이 같다면 반드시 ring-offset을 두어 경계를 분리하세요.',
      ],
      dontList: [
        '미관을 이유로 outline: none만 선언하고 대체 포커스 스타일을 생략하지 마세요.',
        '부모 컨테이너의 overflow: hidden으로 포커스 링이 잘리지 않도록 여백을 확보하세요.',
      ],
    },
    codeSnippets: {
      reactTailwind: `import React from 'react';

export function FocusButtonGroup({
  onCancel,
  onConfirm,
}: {
  onCancel?: () => void;
  onConfirm?: () => void;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <button
        type="button"
        onClick={onCancel}
        className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#F2F4F6] px-5 py-2.5 text-[15px] font-semibold text-[#4E5968] transition-colors hover:bg-[#E5E8EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3182F6] focus-visible:ring-offset-2"
      >
        취소
      </button>
      <button
        type="button"
        onClick={onConfirm}
        className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#3182F6] px-6 py-2.5 text-[15px] font-semibold text-white shadow-[0_4px_12px_rgba(49,130,246,0.24)] transition-colors hover:bg-[#1B64DA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3182F6] focus-visible:ring-offset-2"
      >
        확인
      </button>
    </div>
  );
}`,
      htmlCssJs: `<div class="btn-group">
  <button type="button" class="btn-secondary">취소</button>
  <button type="button" class="btn-primary">확인</button>
</div>

<style>
  .btn-group {
    display: inline-flex;
    gap: 10px;
  }

  .btn-secondary,
  .btn-primary {
    min-height: 44px;
    padding: 10px 22px;
    border: none;
    border-radius: 12px;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 150ms ease, box-shadow 150ms ease;
  }

  .btn-secondary {
    background-color: #f2f4f6;
    color: #4e5968;
  }

  .btn-primary {
    background-color: #3182f6;
    color: #ffffff;
  }

  .btn-secondary:focus-visible,
  .btn-primary:focus-visible {
    outline: none;
    box-shadow: 0 0 0 2px #ffffff, 0 0 0 4px #3182f6;
  }
</style>`,
    },
  },
  {
    id: 'disabled',
    number: '05',
    titleKo: '비활성',
    titleEn: 'Disabled',
    categoryLabel: '조건 미충족',
    summary: '선행 입력이나 권한 조건이 충족되지 않아 클릭이 제한된 상태',
    description:
      '이메일 형식 입력 등 필수 조건이 충족되기 전까지 버튼의 채도와 명암을 낮춰(#E5E8EB 배경, #B0B8C1 텍스트) 현재 상호작용할 수 없음을 명확히 전달합니다.',
    cssTokens: [
      { label: 'Background', value: '#E5E8EB', swatch: '#E5E8EB' },
      { label: 'Text', value: '#B0B8C1', swatch: '#B0B8C1' },
      { label: 'Shadow', value: 'none' },
      { label: 'Cursor', value: 'not-allowed' },
      { label: 'Attribute', value: 'disabled / aria-disabled' },
    ],
    accessibility: {
      role: 'button (네이티브 disabled 속성으로 포커스 및 클릭 원천 차단)',
      attributes: ['disabled={isDisabled}', 'aria-disabled={isDisabled}'],
      keyboard: 'disabled 속성이 부여되면 Tab 순서에서 제외됨 (툴팁 안내가 필요하면 aria-disabled만 사용)',
      contrastNote: '비활성 UI 컴포넌트는 WCAG 2.1 대비율 예외 대상이나, 레이블 가독성을 위해 #B0B8C1 이상 유지',
    },
    uxGuidelines: {
      timingNote: '조건 충족 시 200ms 부드러운 색상 전환으로 활성화 시점을 인지시킴',
      doList: [
        '버튼이 왜 비활성화되었는지 인접 입력 필드나 안내 문구로 즉시 알 수 있게 하세요.',
        '비활성 상태에서는 hover나 active 애니메이션이 작동하지 않도록 차단하세요.',
      ],
      dontList: [
        '아무 설명 없이 버튼만 회색으로 막아두고 사용자가 이유를 추측하게 만들지 마세요.',
        '비활성 버튼에 그림자를 남겨 클릭 가능한 것처럼 오해시키지 마세요.',
      ],
    },
    codeSnippets: {
      reactTailwind: `import React, { useState } from 'react';

export function EmailSubmitForm() {
  const [email, setEmail] = useState('');
  const isValidEmail = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.trim());

  return (
    <div className="flex w-full max-w-[240px] flex-col gap-2.5">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="이메일"
        aria-label="이메일"
        className="w-full rounded-xl border border-[#E5E8EB] bg-white px-3.5 py-2.5 text-sm text-[#191F28] placeholder:text-[#8B95A1] focus:border-[#3182F6] focus:outline-none"
      />
      <button
        type="button"
        disabled={!isValidEmail}
        aria-disabled={!isValidEmail}
        className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#3182F6] px-5 py-2.5 text-[15px] font-semibold text-white shadow-[0_4px_12px_rgba(49,130,246,0.24)] transition-all duration-200 hover:bg-[#1B64DA] active:scale-[0.97] disabled:cursor-not-allowed disabled:bg-[#E5E8EB] disabled:text-[#B0B8C1] disabled:shadow-none disabled:active:scale-100"
      >
        다음
      </button>
    </div>
  );
}`,
      htmlCssJs: `<div class="form-stack">
  <input id="emailInput" type="email" placeholder="이메일" aria-label="이메일" />
  <button id="nextBtn" type="button" class="btn-submit" disabled aria-disabled="true">다음</button>
</div>

<style>
  .form-stack {
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 240px;
  }

  .form-stack input {
    padding: 10px 14px;
    border: 1px solid #e5e8eb;
    border-radius: 12px;
    font-size: 14px;
  }

  .btn-submit {
    min-height: 44px;
    border: none;
    border-radius: 12px;
    background-color: #3182f6;
    color: #ffffff;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 200ms ease, color 200ms ease;
  }

  .btn-submit:disabled {
    background-color: #e5e8eb;
    color: #b0b8c1;
    cursor: not-allowed;
    box-shadow: none;
  }
</style>

<script>
  const input = document.getElementById('emailInput');
  const btn = document.getElementById('nextBtn');
  input.addEventListener('input', (e) => {
    const valid = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(e.target.value.trim());
    btn.disabled = !valid;
    btn.setAttribute('aria-disabled', String(!valid));
  });
</script>`,
    },
  },
  {
    id: 'loading',
    number: '06',
    titleKo: '로딩',
    titleEn: 'Loading',
    categoryLabel: '비동기 처리',
    summary: '서버 요청 처리 중 중복 제출을 막고 진행 중임을 알리는 상태',
    description:
      '비동기 API 호출 중 회전하는 원형 스피너와 진행 문구("저장 중")를 함께 표시해 시스템이 멈추지 않았음을 알리고, 중복 클릭으로 인한 이중 결제/중복 저장 사고를 방지합니다.',
    cssTokens: [
      { label: 'Background', value: '#3182F6 (또는 #4E96F7)', swatch: '#3182F6' },
      { label: 'Spinner', value: '16px SVG / animate-spin' },
      { label: 'ARIA', value: 'aria-busy="true"' },
      { label: 'Pointer', value: 'cursor: wait / progress' },
      { label: 'Width Lock', value: 'min-w 고정 (레이아웃 흔들림 방지)' },
    ],
    accessibility: {
      role: 'button + 상태 알림(aria-busy)',
      attributes: ['aria-busy={isLoading}', 'disabled={isLoading} 또는 클릭 가드'],
      keyboard: '로딩 중에는 Enter/Space 재호출을 무시해 중복 요청 차단',
      contrastNote: '스피너 트랙(white/30)과 인디케이터(white)의 명도 차로 회전 인지성 확보',
    },
    uxGuidelines: {
      timingNote: '스피너 회전 속도: 0.8s ~ 1s linear infinite / 최소 표시 시간 400ms 권장',
      doList: [
        '버튼 텍스트가 바뀌어도 버튼 너비가 급격히 줄어들지 않도록 min-width를 유지하세요.',
        '진행 중인 동작을 설명하는 현재진행형 동사("저장 중", "결제 진행 중")를 사용하세요.',
      ],
      dontList: [
        '로딩 중에 또 클릭할 수 있게 두어 중복 API 요청을 유발하지 마세요.',
        '텍스트 없이 스피너만 남겨 무엇을 기다리는지 모호하게 만들지 마세요.',
      ],
    },
    codeSnippets: {
      reactTailwind: `import React, { useState } from 'react';

export function LoadingButton() {
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = () => {
    if (isLoading) return;
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleSave}
      disabled={isLoading}
      aria-busy={isLoading}
      className="inline-flex min-h-[44px] min-w-[128px] items-center justify-center gap-2 rounded-xl bg-[#3182F6] px-6 py-2.5 text-[15px] font-semibold text-white shadow-[0_4px_12px_rgba(49,130,246,0.24)] transition-all duration-150 hover:bg-[#1B64DA] disabled:cursor-wait disabled:bg-[#3182F6]/90"
    >
      {isLoading ? (
        <>
          <span
            aria-hidden="true"
            className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
          />
          <span>저장 중</span>
        </>
      ) : (
        <span>저장하기</span>
      )}
    </button>
  );
}`,
      htmlCssJs: `<button id="saveBtn" type="button" class="btn-loading" aria-busy="false">
  <span class="spinner" aria-hidden="true"></span>
  <span class="btn-text">저장하기</span>
</button>

<style>
  .btn-loading {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-width: 128px;
    min-height: 44px;
    padding: 10px 24px;
    border: none;
    border-radius: 12px;
    background-color: #3182f6;
    color: #ffffff;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
  }

  .btn-loading[aria-busy="true"] {
    cursor: wait;
    opacity: 0.92;
  }

  .spinner {
    display: none;
    width: 16px;
    height: 16px;
    border: 2px solid rgba(255, 255, 255, 0.35);
    border-top-color: #ffffff;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  .btn-loading[aria-busy="true"] .spinner {
    display: inline-block;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }
</style>

<script>
  const saveBtn = document.getElementById('saveBtn');
  saveBtn.addEventListener('click', () => {
    if (saveBtn.getAttribute('aria-busy') === 'true') return;
    saveBtn.setAttribute('aria-busy', 'true');
    saveBtn.disabled = true;
    saveBtn.querySelector('.btn-text').textContent = '저장 중';
    setTimeout(() => {
      saveBtn.setAttribute('aria-busy', 'false');
      saveBtn.disabled = false;
      saveBtn.querySelector('.btn-text').textContent = '저장하기';
    }, 2000);
  });
</script>`,
    },
  },
  {
    id: 'success',
    number: '07',
    titleKo: '성공',
    titleEn: 'Success',
    categoryLabel: '완료 피드백',
    summary: '작업 완료를 긍정적 그린 컬러와 체크 아이콘으로 즉각 확신시키는 상태',
    description:
      '저장·복사·제출 등 사용자의 요청이 성공적으로 처리되었을 때 별도 모달 없이 버튼 자체가 에메랄드 그린(#00B36B)과 체크 아이콘("✓ 저장됨")으로 전환되어 경쾌한 완료 피드백을 제공합니다.',
    cssTokens: [
      { label: 'Background', value: '#00B36B', swatch: '#00B36B' },
      { label: 'Text', value: '#FFFFFF', swatch: '#FFFFFF' },
      { label: 'Shadow', value: '0 4px 12px rgba(0, 179, 107, 0.24)' },
      { label: 'Icon', value: 'Check (16px, strokeWidth 2.5)' },
      { label: 'Live Region', value: 'aria-live="polite"' },
    ],
    accessibility: {
      role: 'button + 상태 변경 알림',
      attributes: ['aria-live="polite" (텍스트 변경을 스크린 리더가 자연스럽게 안내)'],
      keyboard: '완료 직후 포커스가 유실되지 않도록 버튼 요소 자체를 유지',
      contrastNote: '색각 이상 사용자를 위해 색상(#00B36B)과 함께 체크 아이콘 + 완료 문구를 반드시 병기',
    },
    uxGuidelines: {
      timingNote: '완료 상태는 1.5s ~ 2.5s 유지 후 필요 시 기본 상태로 자동 복귀',
      doList: [
        '단순 색상 변경에 그치지 말고 체크 아이콘과 과거형 문구("저장됨", "복사됨")를 함께 쓰세요.',
        '반복 작업이 가능한 버튼은 일정 시간 뒤 원래 상태로 복귀시켜 재사용성을 높이세요.',
      ],
      dontList: [
        '중요도가 낮은 저장 완료마다 경고창(alert)이나 모달을 띄워 흐름을 끊지 마세요.',
        '성공 상태에서 사용자가 실수로 재제출하지 않도록 완료 직후 1초간 클릭을 제어하세요.',
      ],
    },
    codeSnippets: {
      reactTailwind: `import React, { useState } from 'react';

export function SuccessButton() {
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  const handleTrigger = () => {
    if (status === 'success') return;
    setStatus('success');
    setTimeout(() => setStatus('idle'), 2000);
  };

  const isSuccess = status === 'success';

  return (
    <button
      type="button"
      onClick={handleTrigger}
      aria-live="polite"
      className={\`inline-flex min-h-[44px] min-w-[128px] items-center justify-center gap-1.5 rounded-xl px-6 py-2.5 text-[15px] font-semibold text-white transition-all duration-200 active:scale-[0.96] \${
        isSuccess
          ? 'bg-[#00B36B] shadow-[0_4px_12px_rgba(0,179,107,0.25)]'
          : 'bg-[#3182F6] shadow-[0_4px_12px_rgba(49,130,246,0.24)] hover:bg-[#1B64DA]'
      }\`}
    >
      {isSuccess ? (
        <>
          <svg
            aria-hidden="true"
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span>저장됨</span>
        </>
      ) : (
        <span>저장하기</span>
      )}
    </button>
  );
}`,
      htmlCssJs: `<button id="successBtn" type="button" class="btn-action" aria-live="polite">
  저장하기
</button>

<style>
  .btn-action {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-width: 128px;
    min-height: 44px;
    padding: 10px 24px;
    border: none;
    border-radius: 12px;
    background-color: #3182f6;
    color: #ffffff;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 200ms ease, box-shadow 200ms ease;
  }

  .btn-action.is-success {
    background-color: #00b36b;
    box-shadow: 0 4px 12px rgba(0, 179, 107, 0.25);
  }
</style>

<script>
  const btn = document.getElementById('successBtn');
  btn.addEventListener('click', () => {
    btn.classList.add('is-success');
    btn.textContent = '✓ 저장됨';
    setTimeout(() => {
      btn.classList.remove('is-success');
      btn.textContent = '저장하기';
    }, 2000);
  });
</script>`,
    },
  },
  {
    id: 'error',
    number: '08',
    titleKo: '오류',
    titleEn: 'Error',
    categoryLabel: '실패 및 복구',
    summary: '요청 실패 시 경고 컬러와 복구 행동("다시 시도")을 함께 제시하는 상태',
    description:
      '네트워크 지연이나 유효성 실패가 발생했을 때 코랄 레드(#F04452)와 짧은 수평 흔들림(Shake) 모션으로 주의를 환기하고, 사용자가 즉시 복구할 수 있도록 "다시 시도" 액션을 제공합니다.',
    cssTokens: [
      { label: 'Background', value: '#F04452', swatch: '#F04452' },
      { label: 'Hover Bg', value: '#D93341', swatch: '#D93341' },
      { label: 'Text', value: '#FFFFFF', swatch: '#FFFFFF' },
      { label: 'Motion', value: 'translateX shake (360ms)' },
      { label: 'Shadow', value: '0 4px 12px rgba(240, 68, 82, 0.24)' },
    ],
    accessibility: {
      role: 'button + 인접 오류 메시지 role="alert"',
      attributes: ['aria-describedby="error-msg"', 'role="alert" (인접 오류 안내 배지)'],
      keyboard: '오류 상태에서도 포커스 이동 및 재시도 클릭이 차단되지 않아야 함',
      contrastNote: '오류 이유와 복구 방법을 버튼 인접 텍스트로 함께 제공해 색맹 사용자 배려',
    },
    uxGuidelines: {
      timingNote: '흔들림 모션은 350ms 이내로 짧고 단정하게 1회만 실행',
      doList: [
        '단순히 "오류 발생"이라고 쓰지 말고 "다시 시도"처럼 다음 행동을 명확히 제시하세요.',
        '가능하면 버튼 아래에 짧은 원인 안내("네트워크 연결을 확인해 주세요")를 함께 보여주세요.',
      ],
      dontList: [
        '사용자의 실수나 시스템 오류를 붉은 경고만 남기고 복구 수단 없이 막아두지 마세요.',
        '계속 반복되는 흔들림 애니메이션으로 시각적 피로를 주지 마세요.',
      ],
    },
    codeSnippets: {
      reactTailwind: `import React, { useState } from 'react';

export function ErrorRetryButton({
  onRetry,
}: {
  onRetry?: () => void;
}) {
  const [shaking, setShaking] = useState(false);

  const handleClick = () => {
    setShaking(true);
    onRetry?.();
    setTimeout(() => setShaking(false), 380);
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        type="button"
        onClick={handleClick}
        aria-describedby="retry-helper"
        style={
          shaking
            ? { animation: 'btn-shake 0.36s cubic-bezier(0.36, 0.07, 0.19, 0.97) both' }
            : undefined
        }
        className="inline-flex min-h-[44px] min-w-[128px] items-center justify-center rounded-xl bg-[#F04452] px-6 py-2.5 text-[15px] font-semibold text-white shadow-[0_4px_12px_rgba(240,68,82,0.24)] transition-all duration-150 hover:bg-[#D93341] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F04452] focus-visible:ring-offset-2"
      >
        다시 시도
      </button>
      <p id="retry-helper" role="alert" className="text-xs font-medium text-[#F04452]">
        일시적인 오류가 발생했어요. 다시 눌러주세요.
      </p>
      <style>{\`
        @keyframes btn-shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          50% { transform: translateX(5px); }
          75% { transform: translateX(-3px); }
        }
      \`}</style>
    </div>
  );
}`,
      htmlCssJs: `<button id="retryBtn" type="button" class="btn-error" aria-describedby="errTip">
  다시 시도
</button>
<p id="errTip" role="alert" class="error-caption">요청에 실패했어요. 다시 시도해 주세요.</p>

<style>
  .btn-error {
    min-width: 128px;
    min-height: 44px;
    padding: 10px 24px;
    border: none;
    border-radius: 12px;
    background-color: #f04452;
    color: #ffffff;
    font-size: 15px;
    font-weight: 600;
    box-shadow: 0 4px 12px rgba(240, 68, 82, 0.24);
    cursor: pointer;
    transition: background-color 150ms ease, transform 100ms ease;
  }

  .btn-error:hover {
    background-color: #d93341;
  }

  .btn-error.is-shaking {
    animation: btn-shake 360ms cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
  }

  .error-caption {
    margin-top: 8px;
    font-size: 12px;
    color: #f04452;
  }

  @keyframes btn-shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    50% { transform: translateX(5px); }
    75% { transform: translateX(-3px); }
  }
</style>

<script>
  const retryBtn = document.getElementById('retryBtn');
  retryBtn.addEventListener('click', () => {
    retryBtn.classList.remove('is-shaking');
    void retryBtn.offsetWidth;
    retryBtn.classList.add('is-shaking');
  });
</script>`,
    },
  },
  {
    id: 'selected',
    number: '09',
    titleKo: '선택됨',
    titleEn: 'Selected',
    categoryLabel: '토글 · 활성 상태',
    summary: '팔로우, 좋아요, 필터 칩 등 온/오프 선택 상태를 유지하는 토글 버튼',
    description:
      '단발성 실행이 아니라 현재 선택이 유지되고 있음을 나타내는 상태입니다. 토글 시 배경·아이콘·텍스트("+ 팔로우" ↔ "✓ 팔로잉")와 aria-pressed 속성을 동기화해 시각 및 스크린 리더 일관성을 보장합니다.',
    cssTokens: [
      { label: 'Selected Bg', value: '#3182F6', swatch: '#3182F6' },
      { label: 'Unselected Bg', value: '#E8F3FF', swatch: '#E8F3FF' },
      { label: 'ARIA', value: 'aria-pressed="true | false"' },
      { label: 'Transition', value: '180ms ease-out' },
      { label: 'Icon', value: '+ / ✓ 전환' },
    ],
    accessibility: {
      role: '토글 버튼 (button + aria-pressed)',
      attributes: ['aria-pressed={isSelected}'],
      keyboard: 'Space 또는 Enter 키로 선택 상태 토글',
      contrastNote: '선택 전(#E8F3FF 위 #1B64DA)과 선택 후(#3182F6 위 #FFFFFF) 모두 명도 대비 확보',
    },
    uxGuidelines: {
      timingNote: '상태 전환 180ms + 클릭 시 미세한 scale(0.96) 피드백',
      doList: [
        '토글 버튼에는 반드시 aria-pressed 속성을 연결해 현재 상태를 보조공학 기기에 알리세요.',
        '아이콘과 텍스트를 함께 바꿔 색상만 보지 않아도 선택 여부를 즉시 구분할 수 있게 하세요.',
      ],
      dontList: [
        '선택됨 상태와 기본(Default) 버튼이 같은 화면에서 혼동되지 않도록 맥락에 맞게 스타일을 구분하세요.',
        '선택 해제 시 확인 모달을 매번 띄워 빠른 토글 경험을 저해하지 마세요.',
      ],
    },
    codeSnippets: {
      reactTailwind: `import React, { useState } from 'react';

export function SelectedToggleButton() {
  const [selected, setSelected] = useState(true);

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={() => setSelected((prev) => !prev)}
      className={\`inline-flex min-h-[44px] min-w-[124px] items-center justify-center gap-1.5 rounded-xl px-5 py-2.5 text-[15px] font-semibold transition-all duration-150 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3182F6] focus-visible:ring-offset-2 \${
        selected
          ? 'bg-[#3182F6] text-white shadow-[0_4px_12px_rgba(49,130,246,0.24)] hover:bg-[#1B64DA]'
          : 'bg-[#E8F3FF] text-[#1B64DA] hover:bg-[#D4E7FF]'
      }\`}
    >
      <span aria-hidden="true" className="text-base leading-none">
        {selected ? '✓' : '+'}
      </span>
      <span>{selected ? '팔로잉' : '팔로우'}</span>
    </button>
  );
}`,
      htmlCssJs: `<button id="followBtn" type="button" class="btn-toggle is-selected" aria-pressed="true">
  <span class="toggle-icon" aria-hidden="true">✓</span>
  <span class="toggle-label">팔로잉</span>
</button>

<style>
  .btn-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-width: 124px;
    min-height: 44px;
    padding: 10px 20px;
    border: none;
    border-radius: 12px;
    background-color: #e8f3ff;
    color: #1b64da;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 150ms ease, color 150ms ease, transform 100ms ease;
  }

  .btn-toggle.is-selected {
    background-color: #3182f6;
    color: #ffffff;
    box-shadow: 0 4px 12px rgba(49, 130, 246, 0.24);
  }

  .btn-toggle:active {
    transform: scale(0.96);
  }
</style>

<script>
  const followBtn = document.getElementById('followBtn');
  followBtn.addEventListener('click', () => {
    const next = followBtn.getAttribute('aria-pressed') !== 'true';
    followBtn.setAttribute('aria-pressed', String(next));
    followBtn.classList.toggle('is-selected', next);
    followBtn.querySelector('.toggle-icon').textContent = next ? '✓' : '+';
    followBtn.querySelector('.toggle-label').textContent = next ? '팔로잉' : '팔로우';
  });
</script>`,
    },
  },
];
