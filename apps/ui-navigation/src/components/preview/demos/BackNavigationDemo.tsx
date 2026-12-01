import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useLayoutEffect, useRef, useState } from 'react';

interface DemoProps {
  compact?: boolean;
}

export function BackNavigationDemo({ compact = false }: DemoProps) {
  const [view, setView] = useState<'list' | 'detail'>('list');
  const [page, setPage] = useState(3);
  const [selectedTitle, setSelectedTitle] = useState('3페이지 상품 #4');
  const [savedScroll, setSavedScroll] = useState(0);
  const [restoredNotice, setRestoredNotice] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    if (view === 'list' && listRef.current) {
      listRef.current.scrollTop = savedScroll;
    }
  }, [view, savedScroll]);

  const handleOpenDetail = (title: string) => {
    const currentTop = listRef.current?.scrollTop ?? 0;
    setSavedScroll(currentTop);
    setSelectedTitle(title);
    setRestoredNotice(false);
    setView('detail');
  };

  const handleBackToList = () => {
    setView('list');
    setRestoredNotice(true);
  };

  return (
    <div
      className={`mx-auto flex w-full max-w-[320px] flex-col overflow-hidden rounded-2xl border border-[#191F28]/15 bg-white shadow-xs ${
        compact ? 'h-[195px]' : 'h-[255px]'
      }`}
    >
      {view === 'list' ? (
        <>
          <div className="flex shrink-0 items-center justify-between border-b border-[#F2F4F6] bg-[#EEF5FF] px-3.5 py-2">
            <span className="text-[12px] font-bold text-[#1B64DA]">목록 · {page}페이지</span>
            <div className="flex items-center gap-1">
              {[1, 2, 3].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => {
                    setPage(p);
                    setSavedScroll(0);
                    setRestoredNotice(false);
                    if (listRef.current) listRef.current.scrollTop = 0;
                  }}
                  className={`rounded-md px-2 py-0.5 text-[11px] font-bold transition-colors ${
                    page === p
                      ? 'bg-[#3182F6] text-white'
                      : 'bg-white text-[#4E5968] hover:text-[#191F28]'
                  }`}
                >
                  {p}p
                </button>
              ))}
            </div>
          </div>

          {restoredNotice && (
            <div className="flex shrink-0 items-center justify-center gap-1 bg-[#ECFDF5] py-1 text-[11px] font-bold text-[#059669]">
              <CheckCircle2 className="h-3 w-3" />
              <span>
                돌아오면 {page}페이지 · 스크롤 {Math.round(savedScroll)}px 유지됨
              </span>
            </div>
          )}

          <div ref={listRef} className="flex-1 space-y-1.5 overflow-y-auto p-3">
            {Array.from({ length: 10 }, (_, idx) => {
              const title = `${page}페이지 상품 #${idx + 1}`;
              return (
                <button
                  key={title}
                  type="button"
                  onClick={() => handleOpenDetail(title)}
                  className="flex w-full items-center justify-between rounded-xl border border-[#F2F4F6] bg-[#F9FAFB] px-3 py-2 text-left text-[12px] transition-colors hover:border-[#3182F6] hover:bg-[#EEF5FF]/50"
                >
                  <span className="font-semibold text-[#191F28]">{title}</span>
                  <span className="text-[11px] font-bold text-[#3182F6]">상세 &gt;</span>
                </button>
              );
            })}
          </div>
        </>
      ) : (
        <div className="flex flex-1 flex-col justify-between p-3.5">
          <div>
            <button
              type="button"
              onClick={handleBackToList}
              className="inline-flex items-center gap-1 rounded-lg bg-[#EEF5FF] px-2.5 py-1.5 text-[12px] font-bold text-[#3182F6] transition-colors hover:bg-[#DCEBFE]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>← 뒤로 가기 ({page}페이지 유지)</span>
            </button>

            <div className="mt-3 rounded-xl border border-[#E5E8EB] bg-[#F9FAFB] p-3">
              <span className="text-[10.5px] font-bold text-[#8B95A1]">상세 화면</span>
              <p className="mt-0.5 text-[13.5px] font-bold text-[#191F28]">{selectedTitle}</p>
              <p className="mt-1 text-[11.5px] text-[#4E5968]">
                저장된 위치: {page}페이지 · 스크롤 {Math.round(savedScroll)}px
              </p>
            </div>
          </div>

          <p className="text-center text-[11px] font-semibold text-[#3182F6]">
            상단 뒤로 가기 버튼을 누르면 직전 목록 위치가 복원됩니다
          </p>
        </div>
      )}
    </div>
  );
}
