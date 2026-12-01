import { useEffect, useState } from 'react';
import { RotateCcw, Trash2 } from 'lucide-react';

interface MemoItem {
  id: number;
  title: string;
  date: string;
}

const INITIAL_ITEMS: MemoItem[] = [
  { id: 1, title: '3분기 프로덕트 회의록', date: '오늘 오전 10:20' },
  { id: 2, title: '알림 UI 가이드 초안', date: '어제 오후 4:15' },
  { id: 3, title: '디자인 토큰 정리본', date: '3일 전' },
];

export function SnackbarDemo() {
  const [items, setItems] = useState<MemoItem[]>(INITIAL_ITEMS);
  const [lastDeleted, setLastDeleted] = useState<{ item: MemoItem; index: number } | null>(null);

  useEffect(() => {
    if (!lastDeleted) return;
    const timer = setTimeout(() => setLastDeleted(null), 4500);
    return () => clearTimeout(timer);
  }, [lastDeleted]);

  const handleDelete = (item: MemoItem, index: number) => {
    setItems((prev) => prev.filter((i) => i.id !== item.id));
    setLastDeleted({ item, index });
  };

  const handleUndo = () => {
    if (!lastDeleted) return;
    setItems((prev) => {
      const next = [...prev];
      next.splice(lastDeleted.index, 0, lastDeleted.item);
      return next;
    });
    setLastDeleted(null);
  };

  const handleReset = () => {
    setItems(INITIAL_ITEMS);
    setLastDeleted(null);
  };

  return (
    <div className="relative flex h-full flex-col justify-between bg-[#F7F8FA] p-5">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#4E5968]">메모 목록 ({items.length})</span>
          {items.length < INITIAL_ITEMS.length && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#3182F6]"
            >
              <RotateCcw className="h-3 w-3" />
              초기화
            </button>
          )}
        </div>

        <div className="space-y-2.5">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-2xl bg-white p-3.5 shadow-sm ring-1 ring-[#E5E8EB]/70"
            >
              <div>
                <p className="text-xs font-bold text-[#191F28]">{item.title}</p>
                <p className="mt-0.5 text-[11px] text-[#8B95A1]">{item.date}</p>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(item, idx)}
                aria-label={`${item.title} 삭제`}
                className="rounded-xl bg-[#FFF0F1] p-2 text-[#F04452] transition hover:bg-[#FFE0E3] active:scale-95"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}

          {items.length === 0 && (
            <div className="rounded-2xl border border-dashed border-[#D1D6DB] bg-white/60 py-10 text-center text-xs text-[#8B95A1]">
              모든 메모를 삭제했어요
            </div>
          )}
        </div>
      </div>

      <p className="text-center text-[11px] text-[#8B95A1]">
        휴지통 버튼을 눌러 스낵바의 ‘실행 취소’를 테스트하세요
      </p>

      {lastDeleted && (
        <div
          role="status"
          aria-live="polite"
          className="animate-popIn absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between rounded-2xl bg-[#1E2532] px-4 py-3 text-xs text-white shadow-[0_14px_30px_rgba(25,31,40,0.3)]"
        >
          <span className="font-medium">삭제됨</span>
          <button
            type="button"
            onClick={handleUndo}
            className="rounded-lg px-2 py-1 font-bold text-[#60A5FA] transition hover:bg-white/10"
          >
            실행 취소
          </button>
        </div>
      )}
    </div>
  );
}
