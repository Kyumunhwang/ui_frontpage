import { useState } from 'react';
import { Plus, UploadCloud, Sparkles } from 'lucide-react';

export function CoachMarkDemo() {
  const [showCoachMark, setShowCoachMark] = useState(true);
  const [uploadedCount, setUploadedCount] = useState(0);

  return (
    <div className="relative h-[300px] overflow-hidden p-5">
      {/* Underlying Portfolio Screen */}
      <div className="flex h-full flex-col justify-between">
        <div>
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-[#191F28]">내 포트폴리오</h4>
            {!showCoachMark && (
              <button
                type="button"
                onClick={() => setShowCoachMark(true)}
                className="inline-flex items-center gap-1 rounded-lg bg-[#E8F3FF] px-2.5 py-1 text-[11px] font-semibold text-[#3182F6] hover:bg-[#D6E8FF]"
              >
                <Sparkles className="h-3 w-3" />
                <span>코치마크 다시 보기</span>
              </button>
            )}
          </div>

          <div className="mt-3 space-y-2.5">
            <div className="rounded-2xl border border-[#EEF0F3] bg-white p-4">
              <div className="h-3 w-32 rounded-full bg-[#191F28]" />
              <div className="mt-2 h-2.5 w-48 rounded-full bg-[#E5E8EB]" />
            </div>

            {uploadedCount > 0 && (
              <div className="animate-fade-in flex items-center gap-2.5 rounded-2xl border border-[#3182F6]/30 bg-[#E8F3FF]/60 p-3.5 text-xs font-semibold text-[#1B64DA]">
                <UploadCloud className="h-4 w-4" />
                <span>새 포트폴리오 {uploadedCount}건이 추가되었어요!</span>
              </div>
            )}
          </div>
        </div>

        <p className="pr-16 text-[11px] text-[#8B95A1]">
          {showCoachMark
            ? '"알겠어요" 또는 스포트라이트된 + 버튼을 눌러 가이드를 종료하세요.'
            : '+ 버튼을 눌러 포폴을 추가하거나 코치마크를 다시 볼 수 있습니다.'}
        </p>
      </div>

      {/* Dimmed Coach Mark Overlay */}
      {showCoachMark && (
        <div className="animate-fade-in absolute inset-0 z-20 flex flex-col justify-center bg-[#191F28]/65 px-6">
          <div className="max-w-[200px] text-white">
            <p className="text-[15px] font-bold leading-snug">
              여기서 포폴을 올려요
            </p>
            <p className="mt-1 text-xs text-white/75">
              PDF나 노션 링크를 바로 추가할 수 있어요
            </p>
            <button
              type="button"
              onClick={() => setShowCoachMark(false)}
              className="mt-3 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#191F28] shadow-sm transition hover:bg-[#F2F4F6]"
            >
              알겠어요
            </button>
          </div>
        </div>
      )}

      {/* Spotlighted FAB */}
      <div className="absolute bottom-5 right-5 z-30">
        {showCoachMark && (
          <span
            aria-hidden="true"
            className="animate-pulse-ring absolute inset-0 rounded-full bg-white/50"
          />
        )}
        <button
          type="button"
          onClick={() => {
            setShowCoachMark(false);
            setUploadedCount((prev) => prev + 1);
          }}
          aria-label="새 포트폴리오 올리기"
          className={`relative flex h-12 w-12 items-center justify-center rounded-full bg-[#3182F6] text-white shadow-lg transition hover:bg-[#1B64DA] active:scale-95 ${
            showCoachMark ? 'ring-4 ring-white' : ''
          }`}
        >
          <Plus className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
}
