import { useRef, useState } from 'react';
import { ArrowUp, Lock } from 'lucide-react';

const PAYMENT_ROWS = [
  { label: '상품명', value: 'QA마켓 티셔츠 외 2건' },
  { label: '주문 번호', value: 'QA-20261201-0842' },
  { label: '상품 총액', value: '54,000원' },
  { label: '회원 등급 할인', value: '-3,000원' },
  { label: '장바구니 쿠폰', value: '-2,000원' },
  { label: '배송비', value: '무료' },
  { label: '적립 예정 포인트', value: '490P' },
  { label: '결제 수단', value: 'QA페이 간편결제' },
  { label: '현금영수증', value: '개인 소득공제 신청' },
  { label: '최종 결제 금액', value: '49,000원' },
];

export function StickyHeaderDemo() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = useState(0);

  const isStuck = scrollTop > 12;

  return (
    <div className="space-y-2.5 p-4">
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-semibold text-[#8B95A1]">
          스크롤 위치: <strong className="text-[#3182F6]">{Math.round(scrollTop)}px</strong>
        </span>
        <button
          type="button"
          onClick={() => scrollRef.current?.scrollTo({ top: isStuck ? 0 : 180, behavior: 'smooth' })}
          className="inline-flex items-center gap-1 rounded-lg bg-[#E8F3FF] px-2.5 py-1 font-bold text-[#3182F6]"
        >
          <ArrowUp className={`h-3 w-3 transition-transform ${isStuck ? '' : 'rotate-180'}`} />
          {isStuck ? '맨 위로' : '아래로 스크롤'}
        </button>
      </div>

      <div
        ref={scrollRef}
        onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
        className="h-72 overflow-y-auto rounded-2xl border border-[#E5E8EB] bg-white"
      >
        <div className="bg-[#F8FAFC] px-4 py-3 text-[11px] font-medium text-[#8B95A1]">
          주문서 상단 안내 영역 · 아래로 스크롤해 보세요
        </div>

        <header
          className={`sticky top-0 z-10 flex items-center justify-between border-b px-4 py-2.5 backdrop-blur transition-shadow ${
            isStuck
              ? 'border-[#B8D4FF] bg-[#E8F3FF]/95 shadow-sm'
              : 'border-[#D1E4FF] bg-[#E8F3FF]'
          }`}
        >
          <div className="flex items-center gap-1.5">
            <Lock className="h-3.5 w-3.5 text-[#1B64DA]" />
            <span className="text-xs font-extrabold text-[#1B64DA]">결제 정보</span>
          </div>
          <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#3182F6]">
            {isStuck ? '상단 고정 중' : 'sticky top-0'}
          </span>
        </header>

        <div className="divide-y divide-[#F2F4F6] px-4">
          {PAYMENT_ROWS.map((row) => (
            <div key={row.label} className="flex items-center justify-between py-3.5 text-xs">
              <span className="text-[#4E5968]">{row.label}</span>
              <span className="font-bold text-[#191F28]">{row.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
