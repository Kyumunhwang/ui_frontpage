import { FileText, ImagePlus, Plus, X } from 'lucide-react';
import { useState } from 'react';

interface DemoProps {
  compact?: boolean;
}

export function FabDemo({ compact = false }: DemoProps) {
  const [open, setOpen] = useState(false);
  const [notes, setNotes] = useState([
    '내비게이션 QA 체크리스트 초안',
    '앱바 & 탭 바 간격 수정 요청',
    '뒤로 가기 스크롤 복원 확인',
  ]);

  const handleAdd = (label: string) => {
    setNotes((prev) => [`[${label}] 새 항목 #${prev.length + 1}`, ...prev]);
    setOpen(false);
  };

  return (
    <div
      className={`relative mx-auto flex w-full max-w-[320px] flex-col overflow-hidden rounded-2xl border border-[#191F28]/15 bg-white shadow-xs ${
        compact ? 'h-[195px]' : 'h-[250px]'
      }`}
    >
      <div className="border-b border-[#F2F4F6] px-3.5 py-2 text-[11.5px] font-bold text-[#4E5968]">
        메모 피드 ({notes.length}건)
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto p-3 pb-16">
        {notes.map((note) => (
          <div
            key={note}
            className="rounded-xl bg-[#F9FAFB] px-3 py-2.5 text-[12px] font-medium text-[#191F28]"
          >
            {note}
          </div>
        ))}
      </div>

      {/* Speed Dial Menu */}
      {open && (
        <div className="absolute bottom-[68px] right-3.5 z-20 flex flex-col items-end gap-1.5">
          <button
            type="button"
            onClick={() => handleAdd('사진')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E8EB] bg-white px-3 py-1.5 text-[11.5px] font-bold text-[#191F28] shadow-md hover:text-[#3182F6]"
          >
            <ImagePlus className="h-3.5 w-3.5 text-[#3182F6]" />
            <span>사진 첨부</span>
          </button>
          <button
            type="button"
            onClick={() => handleAdd('글쓰기')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E8EB] bg-white px-3 py-1.5 text-[11.5px] font-bold text-[#191F28] shadow-md hover:text-[#3182F6]"
          >
            <FileText className="h-3.5 w-3.5 text-[#3182F6]" />
            <span>새 글 작성</span>
          </button>
        </div>
      )}

      {/* Floating Action Button matching navigation.png */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? '빠른 메뉴 닫기' : '새 항목 추가'}
        aria-expanded={open}
        className="absolute bottom-3.5 right-3.5 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-[#3182F6] text-white shadow-[0_8px_20px_rgba(49,130,246,0.4)] transition-transform hover:scale-105 active:scale-95"
      >
        {open ? <X className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
      </button>
    </div>
  );
}
