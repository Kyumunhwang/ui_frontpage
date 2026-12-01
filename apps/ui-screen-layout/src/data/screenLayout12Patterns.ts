export type PatternId =
  | 'card'
  | 'list'
  | 'grid-view'
  | 'accordion'
  | 'divider'
  | 'section-header'
  | 'sticky-header'
  | 'dim'
  | 'overlay'
  | 'fullscreen'
  | 'splash'
  | 'onboarding';

export type PatternCategory = '구조 · 배치' | '구획 · 탐색' | '계층 · 전환';

export interface QaCheckpoint {
  title: string;
  detail: string;
}

export interface ScreenLayoutPattern {
  id: PatternId;
  number: string;
  titleKo: string;
  titleEn: string;
  shortDef: string;
  category: PatternCategory;
  description: string;
  useCases: string[];
  qaCheckpoints: QaCheckpoint[];
  reactCode: string;
  htmlCode: string;
}

export const SCREEN_LAYOUT_PATTERNS: ScreenLayoutPattern[] = [
  {
    id: 'card',
    number: '01',
    titleKo: '카드',
    titleEn: 'Card',
    shortDef: '묶음 상자',
    category: '구조 · 배치',
    description:
      '서로 관련된 이미지·제목·가격·액션 정보를 하나의 독립된 사각형 컨테이너로 묶어 시각적 경계와 클릭 단위를 명확히 구분하는 패턴입니다.',
    useCases: ['커머스 상품 카드 (QA마켓 티셔츠)', '대시보드 KPI 요약 카드', '뉴스·콘텐츠 피드 미리보기'],
    qaCheckpoints: [
      {
        title: '이미지 비율 고정 & 깨짐 방지',
        detail: 'aspect-[4/3] 또는 aspect-square와 object-cover를 지정해 원본 해상도가 달라도 카드 높이가 들쭉날쭉하지 않도록 검증합니다.',
      },
      {
        title: '텍스트 말줄임(line-clamp) 처리',
        detail: '상품명이 2줄을 넘어가도 카드 전체 높이나 그리드 정렬이 무너지지 않도록 line-clamp-2를 적용합니다.',
      },
      {
        title: '전체 카드 클릭 영역 & 중첩 버튼 분리',
        detail: '카드 클릭과 내부 찜/장바구니 버튼 클릭이 충돌하지 않도록 e.stopPropagation() 처리를 확인합니다.',
      },
    ],
    reactCode: `import { useState } from 'react';

export function ProductCard() {
  const [liked, setLiked] = useState(false);

  return (
    <article className="w-64 overflow-hidden rounded-2xl border border-[#E5E8EB] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[4/3] bg-[#E8F3FF] flex items-center justify-center">
        <svg viewBox="0 0 120 80" className="w-28 h-20 text-[#3182F6]">
          <path d="M12 68 L45 28 L68 52 L84 36 L108 68 Z" fill="currentColor" />
          <circle cx="88" cy="22" r="8" fill="currentColor" />
        </svg>
        <button
          type="button"
          onClick={() => setLiked((prev) => !prev)}
          aria-label="관심 상품 찜하기"
          className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-[#191F28] shadow"
        >
          {liked ? '♥ 찜함' : '♡ 찜'}
        </button>
      </div>
      <div className="p-4">
        <p className="text-xs font-medium text-[#8B95A1]">QA마켓 공식 굿즈</p>
        <h3 className="mt-1 truncate text-sm font-bold text-[#191F28]">QA마켓 티셔츠</h3>
        <p className="mt-2 text-base font-extrabold text-[#3182F6]">18,000원</p>
      </div>
    </article>
  );
}`,
    htmlCode: `<article class="qa-card">
  <div class="qa-card__thumb">
    <span>QA마켓 썸네일</span>
    <button type="button" class="qa-card__like" onclick="toggleLike(this)">♡ 찜</button>
  </div>
  <div class="qa-card__body">
    <p class="qa-card__meta">QA마켓 공식 굿즈</p>
    <h3 class="qa-card__title">QA마켓 티셔츠</h3>
    <p class="qa-card__price">18,000원</p>
  </div>
</article>

<style>
  .qa-card {
    width: 256px;
    border-radius: 16px;
    border: 1px solid #E5E8EB;
    background: #FFFFFF;
    overflow: hidden;
    font-family: Pretendard, sans-serif;
  }
  .qa-card__thumb {
    position: relative;
    aspect-ratio: 4 / 3;
    background: #E8F3FF;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #3182F6;
    font-weight: 700;
  }
  .qa-card__like {
    position: absolute;
    top: 12px;
    right: 12px;
    border: 0;
    border-radius: 999px;
    padding: 4px 10px;
    background: #FFFFFF;
    cursor: pointer;
    font-size: 12px;
  }
  .qa-card__body { padding: 16px; }
  .qa-card__meta { margin: 0; font-size: 12px; color: #8B95A1; }
  .qa-card__title { margin: 4px 0 0; font-size: 15px; color: #191F28; }
  .qa-card__price { margin: 8px 0 0; font-size: 16px; font-weight: 800; color: #3182F6; }
</style>

<script>
  function toggleLike(btn) {
    const active = btn.dataset.liked === 'true';
    btn.dataset.liked = String(!active);
    btn.textContent = !active ? '♥ 찜함' : '♡ 찜';
  }
</script>`,
  },
  {
    id: 'list',
    number: '02',
    titleKo: '리스트',
    titleEn: 'List',
    shortDef: '세로 목록',
    category: '구조 · 배치',
    description:
      '동일한 구조의 항목을 위에서 아래로 일관된 행(Row) 단위로 나열해 사용자가 빠르게 스캔하고 비교·선택할 수 있게 하는 패턴입니다.',
    useCases: ['주문·결제 내역 목록', '모바일 설정 메뉴 행', '알림/채팅방 목록'],
    qaCheckpoints: [
      {
        title: '최소 터치 영역 44px 이상 확보',
        detail: '모바일 환경에서 리스트 한 행의 높이가 최소 48~56px 이상인지 확인해 오탭을 예방합니다.',
      },
      {
        title: '긴 제목과 우측 보조 값의 flex-1 + min-w-0 처리',
        detail: '텍스트가 길어져도 우측 배지·가격·화살표 아이콘이 화면 밖으로 밀리지 않도록 min-w-0과 truncate를 적용합니다.',
      },
      {
        title: '빈 목록(Empty State) 분기 확인',
        detail: '검색/필터 결과가 0건일 때 흰 공백 대신 안내 문구와 초기화 버튼을 노출해야 합니다.',
      },
    ],
    reactCode: `const ITEMS = [
  { id: 1, title: 'QA마켓 티셔츠', desc: '화이트 · L 사이즈 · 1개', price: '18,000원' },
  { id: 2, title: 'QA 체크리스트 노트', desc: '스프링 제본 · 2권', price: '12,000원' },
  { id: 3, title: '디버깅 머그컵', desc: '매트 블랙 · 350ml', price: '15,500원' },
  { id: 4, title: '단축키 데스크 매트', desc: '대형 800×300mm', price: '24,000원' },
];

export function SimpleList() {
  return (
    <ul className="divide-y divide-[#F2F4F6] rounded-2xl border border-[#E5E8EB] bg-white">
      {ITEMS.map((item) => (
        <li key={item.id}>
          <button
            type="button"
            className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition hover:bg-[#F9FAFB]"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8F3FF] text-sm font-bold text-[#3182F6]">
              {item.id}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-[#191F28]">{item.title}</p>
              <p className="truncate text-xs text-[#8B95A1]">{item.desc}</p>
            </div>
            <span className="shrink-0 text-sm font-bold text-[#191F28]">{item.price}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}`,
    htmlCode: `<ul class="qa-list">
  <li class="qa-list__item">
    <span class="qa-list__avatar">1</span>
    <div class="qa-list__content">
      <p class="qa-list__title">QA마켓 티셔츠</p>
      <p class="qa-list__desc">화이트 · L 사이즈 · 1개</p>
    </div>
    <span class="qa-list__price">18,000원</span>
  </li>
  <li class="qa-list__item">
    <span class="qa-list__avatar">2</span>
    <div class="qa-list__content">
      <p class="qa-list__title">QA 체크리스트 노트</p>
      <p class="qa-list__desc">스프링 제본 · 2권</p>
    </div>
    <span class="qa-list__price">12,000원</span>
  </li>
</ul>

<style>
  .qa-list {
    list-style: none;
    margin: 0;
    padding: 0;
    border-radius: 16px;
    border: 1px solid #E5E8EB;
    background: #FFFFFF;
    font-family: Pretendard, sans-serif;
  }
  .qa-list__item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 14px 16px;
    border-bottom: 1px solid #F2F4F6;
  }
  .qa-list__item:last-child { border-bottom: 0; }
  .qa-list__avatar {
    width: 40px;
    height: 40px;
    border-radius: 999px;
    background: #E8F3FF;
    color: #3182F6;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .qa-list__content { min-width: 0; flex: 1; }
  .qa-list__title { margin: 0; font-size: 14px; font-weight: 600; color: #191F28; }
  .qa-list__desc { margin: 2px 0 0; font-size: 12px; color: #8B95A1; }
  .qa-list__price { font-size: 14px; font-weight: 700; color: #191F28; }
</style>`,
  },
  {
    id: 'grid-view',
    number: '03',
    titleKo: '그리드 뷰',
    titleEn: 'Grid View',
    shortDef: '바둑판 배치',
    category: '구조 · 배치',
    description:
      '일정한 열(Column)과 간격(Gap)을 기준으로 썸네일이나 카드를 바둑판처럼 2차원 정렬해 한 화면에 많은 시각적 항목을 탐색하게 하는 패턴입니다.',
    useCases: ['사진·갤러리 3열 피드', '쇼핑몰 2열/4열 상품 진열대', '아이콘·템플릿 선택 그리드'],
    qaCheckpoints: [
      {
        title: '뷰포트별 반응형 열 개수(2열/3열/4열) 검증',
        detail: '모바일 360px 폭에서 3열이 너무 좁아지지 않는지, 데스크톱에서 카드가 과도하게 늘어나지 않는지 확인합니다.',
      },
      {
        title: '마지막 행 아이템 개수 불균형 처리',
        detail: '아이템이 5개일 때 3열 그리드의 마지막 줄이 억지로 늘어나지 않도록 CSS Grid(grid-cols-3)를 사용합니다.',
      },
      {
        title: '셀 간격(gap) 일관성 유지',
        detail: '가로·세로 gap이 어긋나거나 바깥 여백과 충돌하지 않도록 gap-2.5 또는 gap-3으로 통일합니다.',
      },
    ],
    reactCode: `import { useState } from 'react';

export function PhotoGrid() {
  const [cols, setCols] = useState<2 | 3>(3);
  const items = Array.from({ length: 6 }, (_, i) => \`상품 #\${i + 1}\`);

  return (
    <div className="space-y-3">
      <div className="flex justify-end gap-1.5">
        {([2, 3] as const).map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setCols(n)}
            className={\`rounded-lg px-2.5 py-1 text-xs font-semibold \${
              cols === n ? 'bg-[#3182F6] text-white' : 'bg-[#F2F4F6] text-[#4E5968]'
            }\`}
          >
            {n}열 보기
          </button>
        ))}
      </div>
      <div className={\`grid gap-2.5 \${cols === 2 ? 'grid-cols-2' : 'grid-cols-3'}\`}>
        {items.map((label) => (
          <div
            key={label}
            className="aspect-square rounded-xl border border-[#E5E8EB] bg-[#F8FAFC] p-2 flex flex-col items-center justify-center text-xs font-medium text-[#4E5968]"
          >
            <div className="mb-1.5 h-8 w-8 rounded-lg bg-[#E8F3FF]" />
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="qa-grid">
  <div class="qa-grid__tile">상품 #1</div>
  <div class="qa-grid__tile">상품 #2</div>
  <div class="qa-grid__tile">상품 #3</div>
  <div class="qa-grid__tile">상품 #4</div>
  <div class="qa-grid__tile">상품 #5</div>
  <div class="qa-grid__tile">상품 #6</div>
</div>

<style>
  .qa-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
    font-family: Pretendard, sans-serif;
  }
  .qa-grid__tile {
    aspect-ratio: 1 / 1;
    border-radius: 12px;
    border: 1px solid #E5E8EB;
    background: #F8FAFC;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    font-weight: 600;
    color: #4E5968;
  }
</style>`,
  },
  {
    id: 'accordion',
    number: '04',
    titleKo: '아코디언',
    titleEn: 'Accordion',
    shortDef: '접기 · 펼치기',
    category: '구조 · 배치',
    description:
      '제목(헤더)을 클릭해 상세 내용을 제자리에서 접고 펼칠 수 있어 긴 정보나 FAQ를 컴팩트하게 정리하는 패턴입니다.',
    useCases: ['자주 묻는 질문(FAQ) 답변', '주문 약관·배송 상세 안내', '모바일 필터 세부 옵션'],
    qaCheckpoints: [
      {
        title: '접힘/펼침 상태 아이콘(+/- 또는 회전 화살표) 동기화',
        detail: '실제 패널 열림 상태와 아이콘 방향 및 aria-expanded 속성이 항상 일치해야 합니다.',
      },
      {
        title: '단일 오픈 vs 다중 오픈 정책 확인',
        detail: '한 항목을 열 때 기존 항목이 닫히는지(Single), 독립적으로 열리는지(Multiple) 기획 의도와 대조합니다.',
      },
      {
        title: '긴 본문 펼침 시 부모 컨테이너 잘림 방지',
        detail: '고정 max-height 애니메이션 사용 시 긴 문장이 중간에서 잘리지 않도록 충분히 큰 값이나 grid-rows-[0fr/1fr] 트릭을 씁니다.',
      },
    ],
    reactCode: `import { useState } from 'react';

const FAQS = [
  { id: 'q1', q: '배송은 언제 오나요?', a: '평일 오후 2시 이전 주문 시 당일 출고되며, 평균 1~2영업일 내 수령하실 수 있습니다.' },
  { id: 'q2', q: '교환할 수 있나요?', a: '상품 수령 후 7일 이내 미개봉·미착용 상태라면 마이페이지에서 무료 교환 신청이 가능합니다.' },
];

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>('q1');

  return (
    <div className="space-y-2">
      {FAQS.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="overflow-hidden rounded-xl border border-[#E5E8EB] bg-white">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full items-center justify-between bg-[#F8FAFC] px-4 py-3 text-left text-sm font-bold text-[#191F28]"
            >
              <span>{item.q}</span>
              <span className="text-base text-[#3182F6]">{isOpen ? '−' : '+'}</span>
            </button>
            {isOpen && (
              <div className="border-t border-[#E5E8EB] px-4 py-3 text-xs leading-relaxed text-[#4E5968]">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}`,
    htmlCode: `<div class="qa-acc">
  <div class="qa-acc__item is-open">
    <button type="button" class="qa-acc__trigger" onclick="toggleAcc(this)">
      <span>배송은 언제 오나요?</span>
      <span class="qa-acc__icon">−</span>
    </button>
    <div class="qa-acc__panel">평일 오후 2시 이전 주문 시 당일 출고되며 1~2일 내 도착합니다.</div>
  </div>
  <div class="qa-acc__item">
    <button type="button" class="qa-acc__trigger" onclick="toggleAcc(this)">
      <span>교환할 수 있나요?</span>
      <span class="qa-acc__icon">+</span>
    </button>
    <div class="qa-acc__panel" hidden>수령 후 7일 이내 마이페이지에서 교환을 접수할 수 있습니다.</div>
  </div>
</div>

<script>
  function toggleAcc(btn) {
    const item = btn.closest('.qa-acc__item');
    const panel = item.querySelector('.qa-acc__panel');
    const icon = btn.querySelector('.qa-acc__icon');
    const open = !panel.hidden;
    panel.hidden = open;
    icon.textContent = open ? '+' : '−';
  }
</script>`,
  },
  {
    id: 'divider',
    number: '05',
    titleKo: '디바이더',
    titleEn: 'Divider',
    shortDef: '구분선',
    category: '구획 · 탐색',
    description:
      '서로 다른 의미 그룹이나 리스트 항목 사이에 얇은 선(1px Hairline) 또는 두꺼운 여백 띠(Thick Spacer)를 두어 시각적 맥락을 분리하는 패턴입니다.',
    useCases: ['문단·본문 섹션 경계선', '결제 금액 합계 위 구분선', '피드 간 두꺼운 섹션 분리 띠'],
    qaCheckpoints: [
      {
        title: '모바일 1px(Hairline) 선명도 확인',
        detail: '고해상도 디스플레이에서 border-b가 흐려지거나 겹쳐 2px처럼 두껍게 보이지 않는지 확인합니다.',
      },
      {
        title: '인셋(Inset) vs 풀블리드(Full-bleed) 구분',
        detail: '아이콘이 있는 리스트는 텍스트 시작점에만 선을 긋고, 큰 섹션 전환은 좌우 끝까지 잇는 규칙을 지킵니다.',
      },
      {
        title: '마지막 항목 하단 불필요한 구분선 제거',
        detail: 'last:border-b-0 또는 divide-y를 사용해 카드 테두리와 구분선이 이중으로 겹치지 않도록 점검합니다.',
      },
    ],
    reactCode: `export function DividerShowcase() {
  return (
    <div className="rounded-2xl border border-[#E5E8EB] bg-white p-4">
      <div className="space-y-1">
        <p className="text-xs font-semibold text-[#8B95A1]">상품 금액</p>
        <p className="text-sm font-bold text-[#191F28]">QA마켓 티셔츠 외 1건 · 30,000원</p>
      </div>

      {/* 얇은 1px 구분선 */}
      <hr className="my-3.5 border-0 border-t border-[#E5E8EB]" />

      <div className="flex items-center justify-between text-sm">
        <span className="text-[#4E5968]">배송비</span>
        <span className="font-semibold text-[#3182F6]">무료</span>
      </div>

      {/* 강조 섹션 구분 띠 */}
      <div className="-mx-4 my-4 h-2 bg-[#F2F4F6]" />

      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-[#191F28]">총 결제 예정 금액</span>
        <span className="text-base font-extrabold text-[#3182F6]">30,000원</span>
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="qa-summary">
  <p class="qa-summary__label">상품 금액 · 30,000원</p>
  <hr class="qa-divider-thin" />
  <p class="qa-summary__row">배송비 · 무료</p>
  <div class="qa-divider-thick"></div>
  <p class="qa-summary__total">총 결제 예정 금액 · 30,000원</p>
</div>

<style>
  .qa-summary {
    border-radius: 16px;
    border: 1px solid #E5E8EB;
    background: #FFFFFF;
    padding: 16px;
    font-family: Pretendard, sans-serif;
  }
  .qa-divider-thin {
    border: 0;
    border-top: 1px solid #E5E8EB;
    margin: 12px 0;
  }
  .qa-divider-thick {
    height: 8px;
    background: #F2F4F6;
    margin: 14px -16px;
  }
</style>`,
  },
  {
    id: 'section-header',
    number: '06',
    titleKo: '섹션 헤더',
    titleEn: 'Section Header',
    shortDef: '묶음 제목',
    category: '구획 · 탐색',
    description:
      '연관된 콘텐츠나 날짜·상태별 묶음의 시작 지점에 제목과 보조 액션(“전체 보기”)을 배치해 정보 구조를 한눈에 파악하게 하는 패턴입니다.',
    useCases: ['날짜별 알림/주문 묶음 (“오늘”, “어제”)', '홈 화면 “추천 상품 · 더보기 >”', '설정 화면 카테고리 소제목'],
    qaCheckpoints: [
      {
        title: '제목과 우측 보조 액션(“더보기”) 수직 정렬',
        detail: 'flex items-center justify-between으로 제목 크기가 달라도 기준선이 어긋나지 않는지 확인합니다.',
      },
      {
        title: '빈 섹션 발생 시 헤더 숨김 처리',
        detail: '“어제” 그룹에 항목이 0건일 때 고아 섹션 헤더만 남지 않도록 조건부 렌더링을 검증합니다.',
      },
      {
        title: '시맨틱 헤딩 레벨(h2/h3) 계층 유지',
        detail: '스크린 리더 탐색을 위해 페이지 타이틀 아래 적절한 헤딩 태그와 aria-labelledby를 연결합니다.',
      },
    ],
    reactCode: `const GROUPS = [
  { label: '오늘', items: ['QA마켓 티셔츠 배송 출발', '신규 쿠폰 3,000원 도착'] },
  { label: '어제', items: ['주문 결제가 완료되었습니다', '관심 상품 재입고 알림'] },
];

export function SectionedFeed() {
  return (
    <div className="space-y-4">
      {GROUPS.map((group) => (
        <section key={group.label} className="overflow-hidden rounded-2xl border border-[#E5E8EB] bg-white">
          <header className="flex items-center justify-between bg-[#E8F3FF] px-4 py-2">
            <h3 className="text-xs font-bold text-[#1B64DA]">{group.label}</h3>
            <span className="text-[11px] font-semibold text-[#3182F6]">{group.items.length}건</span>
          </header>
          <ul className="divide-y divide-[#F2F4F6]">
            {group.items.map((text) => (
              <li key={text} className="px-4 py-3 text-xs font-medium text-[#191F28]">
                {text}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}`,
    htmlCode: `<section class="qa-section">
  <header class="qa-section__header">
    <h3>오늘</h3>
    <span>2건</span>
  </header>
  <ul class="qa-section__list">
    <li>QA마켓 티셔츠 배송 출발</li>
    <li>신규 쿠폰 3,000원 도착</li>
  </ul>
</section>

<style>
  .qa-section {
    border-radius: 16px;
    border: 1px solid #E5E8EB;
    background: #FFFFFF;
    overflow: hidden;
    font-family: Pretendard, sans-serif;
  }
  .qa-section__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 16px;
    background: #E8F3FF;
    color: #1B64DA;
    font-size: 12px;
    font-weight: 700;
  }
  .qa-section__header h3 { margin: 0; font-size: 12px; }
  .qa-section__list { list-style: none; margin: 0; padding: 0; }
  .qa-section__list li {
    padding: 12px 16px;
    border-top: 1px solid #F2F4F6;
    font-size: 13px;
    color: #191F28;
  }
</style>`,
  },
  {
    id: 'sticky-header',
    number: '07',
    titleKo: '스티키 헤더',
    titleEn: 'Sticky Header',
    shortDef: '붙어 있는 제목',
    category: '구획 · 탐색',
    description:
      '화면을 아래로 스크롤해도 상단 제목이나 핵심 요약 바가 뷰포트 최상단에 고정되어 현재 위치와 주요 액션을 잃지 않게 하는 패턴입니다.',
    useCases: ['긴 결제/약관 화면의 “결제 정보” 상단 바', '상품 상세 탭 네비게이션 고정', '알파벳/날짜 인덱스 스크롤 고정'],
    qaCheckpoints: [
      {
        title: '상위 요소 overflow: hidden 금지 확인',
        detail: '조상 요소에 overflow-hidden이 있으면 position: sticky가 작동하지 않으므로 overflow-y-auto 컨테이너 내부 구조를 점검합니다.',
      },
      {
        title: '배경 불투명도 & z-index 겹침 확인',
        detail: '스크롤 시 본문 텍스트가 스티키 헤더 뒤로 비치거나 헤더 위로 뚫고 나오지 않도록 bg-white/95 backdrop-blur와 z-10을 지정합니다.',
      },
      {
        title: '앵커 이동 시 scroll-margin-top 확보',
        detail: '목차 클릭으로 스크롤할 때 스티키 헤더 높이만큼 섹션 제목이 가려지지 않는지 확인합니다.',
      },
    ],
    reactCode: `export function StickyHeaderScrollBox() {
  const rows = Array.from({ length: 12 }, (_, i) => \`결제 상세 항목 #\${i + 1}\`);

  return (
    <div className="h-64 overflow-y-auto rounded-2xl border border-[#E5E8EB] bg-white">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-[#D1E4FF] bg-[#E8F3FF]/95 px-4 py-2.5 backdrop-blur">
        <span className="text-xs font-extrabold text-[#1B64DA]">결제 정보</span>
        <span className="text-[11px] font-semibold text-[#3182F6]">상단 고정됨</span>
      </header>
      <div className="divide-y divide-[#F2F4F6] px-4">
        {rows.map((row) => (
          <div key={row} className="py-3 text-xs text-[#4E5968]">
            {row}
          </div>
        ))}
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="qa-scroll-box">
  <header class="qa-sticky-bar">
    <span>결제 정보</span>
    <small>상단 고정됨</small>
  </header>
  <div class="qa-scroll-body">
    <p>결제 상세 항목 #1</p>
    <p>결제 상세 항목 #2</p>
    <p>결제 상세 항목 #3</p>
    <p>결제 상세 항목 #4</p>
    <p>결제 상세 항목 #5</p>
    <p>결제 상세 항목 #6</p>
  </div>
</div>

<style>
  .qa-scroll-box {
    height: 240px;
    overflow-y: auto;
    border-radius: 16px;
    border: 1px solid #E5E8EB;
    background: #FFFFFF;
    font-family: Pretendard, sans-serif;
  }
  .qa-sticky-bar {
    position: sticky;
    top: 0;
    z-index: 10;
    display: flex;
    justify-content: space-between;
    padding: 10px 16px;
    background: rgba(232, 243, 255, 0.95);
    backdrop-filter: blur(6px);
    border-bottom: 1px solid #D1E4FF;
    color: #1B64DA;
    font-weight: 700;
    font-size: 13px;
  }
  .qa-scroll-body p {
    margin: 0;
    padding: 14px 16px;
    border-bottom: 1px solid #F2F4F6;
    font-size: 13px;
    color: #4E5968;
  }
</style>`,
  },
  {
    id: 'dim',
    number: '08',
    titleKo: '딤',
    titleEn: 'Dim',
    shortDef: '어둡게 덮기',
    category: '계층 · 전환',
    description:
      '모달이나 바텀시트가 열릴 때 배경 화면을 반투명한 어두운 막(Backdrop)으로 덮어 사용자의 시선을 전경 팝업에 집중시키고 배경 조작을 차단하는 패턴입니다.',
    useCases: ['확인 팝업 뒤 반투명 어두운 배경', '바텀시트·드로어 배경 딤 처리', '중요 결제 승인 대기 차단막'],
    qaCheckpoints: [
      {
        title: '배경 스크롤 잠금(Scroll Lock) 동작',
        detail: '딤 레이어가 열린 상태에서 뒤쪽 페이지가 스크롤되지 않도록 body overflow 또는 컨테이너 잠금을 확인합니다.',
      },
      {
        title: '배경 클릭 닫기 & ESC 키 지원 여부',
        detail: '파괴적이지 않은 안내 팝업은 딤 영역 클릭 시 닫히고, 필수 선택 팝업은 닫히지 않는 정책을 검증합니다.',
      },
      {
        title: '딤 색상 대비율 및 깜빡임 방지',
        detail: 'bg-black/45 ~ bg-black/60 수준으로 배경이 비치되 전경 팝업 경계가 명확히 분리되는지 확인합니다.',
      },
    ],
    reactCode: `import { useState } from 'react';

export function DimPopupExample() {
  const [open, setOpen] = useState(true);

  return (
    <div className="relative h-64 overflow-hidden rounded-2xl border border-[#E5E8EB] bg-white p-4">
      <p className="text-sm font-bold text-[#191F28]">QA마켓 주문 화면</p>
      <p className="mt-1 text-xs text-[#8B95A1]">배경 콘텐츠 영역입니다.</p>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-4 rounded-xl bg-[#3182F6] px-3.5 py-2 text-xs font-bold text-white"
      >
        팝업 열기
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(false)}
          className="absolute inset-0 z-20 flex items-center justify-center bg-[#191F28]/55 p-4 backdrop-blur-[1px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[220px] rounded-2xl bg-white p-4 text-center shadow-xl"
          >
            <p className="text-sm font-bold text-[#191F28]">팝업</p>
            <p className="mt-1 text-xs text-[#4E5968]">딤 레이어가 배경을 덮었습니다.</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-3 w-full rounded-xl bg-[#3182F6] py-2 text-xs font-bold text-white"
            >
              확인
            </button>
          </div>
        </div>
      )}
    </div>
  );
}`,
    htmlCode: `<div class="qa-stage">
  <button type="button" onclick="openDim()">팝업 열기</button>

  <div id="qaDim" class="qa-dim" onclick="closeDim()">
    <div class="qa-popup" onclick="event.stopPropagation()">
      <strong>팝업</strong>
      <p>배경을 어둡게 덮었습니다.</p>
      <button type="button" onclick="closeDim()">확인</button>
    </div>
  </div>
</div>

<style>
  .qa-stage { position: relative; height: 240px; padding: 16px; background: #fff; border-radius: 16px; overflow: hidden; }
  .qa-dim {
    position: absolute; inset: 0;
    background: rgba(25, 31, 40, 0.55);
    display: flex; align-items: center; justify-content: center;
  }
  .qa-dim[hidden] { display: none; }
  .qa-popup {
    width: 210px; padding: 16px; border-radius: 16px; background: #fff; text-align: center;
    box-shadow: 0 12px 32px rgba(0,0,0,0.18);
  }
</style>

<script>
  const dim = document.getElementById('qaDim');
  function openDim() { dim.hidden = false; }
  function closeDim() { dim.hidden = true; }
</script>`,
  },
  {
    id: 'overlay',
    number: '09',
    titleKo: '오버레이',
    titleEn: 'Overlay',
    shortDef: '위에 겹친 층',
    category: '계층 · 전환',
    description:
      '기존 화면 맥락을 유지한 채 그 위 Z축 레이어에 플로팅 툴팁, 드롭다운 메뉴, 시트, 미니 카드 등을 한 겹 더 겹쳐 띄우는 구조 개념입니다.',
    useCases: ['버튼 위 드롭다운·팝오버 메뉴', '지도·이미지 위 플로팅 상태 카드', '코치마크 및 온보딩 툴팁 레이어'],
    qaCheckpoints: [
      {
        title: 'z-index 계층 충돌(Stacking Context) 점검',
        detail: '고정 헤더나 다른 카드의 transform 때문에 오버레이가 뒤로 깔리지 않는지 확인합니다.',
      },
      {
        title: '뷰포트 가장자리 잘림(Clipping) 방지',
        detail: '우측 끝 버튼에서 연 오버레이가 화면 밖으로 잘리지 않도록 정렬 방향을 동적으로 보정합니다.',
      },
      {
        title: '포인터 이벤트 통과(pointer-events) 제어',
        detail: '투명 래퍼가 아래 버튼 클릭을 가로막지 않도록 래퍼는 pointer-events-none, 실제 층만 pointer-events-auto로 둡니다.',
      },
    ],
    reactCode: `import { useState } from 'react';

export function OverlayLayerDemo() {
  const [visible, setVisible] = useState(true);

  return (
    <div className="relative flex h-60 items-center justify-center rounded-2xl border border-[#E5E8EB] bg-[#F8FAFC] p-4">
      <div className="w-48 rounded-2xl border border-[#E5E8EB] bg-white p-4 shadow-sm">
        <p className="text-xs font-semibold text-[#8B95A1]">기본 화면 층 (z-0)</p>
        <p className="mt-1 text-sm font-bold text-[#191F28]">QA마켓 상품 목록</p>
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="mt-3 rounded-lg bg-[#F2F4F6] px-2.5 py-1.5 text-xs font-semibold text-[#191F28]"
        >
          {visible ? '오버레이 숨기기' : '오버레이 띄우기'}
        </button>
      </div>

      {visible && (
        <div className="absolute right-6 top-8 z-20 w-44 rounded-2xl border-2 border-[#3182F6] bg-[#E8F3FF]/95 p-4 shadow-lg backdrop-blur">
          <p className="text-[11px] font-bold text-[#3182F6]">z-20 레이어</p>
          <p className="mt-1 text-sm font-bold text-[#191F28]">위에 한 겹</p>
          <p className="mt-1 text-xs text-[#4E5968]">기존 화면 위에 겹쳐 표시됩니다.</p>
        </div>
      )}
    </div>
  );
}`,
    htmlCode: `<div class="qa-canvas">
  <div class="qa-base-card">기본 화면 층 (z-index: 1)</div>
  <div class="qa-overlay-card">위에 한 겹 (z-index: 20)</div>
</div>

<style>
  .qa-canvas {
    position: relative;
    height: 220px;
    background: #F8FAFC;
    border-radius: 16px;
    border: 1px solid #E5E8EB;
    font-family: Pretendard, sans-serif;
  }
  .qa-base-card {
    position: absolute; left: 24px; top: 44px; z-index: 1;
    width: 180px; height: 120px; padding: 16px;
    border-radius: 16px; border: 1px solid #E5E8EB; background: #FFFFFF;
  }
  .qa-overlay-card {
    position: absolute; right: 24px; top: 28px; z-index: 20;
    width: 180px; height: 120px; padding: 16px;
    border-radius: 16px; border: 2px solid #3182F6;
    background: rgba(232, 243, 255, 0.94);
    box-shadow: 0 12px 28px rgba(49, 130, 246, 0.18);
  }
</style>`,
  },
  {
    id: 'fullscreen',
    number: '10',
    titleKo: '풀스크린',
    titleEn: 'Fullscreen',
    shortDef: '전체 화면',
    category: '계층 · 전환',
    description:
      '상단 네비게이션이나 여백 없이 뷰포트 100% 전체를 영상·사진·몰입형 작업 뷰로 채워 방해 요소를 완전히 제거하는 패턴입니다.',
    useCases: ['동영상 전체 화면 재생기', '상품 이미지 핀치 줌 뷰어', 'QR 스캐너 / 카메라 촬영 화면'],
    qaCheckpoints: [
      {
        title: '명확한 탈출 버튼(닫기/축소) 항상 노출',
        detail: '사용자가 전체 화면에서 빠져나갈 수 있도록 우측 상단 닫기(X) 또는 축소 버튼을 눈에 띄게 유지합니다.',
      },
      {
        title: '모바일 안전 영역(Safe Area) & 100dvh 대응',
        detail: '모바일 브라우저 주소창 높이에 컨트롤러가 잘리지 않도록 h-dvh와 env(safe-area-inset-bottom)을 고려합니다.',
      },
      {
        title: 'ESC 키 종료 및 재생 상태 유지',
        detail: '풀스크린 진입/해제 시 영상 재생 시간이나 슬라이드 인덱스가 초기화되지 않는지 점검합니다.',
      },
    ],
    reactCode: `import { useState } from 'react';

export function FullscreenPlayerDemo() {
  const [isFull, setIsFull] = useState(false);

  return (
    <div
      className={\`relative flex flex-col items-center justify-center overflow-hidden bg-[#191F28] text-white transition-all \${
        isFull ? 'fixed inset-0 z-50 rounded-none' : 'h-60 rounded-2xl'
      }\`}
    >
      <button
        type="button"
        onClick={() => setIsFull((v) => !v)}
        className="absolute right-3 top-3 rounded-lg bg-white/15 px-2.5 py-1 text-xs font-semibold hover:bg-white/25"
      >
        {isFull ? '축소하기' : '전체 화면'}
      </button>

      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/15 text-xl">
        ▶
      </div>
      <p className="mt-3 text-xs text-white/75">QA마켓 브랜드 필름 (01:24)</p>
    </div>
  );
}`,
    htmlCode: `<div id="player" class="qa-player">
  <button type="button" class="qa-player__toggle" onclick="toggleFull()">전체 화면</button>
  <div class="qa-player__play">▶</div>
</div>

<style>
  .qa-player {
    position: relative;
    height: 220px;
    border-radius: 16px;
    background: #191F28;
    color: #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .qa-player.is-fullscreen {
    position: fixed;
    inset: 0;
    height: 100dvh;
    border-radius: 0;
    z-index: 9999;
  }
  .qa-player__toggle {
    position: absolute; top: 12px; right: 12px;
    border: 0; border-radius: 8px; padding: 6px 10px;
    background: rgba(255,255,255,0.16); color: #fff; cursor: pointer;
  }
</style>

<script>
  function toggleFull() {
    document.getElementById('player').classList.toggle('is-fullscreen');
  }
</script>`,
  },
  {
    id: 'splash',
    number: '11',
    titleKo: '스플래시',
    titleEn: 'Splash',
    shortDef: '앱 첫 화면',
    category: '계층 · 전환',
    description:
      '앱이나 웹 서비스를 처음 실행할 때 초기 데이터·인증 상태를 불러오는 짧은 순간 동안 브랜드 아이덴티티를 전달하는 첫 진입 화면입니다.',
    useCases: ['앱 최초 부팅 브랜드 로고 화면', '토큰·세션 초기화 대기 화면', 'PWA 런치 스크린'],
    qaCheckpoints: [
      {
        title: '스플래시 무한 정지(Hang) 방지 타임아웃',
        detail: '네트워크 지연 시 스플래시 화면에 영원히 갇히지 않도록 최대 대기 시간과 에러/재시도 분기를 둡니다.',
      },
      {
        title: '본 화면 전환 시 깜빡임(FOUC) 억제',
        detail: '데이터 로딩 완료 후 부드러운 페이드 아웃 전환으로 레이아웃이 튀지 않도록 점검합니다.',
      },
      {
        title: '과도한 인위적 지연 금지',
        detail: '이미 캐시가 준비된 재방문 사용자에게 불필요한 2~3초 대기 타이머를 강제하지 않는지 확인합니다.',
      },
    ],
    reactCode: `import { useEffect, useState } from 'react';

export function SplashScreenDemo() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (ready) return;
    const timer = window.setTimeout(() => setReady(true), 1600);
    return () => window.clearTimeout(timer);
  }, [ready]);

  return (
    <div className="relative h-64 overflow-hidden rounded-2xl border border-[#E5E8EB] bg-white">
      <div className="flex h-full flex-col items-center justify-center p-4 text-center">
        <p className="text-sm font-bold text-[#191F28]">QA마켓 홈 화면 로드 완료</p>
        <button
          type="button"
          onClick={() => setReady(false)}
          className="mt-3 rounded-xl bg-[#F2F4F6] px-3 py-1.5 text-xs font-semibold text-[#4E5968]"
        >
          스플래시 다시 보기
        </button>
      </div>

      {!ready && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#1A64F2] text-white">
          <span className="text-2xl font-extrabold tracking-tight">QA마켓</span>
          <span className="mt-2 text-xs text-white/80">잠시만 기다려주세요...</span>
        </div>
      )}
    </div>
  );
}`,
    htmlCode: `<div class="qa-app">
  <main class="qa-home">
    <p>QA마켓 홈 화면</p>
    <button type="button" onclick="replaySplash()">스플래시 다시 보기</button>
  </main>
  <div id="splash" class="qa-splash">QA마켓</div>
</div>

<style>
  .qa-app { position: relative; height: 240px; border-radius: 16px; overflow: hidden; background: #fff; }
  .qa-home { height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
  .qa-splash {
    position: absolute; inset: 0;
    background: #1A64F2; color: #FFFFFF;
    display: flex; align-items: center; justify-content: center;
    font-size: 24px; font-weight: 800;
    transition: opacity 0.35s ease;
  }
  .qa-splash.is-hidden { opacity: 0; pointer-events: none; }
</style>

<script>
  function replaySplash() {
    const el = document.getElementById('splash');
    el.classList.remove('is-hidden');
    setTimeout(() => el.classList.add('is-hidden'), 1500);
  }
  replaySplash();
</script>`,
  },
  {
    id: 'onboarding',
    number: '12',
    titleKo: '온보딩',
    titleEn: 'Onboarding',
    shortDef: '처음 안내',
    category: '계층 · 전환',
    description:
      '신규 사용자가 서비스 핵심 가치를 빠르게 이해하고 첫 행동을 완료할 수 있도록 단계별 카드·인디케이터·CTA 버튼으로 안내하는 흐름입니다.',
    useCases: ['첫 로그인 3단계 기능 소개 슬라이드', '관심 상품 저장 및 알림 권한 안내', '초기 맞춤형 취향 선택 위저드'],
    qaCheckpoints: [
      {
        title: '건너뛰기(Skip) 및 뒤로 가기 동선 제공',
        detail: '사용자가 3단계를 모두 보지 않아도 즉시 메인으로 이동하거나 이전 단계로 돌아갈 수 있는지 확인합니다.',
      },
      {
        title: '페이지 인디케이터와 현재 단계 동기화',
        detail: '점(Dot) 개수와 활성 파란 점이 현재 슬라이드 인덱스 및 마지막 버튼 문구(“다음” → “시작하기”)와 일치해야 합니다.',
      },
      {
        title: '재방문 시 중복 노출 방지(저장 상태)',
        detail: '온보딩 완료 후 localStorage 또는 서버 플래그가 기록되어 앱 재실행 시 반복 노출되지 않는지 검증합니다.',
      },
    ],
    reactCode: `import { useState } from 'react';

const STEPS = [
  { title: '관심 상품 저장', desc: '원하는 상품을 찜하고 가격 변동 알림을 받아보세요.' },
  { title: '빠른 배송 추적', desc: '결제부터 문 앞 도착까지 실시간으로 확인하세요.' },
  { title: '안전한 간편 결제', desc: '원터치 결제로 3초 만에 주문을 완료하세요.' },
];

export function OnboardingFlow() {
  const [step, setStep] = useState(0);
  const isLast = step === STEPS.length - 1;

  return (
    <div className="flex flex-col items-center rounded-2xl border border-[#E5E8EB] bg-white p-5 text-center">
      <div className="mb-4 flex h-24 w-full items-center justify-center rounded-xl bg-[#E8F3FF] text-sm font-bold text-[#3182F6]">
        STEP {step + 1} 일러스트
      </div>
      <h3 className="text-base font-bold text-[#191F28]">{STEPS[step].title}</h3>
      <p className="mt-1 text-xs text-[#4E5968]">{STEPS[step].desc}</p>

      <div className="my-4 flex gap-1.5">
        {STEPS.map((_, idx) => (
          <span
            key={idx}
            className={\`h-2 rounded-full transition-all \${
              idx === step ? 'w-5 bg-[#3182F6]' : 'w-2 bg-[#D1D6DB]'
            }\`}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={() => setStep((s) => (isLast ? 0 : s + 1))}
        className="w-full rounded-xl bg-[#3182F6] py-2.5 text-sm font-bold text-white"
      >
        {isLast ? '시작하기' : '다음'}
      </button>
    </div>
  );
}`,
    htmlCode: `<div class="qa-onboard">
  <div id="obTitle" class="qa-onboard__title">관심 상품 저장</div>
  <div class="qa-onboard__dots">
    <span class="dot is-active"></span>
    <span class="dot"></span>
    <span class="dot"></span>
  </div>
  <button type="button" id="obBtn" onclick="nextStep()">다음</button>
</div>

<script>
  const titles = ['관심 상품 저장', '빠른 배송 추적', '안전한 간편 결제'];
  let idx = 0;
  function nextStep() {
    idx = (idx + 1) % titles.length;
    document.getElementById('obTitle').textContent = titles[idx];
    document.getElementById('obBtn').textContent = idx === titles.length - 1 ? '시작하기' : '다음';
    document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('is-active', i === idx));
  }
</script>`,
  },
];
