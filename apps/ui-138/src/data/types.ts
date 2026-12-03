export type ThemeCategoryId =
  | '01-mobile-nav'
  | '02-scroll-anim'
  | '03-bottom-nav-1'
  | '04-bottom-nav-2'
  | '05-chart-ui'
  | '06-delete-anim'
  | '07-input-field'
  | '08-loading-anim'
  | '09-notification-ui'
  | '10-onboarding-ux'
  | '11-popup-anim'
  | '12-popover-ui'
  | '13-progress-steps'
  | '14-pull-refresh-2'
  | '15-scroll-anim-2'
  | '16-side-nav-2'
  | '17-slider-design'
  | '18-typing-anim';

export type ThemeGroup =
  | '내비게이션'
  | '스크롤 · 모션'
  | '피드백 · 알림'
  | '입력 · 데이터'
  | '온보딩 · 오버레이';

export interface PatternStub {
  number: string;
  titleKo: string;
  titleEn: string;
}

export interface ThemeCategoryMeta {
  id: ThemeCategoryId;
  number: string;
  titleKo: string;
  titleEn: string;
  picsFileName: string;
  descriptionKo: string;
  patternCount: number;
  phase: 'step1' | 'step2';
  group: ThemeGroup;
  previewKeywords: string[];
  patternStubs: PatternStub[];
}

export interface MotionPattern {
  id: string;
  themeId: ThemeCategoryId;
  number: string;
  globalIndex: number;
  titleKo: string;
  titleEn: string;
  shortDef: string;
  descriptionKo: string;
  uxGuide: string[];
  vibePrompt: string;
  reactCode: string;
  htmlCode: string;
}
