import { HTML_SNIPPETS } from './snippets/htmlSnippets';
import { REACT_SNIPPETS } from './snippets/reactSnippets';

export type PatternId =
  | 'inline-calendar'
  | 'popover-calendar'
  | 'bottom-sheet'
  | 'month-picker'
  | 'wheel-picker'
  | 'date-input'
  | 'time-slots'
  | 'date-range'
  | 'preset-buttons';

export interface CalendarPatternMeta {
  id: PatternId;
  number: string;
  title: string;
  englishTitle: string;
  category: '날짜 선택' | '모바일/입력' | '시간·기간';
  summary: string;
  scenarioTitle: string;
  scenarioSubtitle: string;
  recommendedFor: string[];
  uxPoints: string[];
  avoidWhen: string;
  reactCode: string;
  htmlCode: string;
}

export const CALENDAR_PATTERNS: CalendarPatternMeta[] = [
  {
    id: 'inline-calendar',
    number: '01',
    title: '인라인 달력',
    englishTitle: 'Inline calendar',
    category: '날짜 선택',
    summary: '화면 내에 별도 트리거 없이 달력 전체를 상시 노출해 즉각적인 날짜 탐색과 선택을 유도합니다.',
    scenarioTitle: '피부과 진료 예약',
    scenarioSubtitle: '원하는 방문 날짜를 바로 탭해 주세요',
    recommendedFor: ['예약·일정 관리 메인 화면', '날짜 비교가 잦은 대시보드', '클릭 뎁스를 줄여야 하는 플로우'],
    uxPoints: [
      '오늘 날짜와 선택된 날짜(#3182F6)의 시각적 대비를 명확히 구분합니다.',
      '일요일/토요일 및 과거 날짜 상태를 구분해 오탭을 방지합니다.',
      '이전/다음 달 이동 시에도 선택 상태가 유지되어야 혼란이 없습니다.',
    ],
    avoidWhen: '폼(Form) 입력 필드가 많고 화면 세로 공간이 부족한 경우',
    reactCode: REACT_SNIPPETS['inline-calendar'],
    htmlCode: HTML_SNIPPETS['inline-calendar'],
  },
  {
    id: 'popover-calendar',
    number: '02',
    title: '팝오버 달력',
    englishTitle: 'Popover',
    category: '날짜 선택',
    summary: '입력 필드 클릭 시 아래로 달력이 플로팅되어 공간 효율과 정확한 날짜 선택을 동시에 만족합니다.',
    scenarioTitle: '출장 경비 정산',
    scenarioSubtitle: '지출 발생일을 선택해 주세요',
    recommendedFor: ['데스크톱 폼 입력 필드', '필터 바 및 검색 조건 영역', '공간 절약이 필요한 설정 화면'],
    uxPoints: [
      '입력 필드 포커스 시 `#3182F6` 테두리와 옅은 링으로 활성 상태를 표현합니다.',
      '외부 영역 클릭 및 ESC 키 입력 시 즉시 닫히도록 구현합니다.',
      '날짜 선택 직후 팝오버가 자동으로 닫혀 다음 입력으로 자연스럽게 이어집니다.',
    ],
    avoidWhen: '좁은 모바일 화면(터치 영역 부족 시 바텀시트 권장)',
    reactCode: REACT_SNIPPETS['popover-calendar'],
    htmlCode: HTML_SNIPPETS['popover-calendar'],
  },
  {
    id: 'bottom-sheet',
    number: '03',
    title: '바텀시트',
    englishTitle: 'Bottom sheet',
    category: '모바일/입력',
    summary: '모바일 엄지손가락 영역(Thumb Zone)에 맞춰 하단에서 올라오는 시트 형태로 쾌적한 터치 경험을 제공합니다.',
    scenarioTitle: '택배 방문 수거 예약',
    scenarioSubtitle: '기사님 방문 희망일을 선택하세요',
    recommendedFor: ['모바일 웹 및 하이브리드 앱', '한 손 조작이 잦은 예약 플로우', '단계별 확인(CTA)이 필요한 선택'],
    uxPoints: [
      '딤드 배경(Backdrop) 탭으로 취소 가능하고, 하단 CTA 버튼으로 확정감을 줍니다.',
      '상단 그랩 핸들을 배치해 시트 인터랙션임을 직관적으로 암시합니다.',
      '시트 오픈 시 임시(draft) 상태를 두고 확인 시점에만 반영하면 실수를 줄입니다.',
    ],
    avoidWhen: '데스크톱 환경의 넓은 화면에서는 동선이 길어질 수 있습니다',
    reactCode: REACT_SNIPPETS['bottom-sheet'],
    htmlCode: HTML_SNIPPETS['bottom-sheet'],
  },
  {
    id: 'month-picker',
    number: '04',
    title: '월 그리드',
    englishTitle: 'Month picker',
    category: '날짜 선택',
    summary: '일(Day) 단위 선택이 불필요할 때 4×3 월 타일 그리드로 탐색 단계를 단축하는 패턴입니다.',
    scenarioTitle: '카드 청구 명세서 조회',
    scenarioSubtitle: '조회할 청구 월을 선택해 주세요',
    recommendedFor: ['월별 정산·명세서·리포트', '신용카드 유효기간(MM/YY)', '구독·가계부 월간 필터'],
    uxPoints: [
      '연도 이동 화살표를 상단 중앙에 배치해 연-월 탐색을 단순화합니다.',
      '미래 월 비활성화 또는 이번 달 배지를 통해 현재 시점을 안내합니다.',
      '넓은 터치 타일(#F2F4F6)로 오탭률 없이 빠른 선택이 가능합니다.',
    ],
    avoidWhen: '특정 일자(DD)까지 정확히 지정해야 하는 경우',
    reactCode: REACT_SNIPPETS['month-picker'],
    htmlCode: HTML_SNIPPETS['month-picker'],
  },
  {
    id: 'wheel-picker',
    number: '05',
    title: '휠 피커',
    englishTitle: 'Wheel picker',
    category: '모바일/입력',
    summary: '연·월·일 드럼롤을 스크롤해 맞추는 네이티브 감성의 피커로 생년월일이나 알람 설정에 익숙합니다.',
    scenarioTitle: '기념일 · 생일 등록',
    scenarioSubtitle: '스크롤하여 날짜를 맞춰주세요',
    recommendedFor: ['모바일 생년월일·기념일 선택', '먼 과거 연도 탐색', '시간·분 다이얼 입력'],
    uxPoints: [
      'CSS Scroll Snap(`snap-y snap-mandatory`)을 활용해 부드러운 정지감을 구현합니다.',
      '중앙 하이라이트 밴드와 상하 페이드 처리로 현재 선택 값을 강조합니다.',
      '월 변경 시 윤년·말일(예: 2월 28일/30일)에 맞춰 일자 범위를 자동 보정합니다.',
    ],
    avoidWhen: '키보드 입력이 빠른 데스크톱 환경이나 잦은 반복 입력 작업',
    reactCode: REACT_SNIPPETS['wheel-picker'],
    htmlCode: HTML_SNIPPETS['wheel-picker'],
  },
  {
    id: 'date-input',
    number: '06',
    title: '직접 입력',
    englishTitle: 'Date Input',
    category: '모바일/입력',
    summary: '사용자가 이미 알고 있는 날짜(생년월일 등)를 달력 탐색 없이 숫자 8자리로 가장 빠르게 입력합니다.',
    scenarioTitle: '비대면 본인인증',
    scenarioSubtitle: '생년월일 숫자 8자리를 입력해 주세요',
    recommendedFor: ['본인인증 생년월일(YYYYMMDD)', '여권 만료일·면허 취득일', '키보드 중심 데스크톱 업무 툴'],
    uxPoints: [
      '숫자만 입력해도 `1984 / 05 / 12` 형태로 자동 포맷팅(Auto-masking)합니다.',
      '`inputMode="numeric"`으로 모바일에서 숫자 키패드를 바로 호출합니다.',
      '존재하지 않는 월/일(예: 13월, 2월 30일)에 대한 실시간 유효성 피드백을 제공합니다.',
    ],
    avoidWhen: '요일 확인이 필요하거나 미래 일정을 탐색하며 고르는 경우',
    reactCode: REACT_SNIPPETS['date-input'],
    htmlCode: HTML_SNIPPETS['date-input'],
  },
  {
    id: 'time-slots',
    number: '07',
    title: '시간 슬롯',
    englishTitle: 'Time slots',
    category: '시간·기간',
    summary: '예약 가능한 시간대만 직관적인 버튼 그리드로 노출해 잔여 시간 확인과 선택을 한 번에 처리합니다.',
    scenarioTitle: '자산관리 1:1 상담 예약',
    scenarioSubtitle: '가능한 상담 시간대를 선택해 주세요',
    recommendedFor: ['병원·미용실·레스토랑 예약', '멘토링·비대면 상담 타임테이블', '회의실·스튜디오 시간제 대관'],
    uxPoints: [
      '마감된 시간은 비활성 스타일과 취소선으로 구분해 클릭 전 인지시킵니다.',
      '3열 그리드로 시선 이동을 최소화하고 한눈에 가용 슬롯을 비교하게 합니다.',
      '오전/오후 구분 또는 잔여 좌석 배지를 추가하면 예약 전환율이 높아집니다.',
    ],
    avoidWhen: '1분 단위의 임의 시각을 자유롭게 입력해야 하는 경우',
    reactCode: REACT_SNIPPETS['time-slots'],
    htmlCode: HTML_SNIPPETS['time-slots'],
  },
  {
    id: 'date-range',
    number: '08',
    title: '범위 달력',
    englishTitle: 'Date range',
    category: '시간·기간',
    summary: '시작일과 종료일을 연속된 하이라이트 밴드로 시각화해 숙박·항공·휴가 기간을 직관적으로 지정합니다.',
    scenarioTitle: '제주 워케이션 숙소 예약',
    scenarioSubtitle: '체크인 · 체크아웃 날짜를 선택하세요',
    recommendedFor: ['숙박 체크인/체크아웃', '왕복 항공권·렌터카 대여', '연차·휴가 신청 및 조회 기간'],
    uxPoints: [
      '시작일·종료일은 진한 `#3182F6`으로, 사이 기간은 연한 `#E8F3FF` 밴드로 연결합니다.',
      '종료일보다 앞선 날짜를 클릭하면 자동으로 시작일/종료일을 재정렬합니다.',
      '호버 프리뷰와 총 일수(`5박 6일`) 요약을 실시간 표시해 확신을 줍니다.',
    ],
    avoidWhen: '단일 날짜만 선택하면 되는 단순 일정 입력',
    reactCode: REACT_SNIPPETS['date-range'],
    htmlCode: HTML_SNIPPETS['date-range'],
  },
  {
    id: 'preset-buttons',
    number: '09',
    title: '빠른 선택',
    englishTitle: 'Preset buttons',
    category: '시간·기간',
    summary: '자주 조회하는 기간을 원탭 칩(Chip)으로 제공해 거래내역·통계 필터링 속도를 극대화합니다.',
    scenarioTitle: '계좌 거래내역 조회',
    scenarioSubtitle: '조회 기간을 빠르게 선택할 수 있어요',
    recommendedFor: ['계좌·카드 이용내역 필터', '매출·트래픽 애널리틱스 대시보드', '주문·배송 이력 기간 검색'],
    uxPoints: [
      '가장 빈도가 높은 프리셋(예: 최근 7일, 이번 달)을 기본 선택 상태로 둡니다.',
      '선택한 프리셋에 맞춰 실제 시작~종료 날짜(`MM-DD ~ MM-DD`)를 하단에 명확히 표시합니다.',
      '가로 스크롤 또는 유연한 줄바꿈(`flex-wrap`)으로 다양한 해상도에 대응합니다.',
    ],
    avoidWhen: '고정 프리셋 외에 매번 비정형 날짜 조합을 선택해야 할 때',
    reactCode: REACT_SNIPPETS['preset-buttons'],
    htmlCode: HTML_SNIPPETS['preset-buttons'],
  },
];
