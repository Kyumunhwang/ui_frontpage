import { ChevronLeft, PackageCheck, Share2 } from 'lucide-react';
import { useState } from 'react';

interface DemoProps {
  compact?: boolean;
}

type ScreenStep = 'list' | 'detail' | 'tracking';

export function AppBarDemo({ compact = false }: DemoProps) {
  const [step, setStep] = useState<ScreenStep>('detail');
  const [sharedToast, setSharedToast] = useState(false);

  const title =
    step === 'list' ? '주문 내역' : step === 'detail' ? '주문 상세' : '배송 현황 조회';

  const handleBack = () => {
    if (step === 'tracking') setStep('detail');
    else if (step === 'detail') setStep('list');
  };

  const handleShare = () => {
    setSharedToast(true);
    setTimeout(() => setSharedToast(false), 1600);
  };

  return (
    <div
      className={`relative mx-auto flex w-full max-w-[320px] flex-col overflow-hidden rounded-2xl border border-[#191F28]/15 bg-white shadow-xs ${
        compact ? 'h-[195px]' : 'h-[260px]'
      }`}
    >
      {/* Sticky Top App Bar */}
      <header className="sticky top-0 z-10 flex h-11 shrink-0 items-center justify-between border-b border-[#DCEBFE] bg-[#EEF5FF] px-2.5">
        <button
          type="button"
          onClick={handleBack}
          disabled={step === 'list'}
          aria-label="이전 화면으로 이동"
          className="flex h-8 w-8 items-center justify-center rounded-lg text-[#191F28] transition-colors hover:bg-white/70 disabled:opacity-25"
        >
          <ChevronLeft className="h-4.5 w-4.5" />
        </button>

        <h4 className="truncate px-2 text-[13.5px] font-bold text-[#191F28]">{title}</h4>

        <button
          type="button"
          onClick={handleShare}
          aria-label="주문 링크 공유"
          className="flex h-8 w-8 items-center justify-center rounded-lg text-[#4E5968] transition-colors hover:bg-white/70 hover:text-[#3182F6]"
        >
          <Share2 className="h-3.5 w-3.5" />
        </button>
      </header>

      {/* Scrollable Screen Content */}
      <div className="flex-1 space-y-2.5 overflow-y-auto p-3.5 text-[12.5px]">
        {step === 'list' && (
          <>
            <p className="text-[11.5px] font-semibold text-[#8B95A1]">최근 주문 2건</p>
            <button
              type="button"
              onClick={() => setStep('detail')}
              className="flex w-full items-center justify-between rounded-xl border border-[#E5E8EB] bg-[#F9FAFB] px-3 py-2.5 text-left transition-colors hover:border-[#3182F6]"
            >
              <div>
                <p className="font-bold text-[#191F28]">코튼 오버핏 티셔츠 외 1건</p>
                <p className="text-[11px] text-[#8B95A1]">#2026-1201 · 배송 중</p>
              </div>
              <span className="text-[11.5px] font-bold text-[#3182F6]">상세 &gt;</span>
            </button>
            <div className="rounded-xl bg-[#F9FAFB] px-3 py-2.5 text-[#8B95A1]">
              <p className="font-medium text-[#4E5968]">미니멀 캔버스 에코백</p>
              <p className="text-[11px]">#2026-1124 · 구매 확정</p>
            </div>
          </>
        )}

        {step === 'detail' && (
          <>
            <div className="rounded-xl bg-[#F9FAFB] p-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#191F28]">주문번호 #2026-1201</span>
                <span className="rounded-full bg-[#EEF5FF] px-2 py-0.5 text-[10.5px] font-bold text-[#3182F6]">
                  배송 중
                </span>
              </div>
              <p className="mt-1 text-[11.5px] text-[#4E5968]">코튼 오버핏 티셔츠 (화이트 / L)</p>
              <p className="mt-0.5 text-[11.5px] font-semibold text-[#191F28]">39,000원</p>
            </div>
            <button
              type="button"
              onClick={() => setStep('tracking')}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#3182F6] py-2 text-[12px] font-bold text-white transition-colors hover:bg-[#1B64DA]"
            >
              <PackageCheck className="h-3.5 w-3.5" />
              <span>배송 현황 보기 (다음 뎁스)</span>
            </button>
            <p className="text-center text-[11px] text-[#8B95A1]">
              좌측 &lt; 버튼으로 이전 화면(주문 내역)으로 돌아갑니다
            </p>
          </>
        )}

        {step === 'tracking' && (
          <div className="space-y-2 rounded-xl bg-[#F9FAFB] p-3">
            <p className="font-bold text-[#3182F6]">서울 강남구 테헤란로 허브 도착</p>
            <p className="text-[11.5px] text-[#4E5968]">오늘 오후 2시~4시 사이 도착 예정</p>
            <div className="space-y-1.5 border-t border-[#E5E8EB] pt-2 text-[11px] text-[#8B95A1]">
              <p>• 16:20 배송 출발 준비 중</p>
              <p>• 11:05 강남 물류센터 입고</p>
              <p>• 어제 21:40 상품 발송 완료</p>
            </div>
          </div>
        )}
      </div>

      {sharedToast && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[#191F28] px-3 py-1 text-[11px] font-semibold text-white shadow">
          주문 상세 링크가 복사되었어요
        </div>
      )}
    </div>
  );
}
