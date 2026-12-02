import { UiNameItem } from './types';

export const ITEMS_01_30: UiNameItem[] = [
  {
    num: 1,
    code: '01',
    chapter: '01-30',
    subCategory: '버튼',
    nameKo: '버튼',
    nameEn: 'Button',
    summary: '화면에서 가장 핵심적인 다음 행동(CTA)을 유도하는 채워진 기본 버튼입니다.',
    whenToUse: '결제하기, 시작하기, 저장하기 등 한 화면의 대표 액션 1~2곳에 사용합니다.',
    vibePrompt: '모서리가 둥글고 눌림 scale(0.98) 피드백이 있는 프라이머리 버튼(Button)을 만들어줘.',
    reactCode: `<button className="rounded-xl bg-[#3182F6] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-transform hover:bg-[#1B64DA] active:scale-[0.98]">
  시작하기
</button>`,
    htmlCode: `<button class="btn-primary">시작하기</button>
<style>
  .btn-primary {
    padding: 10px 20px; border: 0; border-radius: 12px;
    background: #3182F6; color: #fff; font-weight: 600; cursor: pointer;
    transition: transform .12s ease, background .15s ease;
  }
  .btn-primary:active { transform: scale(0.98); }
</style>`,
    keywords: ['button', 'cta', 'primary', '버튼', '시작하기'],
  },
  {
    num: 2,
    code: '02',
    chapter: '01-30',
    subCategory: '버튼',
    nameKo: '고스트 버튼',
    nameEn: 'Ghost button',
    summary: '배경을 비우고 얇은 테두리만 두어 보조 액션을 조용히 안내하는 버튼입니다.',
    whenToUse: '더 보기, 취소, 이전으로 등 주 버튼 옆에서 시각적 비중을 낮출 때 사용합니다.',
    vibePrompt: '투명 배경에 1px 테두리만 있고 호버 시 연한 회색이 차오르는 고스트 버튼(Ghost button)을 만들어줘.',
    reactCode: `<button className="rounded-xl border border-[#D1D6DB] bg-transparent px-4 py-2 text-sm font-semibold text-[#191F28] transition-colors hover:bg-[#F2F4F6]">
  더 보기
</button>`,
    htmlCode: `<button class="btn-ghost">더 보기</button>
<style>
  .btn-ghost {
    padding: 8px 16px; border-radius: 12px; background: transparent;
    border: 1px solid #D1D6DB; color: #191F28; font-weight: 600; cursor: pointer;
  }
  .btn-ghost:hover { background: #F2F4F6; }
</style>`,
    keywords: ['ghost button', 'outline button', 'secondary', '고스트 버튼', '더 보기'],
  },
  {
    num: 3,
    code: '03',
    chapter: '01-30',
    subCategory: '버튼',
    nameKo: '아이콘 버튼',
    nameEn: 'Icon button',
    summary: '텍스트 없이 직관적인 아이콘만으로 동작을 표현하는 컴팩트한 버튼입니다.',
    whenToUse: '좋아요, 공유, 닫기(X), 북마크 등 좁은 카드나 헤더 액션에 사용합니다.',
    vibePrompt: 'aria-label 접근성을 갖추고 클릭 시 하트가 채워지는 원형 아이콘 버튼(Icon button)을 만들어줘.',
    reactCode: `<button
  type="button"
  aria-label="좋아요"
  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F2F4F6] text-[#F04452] transition hover:bg-[#FFE8EA] active:scale-95"
>
  ♥
</button>`,
    htmlCode: `<button type="button" aria-label="좋아요" class="icon-btn">♥</button>
<style>
  .icon-btn {
    width: 40px; height: 40px; border-radius: 9999px; border: 0;
    background: #F2F4F6; color: #F04452; font-size: 18px; cursor: pointer;
  }
</style>`,
    keywords: ['icon button', 'heart', 'like', '아이콘 버튼'],
  },
  {
    num: 4,
    code: '04',
    chapter: '01-30',
    subCategory: '버튼',
    nameKo: '플로팅 버튼',
    nameEn: 'Floating button (FAB)',
    summary: '화면 우측 하단에 떠서 스크롤과 무관하게 언제든 핵심 생성 액션을 실행합니다.',
    whenToUse: '글쓰기(+), 새 일정 추가, 빠른 채팅 문의 등 화면 최우선 단일 액션에 사용합니다.',
    vibePrompt: '우측 하단에 고정되어 그림자가 은은하게 떠 있는 원형 플로팅 액션 버튼(FAB)을 만들어줘.',
    reactCode: `<button
  type="button"
  aria-label="새 글 작성"
  className="fixed bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#3182F6] text-2xl font-bold text-white shadow-lg shadow-[#3182F6]/30 transition hover:-translate-y-0.5"
>
  +
</button>`,
    htmlCode: `<button aria-label="새 글 작성" class="fab">+</button>
<style>
  .fab {
    position: fixed; right: 24px; bottom: 24px; width: 56px; height: 56px;
    border-radius: 9999px; border: 0; background: #3182F6; color: #fff;
    font-size: 24px; box-shadow: 0 12px 24px rgba(49,130,246,.32); cursor: pointer;
  }
</style>`,
    keywords: ['fab', 'floating button', 'floating action button', '플로팅 버튼'],
  },
  {
    num: 5,
    code: '05',
    chapter: '01-30',
    subCategory: '버튼',
    nameKo: '플로팅 vs 하단 고정',
    nameEn: 'Floating vs Sticky',
    isVsPair: true,
    vsLeft: '플로팅 (Floating)',
    vsRight: '하단 고정 (Sticky)',
    summary: '플로팅은 둥근 버튼이 콘텐츠 위에 떠 있고, 하단 고정은 바 형태로 뷰포트 바닥을 채웁니다.',
    whenToUse: '보조 생성 액션은 플로팅, 구매하기·다음 단계 같은 풀와이드 CTA는 하단 고정을 씁니다.',
    vibePrompt: '구매 페이지 바닥에 전체 너비로 붙어 있는 하단 고정(Sticky) CTA 바를 구현해줘.',
    reactCode: `<div className="sticky bottom-0 border-t border-[#E5E8EB] bg-white/95 p-3 backdrop-blur">
  <button className="w-full rounded-xl bg-[#3182F6] py-3 text-sm font-bold text-white">
    구매하기 · 29,000원
  </button>
</div>`,
    htmlCode: `<div class="sticky-cta">
  <button>구매하기 · 29,000원</button>
</div>
<style>
  .sticky-cta { position: sticky; bottom: 0; padding: 12px; background: rgba(255,255,255,.95); border-top: 1px solid #E5E8EB; }
  .sticky-cta button { width: 100%; padding: 12px; border: 0; border-radius: 12px; background: #3182F6; color: #fff; font-weight: 700; }
</style>`,
    keywords: ['floating', 'sticky', 'bottom cta', '플로팅', '하단 고정'],
  },
  {
    num: 6,
    code: '06',
    chapter: '01-30',
    subCategory: '버튼',
    nameKo: '세그먼트 컨트롤',
    nameEn: 'Segmented control',
    summary: '연결된 트랙 안에서 2~4개의 보기 모드나 기간을 즉시 전환하는 알약형 선택기입니다.',
    whenToUse: '일/주/월 차트 전환, 리스트/지도 보기 전환처럼 즉각적인 뷰 변경에 적합합니다.',
    vibePrompt: '일·주·월 옵션을 부드럽게 전환하는 iOS/Toss 스타일의 세그먼트 컨트롤(Segmented control)을 만들어줘.',
    reactCode: `<div className="inline-flex rounded-xl bg-[#F2F4F6] p-1">
  {['일', '주', '월'].map((tab, idx) => (
    <button
      key={tab}
      className={\`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition \${idx === 0 ? 'bg-white text-[#191F28] shadow-sm' : 'text-[#6B7684]'}\`}
    >
      {tab}
    </button>
  ))}
</div>`,
    htmlCode: `<div class="segmented" role="tablist">
  <button class="active">일</button>
  <button>주</button>
  <button>월</button>
</div>
<style>
  .segmented { display: inline-flex; padding: 4px; background: #F2F4F6; border-radius: 12px; gap: 4px; }
  .segmented button { border: 0; background: transparent; padding: 6px 14px; border-radius: 8px; font-weight: 600; color: #6B7684; }
  .segmented button.active { background: #fff; color: #191F28; box-shadow: 0 1px 3px rgba(0,0,0,.08); }
</style>`,
    keywords: ['segmented control', 'toggle group', '세그먼트 컨트롤'],
  },
  {
    num: 7,
    code: '07',
    chapter: '01-30',
    subCategory: '버튼',
    nameKo: '칩',
    nameEn: 'Chip',
    summary: '필터 조건, 카테고리 선택, 태그 상태를 압축해 보여주는 알약 모양 인터랙티브 버튼입니다.',
    whenToUse: '전체/디자인/개발 필터링이나 관심사 다중 선택 UI에 사용합니다.',
    vibePrompt: '선택 여부에 따라 배경과 테두리 색이 바뀌는 필터용 칩(Chip) 목록을 만들어줘.',
    reactCode: `<div className="flex flex-wrap gap-2">
  {['전체', '디자인', '개발'].map((label, i) => (
    <button
      key={label}
      className={\`rounded-full px-3.5 py-1.5 text-xs font-semibold transition \${i === 0 ? 'bg-[#191F28] text-white' : 'border border-[#E5E8EB] bg-white text-[#4E5968]'}\`}
    >
      {label}
    </button>
  ))}
</div>`,
    htmlCode: `<div class="chips">
  <button class="chip active">전체</button>
  <button class="chip">디자인</button>
  <button class="chip">개발</button>
</div>
<style>
  .chips { display: flex; gap: 8px; }
  .chip { padding: 6px 14px; border-radius: 9999px; border: 1px solid #E5E8EB; background: #fff; font-size: 12px; font-weight: 600; }
  .chip.active { background: #191F28; color: #fff; border-color: #191F28; }
</style>`,
    keywords: ['chip', 'filter chip', 'pill', '칩'],
  },
  {
    num: 8,
    code: '08',
    chapter: '01-30',
    subCategory: '선택',
    nameKo: '토글 vs 체크박스',
    nameEn: 'Toggle vs Checkbox',
    isVsPair: true,
    vsLeft: '토글 (Toggle)',
    vsRight: '체크박스 (Checkbox)',
    summary: '토글은 누르자마자 설정이 즉시 반영되고, 체크박스는 선택 후 저장/제출 버튼을 눌러 확정합니다.',
    whenToUse: '알림 ON/OFF·다크모드는 토글, 약관 동의·다중 항목 선택 폼에는 체크박스를 사용합니다.',
    vibePrompt: '즉시 반영되는 스위치형 토글(Toggle)과 폼 제출용 체크박스(Checkbox)를 비교해서 구현해줘.',
    reactCode: `<div className="flex items-center gap-4">
  <button role="switch" aria-checked="true" className="h-6 w-11 rounded-full bg-[#3182F6] p-0.5">
    <span className="block h-5 w-5 translate-x-5 rounded-full bg-white shadow transition-transform" />
  </button>
  <label className="inline-flex items-center gap-2 text-sm font-medium">
    <input type="checkbox" defaultChecked className="h-4 w-4 accent-[#3182F6]" />
    선택 확정
  </label>
</div>`,
    htmlCode: `<label class="switch">
  <input type="checkbox" checked /> 알림 켜기 (즉시 반영)
</label>
<label>
  <input type="checkbox" /> 마케팅 수신 동의 (저장 시 반영)
</label>`,
    keywords: ['toggle', 'switch', 'checkbox', '토글', '체크박스'],
  },
  {
    num: 9,
    code: '09',
    chapter: '01-30',
    subCategory: '선택',
    nameKo: '라디오 vs 체크박스',
    nameEn: 'Radio vs Checkbox',
    isVsPair: true,
    vsLeft: '라디오 (Radio)',
    vsRight: '체크박스 (Checkbox)',
    summary: '라디오 버튼은 여러 선택지 중 단 하나만 고를 때, 체크박스는 여러 개를 동시에 고를 때 씁니다.',
    whenToUse: '결제 수단 선택(단일)은 라디오, 추가 옵션 선택(다중)은 체크박스를 사용합니다.',
    vibePrompt: '단일 선택용 라디오 버튼(Radio) 그룹과 다중 선택용 체크박스(Checkbox) 그룹을 깔끔하게 구현해줘.',
    reactCode: `<div className="grid grid-cols-2 gap-4 text-sm">
  <fieldset className="space-y-1.5">
    <label className="flex items-center gap-2"><input type="radio" name="pay" defaultChecked className="accent-[#3182F6]" /> 카드</label>
    <label className="flex items-center gap-2"><input type="radio" name="pay" className="accent-[#3182F6]" /> 계좌이체</label>
  </fieldset>
  <fieldset className="space-y-1.5">
    <label className="flex items-center gap-2"><input type="checkbox" defaultChecked className="accent-[#3182F6]" /> 선물 포장</label>
    <label className="flex items-center gap-2"><input type="checkbox" className="accent-[#3182F6]" /> 영수증</label>
  </fieldset>
</div>`,
    htmlCode: `<fieldset>
  <legend>단일 선택(Radio)</legend>
  <label><input type="radio" name="opt" checked /> 옵션 A</label>
  <label><input type="radio" name="opt" /> 옵션 B</label>
</fieldset>`,
    keywords: ['radio', 'checkbox', 'single select', 'multi select', '라디오', '체크박스'],
  },
  {
    num: 10,
    code: '10',
    chapter: '01-30',
    subCategory: '선택',
    nameKo: '드롭다운 vs 피커',
    nameEn: 'Dropdown vs Picker',
    isVsPair: true,
    vsLeft: '드롭다운 (Dropdown)',
    vsRight: '피커 (Picker)',
    summary: '드롭다운은 클릭 시 목록이 아래로 펼쳐지고, 피커는 모바일 휠/슬롯을 굴려 값을 고릅니다.',
    whenToUse: '웹의 국가·정렬 선택은 드롭다운, 모바일 시간·지역·날짜 선택은 휠 피커가 직관적입니다.',
    vibePrompt: '데스크톱용 드롭다운(Dropdown) 메뉴와 모바일 스냅 스크롤 휠 피커(Picker)를 구현해줘.',
    reactCode: `<div className="flex items-center gap-4">
  <select className="rounded-xl border border-[#D1D6DB] bg-white px-3 py-2 text-sm font-medium">
    <option>부산</option>
    <option>서울</option>
    <option>제주</option>
  </select>
  <div className="h-20 w-24 snap-y snap-mandatory overflow-y-auto rounded-xl border border-[#E5E8EB] text-center text-xs">
    {['제주', '강릉', '여수'].map((city) => (
      <div key={city} className="snap-center py-2 font-semibold">{city}</div>
    ))}
  </div>
</div>`,
    htmlCode: `<select class="dropdown">
  <option>부산</option><option>서울</option><option>제주</option>
</select>`,
    keywords: ['dropdown', 'select', 'picker', 'wheel picker', '드롭다운', '피커'],
  },
  {
    num: 11,
    code: '11',
    chapter: '01-30',
    subCategory: '선택',
    nameKo: '슬라이더',
    nameEn: 'Slider',
    summary: '트랙 위의 손잡이(Thumb)를 좌우로 끌어 연속적인 단일 수치를 조절하는 컨트롤입니다.',
    whenToUse: '음량, 밝기, 재생 위치, 투명도처럼 즉각적인 수치 조절이 필요할 때 사용합니다.',
    vibePrompt: '현재 값 툴팁이 표시되는 커스텀 스타일 슬라이더(Slider) 컴포넌트를 만들어줘.',
    reactCode: `<div className="w-full space-y-1">
  <div className="flex justify-between text-xs font-semibold text-[#4E5968]">
    <span>볼륨</span><span className="text-[#3182F6]">65%</span>
  </div>
  <input type="range" min={0} max={100} defaultValue={65} className="w-full accent-[#3182F6]" />
</div>`,
    htmlCode: `<input type="range" min="0" max="100" value="65" style="width:100%; accent-color:#3182F6;" />`,
    keywords: ['slider', 'range input', '슬라이더'],
  },
  {
    num: 12,
    code: '12',
    chapter: '01-30',
    subCategory: '선택',
    nameKo: '범위 슬라이더',
    nameEn: 'Range slider',
    summary: '두 개의 손잡이로 최솟값과 최댓값 구간을 동시에 지정하는 슬라이더입니다.',
    whenToUse: '가격대 필터(1만~5만원), 평수, 연봉 범위 설정 등 구간 필터링에 적합합니다.',
    vibePrompt: '최소·최대 두 개의 핸들로 가격 구간을 설정하는 범위 슬라이더(Range slider)를 구현해줘.',
    reactCode: `<div className="space-y-2">
  <div className="relative h-2 rounded-full bg-[#E5E8EB]">
    <div className="absolute left-[20%] right-[30%] h-full rounded-full bg-[#3182F6]" />
    <span className="absolute left-[20%] top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#3182F6] bg-white shadow" />
    <span className="absolute right-[30%] top-1/2 h-4 w-4 translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#3182F6] bg-white shadow" />
  </div>
  <div className="flex justify-between text-xs text-[#6B7684]"><span>20,000원</span><span>70,000원</span></div>
</div>`,
    htmlCode: `<div class="range-track"><div class="range-fill"></div></div>`,
    keywords: ['range slider', 'dual slider', '범위 슬라이더'],
  },
  {
    num: 13,
    code: '13',
    chapter: '01-30',
    subCategory: '선택',
    nameKo: '수량 스테퍼',
    nameEn: 'Stepper',
    summary: '마이너스(-)와 플러스(+) 버튼으로 숫자를 1씩 정확하게 증감시키는 입력기입니다.',
    whenToUse: '장바구니 상품 수량, 숙박 인원 수, 티켓 매수처럼 작은 정수 조절에 씁니다.',
    vibePrompt: '최소값(1)에서 마이너스가 비활성화되는 장바구니 수량 스테퍼(Stepper)를 만들어줘.',
    reactCode: `<div className="inline-flex items-center gap-3 rounded-xl border border-[#E5E8EB] bg-white px-2.5 py-1.5">
  <button className="h-6 w-6 rounded-lg bg-[#F2F4F6] text-sm font-bold">−</button>
  <span className="min-w-[1.5rem] text-center text-sm font-bold tabular-nums">1</span>
  <button className="h-6 w-6 rounded-lg bg-[#F2F4F6] text-sm font-bold">+</button>
</div>`,
    htmlCode: `<div class="stepper">
  <button>−</button><span>1</span><button>+</button>
</div>`,
    keywords: ['stepper', 'quantity', 'counter', '수량 스테퍼', '스테퍼'],
  },
  {
    num: 14,
    code: '14',
    chapter: '01-30',
    subCategory: '선택',
    nameKo: '별점',
    nameEn: 'Rating',
    summary: '별 아이콘 5개로 만족도 점수를 시각적으로 표시하거나 평가 입력을 받는 컴포넌트입니다.',
    whenToUse: '상품 리뷰 평점, 배달/강의 만족도 평가 입력 UI에 사용합니다.',
    vibePrompt: '마우스를 올리면 미리 색이 차고 클릭 시 점수가 확정되는 5점 별점(Rating) 컴포넌트를 만들어줘.',
    reactCode: `<div className="flex items-center gap-1" role="radiogroup" aria-label="별점">
  {[1, 2, 3, 4, 5].map((star) => (
    <button key={star} className={\`text-xl \${star <= 4 ? 'text-amber-400' : 'text-[#D1D6DB]'}\`}>★</button>
  ))}
</div>`,
    htmlCode: `<div class="rating">★★★★☆</div>`,
    keywords: ['rating', 'stars', 'review', '별점'],
  },
  {
    num: 15,
    code: '15',
    chapter: '01-30',
    subCategory: '선택',
    nameKo: '캘린더',
    nameEn: 'Calendar',
    summary: '월간 날짜 격자에서 특정 날짜나 기간(시작일~종료일)을 직관적으로 고르는 UI입니다.',
    whenToUse: '예약 날짜 선택, 일정 관리, 기간 조회 필터에 사용합니다.',
    vibePrompt: '오늘 날짜가 강조되고 클릭으로 날짜를 선택할 수 있는 미니 캘린더(Calendar) 컴포넌트를 만들어줘.',
    reactCode: `<div className="w-64 rounded-2xl border border-[#E5E8EB] bg-white p-3">
  <div className="mb-2 flex items-center justify-between text-xs font-bold"><span>2026년 12월</span></div>
  <div className="grid grid-cols-7 gap-1 text-center text-[11px]">
    {Array.from({ length: 14 }, (_, i) => (
      <button key={i} className={\`rounded-lg py-1 \${i === 6 ? 'bg-[#3182F6] font-bold text-white' : 'hover:bg-[#F2F4F6]'}\`}>{i + 1}</button>
    ))}
  </div>
</div>`,
    htmlCode: `<input type="date" class="calendar-input" />`,
    keywords: ['calendar', 'datepicker', '캘린더', '달력'],
  },
  {
    num: 16,
    code: '16',
    chapter: '01-30',
    subCategory: '입력',
    nameKo: '텍스트 필드',
    nameEn: 'Text field',
    summary: '사용자가 한 줄의 텍스트(이름, 이메일, 제목 등)를 입력하는 가장 기본 입력창입니다.',
    whenToUse: '로그인, 회원가입, 프로필 수정 등 모든 단일 행 텍스트 입력에 사용합니다.',
    vibePrompt: '포커스 시 파란색 링이 선명하게 표시되는 깔끔한 텍스트 필드(Text field)를 만들어줘.',
    reactCode: `<input
  type="text"
  placeholder="이름을 입력하세요"
  className="w-full rounded-xl border border-[#D1D6DB] bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#3182F6] focus:ring-2 focus:ring-[#3182F6]/20"
/>`,
    htmlCode: `<input type="text" placeholder="이름을 입력하세요" class="text-field" />`,
    keywords: ['text field', 'input', 'textbox', '텍스트 필드'],
  },
  {
    num: 17,
    code: '17',
    chapter: '01-30',
    subCategory: '입력',
    nameKo: '플로팅 라벨',
    nameEn: 'Floating label',
    summary: '입력창을 누르거나 값이 채워지면 안내 라벨이 위쪽 테두리로 부드럽게 올라가는 입력창입니다.',
    whenToUse: '공간을 절약하면서도 입력 중인 항목 이름을 항상 보여주고 싶을 때 씁니다.',
    vibePrompt: 'peer 포커스 시 placeholder 라벨이 상단으로 작아지며 이동하는 플로팅 라벨(Floating label)을 만들어줘.',
    reactCode: `<div className="relative">
  <input id="email" type="email" placeholder=" " className="peer w-full rounded-xl border border-[#D1D6DB] px-3.5 pb-2 pt-5 text-sm outline-none focus:border-[#3182F6]" />
  <label htmlFor="email" className="pointer-events-none absolute left-3.5 top-3.5 text-xs text-[#8B95A1] transition-all peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-[#3182F6] peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[10px]">
    이메일
  </label>
</div>`,
    htmlCode: `<div class="float-field"><input placeholder=" " /><label>이메일</label></div>`,
    keywords: ['floating label', 'material input', '플로팅 라벨'],
  },
  {
    num: 18,
    code: '18',
    chapter: '01-30',
    subCategory: '입력',
    nameKo: '플레이스홀더',
    nameEn: 'Placeholder',
    summary: '입력 전 빈 칸 안에 흐리게 표시되어 올바른 입력 예시나 형식을 힌트로 알려주는 문구입니다.',
    whenToUse: '입력 포맷 예시("예: hong@example.com")를 가볍게 안내할 때 사용합니다. 라벨 대체는 금물입니다.',
    vibePrompt: '연한 회색 힌트 예시 문구가 담긴 입력창과 올바른 플레이스홀더(Placeholder) UX 가이드를 적용해줘.',
    reactCode: `<input
  type="text"
  placeholder="예) 010-1234-5678"
  className="w-full rounded-xl border border-[#E5E8EB] bg-[#F9FAFB] px-3.5 py-2.5 text-sm placeholder:text-[#8B95A1]"
/>`,
    htmlCode: `<input type="text" placeholder="이름을 입력하세요" />`,
    keywords: ['placeholder', 'hint text', '플레이스홀더'],
  },
  {
    num: 19,
    code: '19',
    chapter: '01-30',
    subCategory: '입력',
    nameKo: '텍스트 영역',
    nameEn: 'Textarea',
    summary: '후기, 문의 내용, 자기소개처럼 여러 줄의 긴 문장을 입력할 수 있는 확장형 입력 상자입니다.',
    whenToUse: '2줄 이상 입력이 필요한 댓글, 메모, 상세 설명 폼에 사용합니다.',
    vibePrompt: '세로 크기 조절이 가능하고 여유로운 줄 간격을 가진 텍스트 영역(Textarea)을 만들어줘.',
    reactCode: `<textarea
  rows={3}
  placeholder="자세한 내용을 입력해 주세요"
  className="w-full resize-y rounded-xl border border-[#D1D6DB] p-3 text-sm leading-relaxed outline-none focus:border-[#3182F6]"
/>`,
    htmlCode: `<textarea rows="3" placeholder="자세한 내용을 입력해 주세요"></textarea>`,
    keywords: ['textarea', 'multiline', '텍스트 영역'],
  },
  {
    num: 20,
    code: '20',
    chapter: '01-30',
    subCategory: '입력',
    nameKo: '검색창',
    nameEn: 'Search bar',
    summary: '돋보기 아이콘, 단축키 힌트, 원클릭 지우기(X) 버튼이 결합된 탐색 전용 입력창입니다.',
    whenToUse: '헤더 통합 검색, 목록 필터링, 지도·쇼핑 검색 상단에 배치합니다.',
    vibePrompt: '왼쪽 돋보기 아이콘과 입력 시 나타나는 지우기(X) 버튼이 포함된 검색창(Search bar)을 만들어줘.',
    reactCode: `<div className="flex items-center gap-2 rounded-full bg-[#F2F4F6] px-4 py-2">
  <span className="text-[#8B95A1]">🔍</span>
  <input type="search" placeholder="무엇을 찾고 계세요?" className="w-full bg-transparent text-sm outline-none" />
</div>`,
    htmlCode: `<div class="search-bar"><span>🔍</span><input type="search" placeholder="검색어 입력" /></div>`,
    keywords: ['search bar', 'search input', '검색창'],
  },
  {
    num: 21,
    code: '21',
    chapter: '01-30',
    subCategory: '입력',
    nameKo: '자동완성',
    nameEn: 'Autocomplete',
    summary: '타이핑하는 즉시 일치하는 추천 검색어나 주소를 아래 목록으로 띄워 입력 속도를 높입니다.',
    whenToUse: '도시·역 검색, 해시태그, 사용자 멘션(@), 주소 검색에 활용합니다.',
    vibePrompt: '입력 키워드와 일치하는 부분이 강조되는 자동완성(Autocomplete) 드롭다운을 구현해줘.',
    reactCode: `<div className="relative w-64">
  <input defaultValue="서울" className="w-full rounded-xl border border-[#3182F6] px-3 py-2 text-sm" />
  <ul className="mt-1 rounded-xl border border-[#E5E8EB] bg-white p-1 shadow-lg text-xs">
    <li className="rounded-lg bg-[#E8F3FF] px-2.5 py-1.5 font-semibold text-[#3182F6]">서울특별시 강남구</li>
    <li className="rounded-lg px-2.5 py-1.5 hover:bg-[#F2F4F6]">서울특별시 마포구</li>
  </ul>
</div>`,
    htmlCode: `<input list="cities" /><datalist id="cities"><option value="서울 강남구" /><option value="서울 마포구" /></datalist>`,
    keywords: ['autocomplete', 'typeahead', 'autosuggest', '자동완성'],
  },
  {
    num: 22,
    code: '22',
    chapter: '01-30',
    subCategory: '입력',
    nameKo: '인증번호 입력',
    nameEn: 'OTP input',
    summary: '4~6자리 숫자를 한 칸씩 분리해 보여주고 입력 시 자동으로 다음 칸으로 포커스가 이동합니다.',
    whenToUse: 'SMS 문자 인증, 이메일 보안 코드, 2단계 인증(2FA) 화면에 사용합니다.',
    vibePrompt: '숫자 1자리 입력 시 다음 칸으로 자동 포커스되고 붙여넣기를 지원하는 OTP 입력(OTP input)을 만들어줘.',
    reactCode: `<div className="flex gap-2">
  {['4', '8', '', ''].map((val, i) => (
    <input
      key={i}
      maxLength={1}
      defaultValue={val}
      inputMode="numeric"
      className="h-12 w-10 rounded-xl border-2 border-[#D1D6DB] text-center text-lg font-bold focus:border-[#3182F6] focus:outline-none"
    />
  ))}
</div>`,
    htmlCode: `<div class="otp-group"><input maxlength="1" /><input maxlength="1" /><input maxlength="1" /><input maxlength="1" /></div>`,
    keywords: ['otp', 'otp input', 'verification code', 'pin', '인증번호 입력'],
  },
  {
    num: 23,
    code: '23',
    chapter: '01-30',
    subCategory: '입력',
    nameKo: '파일 드롭존',
    nameEn: 'Dropzone',
    summary: '점선 테두리 영역에 파일을 끌어다 놓거나(Drag & Drop) 클릭해 업로드하는 영역입니다.',
    whenToUse: '이미지 첨부, PDF 제출, 이력서·문서 대량 업로드 화면에 사용합니다.',
    vibePrompt: '드래그 오버 시 파란 테두리로 강조되는 점선 파일 드롭존(Dropzone) 컴포넌트를 만들어줘.',
    reactCode: `<label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#D1D6DB] bg-[#F9FAFB] p-6 text-center transition hover:border-[#3182F6] hover:bg-[#E8F3FF]/40">
  <span className="text-lg">↑</span>
  <span className="mt-1 text-xs font-semibold text-[#4E5968]">파일을 끌어오거나 클릭하세요</span>
  <input type="file" className="hidden" />
</label>`,
    htmlCode: `<label class="dropzone">파일 업로드<input type="file" hidden /></label>`,
    keywords: ['dropzone', 'file upload', 'drag and drop', '파일 드롭존'],
  },
  {
    num: 24,
    code: '24',
    chapter: '01-30',
    subCategory: '입력',
    nameKo: '헬퍼 텍스트',
    nameEn: 'Helper text',
    summary: '입력창 바로 아래에 규칙이나 주의사항을 조용한 회색 글씨로 안내하는 보조 문구입니다.',
    whenToUse: '"8자 이상 영문+숫자 조합"처럼 오류 발생 전 미리 기준을 알려줄 때 사용합니다.',
    vibePrompt: '입력창 하단에 aria-describedby로 연결된 헬퍼 텍스트(Helper text)를 배치해줘.',
    reactCode: `<div className="space-y-1">
  <input type="password" aria-describedby="pw-help" className="w-full rounded-xl border border-[#D1D6DB] px-3 py-2 text-sm" />
  <p id="pw-help" className="text-xs text-[#6B7684]">영문, 숫자 포함 8자 이상 입력하세요</p>
</div>`,
    htmlCode: `<input type="password" /><small style="color:#6B7684;">8자 이상 입력하세요</small>`,
    keywords: ['helper text', 'hint', 'assistive text', '헬퍼 텍스트'],
  },
  {
    num: 25,
    code: '25',
    chapter: '01-30',
    subCategory: '입력',
    nameKo: '오류 메시지',
    nameEn: 'Error message',
    summary: '잘못된 입력값의 원인과 해결 방법을 빨간색 테두리·아이콘과 함께 즉시 알리는 문구입니다.',
    whenToUse: '이메일 형식 오류, 필수 항목 누락 등 인라인 유효성 검증 실패 시 노출합니다.',
    vibePrompt: '빨간 테두리와 느낌표 아이콘으로 수정 방법을 알려주는 인라인 오류 메시지(Error message)를 구현해줘.',
    reactCode: `<div className="space-y-1">
  <input aria-invalid="true" defaultValue="abc@" className="w-full rounded-xl border-2 border-[#F04452] bg-[#FFF5F6] px-3 py-2 text-sm" />
  <p role="alert" className="text-xs font-semibold text-[#F04452]">! 올바른 이메일 형식이 아니에요</p>
</div>`,
    htmlCode: `<input class="error" /><p class="err-msg">! 이메일 형식이 아니에요</p>`,
    keywords: ['error message', 'inline error', 'validation', '오류 메시지'],
  },
  {
    num: 26,
    code: '26',
    chapter: '01-30',
    subCategory: '입력',
    nameKo: '글자 수 카운터',
    nameEn: 'Character counter',
    summary: '현재 입력한 글자 수와 최대 허용 글자 수(예: 24 / 100)를 실시간으로 보여줍니다.',
    whenToUse: '자기소개, 한줄평, SNS 게시물, SMS 문자 작성처럼 길이 제한이 있을 때 필수입니다.',
    vibePrompt: '최대 글자 수에 가까워지면 강조색으로 변하는 글자 수 카운터(Character counter)를 만들어줘.',
    reactCode: `<div className="space-y-1">
  <textarea maxLength={100} className="w-full rounded-xl border border-[#D1D6DB] p-2.5 text-sm" />
  <div className="text-right text-xs font-medium tabular-nums text-[#8B95A1]">24 / 100</div>
</div>`,
    htmlCode: `<textarea maxlength="100"></textarea><div class="counter">24 / 100</div>`,
    keywords: ['character counter', 'maxlength', '글자 수 카운터'],
  },
  {
    num: 27,
    code: '27',
    chapter: '01-30',
    subCategory: '입력',
    nameKo: '태그 입력',
    nameEn: 'Tag input',
    summary: '단어를 입력하고 Enter를 누르면 삭제 가능한 칩(×) 형태로 바뀌어 여러 키워드를 등록합니다.',
    whenToUse: '블로그 태그, 보유 기술 스택, 이메일 수신자 추가 UI에 활용합니다.',
    vibePrompt: 'Enter로 태그를 추가하고 × 버튼이나 Backspace로 삭제할 수 있는 태그 입력(Tag input)을 만들어줘.',
    reactCode: `<div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#D1D6DB] bg-white p-2">
  {['디자인', '개발'].map((tag) => (
    <span key={tag} className="inline-flex items-center gap-1 rounded-lg bg-[#E8F3FF] px-2 py-1 text-xs font-semibold text-[#3182F6]">
      {tag} <button type="button">×</button>
    </span>
  ))}
  <input placeholder="태그 입력" className="min-w-[80px] flex-1 text-xs outline-none" />
</div>`,
    htmlCode: `<div class="tag-input"><span class="tag">디자인 ×</span><input placeholder="태그 입력" /></div>`,
    keywords: ['tag input', 'chips input', 'token input', '태그 입력'],
  },
  {
    num: 28,
    code: '28',
    chapter: '01-30',
    subCategory: '가입',
    nameKo: '약관 동의',
    nameEn: 'Terms agreement',
    summary: '전체 동의와 필수/선택 개별 약관을 계층적으로 묶어 가입 전환 마찰을 줄이는 체크리스트입니다.',
    whenToUse: '회원가입, 결제 동의, 본인확인 직전 단계에서 사용합니다.',
    vibePrompt: '전체 동의 체크 시 하위 필수·선택 약관이 연동되고 필수 항목만 체크돼도 다음 버튼이 활성화되는 약관 동의 UI를 만들어줘.',
    reactCode: `<div className="space-y-2 rounded-2xl border border-[#E5E8EB] bg-white p-4 text-sm">
  <label className="flex items-center gap-2 border-b border-[#F2F4F6] pb-2 font-bold">
    <input type="checkbox" className="accent-[#3182F6]" /> 약관 전체 동의
  </label>
  <label className="flex items-center gap-2 text-xs text-[#4E5968]"><input type="checkbox" /> [필수] 서비스 이용약관</label>
  <label className="flex items-center gap-2 text-xs text-[#8B95A1]"><input type="checkbox" /> [선택] 마케팅 알림 수신</label>
</div>`,
    htmlCode: `<div class="terms"><label><input type="checkbox" /> 전체 동의</label></div>`,
    keywords: ['terms agreement', 'consent', 'checkbox group', '약관 동의'],
  },
  {
    num: 29,
    code: '29',
    chapter: '01-30',
    subCategory: '가입',
    nameKo: '간편 로그인',
    nameEn: 'Social login',
    summary: '카카오, 구글, 애플, 이메일 등 익숙한 계정으로 1~2초 만에 가입·로그인을 끝내는 버튼 묶음입니다.',
    whenToUse: '신규 유저 온보딩 이탈률을 낮추고 비밀번호 입력 피로를 줄일 때 사용합니다.',
    vibePrompt: '카카오/구글/애플 브랜드 가이드라인 컬러를 지킨 원클릭 간편 로그인(Social login) 버튼 그룹을 만들어줘.',
    reactCode: `<div className="space-y-2">
  <button className="w-full rounded-xl bg-[#FEE500] py-2.5 text-sm font-bold text-[#191919]">카카오로 3초 만에 시작</button>
  <button className="w-full rounded-xl border border-[#E5E8EB] bg-white py-2.5 text-sm font-semibold text-[#191F28]">이메일로 시작</button>
</div>`,
    htmlCode: `<button class="kakao">카카오로 시작</button><button class="email">이메일로 시작</button>`,
    keywords: ['social login', 'oauth', 'kakao', 'google', '간편 로그인'],
  },
  {
    num: 30,
    code: '30',
    chapter: '01-30',
    subCategory: '가입',
    nameKo: '단계 표시',
    nameEn: 'Step indicator',
    summary: '전체 몇 단계 중 현재 어디쯤 왔는지 번호와 연결선으로 보여주어 이탈을 방지하는 내비게이션입니다.',
    whenToUse: '3~5단계로 나뉜 회원가입, 주문·결제, 설문, 대출 신청 플로우 상단에 씁니다.',
    vibePrompt: '완료/진행중/대기 상태가 명확하게 구분되는 1-2-3 단계 표시(Step indicator) 컴포넌트를 만들어줘.',
    reactCode: `<ol className="flex items-center gap-2">
  {[1, 2, 3].map((step) => (
    <li key={step} className="flex items-center gap-2">
      <span className={\`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold \${step <= 2 ? 'bg-[#3182F6] text-white' : 'bg-[#F2F4F6] text-[#8B95A1]'}\`}>
        {step}
      </span>
      {step < 3 && <span className="h-0.5 w-6 bg-[#E5E8EB]" />}
    </li>
  ))}
</ol>`,
    htmlCode: `<ol class="steps"><li class="done">1</li><li class="current">2</li><li>3</li></ol>`,
    keywords: ['step indicator', 'stepper', 'wizard', '단계 표시'],
  },
];
