import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'delivery',
    question: '배송은 언제 오나요?',
    answer:
      '평일 오후 2시 이전 결제 완료 건은 당일 출고되며, 출고 후 평균 1~2영업일 이내에 수령하실 수 있습니다.',
  },
  {
    id: 'exchange',
    question: '교환할 수 있나요?',
    answer:
      '상품 수령 후 7일 이내에 택이 훼손되지 않은 미착용 상태라면 마이페이지 > 주문내역에서 무료 교환 신청이 가능합니다.',
  },
  {
    id: 'receipt',
    question: '현금영수증 발행이 되나요?',
    answer:
      '계좌이체·가상계좌 결제 시 주문 단계에서 개인 소득공제 또는 사업자 지출증빙 번호를 입력하시면 자동 발행됩니다.',
  },
];

export function AccordionDemo() {
  const [singleMode, setSingleMode] = useState(true);
  const [openIds, setOpenIds] = useState<string[]>(['delivery']);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const exists = prev.includes(id);
      if (singleMode) {
        return exists ? [] : [id];
      }
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  return (
    <div className="space-y-3 p-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-[#191F28]">자주 묻는 질문</span>
        <button
          type="button"
          onClick={() => setSingleMode((prev) => !prev)}
          className="rounded-lg bg-[#E8F3FF] px-2.5 py-1 text-[11px] font-bold text-[#3182F6]"
        >
          {singleMode ? '하나만 열기 모드' : '여러 개 열기 모드'}
        </button>
      </div>

      <div className="space-y-2.5">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openIds.includes(item.id);
          return (
            <div
              key={item.id}
              className={`overflow-hidden rounded-2xl border bg-white transition-colors ${
                isOpen ? 'border-[#3182F6]/40' : 'border-[#E5E8EB]'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleItem(item.id)}
                className={`flex w-full items-center justify-between px-4 py-3 text-left transition ${
                  isOpen ? 'bg-[#E8F3FF]/70' : 'bg-[#F8FAFC] hover:bg-[#F2F4F6]'
                }`}
              >
                <span className="text-xs font-bold text-[#191F28]">{item.question}</span>
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white text-[#3182F6] shadow-2xs">
                  {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                </span>
              </button>

              {isOpen && (
                <div className="border-t border-[#E5E8EB]/80 bg-white px-4 py-3 text-xs leading-relaxed text-[#4E5968]">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
