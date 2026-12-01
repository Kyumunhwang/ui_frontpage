import { useState } from 'react';

type DividerVariant = 'hairline' | 'inset' | 'section';

export function DividerDemo() {
  const [variant, setVariant] = useState<DividerVariant>('hairline');

  return (
    <div className="space-y-3 p-4">
      <div className="flex gap-1.5 rounded-xl bg-[#E5E8EB]/60 p-1">
        {(
          [
            { id: 'hairline', label: '1px 실선' },
            { id: 'inset', label: '들여쓰기 선' },
            { id: 'section', label: '굵은 섹션 띠' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setVariant(tab.id)}
            className={`flex-1 rounded-lg py-1.5 text-[11px] font-bold transition ${
              variant === tab.id ? 'bg-white text-[#3182F6] shadow-xs' : 'text-[#4E5968]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#E5E8EB] bg-white p-4">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold text-[#8B95A1]">주문 상품</p>
          <div className="flex items-center justify-between text-xs font-bold text-[#191F28]">
            <span>QA마켓 티셔츠 (L)</span>
            <span>18,000원</span>
          </div>
          <div className="flex items-center justify-between text-xs font-bold text-[#191F28]">
            <span>QA 체크리스트 노트</span>
            <span>12,000원</span>
          </div>
        </div>

        {variant === 'hairline' && <hr className="my-3.5 border-0 border-t border-[#3182F6]/35" />}
        {variant === 'inset' && (
          <hr className="my-3.5 ml-6 border-0 border-t-2 border-[#3182F6]" />
        )}
        {variant === 'section' && <div className="-mx-4 my-3.5 h-2.5 bg-[#F2F4F6]" />}

        <div className="space-y-1.5 text-xs">
          <div className="flex justify-between text-[#4E5968]">
            <span>할인 쿠폰 적용</span>
            <span className="font-semibold text-[#3182F6]">-3,000원</span>
          </div>
          <div className="flex justify-between text-[#4E5968]">
            <span>배송비</span>
            <span className="font-semibold">무료</span>
          </div>
        </div>

        {variant === 'hairline' && <hr className="my-3.5 border-0 border-t border-[#3182F6]/35" />}
        {variant === 'inset' && (
          <hr className="my-3.5 ml-6 border-0 border-t-2 border-[#3182F6]" />
        )}
        {variant === 'section' && <div className="-mx-4 my-3.5 h-2.5 bg-[#F2F4F6]" />}

        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#191F28]">최종 결제 금액</span>
          <span className="text-base font-extrabold text-[#3182F6]">27,000원</span>
        </div>
      </div>
    </div>
  );
}
