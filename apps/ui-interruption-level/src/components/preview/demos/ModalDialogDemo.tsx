import { useState } from 'react';
import { CheckCircle2, Lock } from 'lucide-react';

export function ModalDialogDemo() {
  const [open, setOpen] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const handleConfirm = () => {
    setSubmitted(true);
    setOpen(false);
  };

  return (
    <div className="relative flex h-[300px] flex-col justify-between p-5">
      {/* Underlying Application Page */}
      <div className="rounded-2xl border border-[#EEF0F3] bg-white p-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#8B95A1]">
            프로덕트 디자이너 지원
          </span>
          {submitted && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F8F3] px-2 py-0.5 text-[11px] font-semibold text-[#00B386]">
              <CheckCircle2 className="h-3 w-3" />
              제출 완료
            </span>
          )}
        </div>
        <h4 className="mt-1.5 text-sm font-bold text-[#191F28]">
          2026 상반기 경력 공채 지원서
        </h4>
        <div className="mt-3 space-y-2">
          <div className="h-2.5 w-full rounded-full bg-[#F2F4F6]" />
          <div className="h-2.5 w-3/4 rounded-full bg-[#F2F4F6]" />
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mt-5 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#3182F6] py-3 text-sm font-semibold text-white transition hover:bg-[#1B64DA]"
        >
          <Lock className="h-3.5 w-3.5" />
          <span>{submitted ? '모달 다시 열기' : '지원서 최종 제출'}</span>
        </button>
      </div>

      <p className="text-center text-[11px] text-[#8B95A1]">
        {submitted
          ? '최종 제출이 완료되었습니다. 버튼을 눌러 모달을 다시 확인할 수 있어요.'
          : '모달이 열린 동안은 뒤 화면 버튼이 완전히 차단됩니다.'}
      </p>

      {/* Blocking Modal Overlay */}
      {open && (
        <div className="animate-fade-in absolute inset-0 z-30 flex items-center justify-center bg-[#191F28]/45 p-5 backdrop-blur-[1px]">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-modal-title"
            className="animate-modal-pop w-full max-w-[270px] rounded-[20px] bg-white p-5 text-center shadow-2xl"
          >
            <h3
              id="demo-modal-title"
              className="text-[16px] font-bold tracking-tight text-[#191F28]"
            >
              지원서를 제출할까요?
            </h3>
            <p className="mt-1.5 text-[13px] text-[#4E5968]">
              제출하면 고칠 수 없어요
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-xl bg-[#F2F4F6] py-2.5 text-[13px] font-semibold text-[#4E5968] transition hover:bg-[#E5E8EB]"
              >
                취소
              </button>
              <button
                type="button"
                onClick={handleConfirm}
                className="rounded-xl bg-[#3182F6] py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#1B64DA]"
              >
                제출
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
