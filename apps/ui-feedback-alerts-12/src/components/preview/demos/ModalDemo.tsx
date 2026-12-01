import { useState } from 'react';
import { Check, FileText } from 'lucide-react';

export function ModalDemo() {
  const [open, setOpen] = useState(true);
  const [agreed, setAgreed] = useState(false);

  const handleAgree = () => {
    setAgreed(true);
    setOpen(false);
  };

  return (
    <div className="relative flex h-full flex-col justify-between bg-[#F7F8FA] p-5">
      {/* Underlying screen content */}
      <div className="space-y-3">
        <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#E5E8EB]/70">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E8F3FF] text-[#3182F6]">
              <FileText className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#191F28]">간편 가입 진행</p>
              <p className="text-[11px] text-[#8B95A1]">
                {agreed ? '약관 동의 완료됨' : '동의가 필요한 단계입니다'}
              </p>
            </div>
          </div>
          <div className="mt-3 space-y-2">
            <div className="h-2.5 w-full rounded-full bg-[#F2F4F6]" />
            <div className="h-2.5 w-4/5 rounded-full bg-[#F2F4F6]" />
          </div>
        </div>

        {agreed && (
          <div className="flex items-center gap-2 rounded-2xl bg-[#E8F3FF] px-4 py-3 text-xs font-semibold text-[#1B64DA]">
            <Check className="h-4 w-4 shrink-0" />
            약관에 동의하여 다음 단계가 잠금 해제되었어요.
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => {
          setAgreed(false);
          setOpen(true);
        }}
        className="w-full rounded-2xl bg-[#3182F6] py-3.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#1B64DA] active:scale-[0.98]"
      >
        약관 동의 모달 다시 열기
      </button>

      {/* Dimmed Modal Overlay */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
          className="absolute inset-0 z-20 flex items-center justify-center bg-[#191F28]/50 p-5 backdrop-blur-[1.5px]"
        >
          <div className="animate-popIn w-full rounded-3xl bg-white p-5 shadow-2xl">
            <h3 id="demo-modal-title" className="text-center text-[15px] font-bold text-[#191F28]">
              약관 동의
            </h3>
            <div className="mt-3 space-y-2 rounded-xl bg-[#F7F8FA] p-3">
              <div className="h-2.5 w-4/5 rounded-full bg-[#DCE1E8]" />
              <div className="h-2.5 w-full rounded-full bg-[#E5E8EB]" />
              <div className="h-2.5 w-3/4 rounded-full bg-[#E5E8EB]" />
            </div>
            <p className="mt-3 text-center text-[11px] leading-relaxed text-[#4E5968]">
              필수 이용약관 및 개인정보 수집에 동의해 주세요.
            </p>
            <button
              type="button"
              onClick={handleAgree}
              className="mt-4 w-full rounded-xl bg-[#3182F6] py-3 text-xs font-bold text-white transition hover:bg-[#1B64DA] active:scale-[0.98]"
            >
              동의
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
