export type ShowcaseCategory =
  | '피드백/알림'
  | '내비게이션/화면'
  | '레이아웃/스타일'
  | '데이터/커머스/리서치';

export type PreviewTheme =
  | 'feedback'
  | 'overlay-vs'
  | 'empty'
  | 'navigation'
  | 'menu-button'
  | 'search'
  | 'layout'
  | 'modern'
  | 'calendar'
  | 'chart'
  | 'commerce'
  | 'research'
  | 'ftue'
  | 'interruption'
  | 'number-graphics'
  | 'text-effect'
  | 'button'
  | 'visual-motion'
  | 'auth'
  | 'data-format';

export interface ShowcaseProject {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: ShowcaseCategory;
  liveUrl: string;
  externalUrl?: string;
  githubUrl: string;
  patterns: string[];
  keywords: string[];
  previewTheme: PreviewTheme;
  accentColor: string;
  vibePrompt: string;
  embedBlocked?: boolean;
  isCustom?: boolean;
}

export const SHOWCASE_CATEGORIES: Array<{ id: '전체' | ShowcaseCategory; label: string }> = [
  { id: '전체', label: '전체' },
  { id: '피드백/알림', label: '피드백/알림' },
  { id: '내비게이션/화면', label: '내비게이션/화면' },
  { id: '레이아웃/스타일', label: '레이아웃/스타일' },
  { id: '데이터/커머스/리서치', label: '데이터/커머스/리서치' },
];

