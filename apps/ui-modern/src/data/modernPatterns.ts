export type PatternId =
  | '01'
  | '02'
  | '03'
  | '04'
  | '05'
  | '06'
  | '07'
  | '08'
  | '09';

export interface DesignTokenDiff {
  label: string;
  before: string;
  after: string;
}

export interface ModernPattern {
  id: PatternId;
  slug: string;
  titleKo: string;
  titleEn: string;
  tagline: string;
  description: string;
  beforeIssues: string[];
  afterBenefits: string[];
  tokens: DesignTokenDiff[];
  uxChecklist: string[];
  reactCode: string;
  htmlCode: string;
}

export const MODERN_PATTERNS: ModernPattern[] = [
  {
    id: '01',
    slug: 'white-space',
    titleKo: '넉넉한 여백',
    titleEn: 'White space',
    tagline: '요소 간 숨 쉴 공간을 확보해 정보의 밀도를 낮추고 신뢰감을 높입니다.',
    description:
      '여백은 빈 공간이 아니라 콘텐츠를 돋보이게 하는 능동적인 레이아웃 장치입니다. 타이트한 패딩과 좁은 줄 간격은 화면을 답답하고 저가형 툴처럼 보이게 만들지만, 카드 내부 패딩과 요소 간 간격을 넉넉히 주면 시선 흐름이 자연스러워지고 핵심 CTA가 즉시 눈에 들어옵니다.',
    beforeIssues: [
      '패딩(8px)과 요소 간 간격(6px)이 좁아 텍스트와 버튼이 서로 부딪힘',
      '컨테이너 가장자리에 콘텐츠가 붙어 시각적 피로감 유발',
    ],
    afterBenefits: [
      '24px~28px 이상의 넉넉한 내부 패딩으로 안정적인 카드 프레임 형성',
      '그룹 내 간격(8px)과 그룹 간 간격(20px)을 분리해 근접성 원칙 강화',
    ],
    tokens: [
      { label: '카드 내부 패딩', before: '8px (p-2)', after: '24px (p-6)' },
      { label: '요소 간 간격', before: '6px (gap-1.5)', after: '16px (gap-4)' },
      { label: '본문 줄 높이', before: '1.2 (leading-tight)', after: '1.6 (leading-relaxed)' },
    ],
    uxChecklist: [
      '내부 요소 간격보다 카드 외부 패딩이 항상 크거나 같도록 유지하세요.',
      '제목과 본문 간격보다 본문과 CTA 버튼 간격을 더 넓게 띄우세요.',
    ],
    reactCode: `import React from 'react';

export function SpaciousNoticeCard() {
  return (
    <div className="min-h-[280px] bg-[#F2F4F6] p-8 flex items-center justify-center">
      <div className="w-full max-w-sm rounded-[24px] bg-white p-7 shadow-[0_4px_20px_rgba(25,31,40,0.06)]">
        <div className="space-y-2.5">
          <span className="inline-block rounded-full bg-[#E8F3FF] px-3 py-1 text-xs font-semibold text-[#3182F6]">
            정산 안내
          </span>
          <h3 className="text-[19px] font-bold tracking-[-0.02em] text-[#191F28]">
            이번 달 수익 정산이 완료됐어요
          </h3>
          <p className="text-[14px] leading-relaxed text-[#4E5968]">
            등록하신 계좌로 영업일 기준 1일 이내에 입금됩니다. 내역서에서 상세 공제 항목을 확인하세요.
          </p>
        </div>

        <button
          type="button"
          className="mt-6 w-full rounded-xl bg-[#3182F6] py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#1B64DA]"
        >
          정산 내역 확인하기
        </button>
      </div>
    </div>
  );
}`,
    htmlCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body {
      margin: 0;
      font-family: 'Pretendard', -apple-system, sans-serif;
      background: #F2F4F6;
      display: grid;
      place-items: center;
      min-height: 100vh;
    }
    .spacious-card {
      width: 100%;
      max-width: 360px;
      background: #FFFFFF;
      border-radius: 24px;
      padding: 28px;
      box-sizing: border-box;
      box-shadow: 0 4px 20px rgba(25, 31, 40, 0.06);
    }
    .badge {
      display: inline-block;
      background: #E8F3FF;
      color: #3182F6;
      font-size: 12px;
      font-weight: 600;
      padding: 4px 12px;
      border-radius: 9999px;
      margin-bottom: 12px;
    }
    .title {
      margin: 0 0 10px;
      font-size: 19px;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: #191F28;
    }
    .desc {
      margin: 0 0 24px;
      font-size: 14px;
      line-height: 1.6;
      color: #4E5968;
    }
    .cta-btn {
      width: 100%;
      border: none;
      border-radius: 12px;
      background: #3182F6;
      color: #FFFFFF;
      font-size: 15px;
      font-weight: 600;
      padding: 14px 16px;
      cursor: pointer;
    }
    .cta-btn:hover { background: #1B64DA; }
  </style>
</head>
<body>
  <article class="spacious-card">
    <span class="badge">정산 안내</span>
    <h3 class="title">이번 달 수익 정산이 완료됐어요</h3>
    <p class="desc">
      등록하신 계좌로 영업일 기준 1일 이내에 입금됩니다. 내역서에서 상세 공제 항목을 확인하세요.
    </p>
    <button class="cta-btn" type="button">정산 내역 확인하기</button>
  </article>
</body>
</html>`,
  },
  {
    id: '02',
    slug: 'rounded-corners',
    titleKo: '둥근 모서리',
    titleEn: 'Rounded corners',
    tagline: '날카로운 직각 대신 동심원 비율의 곡률로 친근하고 부드러운 인상을 줍니다.',
    description:
      '직각 모서리(0~2px)는 과거 기업용 ERP나 차가운 시스템 UI의 인상을 줍니다. 반면 모서리를 둥글게 다듬으면 시선이 날카롭게 꺾이지 않고 자연스럽게 카드 내부로 모입니다. 특히 바깥 카드와 내부 버튼의 곡률을 동심원(Outer = Inner + Padding) 규칙으로 맞추면 완성도가 극대화됩니다.',
    beforeIssues: [
      '0px~2px 직각 모서리로 인해 딱딱하고 경직된 느낌',
      '외부 카드와 내부 버튼의 곡률이 어긋나 이질감 발생',
    ],
    afterBenefits: [
      '20px~24px 카드 곡률과 12px~14px 버튼 곡률의 조화로운 동심원 설계',
      '손가락 터치나 마우스 클릭을 유도하는 부드러운 어포던스 제공',
    ],
    tokens: [
      { label: '외부 카드 곡률', before: '0px (rounded-none)', after: '24px (rounded-[24px])' },
      { label: '내부 버튼 곡률', before: '2px (rounded-sm)', after: '14px (rounded-[14px])' },
      { label: '배지/칩 곡률', before: '2px (rounded-sm)', after: '9999px (rounded-full)' },
    ],
    uxChecklist: [
      '바깥 컨테이너 곡률은 내부 요소 곡률보다 최소 패딩만큼 크게 설정하세요.',
      '상태 배지나 필터 칩은 완전한 알약 형태(rounded-full)가 가장 깔끔합니다.',
    ],
    reactCode: `import React from 'react';

export function ConcentricRoundedCard() {
  return (
    <div className="w-full max-w-sm rounded-[24px] bg-white p-5 shadow-[0_4px_20px_rgba(25,31,40,0.06)]">
      {/* Inner radius (14px) + padding (20px) ≈ outer harmony */}
      <div className="rounded-[16px] bg-[#F2F4F6] p-4 mb-4">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#3182F6] shadow-sm">
            추천 요금제
          </span>
          <span className="text-xs font-medium text-[#8B95A1]">연간 결제 시 20% 할인</span>
        </div>
        <div className="mt-3 text-[18px] font-bold text-[#191F28]">프로 워크스페이스</div>
        <div className="mt-1 text-sm text-[#4E5968]">월 19,000원 · 팀원 무제한 초대</div>
      </div>

      <button
        type="button"
        className="w-full rounded-[14px] bg-[#3182F6] py-3.5 text-[15px] font-semibold text-white transition active:scale-[0.99] hover:bg-[#1B64DA]"
      >
        무료로 시작하기
      </button>
    </div>
  );
}`,
    htmlCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body {
      margin: 0;
      font-family: 'Pretendard', sans-serif;
      background: #F2F4F6;
      display: grid;
      place-items: center;
      min-height: 100vh;
    }
    .outer-card {
      width: 340px;
      background: #FFFFFF;
      border-radius: 24px;
      padding: 20px;
      box-shadow: 0 4px 20px rgba(25, 31, 40, 0.06);
    }
    .inner-box {
      background: #F2F4F6;
      border-radius: 16px;
      padding: 16px;
      margin-bottom: 16px;
    }
    .pill {
      display: inline-block;
      background: #FFFFFF;
      color: #3182F6;
      font-size: 12px;
      font-weight: 600;
      padding: 4px 12px;
      border-radius: 9999px;
    }
    .plan-title {
      margin: 12px 0 4px;
      font-size: 18px;
      font-weight: 700;
      color: #191F28;
    }
    .plan-meta {
      margin: 0;
      font-size: 14px;
      color: #4E5968;
    }
    .btn {
      width: 100%;
      border: none;
      border-radius: 14px;
      background: #3182F6;
      color: #FFFFFF;
      font-size: 15px;
      font-weight: 600;
      padding: 14px;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <div class="outer-card">
    <div class="inner-box">
      <span class="pill">추천 요금제</span>
      <h3 class="plan-title">프로 워크스페이스</h3>
      <p class="plan-meta">월 19,000원 · 팀원 무제한 초대</p>
    </div>
    <button class="btn" type="button">무료로 시작하기</button>
  </div>
</body>
</html>`,
  },
  {
    id: '03',
    slug: 'big-type',
    titleKo: '큰 제목',
    titleEn: 'Big type',
    tagline: '제목의 크기와 굵기 대비를 과감히 키워 0.5초 만에 핵심을 읽히게 합니다.',
    description:
      '모든 텍스트가 13~15px로 비슷하면 사용자는 어디부터 읽어야 할지 몰라 이탈합니다. "제주 3박 4일"처럼 핵심 제목을 26px~30px Bold와 타이트한 자간(-0.025em)으로 강조하고, 날짜나 인원 같은 보조 메타데이터는 작고 연한 톤으로 눌러주면 압도적인 가독성이 만들어집니다.',
    beforeIssues: [
      '제목(14px)과 보조 설명(13px)의 크기 차이가 거의 없어 위계 실종',
      '평범한 폰트 웨이트(400~500)로 인해 시선을 잡는 앵커 부재',
    ],
    afterBenefits: [
      '28px 굵은 제목과 14px 보조 텍스트의 2배 이상 크기 대비 확보',
      '자간을 -0.025em으로 조여 큰 한글 타이포그래피의 결속력 강화',
    ],
    tokens: [
      { label: '메인 제목 크기', before: '14px (text-sm)', after: '28px (text-[28px])' },
      { label: '제목 굵기 / 자간', before: '500 / 0em', after: '700 / -0.025em' },
      { label: '보조 정보 크기', before: '13px (#333)', after: '14px (#6B7684)' },
    ],
    uxChecklist: [
      '화면당 가장 중요한 1개 정보(제목/금액/상태)만 24px 이상으로 키우세요.',
      '큰 한글 제목은 letter-spacing: -0.02em ~ -0.03em을 적용해야 단단해 보입니다.',
    ],
    reactCode: `import React from 'react';

export function BigTypeTripCard() {
  return (
    <div className="w-full max-w-sm rounded-[24px] bg-white p-7 shadow-[0_4px_20px_rgba(25,31,40,0.06)]">
      <span className="inline-flex items-center rounded-full bg-[#E8F3FF] px-3 py-1 text-xs font-semibold text-[#3182F6]">
        다가오는 일정
      </span>

      <h2 className="mt-4 text-[28px] font-bold leading-[1.25] tracking-[-0.025em] text-[#191F28]">
        제주 3박 4일
      </h2>

      <p className="mt-2 text-[15px] font-medium text-[#6B7684]">
        11.20 - 11.23 · 성인 2명
      </p>

      <div className="mt-6 flex items-center justify-between border-t border-[#F2F4F6] pt-4 text-sm">
        <span className="text-[#8B95A1]">항공 · 숙소 예약 완료</span>
        <span className="font-semibold text-[#3182F6]">일정 보기 →</span>
      </div>
    </div>
  );
}`,
    htmlCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body {
      margin: 0;
      font-family: 'Pretendard', sans-serif;
      background: #F2F4F6;
      display: grid;
      place-items: center;
      min-height: 100vh;
    }
    .trip-card {
      width: 340px;
      background: #FFFFFF;
      border-radius: 24px;
      padding: 28px;
      box-shadow: 0 4px 20px rgba(25, 31, 40, 0.06);
    }
    .trip-badge {
      display: inline-block;
      background: #E8F3FF;
      color: #3182F6;
      font-size: 12px;
      font-weight: 600;
      padding: 4px 12px;
      border-radius: 9999px;
    }
    .trip-title {
      margin: 16px 0 8px;
      font-size: 28px;
      font-weight: 700;
      line-height: 1.25;
      letter-spacing: -0.025em;
      color: #191F28;
    }
    .trip-sub {
      margin: 0;
      font-size: 15px;
      font-weight: 500;
      color: #6B7684;
    }
  </style>
</head>
<body>
  <section class="trip-card">
    <span class="trip-badge">다가오는 일정</span>
    <h1 class="trip-title">제주 3박 4일</h1>
    <p class="trip-sub">11.20 - 11.23 · 성인 2명</p>
  </section>
</body>
</html>`,
  },
  {
    id: '04',
    slug: 'one-accent-color',
    titleKo: '포인트 색 하나',
    titleEn: 'One accent color',
    tagline: '여러 강조색 대신 단 하나의 브랜드 컬러만 사용해 행동 유도를 집중시킵니다.',
    description:
      '버튼과 배지마다 빨강, 초록, 주황, 보라를 섞어 쓰면 사용자가 무엇을 눌러야 할지 혼란스러워집니다. 보조 옵션과 선택 칩은 무채색(#F2F4F6)으로 절제하고, 오직 가장 중요한 핵심 CTA와 활성 상태에만 단일 액센트 컬러(#3182F6)를 부여하세요.',
    beforeIssues: [
      '태그와 버튼마다 서로 다른 원색이 남발되어 시각적 피로도 상승',
      '가장 중요한 기본 행동(Primary CTA)이 다른 요소에 묻힘',
    ],
    afterBenefits: [
      '보조 칩 4개는 차분한 라이트 그레이로 통일해 배경으로 후퇴',
      '단 하나의 #3182F6 버튼이 시선을 즉시 독점해 전환율 극대화',
    ],
    tokens: [
      { label: '보조 칩 컬러', before: '빨강/주황/초록/보라 혼용', after: '#F2F4F6 (무채색 통일)' },
      { label: '메인 액센트', before: '다중 강조색 분산', after: '#3182F6 (단일 포인트)' },
      { label: '호버 컬러', before: '임의 명도 변화', after: '#1B64DA (일관된 다크 블루)' },
    ],
    uxChecklist: [
      '한 화면에 원색 계열의 유채색 버튼은 1개만 배치하는 것을 원칙으로 하세요.',
      '경고(Red), 성공(Green) 같은 시맨틱 컬러는 실제 피드백 상황에만 제한적으로 사용하세요.',
    ],
    reactCode: `import React, { useState } from 'react';

const AMOUNTS = ['1만원', '3만원', '5만원', '10만원'];

export function SingleAccentTransferCard() {
  const [selected, setSelected] = useState('5만원');

  return (
    <div className="w-full max-w-sm rounded-[24px] bg-white p-6 shadow-[0_4px_20px_rgba(25,31,40,0.06)]">
      <h3 className="text-lg font-bold text-[#191F28]">얼마를 보낼까요?</h3>
      <p className="mt-1 text-sm text-[#6B7684]">수수료 없이 바로 송금돼요</p>

      <div className="mt-5 grid grid-cols-4 gap-2">
        {AMOUNTS.map((item) => {
          const isActive = item === selected;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setSelected(item)}
              className={\`rounded-xl py-2.5 text-sm font-semibold transition-colors \${
                isActive
                  ? 'bg-[#E8F3FF] text-[#3182F6]'
                  : 'bg-[#F2F4F6] text-[#4E5968] hover:bg-[#E5E8EB]'
              }\`}
            >
              {item}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        className="mt-5 w-full rounded-xl bg-[#3182F6] py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#1B64DA]"
      >
        {selected} 보내기
      </button>
    </div>
  );
}`,
    htmlCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body {
      margin: 0;
      font-family: 'Pretendard', sans-serif;
      background: #F2F4F6;
      display: grid;
      place-items: center;
      min-height: 100vh;
    }
    .card {
      width: 340px;
      background: #FFFFFF;
      border-radius: 24px;
      padding: 24px;
      box-shadow: 0 4px 20px rgba(25, 31, 40, 0.06);
    }
    .chips {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
      margin: 20px 0;
    }
    .chip {
      border: none;
      border-radius: 10px;
      background: #F2F4F6;
      color: #4E5968;
      padding: 10px 0;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }
    .chip.active {
      background: #E8F3FF;
      color: #3182F6;
    }
    .primary-cta {
      width: 100%;
      border: none;
      border-radius: 12px;
      background: #3182F6;
      color: #FFFFFF;
      padding: 14px;
      font-size: 15px;
      font-weight: 600;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <div class="card">
    <h3 style="margin:0;color:#191F28;">얼마를 보낼까요?</h3>
    <div class="chips" id="chips">
      <button class="chip" data-val="1만원">1만원</button>
      <button class="chip" data-val="3만원">3만원</button>
      <button class="chip active" data-val="5만원">5만원</button>
      <button class="chip" data-val="10만원">10만원</button>
    </div>
    <button class="primary-cta" id="ctaBtn">5만원 보내기</button>
  </div>
  <script>
    const chips = document.querySelectorAll('.chip');
    const ctaBtn = document.getElementById('ctaBtn');
    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        chips.forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        ctaBtn.textContent = chip.dataset.val + ' 보내기';
      });
    });
  </script>
</body>
</html>`,
  },
  {
    id: '05',
    slug: 'soft-shadow',
    titleKo: '옅은 그림자',
    titleEn: 'Soft shadow',
    tagline: '투박한 검은 테두리와 짙은 그림자를 걷어내고 빛이 번지듯 옅은 그림자를 씁니다.',
    description:
      '두꺼운 검은 테두리(border: 2px solid #000)나 불투명한 솔리드 그림자는 UI를 무겁고 투박하게 만듭니다. 반면 투명도 4~8% 수준의 넓고 옅은 그림자(Ambient Shadow)를 적용하면 카드가 배경 위에 가볍게 떠 있는 듯한 고급스러운 깊이감이 살아납니다.',
    beforeIssues: [
      '짙은 검정 외곽선과 오프셋 그림자로 카드가 지나치게 무거워 보임',
      '그림자 경계가 딱딱해 자연스러운 깊이감(Elevation) 부족',
    ],
    afterBenefits: [
      '0 4px 24px rgba(25, 31, 40, 0.06)의 부드러운 확산 그림자 적용',
      '테두리를 없애거나 4% 투명도의 미세 보더만 남겨 경량화 구현',
    ],
    tokens: [
      { label: '카드 테두리', before: '2px solid #111111', after: '1px solid rgba(0,0,0,0.04)' },
      { label: '그림자 (Box Shadow)', before: '4px 4px 0px #111111', after: '0 8px 24px rgba(25,31,40,0.06)' },
      { label: '호버 깊이감', before: '변화 없음', after: '0 12px 32px rgba(25,31,40,0.10)' },
    ],
    uxChecklist: [
      '그림자 색상은 순수 검정 대신 다크 네이비(#191F28) 계열에 낮은 투명도(0.04~0.08)를 쓰세요.',
      '그림자가 있을 때는 진한 테두리를 함께 쓰지 않는 것이 깔끔합니다.',
    ],
    reactCode: `import React from 'react';

export function SoftShadowCard() {
  return (
    <div className="w-full max-w-sm rounded-[22px] border border-black/[0.04] bg-white p-6 shadow-[0_8px_28px_rgba(25,31,40,0.06)] transition-shadow duration-300 hover:shadow-[0_14px_36px_rgba(25,31,40,0.10)]">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8F3FF] text-lg font-bold text-[#3182F6]">
          ₩
        </div>
        <div>
          <p className="text-xs font-medium text-[#8B95A1]">이번 달 내 소비</p>
          <p className="text-lg font-bold text-[#191F28]">1,284,000원</p>
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-[#F8FAFC] px-4 py-3 text-xs text-[#4E5968]">
        지난달 같은 기간보다 <span className="font-semibold text-[#3182F6]">82,000원 덜 썼어요</span>
      </div>
    </div>
  );
}`,
    htmlCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body {
      margin: 0;
      font-family: 'Pretendard', sans-serif;
      background: #F2F4F6;
      display: grid;
      place-items: center;
      min-height: 100vh;
    }
    .soft-card {
      width: 340px;
      background: #FFFFFF;
      border-radius: 22px;
      padding: 24px;
      border: 1px solid rgba(0, 0, 0, 0.04);
      box-shadow: 0 8px 28px rgba(25, 31, 40, 0.06);
      transition: box-shadow 0.25s ease, transform 0.25s ease;
    }
    .soft-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 14px 36px rgba(25, 31, 40, 0.10);
    }
  </style>
</head>
<body>
  <div class="soft-card">
    <div style="font-size:12px;color:#8B95A1;">이번 달 내 소비</div>
    <div style="font-size:20px;font-weight:700;color:#191F28;margin-top:4px;">1,284,000원</div>
  </div>
</body>
</html>`,
  },
  {
    id: '06',
    slug: 'hairline-divider',
    titleKo: '얇은 구분선',
    titleEn: 'Hairline divider',
    tagline: '두껍고 어두운 선 대신 존재감이 절제된 1px 헤어라인으로 리스트를 정리합니다.',
    description:
      '리스트 항목 사이에 2px 이상의 짙은 회색 선을 넣으면 선 자체가 콘텐츠보다 튀어 보입니다. 구분선은 1px 두께에 배경과 미세하게만 구분되는 연한 톤(#F2F4F6 또는 #E5E8EB)을 사용해야 행(Row)의 연결성이 부드럽게 유지됩니다.',
    beforeIssues: [
      '2px 두께의 어두운 선(#333/#999)이 텍스트보다 시선을 먼저 빼앗음',
      '선들이 화면을 잘게 쪼개어 콘텐츠의 연속성을 끊음',
    ],
    afterBenefits: [
      '1px #F2F4F6 헤어라인이 콘텐츠를 방해하지 않으면서 행만 정갈하게 구분',
      '좌우 여백이 확보된 리스트 내부에 가볍고 리드미컬한 흐름 생성',
    ],
    tokens: [
      { label: '구분선 두께', before: '2px (border-b-2)', after: '1px (divide-y)' },
      { label: '구분선 색상', before: '#4B5563 (짙은 회색)', after: '#F2F4F6 / #E5E8EB' },
      { label: '행 상하 여백', before: '8px (py-2)', after: '16px (py-4)' },
    ],
    uxChecklist: [
      '구분선 색상은 텍스트보다 훨씬 밝은 #E5E8EB 이하의 톤을 유지하세요.',
      '여백만으로 충분히 구분되는 경우라면 아예 구분선을 생략하는 것도 좋은 선택입니다.',
    ],
    reactCode: `import React from 'react';

const SETTINGS = [
  { title: '알림 설정', value: '푸시 및 이메일 켜짐' },
  { title: '보안 및 인증', value: '생체 인증 사용 중' },
  { title: '연결된 계좌', value: '토스뱅크 외 2건' },
];

export function HairlineList() {
  return (
    <div className="w-full max-w-sm rounded-[24px] bg-white px-6 py-2 shadow-[0_4px_20px_rgba(25,31,40,0.06)]">
      <ul className="divide-y divide-[#F2F4F6]">
        {SETTINGS.map((item) => (
          <li key={item.title} className="flex items-center justify-between py-4">
            <span className="text-[15px] font-medium text-[#191F28]">{item.title}</span>
            <span className="text-[13px] text-[#8B95A1]">{item.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}`,
    htmlCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body {
      margin: 0;
      font-family: 'Pretendard', sans-serif;
      background: #F2F4F6;
      display: grid;
      place-items: center;
      min-height: 100vh;
    }
    .list-card {
      width: 340px;
      background: #FFFFFF;
      border-radius: 24px;
      padding: 8px 24px;
      box-shadow: 0 4px 20px rgba(25, 31, 40, 0.06);
    }
    .list-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px 0;
      border-bottom: 1px solid #F2F4F6;
      font-size: 15px;
      color: #191F28;
    }
    .list-row:last-child { border-bottom: none; }
    .meta { font-size: 13px; color: #8B95A1; }
  </style>
</head>
<body>
  <div class="list-card">
    <div class="list-row"><span>알림 설정</span><span class="meta">켜짐</span></div>
    <div class="list-row"><span>보안 및 인증</span><span class="meta">생체 인증</span></div>
    <div class="list-row"><span>연결된 계좌</span><span class="meta">3개</span></div>
  </div>
</body>
</html>`,
  },
  {
    id: '07',
    slug: 'card-layout',
    titleKo: '카드로 묶기',
    titleEn: 'Card layout',
    tagline: '흩어진 항목들을 연회색 캔버스 위 화이트 카드로 그룹화해 구조를 명확히 합니다.',
    description:
      '흰 배경 위에 텍스트와 아이콘을 그대로 나열하면 어디까지가 하나의 정보 덩어리인지 파악하기 어렵습니다. 전체 배경을 #F2F4F6 톤으로 깔고 관련 정보끼리 #FFFFFF 카드로 묶어주면 테두리 없이도 완벽한 정보 모듈화가 이루어집니다.',
    beforeIssues: [
      '단일 흰 배경 위에 항목들이 흩어져 있어 그룹 경계가 모호함',
      '섹션 구분을 위해 불필요한 제목과 구분선을 과도하게 추가함',
    ],
    afterBenefits: [
      '#F2F4F6 캔버스와 #FFFFFF 카드의 명도 차이만으로 자연스러운 그룹핑',
      '모듈 단위 재사용과 모바일 반응형 배치가 손쉬워짐',
    ],
    tokens: [
      { label: '전체 캔버스 배경', before: '#FFFFFF (단색)', after: '#F2F4F6 (연회색 바탕)' },
      { label: '정보 카드 표면', before: '배경 구분 없음', after: '#FFFFFF (화이트 서피스)' },
      { label: '카드 간 간격', before: '0px', after: '12px~16px (gap-3)' },
    ],
    uxChecklist: [
      '한 카드 안에는 하나의 주제(예: 내 자산 요약, 최근 거래 내역)만 담으세요.',
      '카드를 또 다른 카드로 여러 겹 중첩할 때는 #F9FAFB 같은 중간 톤을 활용하세요.',
    ],
    reactCode: `import React from 'react';

export function ModularCardLayout() {
  return (
    <div className="w-full max-w-sm rounded-[24px] bg-[#F2F4F6] p-4 space-y-3">
      <div className="rounded-[20px] bg-white p-5 shadow-[0_2px_12px_rgba(25,31,40,0.04)]">
        <p className="text-xs font-semibold text-[#8B95A1]">입출금 통장</p>
        <p className="mt-1 text-xl font-bold text-[#191F28]">3,420,500원</p>
      </div>

      <div className="rounded-[20px] bg-white p-5 shadow-[0_2px_12px_rgba(25,31,40,0.04)]">
        <p className="text-xs font-semibold text-[#8B95A1]">적립 포인트</p>
        <div className="mt-1 flex items-center justify-between">
          <p className="text-xl font-bold text-[#3182F6]">12,400 P</p>
          <button
            type="button"
            className="rounded-lg bg-[#F2F4F6] px-3 py-1.5 text-xs font-semibold text-[#4E5968] hover:bg-[#E5E8EB]"
          >
            출금하기
          </button>
        </div>
      </div>
    </div>
  );
}`,
    htmlCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body {
      margin: 0;
      font-family: 'Pretendard', sans-serif;
      background: #F2F4F6;
      padding: 24px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }
    .surface-card {
      width: 100%;
      max-width: 340px;
      background: #FFFFFF;
      border-radius: 20px;
      padding: 20px;
      box-sizing: border-box;
      box-shadow: 0 2px 12px rgba(25, 31, 40, 0.04);
    }
    .label { font-size: 12px; font-weight: 600; color: #8B95A1; margin: 0; }
    .value { font-size: 20px; font-weight: 700; color: #191F28; margin: 6px 0 0; }
  </style>
</head>
<body>
  <section class="surface-card">
    <p class="label">입출금 통장</p>
    <p class="value">3,420,500원</p>
  </section>
  <section class="surface-card">
    <p class="label">적립 포인트</p>
    <p class="value" style="color:#3182F6;">12,400 P</p>
  </section>
</body>
</html>`,
  },
  {
    id: '08',
    slug: 'neutral-grays',
    titleKo: '회색 단계',
    titleEn: 'Neutral grays',
    tagline: '모두 새까만 글씨 대신 정교한 회색 명도 단계로 시각적 우선순위를 설계합니다.',
    description:
      '제목, 본문, 날짜, 캡션을 전부 순수 검정(#000000)으로 작성하면 모든 정보가 똑같이 중요해 보이고 눈이 쉽게 피로해집니다. #191F28(주 텍스트) → #4E5968(부 본문) → #8B95A1(보조 캡션) 3~4단계의 뉴트럴 그레이 스펙트럼을 적용하면 색 없이도 완벽한 위계가 잡힙니다.',
    beforeIssues: [
      '모든 텍스트가 #000000이라 눈부심이 심하고 우선순위가 보이지 않음',
      '중요한 숫자와 부가 설명이 동일한 무게로 충돌함',
    ],
    afterBenefits: [
      '3단계 뉴트럴 그레이(#191F28 / #4E5968 / #8B95A1)로 자연스러운 시선 유도',
      '약간의 쿨 그레이(Cool Gray)가 섞여 세련되고 깨끗한 인상 부여',
    ],
    tokens: [
      { label: '주 제목 (Primary)', before: '#000000', after: '#191F28 (Grey 900)' },
      { label: '본문 (Secondary)', before: '#000000', after: '#4E5968 (Grey 700)' },
      { label: '보조/날짜 (Tertiary)', before: '#000000', after: '#8B95A1 (Grey 500)' },
    ],
    uxChecklist: [
      '순수 검정(#000000) 대신 #191F28처럼 미세하게 부드러운 다크 차콜을 쓰세요.',
      '보조 텍스트는 최소 4.5:1 명도 대비를 해치지 않는 선(#6B7684~#8B95A1)에서 조절하세요.',
    ],
    reactCode: `import React from 'react';

export function NeutralGrayHierarchy() {
  return (
    <div className="w-full max-w-sm rounded-[24px] bg-white p-6 shadow-[0_4px_20px_rgba(25,31,40,0.06)]">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-[#8B95A1]">방금 전 · 카드 승인</span>
        <span className="text-xs font-medium text-[#8B95A1]">일시불</span>
      </div>

      <h3 className="mt-2 text-[22px] font-bold tracking-[-0.02em] text-[#191F28]">
        스타벅스 강남역점
      </h3>

      <p className="mt-1.5 text-[15px] leading-relaxed text-[#4E5968]">
        아이스 아메리카노 외 1건 · 9,500원 결제가 정상 처리되었어요.
      </p>

      <p className="mt-4 text-xs text-[#8B95A1]">
        잔여 한도 2,450,000원
      </p>
    </div>
  );
}`,
    htmlCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body {
      margin: 0;
      font-family: 'Pretendard', sans-serif;
      background: #F2F4F6;
      display: grid;
      place-items: center;
      min-height: 100vh;
    }
    .gray-card {
      width: 340px;
      background: #FFFFFF;
      border-radius: 24px;
      padding: 24px;
      box-shadow: 0 4px 20px rgba(25, 31, 40, 0.06);
    }
    .caption { font-size: 12px; color: #8B95A1; }
    .headline { font-size: 22px; font-weight: 700; color: #191F28; margin: 8px 0 6px; }
    .body { font-size: 15px; line-height: 1.55; color: #4E5968; margin: 0; }
  </style>
</head>
<body>
  <article class="gray-card">
    <div class="caption">방금 전 · 카드 승인</div>
    <h3 class="headline">스타벅스 강남역점</h3>
    <p class="body">아이스 아메리카노 외 1건 · 9,500원 결제가 정상 처리되었어요.</p>
  </article>
</body>
</html>`,
  },
  {
    id: '09',
    slug: 'dark-mode',
    titleKo: '다크 모드',
    titleEn: 'Dark mode',
    tagline: '눈부신 순백/순흑 반전이 아닌 깊이감 있는 다크 슬레이트 표면 시스템을 구축합니다.',
    description:
      '단순히 배경만 #000000으로 바꾸고 글자를 #FFFFFF로 반전시키면 빛 번짐(Halation)이 심하고 카드 경계가 사라집니다. 깊은 슬레이트 배경(#101014) 위에 한 톤 밝은 카드(#1B1C22)를 올리고, 그림자 대신 8% 투명도의 미세 테두리로 계층을 표현하는 것이 정석입니다.',
    beforeIssues: [
      '야간/저조도 환경에서 밝은 화이트 배경이 눈부심 유발',
      '단순 색 반전(#000/#FFF) 시 그림자가 보이지 않아 계층이 무너짐',
    ],
    afterBenefits: [
      '배경(#101014)과 카드(#1B1C22)의 명도 계단으로 입체감 유지',
      '눈의 피로를 줄이는 부드러운 오프화이트(#F2F4F6)와 밝은 블루(#4593FC) 조합',
    ],
    tokens: [
      { label: '다크 캔버스', before: '#FFFFFF (라이트 전용)', after: '#101014 (Deep Slate)' },
      { label: '다크 카드 표면', before: '#FFFFFF', after: '#1B1C22 (Elevated Surface)' },
      { label: '경계선 / 텍스트', before: 'Shadow / #191F28', after: 'rgba(255,255,255,0.08) / #F2F4F6' },
    ],
    uxChecklist: [
      '다크 모드에서는 그림자 대신 배경 명도 상승(Elevation)과 얇은 반투명 보더를 쓰세요.',
      '프라이머리 블루(#3182F6)는 어두운 배경에서 가독성을 위해 살짝 밝은 #4593FC로 보정하면 좋습니다.',
    ],
    reactCode: `import React from 'react';

export function RefinedDarkCard() {
  return (
    <div className="rounded-[24px] bg-[#101014] p-6">
      <div className="w-full max-w-sm rounded-[20px] border border-white/[0.08] bg-[#1B1C22] p-6">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-[#3182F6]/15 px-3 py-1 text-xs font-semibold text-[#5B9DFF]">
            야간 안전 모드
          </span>
          <span className="text-xs text-[#8E95A2]">OLED 최적화</span>
        </div>

        <h3 className="mt-4 text-xl font-bold tracking-[-0.02em] text-[#F2F4F6]">
          눈이 편안한 다크 인터페이스
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#A1A7B3]">
          순수 검정(#000) 대신 깊이 있는 슬레이트 톤과 반투명 보더로 계층 구조를 유지합니다.
        </p>

        <button
          type="button"
          className="mt-5 w-full rounded-xl bg-[#4593FC] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#3182F6]"
        >
          다크 테마 적용하기
        </button>
      </div>
    </div>
  );
}`,
    htmlCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body {
      margin: 0;
      font-family: 'Pretendard', sans-serif;
      background: #101014;
      display: grid;
      place-items: center;
      min-height: 100vh;
    }
    .dark-card {
      width: 340px;
      background: #1B1C22;
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 20px;
      padding: 24px;
      box-sizing: border-box;
    }
    .dark-badge {
      display: inline-block;
      background: rgba(49, 130, 246, 0.16);
      color: #5B9DFF;
      font-size: 12px;
      font-weight: 600;
      padding: 4px 12px;
      border-radius: 9999px;
    }
    .dark-title { margin: 16px 0 8px; font-size: 20px; color: #F2F4F6; }
    .dark-desc { margin: 0 0 20px; font-size: 14px; line-height: 1.6; color: #A1A7B3; }
    .dark-btn {
      width: 100%;
      border: none;
      border-radius: 12px;
      background: #4593FC;
      color: #FFFFFF;
      padding: 13px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <article class="dark-card">
    <span class="dark-badge">야간 안전 모드</span>
    <h3 class="dark-title">눈이 편안한 다크 인터페이스</h3>
    <p class="dark-desc">
      순수 검정(#000) 대신 깊이 있는 슬레이트 톤과 반투명 보더로 계층 구조를 유지합니다.
    </p>
    <button class="dark-btn" type="button">다크 테마 적용하기</button>
  </article>
</body>
</html>`,
  },
];
