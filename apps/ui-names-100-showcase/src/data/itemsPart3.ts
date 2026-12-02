import { UiNameItem } from './types';

export const ITEMS_66_100: UiNameItem[] = [
  {
    num: 66,
    code: '66',
    chapter: '66-100',
    subCategory: '모션',
    nameKo: '스플래시',
    nameEn: 'Splash screen',
    summary: '앱을 켰을 때 초기 데이터를 준비하는 동안 브랜드 로고를 보여주는 첫 인상 화면입니다.',
    whenToUse: '모바일 앱 첫 실행, 웹 앱 초기화 및 브랜드 아이덴티티 각인 시 0.8~1.5초간 표시합니다.',
    vibePrompt: '로고가 부드럽게 확대·페이드아웃되며 홈으로 이어지는 스플래시(Splash screen)를 만들어줘.',
    reactCode: `<div className="flex h-40 flex-col items-center justify-center rounded-2xl bg-[#3182F6] text-white">
  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-xl font-black text-[#3182F6] shadow-lg">UI</div>
  <span className="mt-2 text-xs font-semibold opacity-90">로딩 중...</span>
</div>`,
    htmlCode: `<div class="splash"><div class="logo">UI</div></div>`,
    keywords: ['splash', 'splash screen', 'launch screen', '스플래시'],
  },
  {
    num: 67,
    code: '67',
    chapter: '66-100',
    subCategory: '모션',
    nameKo: '타이핑',
    nameEn: 'Typewriter',
    summary: '글자가 타자기처럼 한 글자씩 차례로 찍히고 끝에 커서가 깜빡이는 텍스트 모션입니다.',
    whenToUse: 'AI 챗봇 응답, 히어로 슬로건 강조, 개발자 포트폴리오 인트로에 사용합니다.',
    vibePrompt: '일정 속도로 글자가 타이핑되고 깜빡이는 커서(|)가 있는 타이핑(Typewriter) 효과를 구현해줘.',
    reactCode: `<p className="font-bold text-[#191F28]">
  반가워요<span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-[#F59E0B] align-middle" />
</p>`,
    htmlCode: `<p class="typewriter">반가워요<span class="cursor">|</span></p>`,
    keywords: ['typewriter', 'typing effect', '타이핑'],
  },
  {
    num: 68,
    code: '68',
    chapter: '66-100',
    subCategory: '모션',
    nameKo: '스크램블',
    nameEn: 'Scramble',
    summary: '무작위 문자(#, %, @ 등)가 빠르게 뒤섞이다가 목표 단어로 해독되며 맞춰지는 효과입니다.',
    whenToUse: '테크·보안·AI 브랜드 히어로 타이틀, 호버 시 숫자와 텍스트 강조에 효과적입니다.',
    vibePrompt: '랜덤 문자들이 0.6초 동안 순차적으로 원래 텍스트로 복호화되는 스크램블(Scramble) 효과를 만들어줘.',
    reactCode: `<span className="font-mono text-sm font-bold tracking-wider text-[#191F28]">
  UX 사#7% → UX 사전
</span>`,
    htmlCode: `<span id="scramble">UX 사전</span>`,
    keywords: ['scramble', 'text decode', 'glitch', '스크램블'],
  },
  {
    num: 69,
    code: '69',
    chapter: '66-100',
    subCategory: '모션',
    nameKo: '카운트 업',
    nameEn: 'Count up',
    summary: '0에서 목표 숫자(예: 1,280명)까지 빠르게 올라가며 성과의 역동성을 전달하는 모션입니다.',
    whenToUse: '누적 가입자 수, 매출 지표, KPI 카드가 화면에 보일 때 사용합니다.',
    vibePrompt: '화면에 진입하면 easeOut 곡선으로 0에서 목표 수치까지 올라가는 카운트 업(Count up)을 구현해줘.',
    reactCode: `<div className="text-2xl font-extrabold tabular-nums text-[#3182F6]">
  1,280<span className="ml-1 text-sm font-semibold text-[#4E5968]">명</span>
</div>`,
    htmlCode: `<span class="count-up" data-target="1280">0</span>`,
    keywords: ['count up', 'number animation', '카운트 업'],
  },
  {
    num: 70,
    code: '70',
    chapter: '66-100',
    subCategory: '모션',
    nameKo: '마스크 리빌',
    nameEn: 'Mask reveal',
    summary: '가려져 있던 마스크 경계가 열리면서 텍스트나 이미지가 선명하게 드러나는 전환 모션입니다.',
    whenToUse: '고급 브랜드 캠페인 헤드라인, 포트폴리오 이미지 등장 장면에 사용합니다.',
    vibePrompt: 'overflow-hidden 컨테이너 안에서 텍스트가 아래에서 위로 미끄러져 나타나는 마스크 리빌(Mask reveal)을 만들어줘.',
    reactCode: `<div className="overflow-hidden">
  <h2 className="translate-y-0 text-xl font-black transition-transform duration-700">REVEAL</h2>
</div>`,
    htmlCode: `<div class="mask"><span class="reveal-text">REVEAL</span></div>`,
    keywords: ['mask reveal', 'clip path', '마스크 리빌'],
  },
  {
    num: 71,
    code: '71',
    chapter: '66-100',
    subCategory: '모션',
    nameKo: '페이드 인',
    nameEn: 'Fade in',
    summary: '투명도(opacity)가 0에서 1로 서서히 높아지며 요소가 부드럽게 나타나는 가장 기본적인 등장 모션입니다.',
    whenToUse: '모달 등장, 탭 전환 콘텐츠, 이미지 로드 완료 시 자연스러운 전환에 사용합니다.',
    vibePrompt: 'opacity 0에서 1로 300ms 동안 부드럽게 전환되는 페이드 인(Fade in) 애니메이션을 적용해줘.',
    reactCode: `<div className="transition-opacity duration-500 opacity-100">부드럽게 나타나는 콘텐츠</div>`,
    htmlCode: `<div style="animation: fadeIn .4s ease forwards;">Fade In</div>`,
    keywords: ['fade in', 'opacity', '페이드 인'],
  },
  {
    num: 72,
    code: '72',
    chapter: '66-100',
    subCategory: '모션',
    nameKo: '슬라이드 인',
    nameEn: 'Slide in',
    summary: '요소가 화면 바깥 방향에서 미끄러져 제자리로 들어오는 방향성 있는 모션입니다.',
    whenToUse: '사이드 드로어, 토스트 알림, 카드가 방향감을 가지고 진입할 때 사용합니다.',
    vibePrompt: 'translateX(-24px)에서 0으로 스프링처럼 들어오는 슬라이드 인(Slide in) 효과를 만들어줘.',
    reactCode: `<div className="translate-x-0 rounded-xl bg-[#3182F6] px-4 py-2 text-xs font-bold text-white transition-transform duration-300">
  슬라이드 인 완료
</div>`,
    htmlCode: `<div class="slide-in">Slide In</div>`,
    keywords: ['slide in', 'translate', '슬라이드 인'],
  },
  {
    num: 73,
    code: '73',
    chapter: '66-100',
    subCategory: '모션',
    nameKo: '스크롤 리빌',
    nameEn: 'Scroll reveal',
    summary: '사용자가 스크롤을 내려 해당 섹션이 뷰포트에 들어오는 순간 맞춰 등장하는 모션입니다.',
    whenToUse: '긴 랜딩 페이지에서 섹션별 스토리텔링 집중도를 높일 때 사용합니다.',
    vibePrompt: 'IntersectionObserver로 뷰포트 진입을 감지해 한 번만 부드럽게 올라오는 스크롤 리빌(Scroll reveal)을 만들어줘.',
    reactCode: `// IntersectionObserver로 isVisible 상태가 true가 되면 opacity-100 translate-y-0 적용
<section className="transition-all duration-700 opacity-100 translate-y-0">스크롤 등장 섹션</section>`,
    htmlCode: `<section class="reveal-on-scroll">스크롤 시 등장</section>`,
    keywords: ['scroll reveal', 'intersection observer', '스크롤 리빌'],
  },
  {
    num: 74,
    code: '74',
    chapter: '66-100',
    subCategory: '모션',
    nameKo: '패럴랙스',
    nameEn: 'Parallax',
    summary: '배경과 전경 레이어가 스크롤에 따라 서로 다른 속도로 움직여 입체감(깊이)을 만듭니다.',
    whenToUse: '브랜드 소개 페이지, 제품 쇼케이스의 배경 일러스트에 깊이감을 줄 때 사용합니다.',
    vibePrompt: '스크롤 비율에 따라 전경과 배경 카드가 시차를 두고 이동하는 패럴랙스(Parallax) 효과를 구현해줘.',
    reactCode: `<div className="relative h-32 overflow-hidden rounded-2xl bg-[#F2F4F6]">
  <div className="absolute inset-4 rounded-xl bg-[#3182F6]/15" style={{ transform: 'translateY(-6px)' }} />
  <div className="absolute inset-8 rounded-xl bg-[#3182F6] p-3 text-xs font-bold text-white" style={{ transform: 'translateY(6px)' }}>전경 레이어</div>
</div>`,
    htmlCode: `<div class="parallax-layer">Parallax</div>`,
    keywords: ['parallax', 'depth scroll', '패럴랙스'],
  },
  {
    num: 75,
    code: '75',
    chapter: '66-100',
    subCategory: '모션',
    nameKo: '마퀴',
    nameEn: 'Marquee',
    summary: '텍스트나 파트너 로고 띠가 끊김 없이 한 방향으로 계속 흘러가는 무한 전광판 모션입니다.',
    whenToUse: '고객사 로고 벨트, 이벤트 공지 띠 배너, 브랜드 슬로건 반복 노출에 씁니다.',
    vibePrompt: '마우스를 올리면 일시 정지(pause)되는 무한 가로 마퀴(Marquee) 로고 트랙을 만들어줘.',
    reactCode: `<div className="overflow-hidden whitespace-nowrap rounded-xl bg-[#191F28] py-2 text-xs font-bold text-white">
  <div className="inline-block animate-marquee">SALE · NEW · BEST · HOT · SALE · NEW · BEST · HOT · </div>
</div>`,
    htmlCode: `<div class="marquee"><span>SALE · NEW · BEST · </span></div>`,
    keywords: ['marquee', 'ticker', 'infinite scroll banner', '마퀴'],
  },
  {
    num: 76,
    code: '76',
    chapter: '66-100',
    subCategory: '모션',
    nameKo: '호버 효과',
    nameEn: 'Hover effect',
    summary: '마우스 커서를 올렸을 때 색상, 크기, 그림자가 반응해 클릭 가능함을 즉각 알려줍니다.',
    whenToUse: '데스크톱 버튼, 상품 카드, 내비게이션 링크 전반에 사용합니다.',
    vibePrompt: '호버 시 살짝 위로 떠오르며 그림자와 배경색이 부드럽게 바뀌는 호버 효과(Hover effect)를 만들어줘.',
    reactCode: `<button className="rounded-xl bg-[#F59E0B] px-5 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:shadow-lg">
  구매하기
</button>`,
    htmlCode: `<button class="hover-btn">구매하기</button>`,
    keywords: ['hover effect', 'hover lift', '호버 효과'],
  },
  {
    num: 77,
    code: '77',
    chapter: '66-100',
    subCategory: '모션',
    nameKo: '리플',
    nameEn: 'Ripple',
    summary: '누른 지점에서 물결 파동이 동심원으로 퍼져나가며 터치 지점을 시각적으로 확인시켜 줍니다.',
    whenToUse: '모바일 터치 버튼, 리스트 행 클릭 피드백(Material Design 스타일)에 사용합니다.',
    vibePrompt: '클릭 좌표를 중심으로 원형 물결이 퍼지며 사라지는 리플(Ripple) 버튼 효과를 구현해줘.',
    reactCode: `<button className="relative overflow-hidden rounded-xl bg-[#3182F6] px-5 py-2.5 text-sm font-bold text-white">
  눌러보세요
</button>`,
    htmlCode: `<button class="ripple-btn">눌러보세요</button>`,
    keywords: ['ripple', 'material ripple', 'wave', '리플'],
  },
  {
    num: 78,
    code: '78',
    chapter: '66-100',
    subCategory: '모션',
    nameKo: '마이크로 인터랙션',
    nameEn: 'Micro-interaction',
    summary: '하트가 통통 튀거나 체크 표시가 그려지는 등 작지만 기분 좋은 손맛을 주는 세밀한 반응입니다.',
    whenToUse: '좋아요 토글, 북마크, 복사 완료 체크 아이콘 등 반복적인 소형 액션에 씁니다.',
    vibePrompt: '클릭 시 하트 주변으로 반짝임 파티클이 터지며 통통 튀는 마이크로 인터랙션(Micro-interaction)을 만들어줘.',
    reactCode: `<button className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF0F1] px-4 py-2 text-sm font-bold text-[#F04452] transition active:scale-125">
  ♥ 좋아요
</button>`,
    htmlCode: `<button class="like-pop">♥ 좋아요</button>`,
    keywords: ['micro-interaction', 'delight', 'heart pop', '마이크로 인터랙션'],
  },
  {
    num: 79,
    code: '79',
    chapter: '66-100',
    subCategory: '모션',
    nameKo: '스태거',
    nameEn: 'Stagger',
    summary: '여러 카드나 리스트 항목이 한꺼번에 뜨지 않고 50~80ms 시차를 두고 계단식으로 등장합니다.',
    whenToUse: '카드 그리드, 대시보드 위젯, 드롭다운 메뉴 항목이 순서대로 펼쳐질 때 씁니다.',
    vibePrompt: '리스트 아이템마다 animationDelay(index * 70ms)를 적용한 스태거(Stagger) 등장을 구현해줘.',
    reactCode: `<div className="space-y-2">
  {[0, 1, 2, 3].map((i) => (
    <div key={i} style={{ transitionDelay: \`\${i * 70}ms\` }} className="h-3 rounded-full bg-[#3182F6]" />
  ))}
</div>`,
    htmlCode: `<li style="animation-delay: 80ms">Item 2</li>`,
    keywords: ['stagger', 'cascade', 'sequence', '스태거'],
  },
  {
    num: 80,
    code: '80',
    chapter: '66-100',
    subCategory: '모션',
    nameKo: '쉬머',
    nameEn: 'Shimmer',
    summary: '스켈레톤이나 프리미엄 버튼 위를 대각선 빛줄기가 스쳐 지나가며 생동감을 주는 효과입니다.',
    whenToUse: '스켈레톤 로딩 상태 표시, 유료 플랜 CTA 강조 배지 위에 사용합니다.',
    vibePrompt: '회색 스켈레톤 바 위를 대각선 광택이 좌에서 우로 스쳐 가는 쉬머(Shimmer) 애니메이션을 만들어줘.',
    reactCode: `<div className="relative h-4 w-full overflow-hidden rounded-full bg-[#E5E8EB]">
  <div className="animate-shimmer absolute inset-0 bg-gradient-to-r from-transparent via-white/70 to-transparent" />
</div>`,
    htmlCode: `<div class="shimmer-box"></div>`,
    keywords: ['shimmer', 'shine', 'skeleton shine', '쉬머'],
  },
  {
    num: 81,
    code: '81',
    chapter: '66-100',
    subCategory: '전환',
    nameKo: '푸시',
    nameEn: 'Push',
    summary: '현재 화면이 왼쪽으로 밀려나가고 새 상세 화면이 오른쪽에서 들어오는 계층적 페이지 전환입니다.',
    whenToUse: '목록 → 상세 화면 진입처럼 깊이(Depth)가 깊어지는 모바일 네이티브 내비게이션에 씁니다.',
    vibePrompt: '목록 클릭 시 다음 화면이 우측에서 좌측으로 밀고 들어오는 푸시(Push) 화면 전환을 구현해줘.',
    reactCode: `<div className="relative h-28 overflow-hidden rounded-2xl border bg-white">
  <div className="absolute inset-0 flex items-center justify-center bg-[#3182F6] text-xs font-bold text-white transition-transform">
    ← 상세 화면 푸시 전환
  </div>
</div>`,
    htmlCode: `<div class="push-transition">Push Page</div>`,
    keywords: ['push', 'slide transition', 'stack navigation', '푸시'],
  },
  {
    num: 82,
    code: '82',
    chapter: '66-100',
    subCategory: '전환',
    nameKo: '공유 요소',
    nameEn: 'Shared element',
    summary: '작은 카드의 썸네일이 화면 전환 시 끊김 없이 커지며 상세 페이지의 메인 이미지로 이어집니다.',
    whenToUse: '갤러리 사진 확대, 상품 카드 → 상세 페이지 진입 시 맥락 유지를 위해 씁니다.',
    vibePrompt: '카드 썸네일이 상세 화면 히어로 이미지 위치로 자연스럽게 확장되는 공유 요소(Shared element) 전환을 만들어줘.',
    reactCode: `<div className="flex items-center gap-4">
  <div className="h-12 w-12 rounded-xl bg-amber-400 transition-all duration-300" />
  <span>→</span>
  <div className="h-20 w-28 rounded-2xl bg-amber-400 shadow-md" />
</div>`,
    htmlCode: `<!-- View Transitions API: view-transition-name: hero-card -->`,
    keywords: ['shared element', 'hero transition', 'view transition', '공유 요소'],
  },
  {
    num: 83,
    code: '83',
    chapter: '66-100',
    subCategory: '제스처',
    nameKo: '당겨서 새로고침',
    nameEn: 'Pull to refresh',
    summary: '모바일 목록 맨 위에서 화면을 아래로 잡아당기면 최신 데이터를 불러오는 손가락 제스처입니다.',
    whenToUse: '뉴스 피드, 메일함, 배달 현황, 시세 조회 등 실시간 갱신이 잦은 모바일 목록에 씁니다.',
    vibePrompt: '상단을 아래로 당기면 로딩 인디케이터가 나타나며 데이터를 갱신하는 당겨서 새로고침(Pull to refresh)을 구현해줘.',
    reactCode: `<div className="flex flex-col items-center rounded-2xl border bg-white p-4 text-xs text-[#6B7684]">
  <span className="mb-1 text-base">↓</span>
  당겨서 최신 데이터 불러오기
</div>`,
    htmlCode: `<div class="ptr-indicator">↓ 당겨서 새로고침</div>`,
    keywords: ['pull to refresh', 'ptr', 'gesture', '당겨서 새로고침'],
  },
  {
    num: 84,
    code: '84',
    chapter: '66-100',
    subCategory: '제스처',
    nameKo: '스와이프',
    nameEn: 'Swipe',
    summary: '리스트 행이나 카드를 좌우로 밀어 숨겨진 삭제·보관·좋아요 버튼을 바로 실행하는 제스처입니다.',
    whenToUse: '메일 보관/삭제, 장바구니 항목 제거, 틴더 스타일 카드 넘기기에 사용합니다.',
    vibePrompt: '리스트 항목을 왼쪽으로 스와이프하면 빨간 삭제 버튼이 드러나는 스와이프(Swipe) 액션을 만들어줘.',
    reactCode: `<div className="flex overflow-hidden rounded-xl border border-[#E5E8EB] bg-white">
  <div className="flex-1 px-4 py-3 text-xs font-medium">항목을 왼쪽으로 밀어보세요</div>
  <button className="bg-[#F04452] px-4 text-xs font-bold text-white">삭제</button>
</div>`,
    htmlCode: `<div class="swipe-row"><div class="content">내용</div><button class="del">삭제</button></div>`,
    keywords: ['swipe', 'swipe to delete', 'gesture', '스와이프'],
  },
  {
    num: 85,
    code: '85',
    chapter: '66-100',
    subCategory: '제스처',
    nameKo: '길게 누르기',
    nameEn: 'Long press',
    summary: '버튼이나 카드를 0.5초 이상 꾹 누르고 있으면 추가 메뉴, 미리보기, 혹은 안전 확인이 실행됩니다.',
    whenToUse: '채팅 메시지 이모지 반응, 앱 아이콘 편집 모드 진입, 실수 방지 중요 액션에 씁니다.',
    vibePrompt: '0.6초 동안 꾹 누르면 원형 게이지가 채워지며 컨텍스트 메뉴가 열리는 길게 누르기(Long press)를 구현해줘.',
    reactCode: `<button className="rounded-xl border border-[#E5E8EB] bg-white px-4 py-2.5 text-xs font-semibold active:scale-95">
  0.6초 길게 누르기
</button>`,
    htmlCode: `<button onpointerdown="startPress()" onpointerup="cancelPress()">길게 누르기</button>`,
    keywords: ['long press', 'press and hold', '길게 누르기'],
  },
  {
    num: 86,
    code: '86',
    chapter: '66-100',
    subCategory: '제스처',
    nameKo: '드래그 앤 드롭',
    nameEn: 'Drag and drop',
    summary: '요소를 잡아서 끌어 원하는 위치나 다른 컬럼(칸반 보드 등)에 놓아 순서·상태를 바꿉니다.',
    whenToUse: '할 일 순서 재정렬, 칸반 보드 카드 이동, 대시보드 위젯 배치 편집에 사용합니다.',
    vibePrompt: 'HTML5 Drag API 또는 포인터 이벤트로 목록 순서를 직관적으로 바꿀 수 있는 드래그 앤 드롭(Drag and drop)을 만들어줘.',
    reactCode: `<div className="flex items-center gap-3">
  <div draggable className="cursor-grab rounded-xl bg-[#F59E0B] px-3 py-2 text-xs font-bold text-white">이동할 카드</div>
  <div className="rounded-xl border-2 border-dashed border-[#D1D6DB] px-4 py-2 text-xs text-[#8B95A1]">여기에 놓기</div>
</div>`,
    htmlCode: `<div draggable="true">드래그 항목</div><div class="drop-target">여기에 놓기</div>`,
    keywords: ['drag and drop', 'sortable', 'dnd', '드래그 앤 드롭'],
  },
  {
    num: 87,
    code: '87',
    chapter: '66-100',
    subCategory: '제스처',
    nameKo: '핀치 줌',
    nameEn: 'Pinch zoom',
    summary: '두 손가락을 벌리거나 오므려 이미지·지도·도면을 자연스럽게 확대하고 축소하는 제스처입니다.',
    whenToUse: '모바일 상품 상세 사진 확대, PDF 뷰어, 지도 탐색 화면에 필수입니다.',
    vibePrompt: '줌 배율 버튼(+/-)과 더블클릭 확대까지 함께 지원하는 핀치 줌(Pinch zoom) 이미지 뷰어를 만들어줘.',
    reactCode: `<div className="relative flex h-28 items-center justify-center overflow-hidden rounded-2xl bg-[#FEF3C7]">
  <span className="text-xs font-bold text-[#92400E]">↗ 두 손가락 확대 / 축소 ↙</span>
</div>`,
    htmlCode: `<div class="zoom-container" style="touch-action: pinch-zoom;">이미지</div>`,
    keywords: ['pinch zoom', 'zoom', 'image viewer', '핀치 줌'],
  },
  {
    num: 88,
    code: '88',
    chapter: '66-100',
    subCategory: '제스처',
    nameKo: '스냅 스크롤',
    nameEn: 'Scroll snap',
    summary: '스크롤을 멈추면 카드가 어중간하게 걸치지 않고 자동으로 정중앙 자리에 딱 맞춰 멈춥니다.',
    whenToUse: '모바일 카드 캐러셀, 온보딩 슬라이드, 숏폼 피드 전환에 사용합니다.',
    vibePrompt: 'CSS scroll-snap-type으로 카드가 항상 가운데 정렬되어 멈추는 스냅 스크롤(Scroll snap)을 만들어줘.',
    reactCode: `<div className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-6">
  {[1, 2, 3].map((n) => (
    <div key={n} className="w-40 shrink-0 snap-center rounded-xl bg-[#F59E0B] p-4 text-center text-xs font-bold text-white">스냅 {n}</div>
  ))}
</div>`,
    htmlCode: `<div style="display:flex; overflow-x:auto; scroll-snap-type:x mandatory;"><div style="scroll-snap-align:center;">1</div></div>`,
    keywords: ['scroll snap', 'snap', '스냅 스크롤'],
  },
  {
    num: 89,
    code: '89',
    chapter: '66-100',
    subCategory: '패턴',
    nameKo: '온보딩',
    nameEn: 'Onboarding',
    summary: '처음 방문한 사용자에게 서비스의 핵심 가치를 2~4장의 튜토리얼 카드로 안내하는 흐름입니다.',
    whenToUse: '앱 첫 실행 시 핵심 기능 소개, 건너뛰기(Skip) 버튼과 페이지 인디케이터를 함께 둡니다.',
    vibePrompt: '건너뛰기와 다음 단계 버튼, 도트 인디케이터가 있는 3단계 온보딩(Onboarding) 모달을 만들어줘.',
    reactCode: `<div className="rounded-2xl border bg-white p-5 text-center">
  <h4 className="text-sm font-bold">서비스에 오신 걸 환영해요</h4>
  <p className="mt-1 text-xs text-[#6B7684]">3가지 핵심 기능을 10초 만에 둘러보세요.</p>
  <div className="mt-4 flex justify-center gap-1.5"><span className="h-1.5 w-4 rounded-full bg-[#3182F6]" /><span className="h-1.5 w-1.5 rounded-full bg-[#D1D6DB]" /></div>
</div>`,
    htmlCode: `<section class="onboarding"><h2>환영합니다</h2><button>다음</button></section>`,
    keywords: ['onboarding', 'ftue', 'walkthrough', '온보딩'],
  },
  {
    num: 90,
    code: '90',
    chapter: '66-100',
    subCategory: '패턴',
    nameKo: '코치 마크',
    nameEn: 'Coach mark',
    summary: '어두운 반투명 배경 위에서 특정 버튼 하나만 밝게 비추며(Spotlight) 사용법을 알려주는 말풍선입니다.',
    whenToUse: '신규 기능 출시 직후 핵심 버튼 위치를 1회성으로 짚어줄 때 효과적입니다.',
    vibePrompt: '타겟 버튼만 밝게 뚫고 말풍선으로 안내하는 스포트라이트 코치 마크(Coach mark)를 구현해줘.',
    reactCode: `<div className="relative rounded-2xl bg-[#191F28] p-5 text-white">
  <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-bold text-[#191F28] ring-4 ring-white/25">새 버튼</span>
  <p className="mt-2 text-xs text-white/80">여기를 눌러 바로 AI 프롬프트를 생성해 보세요!</p>
</div>`,
    htmlCode: `<div class="coach-overlay"><div class="spotlight"></div><div class="bubble">여기를 눌러보세요</div></div>`,
    keywords: ['coach mark', 'spotlight', 'feature tour', '코치 마크'],
  },
  {
    num: 91,
    code: '91',
    chapter: '66-100',
    subCategory: '패턴',
    nameKo: '앵커링',
    nameEn: 'Anchoring',
    summary: '높은 정가에 취소선(390,000원)을 긋고 할인가(249,000원)를 대비시켜 가격 혜택을 체감하게 합니다.',
    whenToUse: '구독 요금제 연간 결제, 커머스 특가 상품, 프로모션 가격 표시에 활용합니다.',
    vibePrompt: '정가 취소선과 할인율 배지, 강조된 최종 결제가로 구성된 가격 앵커링(Anchoring) UI를 만들어줘.',
    reactCode: `<div className="space-y-0.5">
  <div className="text-xs text-[#8B95A1] line-through tabular-nums">390,000원</div>
  <div className="flex items-baseline gap-1.5">
    <span className="text-sm font-extrabold text-[#F04452]">36%</span>
    <span className="text-xl font-black tabular-nums text-[#191F28]">249,000원</span>
  </div>
</div>`,
    htmlCode: `<del>390,000원</del> <strong>249,000원</strong>`,
    keywords: ['anchoring', 'price anchoring', 'discount', '앵커링'],
  },
  {
    num: 92,
    code: '92',
    chapter: '66-100',
    subCategory: '패턴',
    nameKo: '가격표',
    nameEn: 'Pricing table',
    summary: '무료·추천(Pro)·엔터프라이즈 요금제의 가격과 포함 기능을 나란히 비교해 선택을 돕습니다.',
    whenToUse: 'SaaS 구독 결제 페이지에서 가운데 추천 플랜("인기")을 강조할 때 사용합니다.',
    vibePrompt: '월간/연간 토글과 가운데 Pro 플랜 추천 하이라이트가 적용된 3단 가격표(Pricing table)를 만들어줘.',
    reactCode: `<div className="grid grid-cols-3 gap-2.5 text-center text-xs">
  <div className="rounded-xl border bg-white p-3">Free<div className="mt-1 font-bold">0원</div></div>
  <div className="rounded-xl border-2 border-[#3182F6] bg-[#E8F3FF]/40 p-3 font-bold">Pro 추천<div className="mt-1 text-[#3182F6]">19,000원</div></div>
  <div className="rounded-xl border bg-white p-3">Team<div className="mt-1 font-bold">49,000원</div></div>
</div>`,
    htmlCode: `<section class="pricing"><div class="tier">Free</div><div class="tier featured">Pro</div></section>`,
    keywords: ['pricing table', 'plans', 'subscription', '가격표'],
  },
  {
    num: 93,
    code: '93',
    chapter: '66-100',
    subCategory: '패턴',
    nameKo: '소셜 프루프',
    nameEn: 'Social proof',
    summary: '"2,300명이 이용 중 · ★ 4.9"처럼 다른 사용자의 선택과 후기를 보여주어 신뢰를 높이는 패턴입니다.',
    whenToUse: '결제 직전, 회원가입 CTA 아래, 랜딩 히어로 하단에 배치해 망설임을 줄입니다.',
    vibePrompt: '겹쳐진 사용자 아바타 스택과 누적 이용자 수, 별점 4.9가 표시된 소셜 프루프(Social proof) 위젯을 만들어줘.',
    reactCode: `<div className="flex items-center gap-2.5 text-xs">
  <div className="flex -space-x-2">
    <span className="h-6 w-6 rounded-full border-2 border-white bg-[#3182F6]" />
    <span className="h-6 w-6 rounded-full border-2 border-white bg-amber-400" />
    <span className="h-6 w-6 rounded-full border-2 border-white bg-emerald-400" />
  </div>
  <span className="font-bold">2,300명 · ★ 4.9</span>
</div>`,
    htmlCode: `<div class="social-proof">2,300명이 선택 · ★ 4.9</div>`,
    keywords: ['social proof', 'trust badge', 'avatar stack', '소셜 프루프'],
  },
  {
    num: 94,
    code: '94',
    chapter: '66-100',
    subCategory: '패턴',
    nameKo: '카운트다운',
    nameEn: 'Countdown',
    summary: '특가 종료나 인증 유효시간까지 남은 시:분:초(02:14:59)를 실시간으로 줄여 긴박감을 전달합니다.',
    whenToUse: '타임세일 배너, 이벤트 마감 임박, OTP 인증 제한시간 타이머에 사용합니다.',
    vibePrompt: 'tabular-nums 고정폭 숫자로 흔들림 없이 1초마다 줄어드는 카운트다운(Countdown) 타이머를 만들어줘.',
    reactCode: `<div className="inline-flex items-center gap-1.5 font-mono text-sm font-bold tabular-nums">
  <span className="rounded-lg bg-[#191F28] px-2 py-1 text-white">02</span>:
  <span className="rounded-lg bg-[#191F28] px-2 py-1 text-white">14</span>:
  <span className="rounded-lg bg-[#191F28] px-2 py-1 text-white">59</span>
</div>`,
    htmlCode: `<time class="countdown">02:14:59</time>`,
    keywords: ['countdown', 'timer', 'flash sale', '카운트다운'],
  },
  {
    num: 95,
    code: '95',
    chapter: '66-100',
    subCategory: '패턴',
    nameKo: '스티키 헤더',
    nameEn: 'Sticky header',
    summary: '스크롤을 내려도 상단 헤더나 카테고리 바가 화면 맨 위에 달라붙어 항상 접근 가능하게 합니다.',
    whenToUse: '긴 콘텐츠 페이지, 필터 바, 테이블 열 제목 고정에 사용합니다.',
    vibePrompt: 'position: sticky와 backdrop-blur가 적용되어 스크롤 시 상단에 고정되는 스티키 헤더(Sticky header)를 만들어줘.',
    reactCode: `<header className="sticky top-0 z-30 border-b border-[#E5E8EB] bg-white/85 px-4 py-3 backdrop-blur-md">
  스크롤해도 상단에 고정되는 헤더
</header>`,
    htmlCode: `<header style="position: sticky; top: 0; backdrop-filter: blur(8px);">Sticky Header</header>`,
    keywords: ['sticky header', 'fixed header', '스티키 헤더'],
  },
  {
    num: 96,
    code: '96',
    chapter: '66-100',
    subCategory: '스타일',
    nameKo: '다크 모드',
    nameEn: 'Dark mode',
    summary: '어두운 배경과 눈부심이 적은 텍스트 대비로 저조도 환경의 눈 피로를 줄여주는 테마입니다.',
    whenToUse: '개발자 도구, 야간 사용이 잦은 서비스, 사용자 시스템 테마 연동 UI에 필수입니다.',
    vibePrompt: '라이트/다크 모드를 즉시 전환하고 localStorage에 설정을 저장하는 다크 모드(Dark mode) 시스템을 구현해줘.',
    reactCode: `<div className="grid grid-cols-2 gap-3 text-xs">
  <div className="rounded-xl border bg-white p-3 text-[#191F28]">라이트 모드</div>
  <div className="rounded-xl border border-[#2C323D] bg-[#15181E] p-3 text-white">다크 모드</div>
</div>`,
    htmlCode: `<html class="dark">...</html>`,
    keywords: ['dark mode', 'theme toggle', '다크 모드'],
  },
  {
    num: 97,
    code: '97',
    chapter: '66-100',
    subCategory: '스타일',
    nameKo: '글래스모피즘',
    nameEn: 'Glassmorphism',
    summary: '반투명한 배경 뒤로 색감이 은은하게 비치고(backdrop-blur), 얇은 빛 테두리를 두른 유리 질감입니다.',
    whenToUse: '배경 이미지·그라데이션 위 플로팅 카드, 모던 대시보드 배지, Mac/iOS 스타일 패널에 씁니다.',
    vibePrompt: 'backdrop-blur-md와 반투명 흰색 배경, 1px 하이라이트 테두리로 글래스모피즘(Glassmorphism) 카드를 만들어줘.',
    reactCode: `<div className="rounded-2xl bg-gradient-to-br from-[#3182F6] to-amber-400 p-5">
  <div className="rounded-xl border border-white/40 bg-white/25 p-4 text-xs font-bold text-white backdrop-blur-md">
    반투명 유리 카드 (Glassmorphism)
  </div>
</div>`,
    htmlCode: `<div style="background: rgba(255,255,255,0.25); backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.4);">Glass</div>`,
    keywords: ['glassmorphism', 'frosted glass', 'backdrop blur', '글래스모피즘'],
  },
  {
    num: 98,
    code: '98',
    chapter: '66-100',
    subCategory: '스타일',
    nameKo: '뉴모피즘',
    nameEn: 'Neumorphism',
    summary: '배경과 같은 색상의 요소 양쪽에 밝은 그림자와 어두운 그림자를 주어 볼록·오목하게 솟은 입체 스타일입니다.',
    whenToUse: '오디오 플레이어 다이얼, 미니멀 토글·컨트롤 패드 등 촉각적인 인상을 줄 때 제한적으로 사용합니다.',
    vibePrompt: '밝은 상단 좌측 그림자와 어두운 하단 우측 그림자로 부드럽게 솟아오른 뉴모피즘(Neumorphism) 버튼을 만들어줘.',
    reactCode: `<div className="flex items-center justify-center rounded-2xl bg-[#E8ECF2] p-6">
  <button className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8ECF2] shadow-[6px_6px_12px_#c9ced6,-6px_-6px_12px_#ffffff]">
    ○
  </button>
</div>`,
    htmlCode: `<button style="background:#e8ecf2; box-shadow: 6px 6px 12px #c9ced6, -6px -6px 12px #ffffff;">Neu</button>`,
    keywords: ['neumorphism', 'soft ui', '뉴모피즘'],
  },
  {
    num: 99,
    code: '99',
    chapter: '66-100',
    subCategory: '스타일',
    nameKo: '그라데이션',
    nameEn: 'Gradient',
    summary: '두 가지 이상의 색상이 경계 없이 매끄럽게 이어지며 시선을 집중시키는 컬러 기법입니다.',
    whenToUse: 'AI 기능 배지, 프리미엄 멤버십 카드, 히어로 포인트 배경에 생기를 불어넣을 때 씁니다.',
    vibePrompt: '부드러운 블루-인디고-앰버 선형 그라데이션(Gradient) 배너와 텍스트 그라데이션을 구현해줘.',
    reactCode: `<div className="rounded-2xl bg-gradient-to-r from-[#3182F6] via-indigo-500 to-amber-400 p-5 text-sm font-bold text-white">
  부드러운 다색 그라데이션
</div>`,
    htmlCode: `<div style="background: linear-gradient(135deg, #3182F6, #F59E0B);">Gradient</div>`,
    keywords: ['gradient', 'linear gradient', 'mesh gradient', '그라데이션'],
  },
  {
    num: 100,
    code: '100',
    chapter: '66-100',
    subCategory: '스타일',
    nameKo: '그림자',
    nameEn: 'Drop shadow',
    summary: '요소 아래에 은은한 그림자를 드리워 화면 위에서 몇 단계 떠 있는지(Elevation) 높낮이를 표현합니다.',
    whenToUse: '카드, 드롭다운 메뉴, 플로팅 버튼, 모달처럼 배경과 레이어 위계를 분리할 때 사용합니다.',
    vibePrompt: 'Toss 스타일처럼 거칠지 않고 넓고 옅게 퍼지는 다중 레이어 드롭 섀도우(Drop shadow)를 적용해줘.',
    reactCode: `<div className="rounded-2xl bg-white p-5 shadow-[0_12px_32px_-8px_rgba(25,31,40,0.14)]">
  자연스러운 레이어 고도감 (Elevation)
</div>`,
    htmlCode: `<div style="box-shadow: 0 12px 32px -8px rgba(25,31,40,0.14);">Drop Shadow</div>`,
    keywords: ['drop shadow', 'elevation', 'box shadow', '그림자'],
  },
];
