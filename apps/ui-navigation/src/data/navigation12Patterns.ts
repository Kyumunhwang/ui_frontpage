export type NavigationPatternId =
  | 'app-bar'
  | 'tab-bar'
  | 'tabs'
  | 'hamburger-menu'
  | 'side-drawer'
  | 'breadcrumb'
  | 'pagination'
  | 'infinite-scroll'
  | 'back-navigation'
  | 'fab'
  | 'carousel'
  | 'scroll-to-top';

export type NavigationCategory = '상단·하단' | '메뉴·계층' | '목록·이동' | '플로팅·스크롤';

export interface AriaGuide {
  role: string;
  attributes: string[];
  keyboard: string;
}

export interface NavigationPattern {
  id: NavigationPatternId;
  number: string;
  titleKo: string;
  titleEn: string;
  oneLiner: string;
  category: NavigationCategory;
  categoryBadge: string;
  summary: string;
  whenToUse: string[];
  qaChecklist: string[];
  ariaGuide: AriaGuide;
  reactCode: string;
  htmlCode: string;
}

export const NAVIGATION_12_PATTERNS: NavigationPattern[] = [
  {
    id: 'app-bar',
    number: '01',
    titleKo: '앱바',
    titleEn: 'App Bar',
    oneLiner: '맨 위 제목 줄',
    category: '상단·하단',
    categoryBadge: '고정 상단 · 헤더',
    summary:
      '화면 최상단에 고정되어 현재 화면의 제목을 알려주고, 뒤로 가기(<)나 공유·설정 같은 주요 액션을 제공하는 내비게이션 바입니다.',
    whenToUse: [
      '상세 화면(예: 주문 상세, 결제 내역)에서 현재 위치와 이전 화면 복귀 경로를 명확히 보여줄 때',
      '스크롤이 길어져도 화면 제목과 핵심 우측 액션을 항상 손이 닿는 위치에 고정해야 할 때',
      '하위 뎁스(Depth)로 진입할수록 좌측에 뒤로 가기 버튼을 일관되게 배치할 때',
    ],
    qaChecklist: [
      '제목 텍스트가 길어져도 좌우 아이콘과 겹치지 않고 말줄임(truncate) 처리되는가?',
      '뒤로 가기 및 우측 액션 버튼의 터치 영역이 최소 44×44px 이상 확보되었는가?',
      '본문 스크롤 시 앱바 하단 경계선(border) 또는 미세 그림자가 분리감을 주는가?',
    ],
    ariaGuide: {
      role: '<header> / <nav>',
      attributes: ['aria-label="상단 내비게이션"', '<h1>현재 제목</h1>'],
      keyboard: 'Tab 키로 뒤로 가기 버튼과 우측 액션 버튼에 순차 포커스, Enter/Space로 실행',
    },
    reactCode: `import { ArrowLeft, Share2 } from 'lucide-react';
import { useState } from 'react';

export function AppBarExample() {
  const [depth, setDepth] = useState<'list' | 'detail'>('detail');

  return (
    <div className="mx-auto max-w-sm overflow-hidden rounded-2xl border border-[#E5E8EB] bg-white">
      <header className="sticky top-0 z-10 flex h-12 items-center justify-between border-b border-[#F2F4F6] bg-white/95 px-3 backdrop-blur">
        <button
          type="button"
          onClick={() => setDepth(depth === 'detail' ? 'list' : 'detail')}
          aria-label="이전 화면으로 이동"
          className="flex h-10 w-10 items-center justify-center rounded-xl text-[#191F28] hover:bg-[#F2F4F6]"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>

        <h1 className="truncate px-2 text-[15px] font-bold text-[#191F28]">
          {depth === 'detail' ? '주문 상세' : '주문 내역'}
        </h1>

        <button
          type="button"
          aria-label="공유하기"
          className="flex h-10 w-10 items-center justify-center rounded-xl text-[#4E5968] hover:bg-[#F2F4F6]"
        >
          <Share2 className="h-4 w-4" />
        </button>
      </header>

      <div className="space-y-2.5 p-4 text-[13.5px] text-[#4E5968]">
        <p className="font-semibold text-[#191F28]">
          {depth === 'detail' ? '주문번호 #2026-1201' : '최근 주문 목록 3건'}
        </p>
        <p>상단 앱바는 스크롤 중에도 항상 맨 위에 고정됩니다.</p>
      </div>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .app-shell { max-width: 360px; border: 1px solid #E5E8EB; border-radius: 16px; overflow: hidden; font-family: sans-serif; background: #fff; }
    .app-bar { position: sticky; top: 0; height: 48px; display: flex; align-items: center; justify-content: space-between; padding: 0 8px; border-bottom: 1px solid #F2F4F6; background: rgba(255,255,255,0.95); }
    .app-bar h1 { margin: 0; font-size: 15px; font-weight: 700; color: #191F28; }
    .icon-btn { width: 40px; height: 40px; border: none; border-radius: 10px; background: transparent; cursor: pointer; font-size: 18px; }
    .icon-btn:hover { background: #F2F4F6; }
    .body { padding: 16px; color: #4E5968; font-size: 14px; }
  </style>
</head>
<body>
  <div class="app-shell">
    <header class="app-bar">
      <button class="icon-btn" id="backBtn" aria-label="이전 화면">←</button>
      <h1 id="pageTitle">주문 상세</h1>
      <button class="icon-btn" aria-label="더보기">⋯</button>
    </header>
    <main class="body" id="bodyText">주문번호 #2026-1201 상세 정보입니다.</main>
  </div>
  <script>
    const title = document.getElementById('pageTitle');
    const body = document.getElementById('bodyText');
    let isDetail = true;
    document.getElementById('backBtn').addEventListener('click', () => {
      isDetail = !isDetail;
      title.textContent = isDetail ? '주문 상세' : '주문 내역';
      body.textContent = isDetail ? '주문번호 #2026-1201 상세 정보입니다.' : '최근 주문 목록 3건입니다.';
    });
  </script>
</body>
</html>`,
  },
  {
    id: 'tab-bar',
    number: '02',
    titleKo: '탭 바',
    titleEn: 'Tab Bar',
    oneLiner: '하단 주요 메뉴',
    category: '상단·하단',
    categoryBadge: '하단 1차 탐색',
    summary:
      '모바일 앱 화면 하단에 고정되어 앱의 최상위 핵심 메뉴(홈, 검색, MY 등 3~5개)를 한 번의 터치로 즉시 전환하는 전역 내비게이션입니다.',
    whenToUse: [
      '서비스의 1차 핵심 목적지(3~5개)를 어느 화면에서든 빠르게 오가야 할 때',
      '한 손 엄지 영역(Thumb Zone)에서 가장 빈번한 메뉴 이동을 지원할 때',
      '각 탭이 독립적인 탐색 스택과 스크롤 위치를 유지해야 할 때',
    ],
    qaChecklist: [
      '아이콘만 두지 않고 명확한 한국어 라벨(홈, 검색, MY 등)을 함께 표시했는가?',
      '현재 활성 탭이 `#3182F6` 색상·도트·굵은 텍스트 등으로 즉시 구분되는가?',
      '하단 고정 바 때문에 본문 마지막 줄이나 CTA 버튼이 가려지지 않도록 하단 여백(padding-bottom)이 확보되었는가?',
    ],
    ariaGuide: {
      role: 'nav / tablist (최상위 화면 전환)',
      attributes: ['aria-label="하단 주요 메뉴"', 'aria-current="page"'],
      keyboard: 'Tab 키로 각 메뉴 버튼 이동, Enter/Space로 루트 탭 전환',
    },
    reactCode: `import { Home, Search, User } from 'lucide-react';
import { useState } from 'react';

type TabKey = 'home' | 'search' | 'my';

const ITEMS = [
  { id: 'home' as const, label: '홈', icon: Home },
  { id: 'search' as const, label: '검색', icon: Search },
  { id: 'my' as const, label: 'MY', icon: User },
];

export function TabBarExample() {
  const [active, setActive] = useState<TabKey>('home');

  return (
    <div className="mx-auto flex h-72 max-w-sm flex-col overflow-hidden rounded-2xl border border-[#E5E8EB] bg-white">
      <div className="flex-1 p-5">
        <p className="text-[15px] font-bold text-[#191F28]">
          {active === 'home' ? '홈 피드' : active === 'search' ? '통합 검색' : '마이페이지'}
        </p>
        <p className="mt-1 text-[13px] text-[#4E5968]">
          하단 탭 바를 눌러 최상위 메뉴를 전환해 보세요.
        </p>
      </div>

      <nav
        aria-label="하단 주요 메뉴"
        className="grid grid-cols-3 border-t border-[#E5E8EB] bg-white py-1.5"
      >
        {ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActive(id)}
              aria-current={isActive ? 'page' : undefined}
              className={\`flex flex-col items-center gap-0.5 py-1 text-[11px] font-semibold transition-colors \${
                isActive ? 'text-[#3182F6]' : 'text-[#8B95A1] hover:text-[#4E5968]'
              }\`}
            >
              <Icon className="h-5 w-5" />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .phone { max-width: 340px; height: 260px; display: flex; flex-direction: column; border: 1px solid #E5E8EB; border-radius: 16px; overflow: hidden; font-family: sans-serif; background: #fff; }
    .screen { flex: 1; padding: 20px; font-size: 14px; color: #191F28; }
    .tab-bar { display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid #E5E8EB; background: #fff; padding: 6px 0; }
    .tab-btn { border: none; background: transparent; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 3px; font-size: 11px; font-weight: 600; color: #8B95A1; padding: 4px 0; }
    .tab-btn.active { color: #3182F6; }
  </style>
</head>
<body>
  <div class="phone">
    <div class="screen" id="screen">현재 메뉴: 홈</div>
    <nav class="tab-bar" aria-label="하단 주요 메뉴">
      <button class="tab-btn active" data-tab="홈" aria-current="page">● 홈</button>
      <button class="tab-btn" data-tab="검색">○ 검색</button>
      <button class="tab-btn" data-tab="MY">○ MY</button>
    </nav>
  </div>
  <script>
    const buttons = document.querySelectorAll('.tab-btn');
    const screen = document.getElementById('screen');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => { b.classList.remove('active'); b.removeAttribute('aria-current'); });
        btn.classList.add('active');
        btn.setAttribute('aria-current', 'page');
        screen.textContent = '현재 메뉴: ' + btn.dataset.tab;
      });
    });
  </script>
</body>
</html>`,
  },
  {
    id: 'tabs',
    number: '03',
    titleKo: '탭',
    titleEn: 'Tabs',
    oneLiner: '같은 화면 안 전환',
    category: '상단·하단',
    categoryBadge: '화면 내 패널 전환',
    summary:
      '페이지 전체를 새로 이동하지 않고 같은 화면 내부의 연관 콘텐츠(예: 상품 상세 / 리뷰 / 문의)를 가로 탭으로 전환해 보여줍니다.',
    whenToUse: [
      '동일한 대상(상품, 게시글, 계좌 등)의 하위 섹션을 한 화면에서 빠르게 비교·탐색할 때',
      '하단 탭 바(전역 이동)와 구분해 현재 페이지 맥락을 유지하면서 콘텐츠만 바꿀 때',
      '탭 개수가 2~5개 정도로 짧고 직관적인 키워드로 표현될 때',
    ],
    qaChecklist: [
      '하단 인디케이터(언더라인)가 현재 선택된 탭의 너비/위치와 정확히 정렬되는가?',
      '탭 전환 시 불필요하게 페이지 상단으로 튀거나 다른 영역의 입력 상태가 초기화되지 않는가?',
      '탭 이름이 길거나 개수가 많을 때 줄바꿈으로 깨지지 않고 가로 스크롤이나 균등 분할이 적용되는가?',
    ],
    ariaGuide: {
      role: 'tablist / tab / tabpanel',
      attributes: ['role="tablist"', 'aria-selected', 'aria-controls', 'aria-labelledby'],
      keyboard: '좌/우 화살표(ArrowLeft/ArrowRight)로 탭 이동, Home/End로 처음/끝 탭 이동',
    },
    reactCode: `import { useState } from 'react';

const TABS = [
  { id: 'detail', label: '상세', content: '소재: 코튼 100% · 세탁 시 찬물 단독 세탁 권장' },
  { id: 'review', label: '리뷰 48', content: '실착용 평점 4.9 / 5.0 · "핏이 깔끔하고 탄탄해요"' },
  { id: 'qna', label: '문의', content: '배송·사이즈 문의 평균 1시간 이내 답변 완료' },
] as const;

export function TabsExample() {
  const [selected, setSelected] = useState<(typeof TABS)[number]['id']>('review');
  const activeTab = TABS.find((t) => t.id === selected) ?? TABS[0];

  return (
    <div className="mx-auto max-w-sm rounded-2xl border border-[#E5E8EB] bg-white p-4">
      <div role="tablist" aria-label="상품 정보 탭" className="grid grid-cols-3 border-b border-[#E5E8EB]">
        {TABS.map((tab) => {
          const isSelected = tab.id === selected;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelected(tab.id)}
              className={\`relative py-2.5 text-[13.5px] font-semibold transition-colors \${
                isSelected ? 'text-[#3182F6]' : 'text-[#8B95A1] hover:text-[#191F28]'
              }\`}
            >
              {tab.label}
              {isSelected && (
                <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-[#3182F6]" />
              )}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="pt-4 text-[13.5px] leading-relaxed text-[#4E5968]">
        {activeTab.content}
      </div>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .card { max-width: 340px; border: 1px solid #E5E8EB; border-radius: 16px; background: #fff; padding: 16px; font-family: sans-serif; }
    .tablist { display: grid; grid-template-columns: repeat(3, 1fr); border-bottom: 1px solid #E5E8EB; }
    .tab { position: relative; border: none; background: transparent; padding: 10px 0; font-size: 13.5px; font-weight: 600; color: #8B95A1; cursor: pointer; }
    .tab[aria-selected="true"] { color: #3182F6; }
    .tab[aria-selected="true"]::after { content: ""; position: absolute; left: 12px; right: 12px; bottom: 0; height: 2px; background: #3182F6; border-radius: 99px; }
    .panel { padding-top: 14px; font-size: 13.5px; color: #4E5968; }
  </style>
</head>
<body>
  <div class="card">
    <div class="tablist" role="tablist">
      <button class="tab" role="tab" aria-selected="false" data-panel="상세 정보 영역">상세</button>
      <button class="tab" role="tab" aria-selected="true" data-panel="리뷰 48건 평점 4.9">리뷰</button>
      <button class="tab" role="tab" aria-selected="false" data-panel="상품 문의 Q&A">문의</button>
    </div>
    <div class="panel" role="tabpanel" id="panel">리뷰 48건 평점 4.9</div>
  </div>
  <script>
    const tabs = document.querySelectorAll('[role="tab"]');
    const panel = document.getElementById('panel');
    tabs.forEach((t) => t.addEventListener('click', () => {
      tabs.forEach((item) => item.setAttribute('aria-selected', 'false'));
      t.setAttribute('aria-selected', 'true');
      panel.textContent = t.dataset.panel;
    }));
  </script>
</body>
</html>`,
  },
  {
    id: 'hamburger-menu',
    number: '04',
    titleKo: '햄버거 메뉴',
    titleEn: 'Hamburger Menu',
    oneLiner: '줄 세 개 아이콘',
    category: '메뉴·계층',
    categoryBadge: '축약형 메뉴 트리거',
    summary:
      '가로 줄 세 개(≡) 아이콘으로 전체 메뉴 목록을 평소에 숨겨두었다가, 클릭 시 드로어나 드롭다운 메뉴를 여는 대표적인 축약 트리거입니다.',
    whenToUse: [
      '좁은 모바일 화면이나 깔끔한 콘텐츠 집중형 레이아웃에서 부가 메뉴를 접어둘 때',
      '주요 사용 빈도가 낮지만 전체 메뉴 접근이 필요한 설정·고객센터·카테고리를 숨길 때',
      '데스크톱 상단 네비게이션이 반응형 브레이크포인트 이하로 줄어들 때',
    ],
    qaChecklist: [
      '햄버거 버튼에 스크린 리더용 라벨(`aria-label="전체 메뉴 열기/닫기"`)과 `aria-expanded` 상태가 연동되는가?',
      '메뉴가 열렸을 때 아이콘이 닫기(X) 형태로 전환되어 사용자가 닫는 동작을 직관적으로 인지하는가?',
      '핵심 매출/전환 기능까지 햄버거 메뉴 안에 숨겨 탐색 발견율(Discoverability)을 떨어뜨리지 않았는가?',
    ],
    ariaGuide: {
      role: 'button (menu trigger)',
      attributes: ['aria-expanded="true|false"', 'aria-controls="nav-menu"', 'aria-label="메뉴 열기"'],
      keyboard: 'Enter 또는 Space로 메뉴 열기/닫기, Escape 키로 열린 메뉴 즉시 닫기',
    },
    reactCode: `import { useState } from 'react';

export function HamburgerMenuExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mx-auto max-w-sm rounded-2xl border border-[#E5E8EB] bg-white p-4">
      <div className="flex items-center justify-between">
        <button
          type="button"
          aria-expanded={open}
          aria-controls="hamburger-list"
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          onClick={() => setOpen((prev) => !prev)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-[#E5E8EB] transition-colors hover:border-[#3182F6]"
        >
          <span className={\`h-0.5 w-4 rounded bg-[#191F28] transition-transform \${open ? 'translate-y-2 rotate-45' : ''}\`} />
          <span className={\`h-0.5 w-4 rounded bg-[#191F28] transition-opacity \${open ? 'opacity-0' : ''}\`} />
          <span className={\`h-0.5 w-4 rounded bg-[#191F28] transition-transform \${open ? '-translate-y-2 -rotate-45' : ''}\`} />
        </button>
        <span className="text-[12px] font-semibold text-[#3182F6]">
          {open ? '메뉴 열림' : '닫힘 상태'}
        </span>
      </div>

      {open && (
        <ul id="hamburger-list" className="mt-3 space-y-1 border-t border-[#F2F4F6] pt-3 text-[13.5px]">
          {['홈', '주문 조회', '쿠폰함', '고객센터'].map((item) => (
            <li key={item}>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="w-full rounded-xl px-3 py-2 text-left font-medium text-[#191F28] hover:bg-[#EEF5FF] hover:text-[#3182F6]"
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .box { max-width: 320px; border: 1px solid #E5E8EB; border-radius: 16px; padding: 16px; font-family: sans-serif; background: #fff; }
    .ham { width: 40px; height: 40px; border-radius: 999px; border: 1px solid #191F28; background: #fff; cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; }
    .line { width: 16px; height: 2px; background: #191F28; transition: 0.2s; }
    .menu { margin-top: 12px; padding-top: 12px; border-top: 1px solid #F2F4F6; display: none; list-style: none; padding-left: 0; }
    .menu.open { display: block; }
    .menu li { padding: 8px 10px; border-radius: 8px; font-size: 14px; cursor: pointer; }
    .menu li:hover { background: #EEF5FF; color: #3182F6; }
  </style>
</head>
<body>
  <div class="box">
    <button class="ham" id="hamBtn" aria-expanded="false" aria-label="메뉴 열기">
      <span class="line"></span><span class="line"></span><span class="line"></span>
    </button>
    <ul class="menu" id="menuList">
      <li>홈</li><li>주문 내역</li><li>쿠폰</li><li>설정</li>
    </ul>
  </div>
  <script>
    const btn = document.getElementById('hamBtn');
    const menu = document.getElementById('menuList');
    btn.addEventListener('click', () => {
      const next = !menu.classList.contains('open');
      menu.classList.toggle('open', next);
      btn.setAttribute('aria-expanded', String(next));
    });
  </script>
</body>
</html>`,
  },
  {
    id: 'side-drawer',
    number: '05',
    titleKo: '사이드 드로어',
    titleEn: 'Side Drawer',
    oneLiner: '옆에서 나오는 메뉴',
    category: '메뉴·계층',
    categoryBadge: '슬라이드 오버레이',
    summary:
      '화면 측면(주로 왼쪽)에서 부드럽게 슬라이드되어 나오며, 배경을 반투명하게 덮어 전체 카테고리나 계정 메뉴를 탐색하게 해주는 패널입니다.',
    whenToUse: [
      '메뉴 항목이 많거나 계층이 깊어 하단 탭 바나 상단 바에 모두 담기 어려울 때',
      '현재 보던 화면의 맥락을 완전히 떠나지 않으면서 전체 메뉴를 오버레이로 열고 싶을 때',
      '관리자 대시보드나 모바일 웹에서 좌측 네비게이션을 서랍 형태로 접어둘 때',
    ],
    qaChecklist: [
      '딤드(어두운) 배경 영역을 클릭하거나 `Esc` 키를 눌렀을 때 드로어가 즉시 닫히는가?',
      '드로어가 열려 있는 동안 뒷배경 본문 스크롤이 잠겨(Scroll Lock) 이중 스크롤이 발생하지 않는가?',
      '드로어 내부에 현재 활성 메뉴가 `#3182F6` 색상으로 명확히 표시되는가?',
    ],
    ariaGuide: {
      role: 'dialog / navigation (modal drawer)',
      attributes: ['role="dialog"', 'aria-modal="true"', 'aria-label="전체 메뉴"'],
      keyboard: 'Escape 키로 드로어 닫기, 열릴 때 내부 첫 항목으로 포커스 이동',
    },
    reactCode: `import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const MENUS = ['홈', '주문 내역', '쿠폰', '설정'];

export function SideDrawerExample() {
  const [open, setOpen] = useState(true);
  const [active, setActive] = useState('주문 내역');

  return (
    <div className="relative h-64 max-w-sm overflow-hidden rounded-2xl border border-[#E5E8EB] bg-white">
      <div className="flex items-center justify-between border-b border-[#F2F4F6] px-4 py-3">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-lg p-1.5 hover:bg-[#F2F4F6]"
          aria-label="사이드 메뉴 열기"
        >
          <Menu className="h-5 w-5 text-[#191F28]" />
        </button>
        <span className="text-[13px] font-semibold text-[#4E5968]">{active}</span>
      </div>

      <div className="p-4 text-[13px] text-[#8B95A1]">본문 콘텐츠 영역</div>

      {open && (
        <div
          className="absolute inset-0 z-20 bg-[#191F28]/40 transition-opacity"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        aria-hidden={!open}
        className={\`absolute inset-y-0 left-0 z-30 w-52 bg-white p-4 shadow-xl transition-transform duration-300 \${
          open ? 'translate-x-0' : '-translate-x-full'
        }\`}
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[13px] font-bold text-[#191F28]">메뉴</span>
          <button type="button" onClick={() => setOpen(false)} aria-label="닫기">
            <X className="h-4 w-4 text-[#8B95A1]" />
          </button>
        </div>
        <ul className="space-y-1">
          {MENUS.map((item) => (
            <li key={item}>
              <button
                type="button"
                onClick={() => {
                  setActive(item);
                  setOpen(false);
                }}
                className={\`w-full rounded-xl px-3 py-2 text-left text-[13.5px] font-semibold \${
                  active === item ? 'bg-[#EEF5FF] text-[#3182F6]' : 'text-[#4E5968] hover:bg-[#F9FAFB]'
                }\`}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .frame { position: relative; max-width: 340px; height: 240px; border: 1px solid #E5E8EB; border-radius: 16px; overflow: hidden; background: #fff; font-family: sans-serif; }
    .backdrop { position: absolute; inset: 0; background: rgba(25,31,40,0.4); opacity: 0; pointer-events: none; transition: opacity 0.25s; }
    .backdrop.show { opacity: 1; pointer-events: auto; }
    .drawer { position: absolute; top: 0; bottom: 0; left: 0; width: 200px; background: #fff; padding: 16px; transform: translateX(-100%); transition: transform 0.25s ease; box-shadow: 4px 0 20px rgba(0,0,0,0.1); }
    .drawer.show { transform: translateX(0); }
    .item { display: block; width: 100%; border: none; background: transparent; text-align: left; padding: 8px 10px; border-radius: 8px; font-size: 13.5px; cursor: pointer; }
    .item.active { background: #EEF5FF; color: #3182F6; font-weight: 700; }
  </style>
</head>
<body>
  <div class="frame">
    <button id="openBtn" style="margin:12px;">≡ 메뉴 열기</button>
    <div class="backdrop show" id="backdrop"></div>
    <aside class="drawer show" id="drawer" role="dialog" aria-modal="true">
      <button class="item">홈</button>
      <button class="item active">주문 내역</button>
      <button class="item">쿠폰</button>
      <button class="item">설정</button>
    </aside>
  </div>
  <script>
    const drawer = document.getElementById('drawer');
    const backdrop = document.getElementById('backdrop');
    const toggle = (show) => { drawer.classList.toggle('show', show); backdrop.classList.toggle('show', show); };
    document.getElementById('openBtn').onclick = () => toggle(true);
    backdrop.onclick = () => toggle(false);
  </script>
</body>
</html>`,
  },
  {
    id: 'breadcrumb',
    number: '06',
    titleKo: '브레드크럼',
    titleEn: 'Breadcrumb',
    oneLiner: '현재 위치 경로',
    category: '메뉴·계층',
    categoryBadge: '계층 경로 표시',
    summary:
      '사용자가 현재 사이트 계층 구조의 어디쯤 위치해 있는지 `홈 > 상의 > 티셔츠` 형태로 보여주며, 상위 단계를 클릭해 즉시 올라갈 수 있는 경로 탐색 UI입니다.',
    whenToUse: [
      '커머스 카테고리, 문서 허브, 설정 콘솔처럼 3단계 이상 깊이를 가진 계층 구조에서',
      '검색 결과나 외부 링크로 깊은 상세 페이지에 바로 랜딩한 사용자가 상위 분류를 파악해야 할 때',
      '현재 페이지가 전체 구조에서 어느 폴더/카테고리에 속해 있는지 보여줄 때',
    ],
    qaChecklist: [
      '상위 경로는 클릭 가능한 링크로, 마지막 현재 위치는 클릭 불가 텍스트(`aria-current="page"`)로 구분되는가?',
      '구분 기호(`>` 또는 `/`)에 `aria-hidden="true"`를 적용해 스크린 리더가 불필요하게 읽지 않는가?',
      '모바일처럼 좁은 폭에서 경로가 길어질 때 줄바꿈 깨짐 없이 가로 스크롤 또는 중간 축약(`...`)이 되는가?',
    ],
    ariaGuide: {
      role: 'nav > ol (ordered list)',
      attributes: ['aria-label="현재 위치 경로"', 'aria-current="page"'],
      keyboard: 'Tab 키로 상위 경로 링크 간 이동, Enter로 해당 상위 단계 진입',
    },
    reactCode: `import { ChevronRight } from 'lucide-react';
import { useState } from 'react';

const PATHS = ['홈', '상의', '티셔츠'];

export function BreadcrumbExample() {
  const [depth, setDepth] = useState(3);
  const currentPath = PATHS.slice(0, depth);

  return (
    <div className="mx-auto max-w-sm rounded-2xl border border-[#E5E8EB] bg-white p-5">
      <nav aria-label="현재 위치 경로">
        <ol className="flex flex-wrap items-center gap-1 text-[13.5px]">
          {currentPath.map((label, idx) => {
            const isLast = idx === currentPath.length - 1;
            return (
              <li key={label} className="flex items-center gap-1">
                {idx > 0 && <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-[#B0B8C1]" />}
                {isLast ? (
                  <span aria-current="page" className="font-bold text-[#191F28]">
                    {label}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setDepth(idx + 1)}
                    className="font-semibold text-[#3182F6] hover:underline"
                  >
                    {label}
                  </button>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <p className="mt-3 text-[12.5px] text-[#8B95A1]">
        현재 단계: {currentPath[currentPath.length - 1]}
      </p>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .crumb-list { display: flex; align-items: center; gap: 6px; list-style: none; padding: 14px 18px; margin: 0; border: 1px solid #E5E8EB; border-radius: 14px; font-family: sans-serif; font-size: 14px; background: #fff; }
    .crumb-link { color: #3182F6; text-decoration: none; font-weight: 600; }
    .crumb-link:hover { text-decoration: underline; }
    .sep { color: #B0B8C1; }
    .current { color: #191F28; font-weight: 700; }
  </style>
</head>
<body>
  <nav aria-label="현재 위치 경로">
    <ol class="crumb-list">
      <li><a class="crumb-link" href="#home">홈</a></li>
      <li class="sep" aria-hidden="true">&gt;</li>
      <li><a class="crumb-link" href="#top">상의</a></li>
      <li class="sep" aria-hidden="true">&gt;</li>
      <li class="current" aria-current="page">티셔츠</li>
    </ol>
  </nav>
</body>
</html>`,
  },
  {
    id: 'pagination',
    number: '07',
    titleKo: '페이지네이션',
    titleEn: 'Pagination',
    oneLiner: '페이지 번호',
    category: '목록·이동',
    categoryBadge: '번호 기반 탐색',
    summary:
      '방대한 목록을 일정 개수씩 페이지 번호로 나누어 보여주며, 사용자가 원하는 특정 페이지로 직접 점프하거나 위치를 기억할 수 있게 합니다.',
    whenToUse: [
      '게시판, 주문 관리, 검색 결과처럼 특정 위치("3페이지에 있던 상품")를 다시 찾아와야 할 때',
      '전체 데이터 양과 현재 진행 위치를 숫자로 명확히 예측하고 싶을 때',
      '화면 최하단에 푸터(Footer)가 존재해 무한 스크롤로 푸터 접근이 막히면 안 될 때',
    ],
    qaChecklist: [
      '1페이지에서는 `<`(이전), 마지막 페이지에서는 `>`(다음) 버튼이 비활성(`disabled`) 처리되는가?',
      '현재 페이지 번호에 원형 `#3182F6` 강조와 `aria-current="page"`가 적용되었는가?',
      '페이지 전환 시 목록 상단으로 스크롤이 자연스럽게 이동하거나 위치 안내가 명확한가?',
    ],
    ariaGuide: {
      role: 'nav (pagination)',
      attributes: ['aria-label="페이지 탐색"', 'aria-current="page"', 'disabled'],
      keyboard: 'Tab 키로 번호 및 이전/다음 버튼 이동, Enter/Space로 해당 페이지 로드',
    },
    reactCode: `import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export function PaginationExample() {
  const [page, setPage] = useState(2);
  const totalPages = 4;

  return (
    <div className="mx-auto max-w-sm rounded-2xl border border-[#E5E8EB] bg-white p-5">
      <div className="mb-4 rounded-xl bg-[#F9FAFB] p-3 text-[13px] text-[#4E5968]">
        현재 <strong className="text-[#191F28]">{page}페이지</strong>의 상품 목록을 보고 있습니다.
      </div>

      <nav aria-label="페이지 탐색" className="flex items-center justify-center gap-1.5">
        <button
          type="button"
          disabled={page === 1}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          aria-label="이전 페이지"
          className="flex h-8 w-8 items-center justify-center rounded-full text-[#4E5968] hover:bg-[#F2F4F6] disabled:opacity-30"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        {[1, 2, 3, 4].map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => setPage(num)}
            aria-current={page === num ? 'page' : undefined}
            className={\`h-8 w-8 rounded-full text-[13px] font-bold transition-colors \${
              page === num
                ? 'bg-[#3182F6] text-white'
                : 'text-[#4E5968] hover:bg-[#F2F4F6]'
            }\`}
          >
            {num}
          </button>
        ))}

        <button
          type="button"
          disabled={page === totalPages}
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          aria-label="다음 페이지"
          className="flex h-8 w-8 items-center justify-center rounded-full text-[#4E5968] hover:bg-[#F2F4F6] disabled:opacity-30"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </nav>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .pager { display: inline-flex; align-items: center; gap: 6px; padding: 12px 16px; border: 1px solid #E5E8EB; border-radius: 14px; background: #fff; font-family: sans-serif; }
    .pg-btn { width: 32px; height: 32px; border: none; border-radius: 999px; background: transparent; cursor: pointer; font-weight: 700; color: #4E5968; }
    .pg-btn.active { background: #3182F6; color: #fff; }
    .pg-btn:disabled { opacity: 0.3; cursor: not-allowed; }
  </style>
</head>
<body>
  <nav class="pager" aria-label="페이지 탐색">
    <button class="pg-btn" id="prevBtn" aria-label="이전">&lt;</button>
    <button class="pg-btn" data-page="1">1</button>
    <button class="pg-btn active" data-page="2" aria-current="page">2</button>
    <button class="pg-btn" data-page="3">3</button>
    <button class="pg-btn" data-page="4">4</button>
    <button class="pg-btn" id="nextBtn" aria-label="다음">&gt;</button>
  </nav>
  <script>
    let current = 2;
    const pageBtns = document.querySelectorAll('[data-page]');
    const render = () => {
      pageBtns.forEach((b) => {
        const isCur = Number(b.dataset.page) === current;
        b.classList.toggle('active', isCur);
        if (isCur) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
      });
      document.getElementById('prevBtn').disabled = current === 1;
      document.getElementById('nextBtn').disabled = current === 4;
    };
    pageBtns.forEach((b) => b.onclick = () => { current = Number(b.dataset.page); render(); });
    document.getElementById('prevBtn').onclick = () => { if (current > 1) { current--; render(); } };
    document.getElementById('nextBtn').onclick = () => { if (current < 4) { current++; render(); } };
  </script>
</body>
</html>`,
  },
  {
    id: 'infinite-scroll',
    number: '08',
    titleKo: '무한 스크롤',
    titleEn: 'Infinite Scroll',
    oneLiner: '내리면 계속',
    category: '목록·이동',
    categoryBadge: '연속 피드 로딩',
    summary:
      '사용자가 스크롤을 목록 맨 아래까지 내리면 다음 데이터를 자동으로 이어서 불러와 끊김 없는 피드 탐색 경험을 제공합니다.',
    whenToUse: [
      'SNS 피드, 쇼츠/이미지 탐색, 추천 상품처럼 목적지 없이 연속적으로 콘텐츠를 소비할 때',
      '모바일에서 페이지 번호를 누르는 번거로움 없이 손가락 스크롤만으로 계속 탐색하게 할 때',
      '목록 하단 푸터 도달보다 콘텐츠 몰입도가 더 중요한 탐색 화면일 때',
    ],
    qaChecklist: [
      '다음 데이터를 불러오는 동안 명확한 로딩 스피너(`aria-busy="true"`)가 표시되고 중복 요청이 방지되는가?',
      '마지막 데이터에 도달했을 때 무한 로딩에 빠지지 않고 "모든 항목을 불러왔습니다" 안내가 표시되는가?',
      '목록에서 상세 화면으로 갔다가 뒤로 돌아왔을 때 불러온 데이터와 스크롤 위치가 유지되는가?',
    ],
    ariaGuide: {
      role: 'feed / status',
      attributes: ['role="feed"', 'aria-busy="true|false"', 'aria-live="polite"'],
      keyboard: '스크롤 또는 보조 "더 불러오기" 버튼을 통해 키보드 사용자도 다음 목록 요청 가능',
    },
    reactCode: `import { Loader2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export function InfiniteScrollExample() {
  const [count, setCount] = useState(6);
  const [loading, setLoading] = useState(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const maxCount = 18;

  useEffect(() => {
    const target = sentinelRef.current;
    if (!target || count >= maxCount) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading) {
          setLoading(true);
          setTimeout(() => {
            setCount((prev) => Math.min(maxCount, prev + 4));
            setLoading(false);
          }, 600);
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [count, loading]);

  return (
    <div className="mx-auto h-64 max-w-sm overflow-y-auto rounded-2xl border border-[#E5E8EB] bg-white p-3">
      <div className="space-y-2">
        {Array.from({ length: count }, (_, idx) => (
          <div key={idx} className="rounded-xl bg-[#F9FAFB] px-3 py-2.5 text-[13px] font-medium text-[#191F28]">
            피드 카드 #{idx + 1}
          </div>
        ))}
      </div>

      <div ref={sentinelRef} className="flex items-center justify-center py-4 text-[12px] text-[#8B95A1]">
        {count >= maxCount ? (
          '모든 항목을 불러왔습니다'
        ) : (
          <Loader2 className={\`h-5 w-5 text-[#3182F6] \${loading ? 'animate-spin' : ''}\`} />
        )}
      </div>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .feed { max-width: 340px; height: 240px; overflow-y: auto; border: 1px solid #E5E8EB; border-radius: 16px; padding: 12px; background: #fff; font-family: sans-serif; }
    .item { background: #F9FAFB; padding: 10px 12px; border-radius: 10px; margin-bottom: 8px; font-size: 13px; }
    .sentinel { text-align: center; padding: 12px; font-size: 12px; color: #3182F6; }
  </style>
</head>
<body>
  <div class="feed" id="feed">
    <div id="list"></div>
    <div class="sentinel" id="sentinel">불러오는 중...</div>
  </div>
  <script>
    const list = document.getElementById('list');
    const sentinel = document.getElementById('sentinel');
    let count = 0;
    const appendItems = (n) => {
      for (let i = 0; i < n; i++) {
        count++;
        const el = document.createElement('div');
        el.className = 'item';
        el.textContent = '피드 아이템 #' + count;
        list.appendChild(el);
      }
      if (count >= 20) sentinel.textContent = '모든 항목을 불러왔습니다';
    };
    appendItems(6);
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && count < 20) {
        setTimeout(() => appendItems(4), 400);
      }
    }, { root: document.getElementById('feed') });
    io.observe(sentinel);
  </script>
</body>
</html>`,
  },
  {
    id: 'back-navigation',
    number: '09',
    titleKo: '뒤로 가기',
    titleEn: 'Back',
    oneLiner: '이전 화면',
    category: '목록·이동',
    categoryBadge: '상태 보존 복귀',
    summary:
      '상세 화면에서 이전 화면으로 되돌아갈 때 직전에 보고 있던 페이지 번호(예: 3페이지)와 스크롤 위치까지 그대로 복원해 주는 탐색 원칙입니다.',
    whenToUse: [
      '목록(3페이지 중간) → 상세 보기 → 뒤로 가기 흐름이 빈번한 쇼핑몰·검색·게시판 서비스에서',
      '사용자가 뒤로 갔을 때 1페이지 맨 위로 초기화되어 보던 위치를 잃어버리지 않게 할 때',
      '필터·검색어·페이지 번호를 히스토리 또는 상태 저장소에 보존해야 할 때',
    ],
    qaChecklist: [
      '상세 화면에서 뒤로 가기를 눌렀을 때 직전 페이지 번호(예: 3페이지)가 그대로 유지되는가?',
      '목록에서 내렸던 스크롤 위치(`scrollTop`)가 복귀 직후 정확히 복원되는가?',
      '브라우저 기본 뒤로 가기와 화면 내 `<` 앱바 버튼이 동일한 복원 결과를 보장하는가?',
    ],
    ariaGuide: {
      role: 'button / link (history back)',
      attributes: ['aria-label="목록으로 돌아가기"', 'aria-live="polite"'],
      keyboard: 'Alt+Left(브라우저) 또는 뒤로 가기 버튼 Enter/Space로 직전 위치 복원',
    },
    reactCode: `import { ArrowLeft } from 'lucide-react';
import { useLayoutEffect, useRef, useState } from 'react';

export function BackNavigationExample() {
  const [view, setView] = useState<'list' | 'detail'>('list');
  const [page, setPage] = useState(3);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [savedScroll, setSavedScroll] = useState(0);
  const listRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    if (view === 'list' && listRef.current) {
      listRef.current.scrollTop = savedScroll;
    }
  }, [view, savedScroll]);

  const openDetail = (title: string) => {
    setSavedScroll(listRef.current?.scrollTop ?? 0);
    setSelectedItem(title);
    setView('detail');
  };

  if (view === 'detail') {
    return (
      <div className="mx-auto max-w-sm rounded-2xl border border-[#E5E8EB] bg-white p-4">
        <button
          type="button"
          onClick={() => setView('list')}
          className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#3182F6]"
        >
          <ArrowLeft className="h-4 w-4" />
          목록 · {page}페이지로 돌아가기
        </button>
        <div className="mt-4 rounded-xl bg-[#F9FAFB] p-4">
          <p className="font-bold text-[#191F28]">{selectedItem}</p>
          <p className="mt-1 text-[12.5px] text-[#4E5968]">
            돌아가면 {page}페이지와 스크롤 {Math.round(savedScroll)}px 위치가 유지됩니다.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-sm rounded-2xl border border-[#E5E8EB] bg-white p-4">
      <div className="mb-2 flex items-center justify-between text-[12.5px] font-bold text-[#3182F6]">
        <span>목록 · {page}페이지</span>
        <div className="flex gap-1">
          {[1, 2, 3].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPage(p)}
              className={\`rounded px-2 py-0.5 \${page === p ? 'bg-[#3182F6] text-white' : 'bg-[#F2F4F6] text-[#4E5968]'}\`}
            >
              {p}p
            </button>
          ))}
        </div>
      </div>
      <div ref={listRef} className="h-40 space-y-2 overflow-y-auto pr-1">
        {Array.from({ length: 8 }, (_, idx) => {
          const title = \`\${page}페이지 상품 #\${idx + 1}\`;
          return (
            <button
              key={title}
              type="button"
              onClick={() => openDetail(title)}
              className="w-full rounded-xl border border-[#F2F4F6] bg-[#F9FAFB] px-3 py-2.5 text-left text-[13px] font-medium hover:border-[#3182F6]"
            >
              {title} →
            </button>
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
    .box { max-width: 340px; border: 1px solid #E5E8EB; border-radius: 16px; padding: 14px; background: #fff; font-family: sans-serif; }
    .list { height: 150px; overflow-y: auto; margin-top: 8px; }
    .row { display: block; width: 100%; text-align: left; padding: 10px; margin-bottom: 6px; border: 1px solid #E5E8EB; border-radius: 10px; background: #F9FAFB; cursor: pointer; }
  </style>
</head>
<body>
  <div class="box">
    <div id="listView">
      <strong style="color:#3182F6;font-size:13px;">목록 · 3페이지</strong>
      <div class="list" id="scrollBox"></div>
    </div>
    <div id="detailView" style="display:none;">
      <button id="backBtn">← 돌아가기 (3페이지 유지)</button>
      <p id="detailTitle"></p>
    </div>
  </div>
  <script>
    const scrollBox = document.getElementById('scrollBox');
    const listView = document.getElementById('listView');
    const detailView = document.getElementById('detailView');
    let savedTop = 0;
    for (let i = 1; i <= 10; i++) {
      const btn = document.createElement('button');
      btn.className = 'row';
      btn.textContent = '3페이지 항목 #' + i;
      btn.onclick = () => {
        savedTop = scrollBox.scrollTop;
        document.getElementById('detailTitle').textContent = btn.textContent + ' 상세';
        listView.style.display = 'none';
        detailView.style.display = 'block';
      };
      scrollBox.appendChild(btn);
    }
    document.getElementById('backBtn').onclick = () => {
      detailView.style.display = 'none';
      listView.style.display = 'block';
      scrollBox.scrollTop = savedTop;
    };
  </script>
</body>
</html>`,
  },
  {
    id: 'fab',
    number: '10',
    titleKo: '플로팅 버튼',
    titleEn: 'FAB',
    oneLiner: '떠 있는 버튼',
    category: '플로팅·스크롤',
    categoryBadge: '핵심 액션 부유 버튼',
    summary:
      '화면 우측 하단에 항상 떠 있어 사용자가 스크롤 중이더라도 글쓰기·추가(+) 등 가장 핵심적인 생성 액션을 즉시 실행할 수 있게 해주는 버튼입니다.',
    whenToUse: [
      '피드·메모·일정 목록에서 "새 글 작성"이나 "항목 추가"가 가장 대표 행동일 때',
      '스크롤 위치와 무관하게 주요 CTA 버튼이 항상 한 손 엄지 영역에 떠 있어야 할 때',
      '보조 빠른 실행(Speed Dial) 메뉴 2~3개를 `+` 버튼에서 확장해 제공할 때',
    ],
    qaChecklist: [
      '하단 플로팅 버튼이 목록 마지막 아이템의 텍스트나 삭제/좋아요 버튼을 가리지 않는가?',
      '한 화면에 플로팅 버튼이 1개(최대 핵심 액션)만 존재해 시각적 혼란이 없는가?',
      '모달이나 드로어가 열렸을 때 FAB가 z-index 충돌로 오버레이 위로 뚫고 나오지 않는가?',
    ],
    ariaGuide: {
      role: 'button (floating action)',
      attributes: ['aria-label="새 항목 추가"', 'aria-expanded="true|false"'],
      keyboard: 'Tab 키로 접근 후 Enter/Space로 액션 실행 또는 빠른 메뉴 열기',
    },
    reactCode: `import { Plus, X } from 'lucide-react';
import { useState } from 'react';

export function FabExample() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(['디자인 QA 회의록', '내비게이션 가이드']);

  const addItem = () => {
    setItems((prev) => [\`새 메모 #\${prev.length + 1}\`, ...prev]);
    setOpen(false);
  };

  return (
    <div className="relative h-64 max-w-sm overflow-hidden rounded-2xl border border-[#E5E8EB] bg-white p-4">
      <div className="h-full space-y-2 overflow-y-auto pb-14">
        {items.map((item) => (
          <div key={item} className="rounded-xl bg-[#F9FAFB] px-3.5 py-3 text-[13.5px] font-medium text-[#191F28]">
            {item}
          </div>
        ))}
      </div>

      {open && (
        <div className="absolute bottom-20 right-4 flex flex-col items-end gap-2">
          <button
            type="button"
            onClick={addItem}
            className="rounded-xl border border-[#E5E8EB] bg-white px-3.5 py-2 text-[12.5px] font-bold text-[#191F28] shadow-lg hover:text-[#3182F6]"
          >
            새 메모 바로 추가
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? '빠른 추가 닫기' : '새 항목 추가'}
        aria-expanded={open}
        className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#3182F6] text-white shadow-[0_8px_20px_rgba(49,130,246,0.38)] transition-transform hover:scale-105"
      >
        {open ? <X className="h-5 w-5" /> : <Plus className="h-6 w-6" />}
      </button>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .stage { position: relative; max-width: 340px; height: 220px; border: 1px solid #E5E8EB; border-radius: 16px; padding: 14px; background: #fff; font-family: sans-serif; overflow: hidden; }
    .card { background: #F9FAFB; padding: 10px 12px; border-radius: 10px; margin-bottom: 8px; font-size: 13.5px; }
    .fab { position: absolute; right: 16px; bottom: 16px; width: 48px; height: 48px; border: none; border-radius: 999px; background: #3182F6; color: #fff; font-size: 24px; cursor: pointer; box-shadow: 0 8px 20px rgba(49,130,246,0.35); }
  </style>
</head>
<body>
  <div class="stage">
    <div id="list"><div class="card">기존 항목 #1</div></div>
    <button class="fab" id="fabBtn" aria-label="새 항목 추가">+</button>
  </div>
  <script>
    let n = 1;
    document.getElementById('fabBtn').onclick = () => {
      n++;
      const d = document.createElement('div');
      d.className = 'card';
      d.textContent = '새로 추가된 항목 #' + n;
      document.getElementById('list').prepend(d);
    };
  </script>
</body>
</html>`,
  },
  {
    id: 'carousel',
    number: '11',
    titleKo: '캐러셀',
    titleEn: 'Carousel',
    oneLiner: '옆으로 넘기기',
    category: '플로팅·스크롤',
    categoryBadge: '수평 슬라이드',
    summary:
      '여러 장의 배너, 이미지, 추천 카드를 제한된 가로 공간 안에서 좌우로 넘기며 탐색할 수 있는 슬라이드 컴포넌트입니다.',
    whenToUse: [
      '프로모션 배너, 상품 이미지 갤러리, 추천 큐레이션 카드 여러 개를 한 영역에 배치할 때',
      '세로 스크롤 길이를 불필요하게 늘리지 않고 선택적 탐색을 유도할 때',
      '모바일 스와이프 제스처와 데스크톱 좌/우 화살표 탐색을 함께 제공할 때',
    ],
    qaChecklist: [
      '현재 몇 번째 슬라이드인지 인디케이터(점 또는 `1/4`)로 명확히 알 수 있는가?',
      '터치 스와이프뿐 아니라 데스크톱 마우스 사용자를 위한 이전/다음 버튼이 제공되는가?',
      '자동 재생이 있다면 마우스 호버·포커스 시 일시정지되어 사용자가 내용을 읽을 수 있는가?',
    ],
    ariaGuide: {
      role: 'region (roledescription="carousel")',
      attributes: ['aria-roledescription="carousel"', 'aria-label="추천 배너"', 'aria-current="true"'],
      keyboard: '좌/우 화살표 또는 이전/다음 버튼으로 슬라이드 이동, 인디케이터 도트로 직접 점프',
    },
    reactCode: `import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const SLIDES = [
  { title: '신규 시즌 룩북', desc: '데일리 코튼 컬렉션 최대 20% 혜택' },
  { title: '모바일 내비게이션 QA', desc: '터치 영역 44px & 상태 복원 체크' },
  { title: '주말 무료 배송', desc: '오늘 밤 자정까지 전 상품 적용' },
];

export function CarouselExample() {
  const [index, setIndex] = useState(0);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="프로모션 캐러셀"
      className="mx-auto max-w-sm rounded-2xl border border-[#E5E8EB] bg-white p-4"
    >
      <div className="relative overflow-hidden rounded-xl bg-[#EEF5FF]">
        <div
          className="flex transition-transform duration-300 ease-out"
          style={{ transform: \`translateX(-\${index * 100}%)\` }}
        >
          {SLIDES.map((slide) => (
            <div key={slide.title} className="w-full shrink-0 p-6 text-center">
              <p className="text-[15px] font-bold text-[#191F28]">{slide.title}</p>
              <p className="mt-1 text-[12.5px] text-[#4E5968]">{slide.desc}</p>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length)}
          aria-label="이전 슬라이드"
          className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-1.5 shadow"
        >
          <ChevronLeft className="h-4 w-4 text-[#191F28]" />
        </button>
        <button
          type="button"
          onClick={() => setIndex((i) => (i + 1) % SLIDES.length)}
          aria-label="다음 슬라이드"
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-1.5 shadow"
        >
          <ChevronRight className="h-4 w-4 text-[#191F28]" />
        </button>
      </div>

      <div className="mt-3 flex justify-center gap-1.5">
        {SLIDES.map((slide, idx) => (
          <button
            key={slide.title}
            type="button"
            aria-label={\`\${idx + 1}번 슬라이드로 이동\`}
            onClick={() => setIndex(idx)}
            className={\`h-2 rounded-full transition-all \${
              index === idx ? 'w-5 bg-[#3182F6]' : 'w-2 bg-[#D1D6DB]'
            }\`}
          />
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
    .wrap { max-width: 340px; border: 1px solid #E5E8EB; border-radius: 16px; padding: 14px; background: #fff; font-family: sans-serif; }
    .viewport { overflow: hidden; border-radius: 12px; background: #EEF5FF; }
    .track { display: flex; transition: transform 0.3s ease; }
    .slide { min-width: 100%; padding: 28px 16px; box-sizing: border-box; text-align: center; font-weight: 700; color: #191F28; }
    .dots { display: flex; justify-content: center; gap: 6px; margin-top: 10px; }
    .dot { width: 8px; height: 8px; border-radius: 99px; border: none; background: #D1D6DB; cursor: pointer; }
    .dot.active { width: 18px; background: #3182F6; }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="viewport">
      <div class="track" id="track">
        <div class="slide">슬라이드 1</div>
        <div class="slide">슬라이드 2</div>
        <div class="slide">슬라이드 3</div>
      </div>
    </div>
    <div class="dots" id="dots">
      <button class="dot active" data-i="0"></button>
      <button class="dot" data-i="1"></button>
      <button class="dot" data-i="2"></button>
    </div>
  </div>
  <script>
    const track = document.getElementById('track');
    const dots = document.querySelectorAll('.dot');
    dots.forEach((d) => d.onclick = () => {
      const idx = Number(d.dataset.i);
      track.style.transform = 'translateX(-' + idx * 100 + '%)';
      dots.forEach((b, i) => b.classList.toggle('active', i === idx));
    });
  </script>
</body>
</html>`,
  },
  {
    id: 'scroll-to-top',
    number: '12',
    titleKo: '맨 위로',
    titleEn: 'Scroll to Top',
    oneLiner: '한 번에 올라가기',
    category: '플로팅·스크롤',
    categoryBadge: '상단 즉시 복귀',
    summary:
      '긴 목록이나 문서를 아래로 많이 스크롤했을 때만 나타나, 한 번의 클릭으로 최상단(`scrollTop = 0`)으로 부드럽게 올려주는 보조 버튼입니다.',
    whenToUse: [
      '무한 스크롤, 장문의 아티클, 검색 결과처럼 세로 길이가 화면 2~3배 이상 길어질 때',
      '사용자가 상단 검색바, 필터, 탭 영역으로 빠르게 복귀해야 할 때',
      '스크롤 위치가 맨 위(`0px`)일 때는 숨겼다가 일정 임계치 이후에 노출할 때',
    ],
    qaChecklist: [
      '이미 최상단에 있을 때는 버튼이 숨겨져 불필요한 화면 가림을 만들지 않는가?',
      '스크롤 임계치(예: 120px 이상)를 넘었을 때만 자연스럽게 페이드인되는가?',
      '클릭 시 부드러운 스크롤(`smooth`)과 함께, 감소된 모션 설정(`prefers-reduced-motion`)도 존중하는가?',
    ],
    ariaGuide: {
      role: 'button (scroll to top)',
      attributes: ['aria-label="맨 위로 올라가기"', 'aria-hidden="true|false"'],
      keyboard: '표시 상태에서 Tab 포커스 후 Enter/Space로 최상단 스크롤 이동',
    },
    reactCode: `import { ArrowUp } from 'lucide-react';
import { useRef, useState } from 'react';

export function ScrollToTopExample() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [showButton, setShowButton] = useState(false);

  const handleScroll = () => {
    const top = containerRef.current?.scrollTop ?? 0;
    setShowButton(top > 100);
  };

  const scrollToTop = () => {
    containerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative mx-auto h-64 max-w-sm overflow-hidden rounded-2xl border border-[#E5E8EB] bg-white">
      <div ref={containerRef} onScroll={handleScroll} className="h-full space-y-2 overflow-y-auto p-4">
        {Array.from({ length: 14 }, (_, idx) => (
          <div key={idx} className="rounded-xl bg-[#F9FAFB] px-3.5 py-2.5 text-[13px] text-[#4E5968]">
            긴 목록 콘텐츠 #{idx + 1}
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="맨 위로 올라가기"
        className={\`absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#191F28] bg-white text-[#191F28] shadow-md transition-all duration-200 \${
          showButton ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'
        }\`}
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .box { position: relative; max-width: 340px; height: 220px; border: 1px solid #E5E8EB; border-radius: 16px; overflow: hidden; background: #fff; font-family: sans-serif; }
    .scroll-area { height: 100%; overflow-y: auto; padding: 14px; box-sizing: border-box; }
    .row { background: #F9FAFB; padding: 10px 12px; border-radius: 10px; margin-bottom: 8px; font-size: 13px; }
    .top-btn { position: absolute; right: 14px; bottom: 14px; width: 40px; height: 40px; border-radius: 999px; border: 1.5px solid #191F28; background: #fff; cursor: pointer; opacity: 0; pointer-events: none; transition: opacity 0.2s; }
    .top-btn.visible { opacity: 1; pointer-events: auto; }
  </style>
</head>
<body>
  <div class="box">
    <div class="scroll-area" id="area"></div>
    <button class="top-btn" id="topBtn" aria-label="맨 위로 올라가기">↑</button>
  </div>
  <script>
    const area = document.getElementById('area');
    const topBtn = document.getElementById('topBtn');
    for (let i = 1; i <= 15; i++) {
      const div = document.createElement('div');
      div.className = 'row';
      div.textContent = '긴 콘텐츠 줄 #' + i;
      area.appendChild(div);
    }
    area.addEventListener('scroll', () => {
      topBtn.classList.toggle('visible', area.scrollTop > 90);
    });
    topBtn.addEventListener('click', () => {
      area.scrollTo({ top: 0, behavior: 'smooth' });
    });
  </script>
</body>
</html>`,
  },
];