export const SHOWCASE_CATALOG: ShowcaseProject[] = [
  {
    id: 'ui-announce-feedback',
    title: '피드백 & 알림 패턴',
    subtitle: 'Feedback & Announcement UI',
    description:
      '사용자 행동에 즉각 반응하는 토스트, 스낵바, 배너, 모달, 바텀시트 등 9가지 피드백 인터랙션 모음입니다.',
    category: '피드백/알림',
    liveUrl: '/apps/ui-announce-feedback/',
    externalUrl: 'https://ui-announce-feedback.onrender.com',
    githubUrl: 'https://github.com/Kyumunhwang/ui_annouce_feedback',
    patterns: [
      '토스트 알림',
      '스낵바',
      '상단 배너',
      '확인 모달',
      '바텀 시트',
      '인라인 에러',
      '툴팁',
      '코치마크',
      '배지 & 인디케이터',
    ],
    keywords: ['toast', 'snackbar', 'banner', 'modal', 'bottom sheet', 'tooltip', 'coach mark', 'badge', 'alert'],
    previewTheme: 'feedback',
    accentColor: '#3182F6',
    vibePrompt:
      'React + Tailwind CSS로 Toss 스타일의 피드백 & 알림 UI(토스트 알림, 스낵바, 상단 배너, 확인 모달, 바텀 시트, 인라인 에러, 툴팁, 코치마크, 배지)를 구현해줘. #3182F6 액센트와 부드러운 진입/퇴장 애니메이션, 접근성(aria-live)을 포함해.',
  },
  {
    id: 'ui-feedback-alerts-12',
    title: '피드백 & 알림 12종 마스터',
    subtitle: 'Feedback & Alerts 12 Patterns',
    description:
      '토스트·스낵바·모달·다이얼로그·바텀시트·알림 점·프로그레스 바·스켈레톤까지 실무 핵심 피드백 12종을 한 곳에 모았습니다.',
    category: '피드백/알림',
    liveUrl: '/apps/ui-feedback-alerts-12/',
    externalUrl: 'https://ui-feedback-alerts-12.onrender.com',
    githubUrl: 'https://github.com/Kyumunhwang/ui_feedback_alerts_12',
    patterns: [
      '토스트',
      '스낵바',
      '모달',
      '다이얼로그',
      '바텀시트',
      '툴팁',
      '뱃지',
      '알림 점',
      '배너',
      '인라인 오류',
      '프로그레스 바',
      '스켈레톤',
    ],
    keywords: ['feedback', 'alerts', '12', 'dialog', 'dot indicator', 'progress bar', 'skeleton', 'toast', 'modal'],
    previewTheme: 'feedback',
    accentColor: '#2563EB',
    vibePrompt:
      'React + Tailwind CSS로 12가지 피드백·알림 UI(토스트, 스낵바, 모달, 다이얼로그, 바텀시트, 툴팁, 뱃지, 알림 점, 배너, 인라인 오류, 프로그레스 바, 스켈레톤)를 모바일 목업 프레임과 함께 인터랙티브하게 구현해줘.',
  },
  {
    id: 'ui-popup-and-modal',
    title: '오버레이 비교 패턴',
    subtitle: 'Popup vs Modal & Overlay Lab',
    description:
      '실무에서 가장 헷갈리는 팝업 vs 모달, 토스트 vs 스낵바, 바텀시트 vs 드로어 등 9쌍의 오버레이를 나란히 비교합니다.',
    category: '피드백/알림',
    liveUrl: '/apps/ui-popup-and-modal/',
    externalUrl: 'https://ui-popup-and-modal.onrender.com',
    githubUrl: 'https://github.com/Kyumunhwang/ui_popup_and_modal',
    patterns: [
      '팝업 vs 모달',
      '토스트 vs 스낵바',
      '툴팁 vs 팝오버',
      '바텀시트 vs 드로어',
      '배너 vs 푸시 알림',
      '배지 vs 닷',
      '얼럿 vs 토스트',
      '온보딩 vs 코치마크',
      '딤 vs 블러',
    ],
    keywords: ['popup', 'modal', 'popover', 'drawer', 'push', 'dot', 'onboarding', 'dim', 'blur', 'comparison'],
    previewTheme: 'overlay-vs',
    accentColor: '#6366F1',
    vibePrompt:
      '모달과 팝업, 토스트와 스낵바, 툴팁과 팝오버, 바텀시트와 드로어의 사용 맥락과 인터랙션 차이를 명확히 구분해 구현해줘. 배경 딤(Dim)과 블러(Blur) 처리 및 ESC/외부 클릭 닫기를 지원하도록 작성해.',
  },
  {
    id: 'ui-empty-screen',
    title: '빈 화면 상태 패턴',
    subtitle: 'Empty States Showcase',
    description:
      '첫 진입, 검색 결과 없음, 오프라인, 권한 필요 등 9가지 빈 상태(Empty State)에서 이탈을 막는 UX 패턴입니다.',
    category: '피드백/알림',
    liveUrl: '/apps/ui-empty-screen/',
    externalUrl: 'https://empty-states-showcase.onrender.com',
    githubUrl: 'https://github.com/Kyumunhwang/ui_empty_screen',
    patterns: [
      '첫 사용',
      '검색 결과 없음',
      '필터 결과 없음',
      '오프라인',
      '권한 필요',
      '모두 완료',
      '삭제 직후',
      '오류 화면',
      '잠김',
    ],
    keywords: ['empty state', 'first use', 'no results', 'offline', 'permission', 'error', 'locked', 'zero state'],
    previewTheme: 'empty',
    accentColor: '#10B981',
    vibePrompt:
      '사용자가 막막해하지 않도록 9가지 빈 화면(첫 사용, 검색/필터 결과 없음, 오프라인, 권한 요청, 모두 완료, 오류, 잠김 상태) UI를 구현해줘. 명확한 일러스트/아이콘, 공감 가는 한국어 마이크로카피, 다음 행동 CTA 버튼을 배치해.',
  },
  {
    id: 'ui-web-screen',
    title: '웹/모바일 화면 내비게이션',
    subtitle: 'Web & Mobile Navigation Patterns',
    description:
      '하단 탭바, 상단 탭, 드로어, 브레드크럼, 고정 헤더, 무한 스크롤 등 화면 이동을 책임지는 9가지 핵심 내비게이션입니다.',
    category: '내비게이션/화면',
    liveUrl: '/apps/ui-web-screen/',
    externalUrl: 'https://ui-web-screen.onrender.com',
    githubUrl: 'https://github.com/Kyumunhwang/ui_web_screen',
    patterns: [
      '하단 탭바',
      '상단 탭',
      '드로어',
      '브레드크럼',
      '고정 헤더',
      '플로팅 버튼',
      '페이지네이션',
      '무한 스크롤',
      '뒤로 가기',
    ],
    keywords: ['tab bar', 'tabs', 'drawer', 'breadcrumb', 'sticky header', 'fab', 'pagination', 'infinite scroll'],
    previewTheme: 'navigation',
    accentColor: '#0EA5E9',
    vibePrompt:
      '모바일과 웹 환경에 모두 대응하는 내비게이션 패턴(하단 탭바, 상단 스와이프 탭, 사이드 드로어, 브레드크럼, 스크롤 고정 헤더, 페이지네이션/무한스크롤)을 React + Tailwind로 구현해줘. 활성 상태 표시와 부드러운 전환을 적용해.',
  },
  {
    id: 'ui-menu-button',
    title: '메뉴 아이콘 & 버튼',
    subtitle: '9 Menu Button Patterns',
    description:
      '햄버거, 케밥, 미트볼, 와플, 벤토, 도너, 핫도그, 캔디박스, FAB까지 9가지 메뉴 트리거의 명칭과 동작을 정리했습니다.',
    category: '내비게이션/화면',
    liveUrl: '/apps/ui-menu-button/',
    externalUrl: 'https://ui-menu-button-showcase.onrender.com',
    githubUrl: 'https://github.com/Kyumunhwang/ui_menu_button',
    patterns: [
      '햄버거 메뉴',
      '케밥 메뉴',
      '미트볼 메뉴',
      '와플 메뉴',
      '벤토 메뉴',
      '도너 메뉴',
      '핫도그 메뉴',
      '캔디박스 메뉴',
      '플로팅 액션 버튼',
    ],
    keywords: ['hamburger', 'kebab', 'meatball', 'waffle', 'bento', 'doner', 'hotdog', 'candybox', 'fab', 'icon'],
    previewTheme: 'menu-button',
    accentColor: '#8B5CF6',
    vibePrompt:
      '햄버거/케밥/미트볼/와플/벤토/도너/핫도그/캔디박스/FAB 등 용도에 맞는 메뉴 트리거 버튼과 드롭다운/드로어 확장 인터랙션을 깔끔한 SVG 아이콘과 키보드 접근성(aria-expanded)을 갖춰 구현해줘.',
  },
  {
    id: 'ui-search-name',
    title: '검색 경험 & 필터링',
    subtitle: 'Search & Discovery UX',
    description:
      '검색창, 자동완성, 최근/인기 검색어, 다중 필터, 정렬, 키워드 하이라이트 등 탐색 전환율을 높이는 9가지 검색 패턴입니다.',
    category: '내비게이션/화면',
    liveUrl: '/apps/ui-search-name/',
    externalUrl: 'https://ui-search-name-showcase.onrender.com',
    githubUrl: 'https://github.com/Kyumunhwang/ui_search_name',
    patterns: [
      '검색창',
      '자동완성',
      '최근 검색어',
      '인기 검색어',
      '필터',
      '정렬',
      '검색어 강조',
      '결과 없음',
      '검색 범위 탭',
    ],
    keywords: ['search', 'autocomplete', 'recent', 'trending', 'filter', 'sort', 'highlight', 'scope tabs'],
    previewTheme: 'search',
    accentColor: '#3182F6',
    vibePrompt:
      '실시간 자동완성, 최근 검색어 삭제, 급상승 인기 검색어, 다중 필터 칩, 정렬 드롭다운, 매칭 키워드 하이라이트, 검색 범위 탭이 포함된 고도화된 검색 UI를 React로 구현해줘.',
  },
  {
    id: 'ui-login-authentication',
    title: '인증 방식 12가지',
    subtitle: 'Login & Authentication 12 Patterns',
    description:
      '아이디·비밀번호, 소셜, SSO, 생체 인증, PIN, OTP, 문자·이메일·본인인증, 2FA, 세션·토큰, 비밀번호 찾기까지 실무 인증 12종과 예외 시뮬레이션을 제공합니다.',
    category: '내비게이션/화면',
    liveUrl: '/apps/ui-login-authentication/',
    externalUrl: 'https://ui-login-authentication.onrender.com',
    githubUrl: 'https://github.com/Kyumunhwang/ui-login-authentication',
    patterns: [
      '아이디·비밀번호',
      '소셜 로그인',
      'SSO',
      '생체 인증',
      '간편 비밀번호',
      'OTP',
      '문자 인증',
      '이메일 인증',
      '본인 인증',
      '2단계 인증',
      '세션·토큰',
      '비밀번호 찾기',
    ],
    keywords: [
      'login',
      'authentication',
      'oauth',
      'sso',
      'biometric',
      'pin',
      'otp',
      'sms',
      '2fa',
      'session',
      'password reset',
    ],
    previewTheme: 'auth',
    accentColor: '#3182F6',
    vibePrompt:
      'React + Tailwind CSS로 로그인·계정 확인 인증 방식 12가지(아이디·비밀번호, 소셜, SSO, 생체, PIN, OTP, 문자, 이메일, 본인인증, 2FA, 세션·토큰, 비밀번호 재설정) 인터랙티브 쇼케이스와 예외 케이스 시뮬레이터, 복사용 스니펫을 구현해줘.',
  },
  {
    id: 'ui-layout-name',
    title: '페이지 레이아웃 구조',
    subtitle: 'Modern Layout Architecture',
    description:
      '히어로 섹션, 벤토 그리드, 스플릿 스크린, 대시보드, 매거진, Z패턴 등 9가지 검증된 페이지 골격 아키텍처입니다.',
    category: '레이아웃/스타일',
    liveUrl: '/apps/ui-layout-name/',
    externalUrl: 'https://ui-layout-showcase.onrender.com',
    githubUrl: 'https://github.com/Kyumunhwang/ui_layout_name',
    patterns: [
      '히어로',
      '벤토 그리드',
      '스플릿',
      '카드 그리드',
      '대시보드',
      '사이드바',
      '매거진',
      '풀 블리드',
      'Z패턴',
    ],
    keywords: ['hero', 'bento grid', 'split screen', 'card grid', 'dashboard', 'sidebar', 'magazine', 'full bleed', 'z-pattern'],
    previewTheme: 'layout',
    accentColor: '#F59E0B',
    vibePrompt:
      '반응형 Tailwind CSS Grid/Flexbox를 활용해 히어로 섹션, 벤토 그리드(Bento Grid), 50:50 스플릿 스크린, 대시보드 사이드바 레이아웃, 카드 그리드를 깔끔한 여백 비율로 구성해줘.',
  },
  {
    id: 'ui-modern',
    title: '모던 UI 디자인 원칙',
    subtitle: 'Modern UI Aesthetics Lab',
    description:
      '넉넉한 여백, 둥근 모서리, 큰 타이포그래피, 단일 포인트 컬러, 옅은 그림자, 다크 모드 등 현대적 심미성 9원칙입니다.',
    category: '레이아웃/스타일',
    liveUrl: '/apps/ui-modern/',
    externalUrl: 'https://ui-modern-showcase.onrender.com',
    githubUrl: 'https://github.com/Kyumunhwang/ui_Modern_Lab',
    patterns: [
      '넉넉한 여백',
      '둥근 모서리',
      '큰 제목',
      '포인트 색 하나',
      '옅은 그림자',
      '얇은 구분선',
      '카드로 묶기',
      '회색 단계',
      '다크 모드',
    ],
    keywords: ['whitespace', 'rounded', 'typography', 'accent color', 'shadow', 'hairline', 'neutral gray', 'dark mode'],
    previewTheme: 'modern',
    accentColor: '#191F28',
    vibePrompt:
      'Toss/Linear 스타일의 모던 UI 디자인 시스템(넉넉한 여백, 16~24px 라운딩, 굵은 헤드라인 계층, #3182F6 단일 포인트 컬러, 미세한 보더와 옅은 그림자, 뉴트럴 그레이 스케일, 다크 모드 전환)을 적용해줘.',
  },
  {
    id: 'ui-calendar',
    title: '날짜 & 시간 선택',
    subtitle: 'Calendar & DatePicker Patterns',
    description:
      '인라인 달력, 팝오버, 바텀시트, 월 그리드, 휠 피커, 시간 슬롯, 범위 선택 등 9가지 날짜/시간 입력 UI를 제공합니다.',
    category: '데이터/커머스/리서치',
    liveUrl: '/apps/ui-calendar/',
    externalUrl: 'https://ui-calendar-showcase.onrender.com',
    githubUrl: 'https://github.com/Kyumunhwang/calendar_name',
    patterns: [
      '인라인 달력',
      '팝오버 달력',
      '바텀시트',
      '월 그리드',
      '휠 피커',
      '직접 입력',
      '시간 슬롯',
      '범위 달력',
      '빠른 선택',
    ],
    keywords: ['calendar', 'datepicker', 'range', 'time slot', 'wheel picker', 'month picker', 'preset'],
    previewTheme: 'calendar',
    accentColor: '#EC4899',
    vibePrompt:
      '한국어 로케일(월~일, 오늘 강조, 공휴일/주말 색상)을 지원하는 날짜·시간 선택 UI를 구현해줘. 인라인/팝오버 달력, 시작일-종료일 범위 선택(Range), 빠른 기간 프리셋 버튼, 시간 슬롯 선택을 포함해.',
  },
  {
    id: 'ui-graph-name',
    title: '데이터 시각화 & 차트',
    subtitle: 'Toss-Style Chart Patterns',
    description:
      '막대, 선, 도넛, 스파크라인, 게이지, 진행 링, 히트맵, KPI 카드, 누적 막대 등 9가지 금융·비즈니스 차트 패턴입니다.',
    category: '데이터/커머스/리서치',
    liveUrl: '/apps/ui-graph-name/',
    externalUrl: 'https://toss-chart-patterns.onrender.com',
    githubUrl: 'https://github.com/Kyumunhwang/graph_name',
    patterns: [
      '막대 그래프',
      '선 그래프',
      '도넛 차트',
      '스파크라인',
      '게이지',
      '진행 링',
      '히트맵',
      'KPI 카드',
      '누적 막대',
    ],
    keywords: ['bar chart', 'line chart', 'donut', 'sparkline', 'gauge', 'progress ring', 'heatmap', 'kpi', 'stacked bar'],
    previewTheme: 'chart',
    accentColor: '#3182F6',
    vibePrompt:
      '순수 SVG와 React로 호버 툴팁과 부드러운 진입 애니메이션이 있는 데이터 시각화 컴포넌트(막대/선/도넛/스파크라인/게이지/진행 링/히트맵/KPI 카드/누적 막대)를 Toss 스타일의 깔끔한 숫자와 컬러 팔레트로 구현해줘.',
  },
  {
    id: 'ui-shop-app',
    title: '커머스 콘텐츠 뷰',
    subtitle: 'Commerce UI Showcase',
    description:
      '리스트, 그리드, 카드, 캐러셀, 비교 테이블, 배송 타임라인, 아코디언 FAQ, 무한 스크롤, 메이슨리 9가지 커머스 뷰입니다.',
    category: '데이터/커머스/리서치',
    liveUrl: '/apps/ui-shop-app/',
    externalUrl: 'https://commerce-ui-showcase.onrender.com',
    githubUrl: 'https://github.com/Kyumunhwang/ui_shopping_app',
    patterns: [
      '리스트',
      '그리드',
      '카드',
      '캐러셀',
      '테이블',
      '타임라인',
      '아코디언',
      '무한 스크롤',
      '메이슨리',
    ],
    keywords: ['commerce', 'shop', 'list', 'grid', 'card', 'carousel', 'table', 'timeline', 'accordion', 'masonry'],
    previewTheme: 'commerce',
    accentColor: '#F97316',
    vibePrompt:
      '모바일 커머스 앱을 위한 리스트/그리드 뷰 전환, 상품 카드(할인가·배지·찜 버튼), 스와이프 캐러셀, 옵션 비교 테이블, 주문/배송 타임라인, FAQ 아코디언, 메이슨리 레이아웃을 구현해줘.',
  },
  {
    id: 'ui-research',
    title: 'UX 리서치 & 실험',
    subtitle: 'UX Research & Analytics Lab',
    description:
      '사용자 인터뷰, 사용성 테스트, A/B 테스트, 카드 소팅, 트리 테스트, 설문, 히트맵, 퍼널, 다이어리 스터디 9가지 도구입니다.',
    category: '데이터/커머스/리서치',
    liveUrl: '/apps/ui-research/',
    externalUrl: 'https://ux-research-showcase.onrender.com',
    githubUrl: 'https://github.com/Kyumunhwang/ui_Research',
    patterns: [
      '사용자 인터뷰',
      '사용성 테스트',
      'A/B 테스트',
      '카드 소팅',
      '트리 테스트',
      '설문조사',
      '히트맵',
      '퍼널 분석',
      '다이어리 스터디',
    ],
    keywords: ['ux research', 'interview', 'usability', 'ab test', 'card sorting', 'tree test', 'survey', 'funnel', 'diary'],
    previewTheme: 'research',
    accentColor: '#14B8A6',
    vibePrompt:
      '프로덕트 팀을 위한 인터랙티브 UX 리서치 대시보드(A/B 테스트 전환율 비교, 퍼널 이탈률 시각화, 클릭 히트맵 오버레이, 드래그 앤 드롭 카드 소팅, 설문/인터뷰 태깅)를 React + Tailwind로 구현해줘.',
  },
  {
    id: 'ui-first-time-user-experience',
    title: '첫화면 & 온보딩 경험',
    subtitle: 'First-Time User Experience (FTUE)',
    description:
      '스플래시, 온보딩 슬라이드, 권한 요청, 코치마크, 간편 로그인, 약관 동의, 프로필 설정 등 첫 사용자 경험을 설계하는 9가지 패턴입니다.',
    category: '내비게이션/화면',
    liveUrl: '/apps/ui-first-time-user-experience/',
    externalUrl: 'https://ftue-onboarding-showcase.onrender.com',
    githubUrl: 'https://github.com/Kyumunhwang/ui_first-time_user_experience',
    patterns: [
      '스플래시',
      '온보딩',
      '권한 요청',
      '코치마크',
      '간편 로그인',
      '약관 동의',
      '프로필 설정',
      '스켈레톤',
      '웰컴 화면',
    ],
    keywords: ['ftue', 'first-time user experience', '첫화면', 'onboarding', 'splash', 'login', 'terms', 'skeleton', 'welcome'],
    previewTheme: 'ftue',
    accentColor: '#3182F6',
    vibePrompt:
      '신규 사용자가 이탈하지 않고 자연스럽게 첫 가치를 경험하도록 FTUE(스플래시, 3단계 온보딩, 맥락적 권한 요청, 간편 소셜 로그인, 전체/개별 약관 동의 바텀시트, 프로필 설정, 웰컴 화면)를 Toss 스타일로 구현해줘.',
  },
  {
    id: 'ui-interruption-level',
    title: '인터럽션 레벨 & 알림 피드백',
    subtitle: 'Interruption Level & Feedback Guide',
    description:
      '1단계 암시적 피드백부터 5단계 완전 차단까지, 사용자 흐름 방해 수준(Interruption Level)에 맞춘 9가지 알림 컴포넌트 가이드입니다.',
    category: '피드백/알림',
    liveUrl: '/apps/ui-interruption-level/',
    externalUrl: 'https://ui-alarm-feedback-showcase.onrender.com',
    githubUrl: 'https://github.com/Kyumunhwang/ui_interruption_level',
    patterns: [
      '토스트',
      '스낵바',
      '배너',
      '모달',
      '바텀시트',
      '인라인 오류',
      '툴팁',
      '코치마크',
      '뱃지',
    ],
    keywords: ['interruption level', '알림', '방해 수준', '1단계', '5단계', 'toast', 'snackbar', 'banner', 'modal', 'badge'],
    previewTheme: 'interruption',
    accentColor: '#EF4444',
    vibePrompt:
      '메시지 중요도와 방해 수준(Interruption Level 1~5단계: 암시적 뱃지/툴팁 → 일시적 토스트/스낵바 → 지속적 배너 → 부분 차단 바텀시트 → 완전 차단 모달)에 따라 적절한 피드백 컴포넌트를 선택해 구현해줘.',
  },
  {
    id: 'ui-number-graphics',
    title: '숫자 그래픽 & 데이터 시각화',
    subtitle: 'Data Visualization & Number Graphics',
    description:
      '숫자의 흐름과 비율을 직관적으로 전달하는 막대, 선, 도넛, 스파크라인, 게이지, 진행 링, 히트맵, KPI 카드, 누적 막대 9종 라이브러리입니다.',
    category: '데이터/커머스/리서치',
    liveUrl: '/apps/ui-number-graphics/',
    externalUrl: 'https://number-graphics-library.onrender.com',
    githubUrl: 'https://github.com/Kyumunhwang/ui_Data_Visualization_and_Number_Graphics',
    patterns: [
      '막대 그래프',
      '선 그래프',
      '도넛 차트',
      '스파크라인',
      '게이지',
      '진행 링',
      '히트맵',
      'KPI 카드',
      '누적 막대',
    ],
    keywords: ['data visualization', 'number graphics', 'kpi', 'sparkline', 'gauge', 'heatmap', 'donut', 'bar chart', '숫자'],
    previewTheme: 'number-graphics',
    accentColor: '#2563EB',
    vibePrompt:
      '금융·비즈니스 지표와 숫자 변화를 한눈에 파악할 수 있는 Number Graphics 컴포넌트(KPI 카드, 스파크라인, 게이지, 진행 링, 도넛/막대/선/누적 막대 차트, 히트맵)를 깔끔한 tabular-nums 타이포그래피와 함께 구현해줘.',
  },
  {
    id: 'ui-text-effect',
    title: '텍스트 이펙트 & 타이포 모션',
    subtitle: 'Text Effect & Kinetic Typography',
    description:
      '타이핑, 페이드 업, 글자 순차 등장, 카운트 업, 스크램블, 마스크 리빌, 하이라이트, 단어 교체, 블러 인 등 9가지 텍스트 애니메이션입니다.',
    category: '레이아웃/스타일',
    liveUrl: '/apps/ui-text-effect/',
    externalUrl: 'https://ui-text-effect.onrender.com',
    githubUrl: 'https://github.com/Kyumunhwang/ui_text_effect',
    patterns: [
      '타이핑',
      '페이드 업',
      '글자 순차 등장',
      '카운트 업',
      '스크램블',
      '마스크 리빌',
      '하이라이트',
      '단어 교체',
      '블러 인',
    ],
    keywords: ['text effect', 'typography', 'typewriter', 'fade up', 'stagger', 'count up', 'scramble', 'mask reveal', 'blur in'],
    previewTheme: 'text-effect',
    accentColor: '#8B5CF6',
    vibePrompt:
      '랜딩 페이지와 히어로 섹션의 몰입감을 높이는 텍스트 애니메이션(타이핑, 페이드 업, 글자 순차 등장, 숫자 카운트 업, 스크램블, 마스크 리빌, 형광펜 하이라이트, 단어 교체, 블러 인)을 부드러운 easing과 재생 제어와 함께 구현해줘.',
  },
  {
    id: 'ui-button-states',
    title: '버튼 상태 & 인터랙션',
    subtitle: 'Button States Showcase',
    description:
      '기본, 호버, 눌림, 포커스, 비활성, 로딩, 성공, 오류, 선택됨까지 버튼이 가질 수 있는 9가지 모든 상태 피드백을 정리했습니다.',
    category: '피드백/알림',
    liveUrl: '/apps/ui-button/',
    externalUrl: 'https://ui-button-states-showcase.onrender.com',
    githubUrl: 'https://github.com/Kyumunhwang/ui_button',
    patterns: [
      '기본',
      '호버',
      '눌림',
      '포커스',
      '비활성',
      '로딩',
      '성공',
      '오류',
      '선택됨',
    ],
    keywords: ['button', 'states', 'hover', 'pressed', 'active', 'focus', 'disabled', 'loading', 'success', 'error', 'selected'],
    previewTheme: 'button',
    accentColor: '#3182F6',
    vibePrompt:
      '마이크로 인터랙션이 살아있는 버튼 상태 시스템(Default, Hover, Pressed scale, Focus-visible ring, Disabled, Loading spinner, Success/Error 전환, Selected 토글)을 접근성(aria-busy, disabled)을 준수해 구현해줘.',
  },
  {
    id: 'ui-layout-visual-design',
    title: '레이아웃 & 비주얼 모션',
    subtitle: 'Layout & Visual Design Effects',
    description:
      '페이드 인, 슬라이드 업, 스태거, 패럴랙스, 스크롤 리빌, 스티키, 마그네틱 버튼, 마퀴 등 홈페이지를 돋보이게 하는 12가지 비주얼 효과입니다.',
    category: '레이아웃/스타일',
    liveUrl: '/apps/ui-layout-visual-design/',
    externalUrl: 'https://homepage-effects-showcase.onrender.com',
    githubUrl: 'https://github.com/Kyumunhwang/ui_layout_and_visual_design',
    patterns: [
      '페이드 인',
      '슬라이드 업',
      '스태거',
      '패럴랙스',
      '스크롤 리빌',
      '스티키',
      '호버 리프트',
      '마그네틱 버튼',
      '마퀴',
      '카운트업',
      '타이핑',
      '마스크 리빌',
    ],
    keywords: ['layout & visual design', 'homepage effects', 'parallax', 'scroll reveal', 'sticky', 'magnetic button', 'marquee', 'hover lift'],
    previewTheme: 'visual-motion',
    accentColor: '#0EA5E9',
    vibePrompt:
      'IntersectionObserver와 CSS 트랜스폼을 활용해 홈페이지 비주얼 효과(스크롤 리빌, 스태거 등장, 패럴랙스, 스티키 섹션, 카드 호버 리프트, 마그네틱 버튼, 무한 마퀴 배너, 카운트업)를 60fps 성능으로 구현해줘.',
  },
  {
    id: 'data-format-check',
    title: '데이터 형식 12가지 체크',
    subtitle: 'Data Format Check & Validator',
    description:
      'DB 컬럼 정의서와 실데이터 불일치를 막는 12가지 데이터 형식(날짜·시간대·전화·이메일·금액·우편번호·ID·마스킹 등) 실시간 검증 및 순수 TS/JS 코드 라이브러리입니다.',
    category: '데이터/커머스/리서치',
    liveUrl: '/apps/data-format-check/',
    githubUrl: 'https://github.com/Kyumunhwang/ui_frontpage/tree/main/apps/data-format-check',
    patterns: [
      '날짜 · 시간',
      '날짜 (달력)',
      '시간대 (UTC·KST)',
      '전화번호',
      '이메일',
      '금액 (KRW)',
      '단위 표기',
      '우편번호',
      'ID · 코드',
      '상태값 (Y/N)',
      '마스킹',
      '글자 수 · 공백',
    ],
    keywords: [
      'data format',
      'validation',
      'regex',
      'datetime',
      'timezone',
      'masking',
      'postal code',
      'currency',
      'boolean',
      '데이터 검증',
      '컬럼 정의서',
    ],
    previewTheme: 'data-format',
    accentColor: '#3182F6',
    vibePrompt:
      'React + TypeScript + Tailwind CSS로 Toss 스타일(#3182F6 액센트, #FFF0F1/#F04452 오류 행 하이라이트)의 데이터 형식 12가지 인터랙티브 검증기 및 순수 TS/JS 유틸리티 코드 스니펫 라이브러리를 구현해줘.',
  },
  {
    id: 'ui-navigation',
    title: '디자인 QA 내비게이션 용어 12가지',
    subtitle: 'Navigation & Routing UX',
    description:
      '앱바, 탭 바, 탭, 햄버거 메뉴, 사이드 드로어, 브레드크럼, 페이지네이션, 무한 스크롤, 뒤로 가기(상태 복원), 플로팅 버튼(FAB), 캐러셀, 맨 위로 등 12가지 내비게이션 패턴의 라이브 데모와 QA·복사용 코드 라이브러리입니다.',
    category: '내비게이션/화면',
    liveUrl: '/apps/ui-navigation/',
    githubUrl: 'https://github.com/Kyumunhwang/ui_frontpage/tree/main/apps/ui-navigation',
    patterns: [
      '앱바 (App Bar)',
      '탭 바 (Tab Bar)',
      '탭 (Tabs)',
      '햄버거 메뉴 (Hamburger Menu)',
      '사이드 드로어 (Side Drawer)',
      '브레드크럼 (Breadcrumb)',
      '페이지네이션 (Pagination)',
      '무한 스크롤 (Infinite Scroll)',
      '뒤로 가기 (Back)',
      '플로팅 버튼 (FAB)',
      '캐러셀 (Carousel)',
      '맨 위로 (Scroll to Top)',
    ],
    keywords: [
      'navigation',
      'routing ux',
      'app bar',
      'tab bar',
      'tabs',
      'hamburger menu',
      'side drawer',
      'breadcrumb',
      'pagination',
      'infinite scroll',
      'back navigation',
      'state restoration',
      'fab',
      'carousel',
      'scroll to top',
      '내비게이션',
      '디자인 qa',
    ],
    previewTheme: 'navigation',
    accentColor: '#3182F6',
    vibePrompt:
      'React + TypeScript + Tailwind CSS로 Toss 스타일(#3182F6 블루 액센트, #F2F4F6 배경, 화이트 카드)의 디자인 QA 내비게이션 용어 12가지 인터랙티브 쇼케이스 & React/HTML 코드 스니펫 라이브러리를 구현해줘.',
  },
];
