export type UiChapterId = '01-30' | '31-65' | '66-100';

export type UiSubCategory =
  | '버튼'
  | '선택'
  | '입력'
  | '가입'
  | '레이아웃'
  | '이동'
  | '알림'
  | '모션'
  | '전환'
  | '제스처'
  | '패턴'
  | '스타일';

export interface UiNameItem {
  num: number;
  code: string;
  chapter: UiChapterId;
  subCategory: UiSubCategory;
  nameKo: string;
  nameEn: string;
  isVsPair?: boolean;
  vsLeft?: string;
  vsRight?: string;
  summary: string;
  whenToUse: string;
  vibePrompt: string;
  reactCode: string;
  htmlCode: string;
  keywords: string[];
}

export interface ChapterMeta {
  id: UiChapterId;
  rangeLabel: string;
  title: string;
  subtitle: string;
  tipTitle: string;
  tipText: string;
}

export const CHAPTERS: ChapterMeta[] = [
  {
    id: '01-30',
    rangeLabel: '01 - 30',
    title: '누르고, 고르고, 입력하는 것',
    subtitle: '버튼 · 선택 · 입력 · 가입',
    tipTitle: 'AI에게 이렇게 말해 보세요',
    tipText:
      '“맨 위에 히어로, 그 아래 3열 그리드, 후기는 캐러셀, 구매 버튼은 하단 고정으로 만들어줘.” — 생김새를 길게 설명하는 대신 이름으로 말하면 원하는 화면에 더 가깝게 나옵니다.',
  },
  {
    id: '31-65',
    rangeLabel: '31 - 65',
    title: '화면을 이루고, 이동하고, 알려주는 것',
    subtitle: '레이아웃 · 이동 · 알림',
    tipTitle: 'vs 카드 읽는 법',
    tipText:
      '자주 헷갈리는 짝입니다. 그림의 왼쪽이 앞 이름, 오른쪽이 뒤 이름입니다. 맥락과 방해 수준에 맞게 골라 쓰면 UX 완성도가 올라갑니다.',
  },
  {
    id: '66-100',
    rangeLabel: '66 - 100',
    title: '움직이고, 전환되고, 설득하는 것',
    subtitle: '모션 · 전환 · 제스처 · 패턴 · 스타일',
    tipTitle: '조합해서 말하기',
    tipText:
      '“숫자는 카운트 업, 제목은 타이핑, 카드는 스태거로 페이드 인, 헤더는 스티키로 해줘.” — 여러 용어를 한 문장에 조합하면 훨씬 정교한 결과물이 나옵니다.',
  },
];

export const SUB_CATEGORIES: UiSubCategory[] = [
  '버튼',
  '선택',
  '입력',
  '가입',
  '레이아웃',
  '이동',
  '알림',
  '모션',
  '전환',
  '제스처',
  '패턴',
  '스타일',
];

export interface PromptPreset {
  id: string;
  title: string;
  badge: string;
  itemNums: number[];
  sentence: string;
}

export const PROMPT_PRESETS: PromptPreset[] = [
  {
    id: 'landing-commerce',
    title: '랜딩·상품 상세 조합 (001~030 포스터 예시)',
    badge: '포스터 추천 1',
    itemNums: [31, 36, 41, 5],
    sentence: '맨 위에 히어로, 그 아래 3열 그리드, 후기는 캐러셀, 구매 버튼은 하단 고정으로 만들어줘.',
  },
  {
    id: 'motion-hero',
    title: '모션·인터랙션 조합 (066~100 포스터 예시)',
    badge: '포스터 추천 2',
    itemNums: [69, 67, 79, 71, 95],
    sentence: '숫자는 카운트 업, 제목은 타이핑, 카드는 스태거로 페이드 인, 헤더는 스티키로 해줘.',
  },
  {
    id: 'signup-flow',
    title: '모바일 회원가입 플로우 조합',
    badge: '실무 플로우',
    itemNums: [30, 29, 22, 28, 17],
    sentence: '상단에 단계 표시, 소셜 간편 로그인 아래 플로팅 라벨 이메일 입력과 OTP 인증번호 입력, 마지막에 약관 동의 바텀시트를 넣어줘.',
  },
  {
    id: 'dashboard-saas',
    title: 'SaaS 대시보드 & 요금제 조합',
    badge: 'SaaS 패턴',
    itemNums: [34, 37, 92, 91, 93],
    sentence: '좌측 사이드바와 벤토 그리드 대시보드에 앵커링 할인이 적용된 3단 가격표와 소셜 프루프 후기 섹션을 추가해줘.',
  },
];
