import { UiNameItem } from './types';

export const ITEMS_31_65: UiNameItem[] = [
  {
    num: 31,
    code: '31',
    chapter: '31-65',
    subCategory: '레이아웃',
    nameKo: '히어로',
    nameEn: 'Hero section',
    summary: '페이지 최상단 첫 화면에서 핵심 가치와 행동 버튼(CTA)을 강렬하게 보여주는 도입 섹션입니다.',
    whenToUse: '랜딩 페이지, 제품 소개, 포트폴리오의 첫 스크롤(Above the fold)에 배치합니다.',
    vibePrompt: '좌측 핵심 헤드라인·CTA 버튼, 우측 시각 프리뷰로 구성된 2단 히어로(Hero section)를 만들어줘.',
    reactCode: `<section className="grid items-center gap-6 rounded-3xl bg-white p-8 md:grid-cols-2">
  <div>
    <h1 className="text-3xl font-extrabold tracking-tight">말로 설명하던 UI, 이제 이름으로 부르세요</h1>
    <p className="mt-2 text-sm text-[#6B7684]">100가지 표준 UI 용어를 한곳에 정리했습니다.</p>
    <button className="mt-5 rounded-xl bg-[#3182F6] px-5 py-2.5 text-sm font-bold text-white">시작하기</button>
  </div>
  <div className="h-44 rounded-2xl bg-[#E8F3FF]" />
</section>`,
    htmlCode: `<section class="hero"><div><h1>핵심 헤드라인</h1><button>시작하기</button></div><div class="visual"></div></section>`,
    keywords: ['hero', 'hero section', 'above the fold', '히어로'],
  },
  {
    num: 32,
    code: '32',
    chapter: '31-65',
    subCategory: '레이아웃',
    nameKo: '헤더',
    nameEn: 'Header',
    summary: '로고, 주요 내비게이션 메뉴, 검색창, 로그인 버튼이 자리한 페이지 최상단 띠 영역입니다.',
    whenToUse: '모든 웹 서비스의 최상단 전역 탐색(GNB) 영역에 일관되게 고정합니다.',
    vibePrompt: '좌측 로고, 중앙 메뉴, 우측 로그인 CTA가 정렬된 반투명 블러 헤더(Header)를 만들어줘.',
    reactCode: `<header className="flex items-center justify-between border-b border-[#E5E8EB] bg-white/85 px-6 py-3 backdrop-blur">
  <span className="font-extrabold">UI 100</span>
  <nav className="flex gap-5 text-sm font-medium text-[#4E5968]"><a href="#a">사전</a><a href="#b">조합기</a></nav>
  <button className="rounded-lg bg-[#3182F6] px-3 py-1.5 text-xs font-semibold text-white">시작</button>
</header>`,
    htmlCode: `<header class="site-header"><span>Logo</span><nav>Menu</nav><button>Login</button></header>`,
    keywords: ['header', 'navbar', 'gnb', '헤더'],
  },
  {
    num: 33,
    code: '33',
    chapter: '31-65',
    subCategory: '레이아웃',
    nameKo: '푸터',
    nameEn: 'Footer',
    summary: '서비스 정보, 이용약관, 고객센터 링크, 저작권 문구를 담는 페이지 최하단 영역입니다.',
    whenToUse: '웹사이트 맨 아래에서 신뢰도와 보조 탐색 경로를 제공할 때 배치합니다.',
    vibePrompt: '다크 톤 배경에 회사 정보, 약관 링크, SNS 아이콘이 정돈된 푸터(Footer)를 만들어줘.',
    reactCode: `<footer className="bg-[#191F28] px-6 py-8 text-xs text-[#8B95A1]">
  <div className="flex flex-wrap justify-between gap-4">
    <strong className="text-white">UI Vibe Coding Hub</strong>
    <div className="flex gap-4"><a href="#terms">이용약관</a><a href="#privacy">개인정보처리방침</a></div>
  </div>
</footer>`,
    htmlCode: `<footer class="site-footer">© 2026 UI Vibe Coding Hub</footer>`,
    keywords: ['footer', 'sitemap', '푸터'],
  },
  {
    num: 34,
    code: '34',
    chapter: '31-65',
    subCategory: '레이아웃',
    nameKo: '사이드바',
    nameEn: 'Sidebar',
    summary: '화면 왼쪽 또는 오른쪽에 세로로 길게 배치되어 깊은 계층 메뉴를 빠르게 오가는 패널입니다.',
    whenToUse: 'SaaS 대시보드, 관리자 페이지, 기술 문서 목차에 가장 효과적입니다.',
    vibePrompt: '접기/펼치기가 가능하고 현재 메뉴가 하이라이트되는 좌측 사이드바(Sidebar)를 만들어줘.',
    reactCode: `<aside className="w-56 border-r border-[#E5E8EB] bg-white p-4">
  <ul className="space-y-1 text-sm">
    <li className="rounded-xl bg-[#E8F3FF] px-3 py-2 font-bold text-[#3182F6]">대시보드</li>
    <li className="rounded-xl px-3 py-2 text-[#4E5968] hover:bg-[#F2F4F6]">분석 리포트</li>
    <li className="rounded-xl px-3 py-2 text-[#4E5968] hover:bg-[#F2F4F6]">설정</li>
  </ul>
</aside>`,
    htmlCode: `<aside class="sidebar"><a class="active">대시보드</a><a>리포트</a></aside>`,
    keywords: ['sidebar', 'side nav', '사이드바'],
  },
  {
    num: 35,
    code: '35',
    chapter: '31-65',
    subCategory: '레이아웃',
    nameKo: '카드',
    nameEn: 'Card',
    summary: '이미지, 제목, 요약, 액션 버튼을 둥근 사각형 컨테이너 하나에 깔끔히 묶는 기본 단위입니다.',
    whenToUse: '상품, 게시글, 프로필, 대시보드 위젯 등 독립된 정보 덩어리를 나열할 때 씁니다.',
    vibePrompt: '썸네일과 메타데이터, 호버 리프트 효과가 있는 Toss 스타일 카드(Card)를 만들어줘.',
    reactCode: `<article className="overflow-hidden rounded-2xl border border-[#E5E8EB] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
  <div className="h-28 bg-[#FEF3C7]" />
  <div className="p-4">
    <h3 className="text-sm font-bold">카드 제목</h3>
    <p className="mt-1 text-xs text-[#6B7684]">관련 정보를 하나의 단위로 묶습니다.</p>
  </div>
</article>`,
    htmlCode: `<article class="card"><div class="thumb"></div><h3>카드 제목</h3></article>`,
    keywords: ['card', 'tile', '카드'],
  },
  {
    num: 36,
    code: '36',
    chapter: '31-65',
    subCategory: '레이아웃',
    nameKo: '그리드',
    nameEn: 'Grid',
    summary: '동일한 크기의 열과 행 간격으로 여러 카드를 질서 정연하게 배치하는 격자 구조입니다.',
    whenToUse: '모바일 1~2열, 태블릿 2~3열, 데스크톱 3~4열 반응형 목록 화면에 사용합니다.',
    vibePrompt: '모바일 1열, 태블릿 2열, 데스크톱 3열로 자동 반응하는 균일 그리드(Grid)를 만들어줘.',
    reactCode: `<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
  {[1, 2, 3, 4, 5, 6].map((n) => (
    <div key={n} className="h-24 rounded-2xl border border-[#E5E8EB] bg-white p-4">아이템 {n}</div>
  ))}
</div>`,
    htmlCode: `<div class="grid-3"><div>1</div><div>2</div><div>3</div></div>`,
    keywords: ['grid', 'grid layout', '그리드'],
  },
  {
    num: 37,
    code: '37',
    chapter: '31-65',
    subCategory: '레이아웃',
    nameKo: '벤토 그리드',
    nameEn: 'Bento grid',
    summary: '도시락 칸처럼 크기가 다른 사각형 타일들을 빈틈없이 맞물려 중요도를 차등 표현합니다.',
    whenToUse: '핵심 기능 소개, Apple 스타일 제품 스펙 요약, 대시보드 요약 화면에 인기 있습니다.',
    vibePrompt: '2x2 큰 핵심 카드와 작은 보조 카드들이 조화롭게 배치된 벤토 그리드(Bento grid)를 만들어줘.',
    reactCode: `<div className="grid grid-cols-3 grid-rows-2 gap-3">
  <div className="col-span-2 row-span-2 rounded-2xl bg-[#E8F3FF] p-5 font-bold">핵심 피처 (2×2)</div>
  <div className="rounded-2xl bg-white p-4 shadow-sm">보조 1</div>
  <div className="rounded-2xl bg-amber-100 p-4">보조 2</div>
</div>`,
    htmlCode: `<div class="bento"><div class="big">핵심</div><div>A</div><div>B</div></div>`,
    keywords: ['bento grid', 'bento', '벤토 그리드'],
  },
  {
    num: 38,
    code: '38',
    chapter: '31-65',
    subCategory: '레이아웃',
    nameKo: '리스트',
    nameEn: 'List',
    summary: '아이콘/썸네일, 제목, 보조 설명을 세로 한 줄씩 반복 배치해 빠른 스캔을 돕는 구조입니다.',
    whenToUse: '채팅 목록, 거래 내역, 설정 메뉴, 검색 결과처럼 빠른 탐색이 중요할 때 씁니다.',
    vibePrompt: '좌측 아바타, 중앙 제목·부제, 우측 화살표가 있는 깔끔한 모바일 리스트(List)를 만들어줘.',
    reactCode: `<ul className="divide-y divide-[#F2F4F6] rounded-2xl border border-[#E5E8EB] bg-white">
  {['거래 내역', '알림 설정', '보안 센터'].map((item) => (
    <li key={item} className="flex items-center justify-between px-4 py-3 text-sm font-medium">
      <span>{item}</span><span className="text-[#8B95A1]">›</span>
    </li>
  ))}
</ul>`,
    htmlCode: `<ul class="list"><li>항목 1</li><li>항목 2</li></ul>`,
    keywords: ['list', 'list view', '리스트'],
  },
  {
    num: 39,
    code: '39',
    chapter: '31-65',
    subCategory: '레이아웃',
    nameKo: '테이블',
    nameEn: 'Table',
    summary: '행(Row)과 열(Column) 헤더를 기준으로 방대한 수치와 비교 데이터를 정밀하게 나열합니다.',
    whenToUse: '주문 내역 관리, 요금 비교, 어드민 데이터 테이블, QA 리포트에 사용합니다.',
    vibePrompt: '고정 헤더와 숫자 우측 정렬(tabular-nums), 호버 행 강조가 있는 데이터 테이블(Table)을 만들어줘.',
    reactCode: `<table className="w-full border-collapse text-left text-xs">
  <thead><tr className="border-b bg-[#F9FAFB] text-[#6B7684]"><th className="p-2.5">항목</th><th className="p-2.5 text-right">금액</th></tr></thead>
  <tbody className="divide-y"><tr><td className="p-2.5 font-medium">Pro 플랜</td><td className="p-2.5 text-right tabular-nums">29,000원</td></tr></tbody>
</table>`,
    htmlCode: `<table><thead><tr><th>항목</th><th>금액</th></tr></thead><tbody><tr><td>Pro</td><td>29,000원</td></tr></tbody></table>`,
    keywords: ['table', 'data table', '테이블'],
  },
  {
    num: 40,
    code: '40',
    chapter: '31-65',
    subCategory: '레이아웃',
    nameKo: '아코디언',
    nameEn: 'Accordion',
    summary: '제목을 누르면 숨겨진 본문이 아래로 펼쳐지고 다시 누르면 접히는 공간 절약형 UI입니다.',
    whenToUse: '자주 묻는 질문(FAQ), 필터 그룹 접기, 약관 상세 보기에 사용합니다.',
    vibePrompt: '화살표 아이콘 회전과 부드러운 높이 전환이 적용된 FAQ 아코디언(Accordion)을 만들어줘.',
    reactCode: `<details className="rounded-2xl border border-[#E5E8EB] bg-white p-4">
  <summary className="cursor-pointer font-bold text-sm">자주 묻는 질문이 뭔가요?</summary>
  <p className="mt-2 text-xs text-[#6B7684]">클릭하면 상세 답변이 부드럽게 펼쳐집니다.</p>
</details>`,
    htmlCode: `<details><summary>질문 제목</summary><p>펼쳐지는 답변 내용</p></details>`,
    keywords: ['accordion', 'collapse', 'faq', '아코디언'],
  },
  {
    num: 41,
    code: '41',
    chapter: '31-65',
    subCategory: '레이아웃',
    nameKo: '캐러셀',
    nameEn: 'Carousel',
    summary: '여러 카드나 이미지를 좌우로 슬라이드하며 넘겨보는 회전목마식 가로 탐색 컴포넌트입니다.',
    whenToUse: '고객 후기, 프로모션 배너, 추천 상품 가로 스와이프 영역에 사용합니다.',
    vibePrompt: '좌우 화살표, 하단 인디케이터 점, 터치 스냅 스크롤이 있는 캐러셀(Carousel)을 만들어줘.',
    reactCode: `<div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2">
  {[1, 2, 3].map((i) => (
    <div key={i} className="w-60 shrink-0 snap-center rounded-2xl bg-[#E8F3FF] p-5 text-sm font-bold">슬라이드 {i}</div>
  ))}
</div>`,
    htmlCode: `<div class="carousel"><div class="slide">1</div><div class="slide">2</div></div>`,
    keywords: ['carousel', 'slider', 'swiper', '캐러셀'],
  },
  {
    num: 42,
    code: '42',
    chapter: '31-65',
    subCategory: '레이아웃',
    nameKo: '아바타',
    nameEn: 'Avatar',
    summary: '사용자의 프로필 사진, 이니셜, 접속 상태 점을 동그란 프레임 안에 표현합니다.',
    whenToUse: '상단 내 정보, 댓글 작성자, 팀원 목록(아바타 스택)에 사용합니다.',
    vibePrompt: '이미지 로딩 실패 시 이니셜 폴백과 온라인 상태 점(Dot)이 있는 아바타(Avatar)를 만들어줘.',
    reactCode: `<div className="relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#3182F6] text-xs font-bold text-white">
  김UI
  <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
</div>`,
    htmlCode: `<div class="avatar">김UI<span class="status"></span></div>`,
    keywords: ['avatar', 'profile picture', '아바타'],
  },
  {
    num: 43,
    code: '43',
    chapter: '31-65',
    subCategory: '레이아웃',
    nameKo: '배지',
    nameEn: 'Badge',
    summary: '읽지 않은 알림 수(3), NEW, 할인율, 상태 라벨 등을 작고 선명한 알약으로 표시합니다.',
    whenToUse: '메일/알림 아이콘 우측 상단 카운트, 상품 카드 상태(BEST/NEW) 표기에 씁니다.',
    vibePrompt: '아이콘 우측 상단에 겹쳐지는 숫자 카운트 배지(Badge)와 99+ 말줄임 처리를 구현해줘.',
    reactCode: `<div className="relative inline-flex rounded-xl bg-[#F2F4F6] p-2.5">
  <span>✉</span>
  <span className="absolute -right-1.5 -top-1.5 rounded-full bg-[#F04452] px-1.5 py-0.5 text-[10px] font-bold text-white">3</span>
</div>`,
    htmlCode: `<button class="icon">✉<span class="badge">3</span></button>`,
    keywords: ['badge', 'counter badge', 'pill', '배지', '뱃지'],
  },
  {
    num: 44,
    code: '44',
    chapter: '31-65',
    subCategory: '레이아웃',
    nameKo: '빈 화면',
    nameEn: 'Empty state',
    summary: '아직 데이터가 없거나 검색 결과가 0건일 때 막막함 대신 다음 행동을 안내하는 화면입니다.',
    whenToUse: '초기 장바구니, 검색 결과 없음, 북마크 비어 있음 상태에서 이탈을 방지할 때 씁니다.',
    vibePrompt: '부드러운 아이콘, 친절한 안내 문구, 바로 시작 CTA 버튼이 있는 빈 화면(Empty state)을 만들어줘.',
    reactCode: `<div className="flex flex-col items-center rounded-2xl border border-dashed border-[#D1D6DB] bg-white p-8 text-center">
  <p className="text-sm font-bold">아직 저장된 항목이 없어요</p>
  <p className="mt-1 text-xs text-[#8B95A1]">첫 번째 프로젝트를 만들어 시작해 보세요.</p>
  <button className="mt-4 rounded-xl bg-[#3182F6] px-4 py-2 text-xs font-semibold text-white">새로 만들기</button>
</div>`,
    htmlCode: `<div class="empty-state"><p>데이터가 없습니다</p><button>새로 만들기</button></div>`,
    keywords: ['empty state', 'zero state', 'no data', '빈 화면'],
  },
  {
    num: 45,
    code: '45',
    chapter: '31-65',
    subCategory: '이동',
    nameKo: '상단 탭',
    nameEn: 'Top tabs',
    summary: '같은 위계의 하위 콘텐츠(추천/팔로잉/저장 등)를 한 화면 안에서 빠르게 전환하는 가로 탭입니다.',
    whenToUse: '피드 분류, 마이페이지 탭, 상품 상세/리뷰/문의 전환에 사용합니다.',
    vibePrompt: '활성 탭 하단에 파란 언더라인 인디케이터가 이동하는 상단 탭(Top tabs)을 만들어줘.',
    reactCode: `<div className="flex gap-5 border-b border-[#E5E8EB]">
  {['추천', '팔로잉', '저장'].map((t, i) => (
    <button key={t} className={\`pb-2.5 text-sm font-semibold \${i === 2 ? 'border-b-2 border-[#3182F6] text-[#191F28]' : 'text-[#8B95A1]'}\`}>{t}</button>
  ))}
</div>`,
    htmlCode: `<nav class="top-tabs"><button class="active">추천</button><button>팔로잉</button></nav>`,
    keywords: ['top tabs', 'tabs', 'underline tab', '상단 탭', '탭'],
  },
  {
    num: 46,
    code: '46',
    chapter: '31-65',
    subCategory: '이동',
    nameKo: '하단 탭 바',
    nameEn: 'Bottom tab bar',
    summary: '모바일 앱 화면 맨 아래에 3~5개 핵심 메뉴를 고정해 엄지손가락 하나로 즉시 이동합니다.',
    whenToUse: '모바일 앱 및 모바일 웹의 1차 최상위 내비게이션(홈/탐색/알림/마이)에 사용합니다.',
    vibePrompt: 'safe-area 대응과 활성 아이콘 하이라이트가 적용된 모바일 하단 탭 바(Bottom tab bar)를 만들어줘.',
    reactCode: `<nav className="grid grid-cols-4 border-t border-[#E5E8EB] bg-white py-2 text-center text-[11px]">
  <button className="font-bold text-[#3182F6]">홈</button>
  <button className="text-[#8B95A1]">탐색</button>
  <button className="text-[#8B95A1]">알림</button>
  <button className="text-[#8B95A1]">내정보</button>
</nav>`,
    htmlCode: `<nav class="bottom-bar"><a>홈</a><a>탐색</a><a>알림</a><a>마이</a></nav>`,
    keywords: ['bottom tab bar', 'bottom navigation', 'tab bar', '하단 탭 바'],
  },
  {
    num: 47,
    code: '47',
    chapter: '31-65',
    subCategory: '이동',
    nameKo: '햄버거',
    nameEn: 'Hamburger',
    summary: '가로 세 줄(≡) 모양으로, 누르면 숨겨져 있던 전체 메뉴나 사이드 드로어를 열어줍니다.',
    whenToUse: '모바일 반응형 헤더에서 공간이 부족해 메뉴를 접어둘 때 사용합니다.',
    vibePrompt: '클릭 시 X 모양으로 모핑 애니메이션이 동작하는 햄버거 메뉴(Hamburger) 버튼을 만들어줘.',
    reactCode: `<button aria-label="메뉴 열기" className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-[#F2F4F6]">
  <span className="h-0.5 w-5 rounded bg-[#191F28]" />
  <span className="h-0.5 w-5 rounded bg-[#191F28]" />
  <span className="h-0.5 w-5 rounded bg-[#191F28]" />
</button>`,
    htmlCode: `<button aria-label="메뉴">≡</button>`,
    keywords: ['hamburger', 'menu icon', 'drawer trigger', '햄버거'],
  },
  {
    num: 48,
    code: '48',
    chapter: '31-65',
    subCategory: '이동',
    nameKo: '베지 버거',
    nameEn: 'Veggie burger',
    summary: '두 줄(=)만으로 미니멀하게 메뉴를 나타내는 햄버거 아이콘의 변형입니다.',
    whenToUse: '에디토리얼·패션·브랜드 사이트에서 가볍고 세련된 헤더 인상을 줄 때 씁니다.',
    vibePrompt: '미니멀한 두 줄(=) 베지 버거(Veggie burger) 메뉴 버튼과 오버레이 메뉴를 구현해줘.',
    reactCode: `<button aria-label="미니멀 메뉴" className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-lg">
  <span className="h-0.5 w-5 rounded bg-[#191F28]" />
  <span className="h-0.5 w-5 rounded bg-[#191F28]" />
</button>`,
    htmlCode: `<button aria-label="메뉴">=</button>`,
    keywords: ['veggie burger', 'two line menu', '베지 버거'],
  },
  {
    num: 49,
    code: '49',
    chapter: '31-65',
    subCategory: '이동',
    nameKo: '도너',
    nameEn: 'Döner',
    summary: '위에서 아래로 길이가 짧아지는 역삼각형 세 줄 아이콘으로 주로 필터·정렬 패널을 엽니다.',
    whenToUse: '목록 필터 조건 열기, 정렬 옵션 패널 트리거에 직관적으로 쓰입니다.',
    vibePrompt: '상·중·하 너비가 좁아지는 도너(Döner) 아이콘으로 필터 드로어 버튼을 만들어줘.',
    reactCode: `<button aria-label="필터" className="flex h-9 w-9 flex-col items-center justify-center gap-1 rounded-lg">
  <span className="h-0.5 w-5 rounded bg-[#191F28]" />
  <span className="h-0.5 w-3.5 rounded bg-[#191F28]" />
  <span className="h-0.5 w-2 rounded bg-[#191F28]" />
</button>`,
    htmlCode: `<button aria-label="필터">도너 메뉴</button>`,
    keywords: ['doner', 'döner', 'filter icon', '도너'],
  },
  {
    num: 50,
    code: '50',
    chapter: '31-65',
    subCategory: '이동',
    nameKo: '케밥',
    nameEn: 'Kebab',
    summary: '세로로 점 세 개(⋮)가 놓인 아이콘으로 해당 카드나 행의 "더보기" 옵션을 엽니다.',
    whenToUse: '모바일 앱 상단 바 우측이나 리스트 행의 수정·삭제·공유 메뉴에 사용합니다.',
    vibePrompt: '리스트 행 우측에 세로 점 3개 케밥(Kebab) 메뉴와 팝오버 액션 목록을 구현해줘.',
    reactCode: `<button aria-label="더보기" className="flex h-8 w-8 flex-col items-center justify-center gap-1 rounded-lg hover:bg-[#F2F4F6]">
  <span className="h-1 w-1 rounded-full bg-[#191F28]" />
  <span className="h-1 w-1 rounded-full bg-[#191F28]" />
  <span className="h-1 w-1 rounded-full bg-[#191F28]" />
</button>`,
    htmlCode: `<button aria-label="더보기">⋮</button>`,
    keywords: ['kebab', 'vertical dots', 'more menu', '케밥'],
  },
  {
    num: 51,
    code: '51',
    chapter: '31-65',
    subCategory: '이동',
    nameKo: '미트볼',
    nameEn: 'Meatballs',
    summary: '가로로 점 세 개(⋯)가 놓인 아이콘으로 테이블 행이나 카드의 추가 액션 메뉴를 엽니다.',
    whenToUse: '웹 테이블 행, 카드 우측 상단, 에디터 툴바의 숨은 옵션 버튼에 사용합니다.',
    vibePrompt: '가로 점 3개 미트볼(Meatballs) 버튼 클릭 시 드롭다운 메뉴가 열리도록 구현해줘.',
    reactCode: `<button aria-label="추가 옵션" className="inline-flex h-8 w-8 items-center justify-center gap-1 rounded-lg hover:bg-[#F2F4F6]">
  <span className="h-1 w-1 rounded-full bg-[#191F28]" />
  <span className="h-1 w-1 rounded-full bg-[#191F28]" />
  <span className="h-1 w-1 rounded-full bg-[#191F28]" />
</button>`,
    htmlCode: `<button aria-label="추가 옵션">⋯</button>`,
    keywords: ['meatballs', 'horizontal dots', '미트볼'],
  },
  {
    num: 52,
    code: '52',
    chapter: '31-65',
    subCategory: '이동',
    nameKo: '벤토 메뉴',
    nameEn: 'Bento menu',
    summary: '3×3 아홉 개의 정사각형 점(⊞)으로 여러 앱이나 서비스 전환 런처를 여는 아이콘입니다.',
    whenToUse: '구글 워크스페이스, 마이크로소프트 365 같은 멀티 앱 스위처에 사용합니다.',
    vibePrompt: '3x3 그리드 점 아이콘을 누르면 연결된 서비스 팝오버가 뜨는 벤토 메뉴(Bento menu)를 만들어줘.',
    reactCode: `<button aria-label="앱 런처" className="grid grid-cols-3 gap-1 rounded-lg p-2 hover:bg-[#F2F4F6]">
  {Array.from({ length: 9 }).map((_, i) => (
    <span key={i} className="h-1.5 w-1.5 rounded-[2px] bg-[#191F28]" />
  ))}
</button>`,
    htmlCode: `<button aria-label="앱 런처">⊞</button>`,
    keywords: ['bento menu', 'waffle menu', 'app launcher', '벤토 메뉴'],
  },
  {
    num: 53,
    code: '53',
    chapter: '31-65',
    subCategory: '이동',
    nameKo: '브레드크럼',
    nameEn: 'Breadcrumb',
    summary: '홈 › 신발 › 러닝화처럼 현재 페이지의 상위 경로를 꺾쇠로 이어주어 위치를 알려줍니다.',
    whenToUse: '카테고리가 3단계 이상 깊은 쇼핑몰, 파일 탐색기, 문서 사이트 상단에 배치합니다.',
    vibePrompt: 'aria-current="page"가 적용된 반응형 브레드크럼(Breadcrumb) 경로 내비게이션을 만들어줘.',
    reactCode: `<nav aria-label="경로" className="flex items-center gap-1.5 text-xs text-[#6B7684]">
  <a href="#home">홈</a><span>›</span>
  <a href="#shoes">신발</a><span>›</span>
  <span aria-current="page" className="font-bold text-[#191F28]">러닝화</span>
</nav>`,
    htmlCode: `<nav aria-label="breadcrumb">홈 › 신발 › <strong>러닝화</strong></nav>`,
    keywords: ['breadcrumb', 'path', 'navigation trail', '브레드크럼'],
  },
  {
    num: 54,
    code: '54',
    chapter: '31-65',
    subCategory: '이동',
    nameKo: '페이지네이션',
    nameEn: 'Pagination',
    summary: '목록을 페이지 번호(‹ 1 2 3 4 ›)로 나누어 원하는 페이지로 정확히 점프할 수 있습니다.',
    whenToUse: '검색 결과, 게시판, 어드민 테이블처럼 특정 페이지 북마크·복귀가 중요할 때 씁니다.',
    vibePrompt: '이전/다음 버튼과 현재 페이지가 파란 원으로 강조되는 페이지네이션(Pagination)을 만들어줘.',
    reactCode: `<div className="flex items-center gap-1.5 text-xs">
  <button className="px-2 py-1 text-[#8B95A1]">‹</button>
  {[1, 2, 3, 4].map((p) => (
    <button key={p} className={\`h-7 w-7 rounded-full font-bold \${p === 3 ? 'bg-[#3182F6] text-white' : 'text-[#4E5968] hover:bg-[#F2F4F6]'}\`}>{p}</button>
  ))}
  <button className="px-2 py-1 text-[#8B95A1]">›</button>
</div>`,
    htmlCode: `<div class="pagination"><button>1</button><button class="active">2</button><button>3</button></div>`,
    keywords: ['pagination', 'pager', '페이지네이션'],
  },
  {
    num: 55,
    code: '55',
    chapter: '31-65',
    subCategory: '이동',
    nameKo: '페이징 vs 무한 스크롤',
    nameEn: 'Paging vs Infinite',
    isVsPair: true,
    vsLeft: '페이징 (Pagination)',
    vsRight: '무한 스크롤 (Infinite Scroll)',
    summary: '페이징은 번호로 정확한 위치를 찾아가고, 무한 스크롤은 바닥에 닿으면 자동으로 다음 목록을 불러옵니다.',
    whenToUse: '비교 검색·어드민은 페이징, SNS 피드·콘텐츠 몰입 탐색에는 무한 스크롤이 유리합니다.',
    vibePrompt: 'IntersectionObserver 기반 무한 스크롤(Infinite Scroll)과 페이지 번호 전환을 선택할 수 있게 구현해줘.',
    reactCode: `<div className="grid grid-cols-2 gap-3 text-xs">
  <div className="rounded-xl border p-3">페이징: 1 2 3 (위치 기억)</div>
  <div className="rounded-xl border p-3">무한 스크롤: 바닥 감지 자동 로드</div>
</div>`,
    htmlCode: `<!-- IntersectionObserver로 sentinel 감시 -->`,
    keywords: ['paging', 'infinite scroll', 'pagination', '페이징', '무한 스크롤'],
  },
  {
    num: 56,
    code: '56',
    chapter: '31-65',
    subCategory: '이동',
    nameKo: '맨 위로 버튼',
    nameEn: 'Back to top',
    summary: '스크롤을 일정 이상 내렸을 때 나타나 클릭 한 번으로 페이지 최상단으로 부드럽게 올려줍니다.',
    whenToUse: '긴 상품 목록, 블로그 글, 모바일 무한 스크롤 페이지 우측 하단에 배치합니다.',
    vibePrompt: 'scrollY > 300일 때 부드럽게 나타나고 클릭 시 smooth scroll로 최상단 이동하는 맨 위로 버튼(Back to top)을 만들어줘.',
    reactCode: `<button
  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
  aria-label="맨 위로"
  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E8EB] bg-white shadow-md hover:border-[#3182F6]"
>
  ↑
</button>`,
    htmlCode: `<button onclick="window.scrollTo({top:0,behavior:'smooth'})">↑</button>`,
    keywords: ['back to top', 'scroll to top', '맨 위로 버튼'],
  },
  {
    num: 57,
    code: '57',
    chapter: '31-65',
    subCategory: '알림',
    nameKo: '팝업 vs 모달',
    nameEn: 'Popup vs Modal',
    isVsPair: true,
    vsLeft: '팝업 (Popup)',
    vsRight: '모달 (Modal)',
    summary: '팝업은 화면 위에 가볍게 띄운 창(배경 조작 가능할 수도 있음)이고, 모달은 뒤 화면을 어둡게 잠그고 응답을 요구합니다.',
    whenToUse: '공지·이벤트 안내는 팝업, 삭제 확인·결제 승인처럼 반드시 판단이 필요하면 모달을 씁니다.',
    vibePrompt: '배경 딤(Dim)과 ESC 닫기, 포커스 트랩을 갖춘 접근성 모달(Modal)과 일반 팝업의 차이를 구현해줘.',
    reactCode: `<div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
  <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-2xl">
    <h3 className="text-base font-bold">모달 제목</h3>
    <p className="mt-1 text-xs text-[#6B7684]">배경 상호작용을 차단합니다.</p>
  </div>
</div>`,
    htmlCode: `<dialog open><p>모달 내용</p></dialog>`,
    keywords: ['popup', 'modal', 'dialog', '팝업', '모달'],
  },
  {
    num: 58,
    code: '58',
    chapter: '31-65',
    subCategory: '알림',
    nameKo: '알럿 vs 컨펌',
    nameEn: 'Alert vs Confirm',
    isVsPair: true,
    vsLeft: '알럿 (Alert)',
    vsRight: '컨펌 (Confirm)',
    summary: '알럿은 "확인" 버튼 하나로 사실을 알리고, 컨펌은 "취소 / 확인" 두 버튼으로 위험한 행동을 재확인합니다.',
    whenToUse: '완료·오류 통보는 알럿, 계정 탈퇴·데이터 영구 삭제 전에는 반드시 컨펌을 사용합니다.',
    vibePrompt: '단일 확인 버튼 알럿(Alert)과 취소/삭제 이중 확인 컨펌(Confirm) 다이얼로그를 구현해줘.',
    reactCode: `<div className="rounded-2xl border bg-white p-4 shadow-lg">
  <p className="text-sm font-bold">정말 삭제할까요?</p>
  <div className="mt-4 flex justify-end gap-2">
    <button className="rounded-lg bg-[#F2F4F6] px-3 py-1.5 text-xs font-semibold">취소</button>
    <button className="rounded-lg bg-[#F04452] px-3 py-1.5 text-xs font-semibold text-white">삭제</button>
  </div>
</div>`,
    htmlCode: `<div class="confirm"><button>취소</button><button class="danger">확인</button></div>`,
    keywords: ['alert', 'confirm', 'dialog', '알럿', '컨펌'],
  },
  {
    num: 59,
    code: '59',
    chapter: '31-65',
    subCategory: '알림',
    nameKo: '바텀시트 vs 드로어',
    nameEn: 'Bottom sheet vs Drawer',
    isVsPair: true,
    vsLeft: '바텀시트 (Bottom sheet)',
    vsRight: '드로어 (Drawer)',
    summary: '바텀시트는 화면 아래에서 위로 올라오고, 드로어는 화면 왼쪽이나 오른쪽에서 옆으로 밀려 나옵니다.',
    whenToUse: '모바일 한 손 조작 필터·공유 옵션은 바텀시트, 전체 메뉴·장바구니 패널은 드로어를 씁니다.',
    vibePrompt: '상단 드래그 핸들이 있는 모바일 바텀시트(Bottom sheet)와 우측 슬라이드 드로어(Drawer)를 구현해줘.',
    reactCode: `<div className="rounded-t-3xl border bg-white p-5 shadow-2xl">
  <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#D1D6DB]" />
  <h4 className="text-sm font-bold">정렬 기준 선택</h4>
</div>`,
    htmlCode: `<div class="bottom-sheet"><div class="handle"></div><p>옵션 목록</p></div>`,
    keywords: ['bottom sheet', 'drawer', 'slide over', '바텀시트', '드로어'],
  },
  {
    num: 60,
    code: '60',
    chapter: '31-65',
    subCategory: '알림',
    nameKo: '토스트 vs 스낵바',
    nameEn: 'Toast vs Snackbar',
    isVsPair: true,
    vsLeft: '토스트 (Toast)',
    vsRight: '스낵바 (Snackbar)',
    summary: '토스트는 짧은 알림 문구만 보여주고 사라지며, 스낵바는 "실행 취소" 같은 액션 버튼을 함께 제공합니다.',
    whenToUse: '"복사됨" 안내는 토스트, "항목 삭제됨 [실행 취소]"처럼 되돌리기가 필요하면 스낵바를 씁니다.',
    vibePrompt: '3초 후 자동 소멸하는 토스트(Toast)와 실행 취소 버튼이 포함된 스낵바(Snackbar)를 구현해줘.',
    reactCode: `<div className="flex items-center justify-between gap-4 rounded-xl bg-[#191F28] px-4 py-2.5 text-xs text-white shadow-lg">
  <span>항목을 삭제했어요</span>
  <button className="font-bold text-[#60A5FA]">실행 취소</button>
</div>`,
    htmlCode: `<div class="snackbar" role="status"><span>삭제됨</span><button>실행 취소</button></div>`,
    keywords: ['toast', 'snackbar', 'notification', '토스트', '스낵바'],
  },
  {
    num: 61,
    code: '61',
    chapter: '31-65',
    subCategory: '알림',
    nameKo: '툴팁 vs 팝오버',
    nameEn: 'Tooltip vs Popover',
    isVsPair: true,
    vsLeft: '툴팁 (Tooltip)',
    vsRight: '팝오버 (Popover)',
    summary: '툴팁은 마우스 호버 시 짧은 설명 텍스트만 띄우고, 팝오버는 클릭 시 버튼·링크가 포함된 작은 카드를 엽니다.',
    whenToUse: '아이콘 이름 힌트는 툴팁, 프로필 요약·미니 설정 창은 팝오버를 사용합니다.',
    vibePrompt: '호버 시 뜨는 다크 툴팁(Tooltip)과 클릭으로 버튼 조작이 가능한 팝오버(Popover)를 구현해줘.',
    reactCode: `<div className="relative inline-block">
  <button className="rounded-lg border px-3 py-1.5 text-xs">도움말</button>
  <div className="mt-1.5 rounded-lg bg-[#191F28] px-2.5 py-1 text-[11px] text-white shadow">간단한 부연 설명입니다</div>
</div>`,
    htmlCode: `<span title="간단한 설명">아이콘</span>`,
    keywords: ['tooltip', 'popover', 'hint', '툴팁', '팝오버'],
  },
  {
    num: 62,
    code: '62',
    chapter: '31-65',
    subCategory: '알림',
    nameKo: '배너',
    nameEn: 'Banner',
    summary: '페이지 상단이나 섹션 위에 가로 띠 형태로 고정되어 중요한 공지·점검·이벤트를 지속 안내합니다.',
    whenToUse: '결제 수단 만료 경고, 서비스 점검 공지, 프로모션 띠 배너에 사용합니다.',
    vibePrompt: '닫기(×) 버튼과 바로가기 링크가 포함된 상단 알림 배너(Banner)를 만들어줘.',
    reactCode: `<div className="flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
  <span><strong>공지</strong> 오늘 밤 02:00 서버 점검이 예정되어 있습니다.</span>
  <button aria-label="닫기">×</button>
</div>`,
    htmlCode: `<div class="banner">중요 공지사항입니다. <button>×</button></div>`,
    keywords: ['banner', 'announcement bar', 'alert banner', '배너'],
  },
  {
    num: 63,
    code: '63',
    chapter: '31-65',
    subCategory: '알림',
    nameKo: '스켈레톤',
    nameEn: 'Skeleton',
    summary: '콘텐츠가 로딩되는 동안 실제 레이아웃 모양의 회색 뼈대를 먼저 보여주어 체감 대기 시간을 줄입니다.',
    whenToUse: '피드 목록, 프로필 카드, 상세 페이지 데이터 패칭 시 스피너 대신 사용하면 레이아웃 흔들림을 막습니다.',
    vibePrompt: '실제 카드 구조와 동일한 둥근 회색 박스에 shimmer 애니메이션이 흐르는 스켈레톤(Skeleton)을 만들어줘.',
    reactCode: `<div className="flex items-center gap-3 rounded-2xl border border-[#E5E8EB] bg-white p-4">
  <div className="h-10 w-10 animate-pulse rounded-full bg-[#E5E8EB]" />
  <div className="flex-1 space-y-2">
    <div className="h-3 w-2/3 animate-pulse rounded bg-[#E5E8EB]" />
    <div className="h-2.5 w-1/2 animate-pulse rounded bg-[#F2F4F6]" />
  </div>
</div>`,
    htmlCode: `<div class="skeleton-line"></div>`,
    keywords: ['skeleton', 'placeholder loader', '스켈레톤'],
  },
  {
    num: 64,
    code: '64',
    chapter: '31-65',
    subCategory: '알림',
    nameKo: '스피너',
    nameEn: 'Spinner',
    summary: '빙글빙글 회전하는 원형 링으로 현재 처리 작업이 진행 중임을 간단히 알립니다.',
    whenToUse: '버튼 클릭 후 API 응답 대기, 1~3초 내외의 짧은 작업 처리 표시에 적합합니다.',
    vibePrompt: '접근성 aria-label이 포함된 부드러운 SVG 회전 스피너(Spinner)를 만들어줘.',
    reactCode: `<span
  role="status"
  aria-label="로딩 중"
  className="inline-block h-6 w-6 animate-spin rounded-full border-2 border-[#3182F6] border-t-transparent"
/>`,
    htmlCode: `<span class="spinner" role="status" aria-label="로딩 중"></span>`,
    keywords: ['spinner', 'loader', 'loading ring', '스피너'],
  },
  {
    num: 65,
    code: '65',
    chapter: '31-65',
    subCategory: '알림',
    nameKo: '프로그레스 바',
    nameEn: 'Progress bar',
    summary: '전체 작업 대비 현재 완료 비율(예: 62%)을 가로 막대 길이와 퍼센트 숫자로 정확히 보여줍니다.',
    whenToUse: '파일 업로드, 설문 응답률, 목표 달성률, 다운로드 진행 상태 표시에 사용합니다.',
    vibePrompt: '퍼센트 숫자와 부드러운 width 트랜지션이 적용된 프로그레스 바(Progress bar)를 만들어줘.',
    reactCode: `<div className="w-full space-y-1.5">
  <div className="text-center text-xs font-bold tabular-nums text-[#191F28]">62%</div>
  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E5E8EB]">
    <div className="h-full w-[62%] rounded-full bg-[#3182F6] transition-all duration-500" />
  </div>
</div>`,
    htmlCode: `<progress value="62" max="100">62%</progress>`,
    keywords: ['progress bar', 'progress', '프로그레스 바'],
  },
];
