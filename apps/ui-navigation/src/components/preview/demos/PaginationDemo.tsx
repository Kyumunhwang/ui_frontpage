import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface DemoProps {
  compact?: boolean;
}

const PAGE_DATA: Record<number, string[]> = {
  1: ['코튼 오버핏 티셔츠', '데일리 캔버스 토트백', '릴렉스 린넨 셔츠'],
  2: ['미니멀 러닝 스니커즈', '스트라이프 니트 가디건', '소프트 플리스 집업'],
  3: ['울 블렌드 슬랙스', '컴팩트 백팩 20L', '경량 윈드브레이커'],
  4: ['베이직 크루넥 맨투맨', '데님 와이드 팬츠', '레더 카드 지갑'],
};

export function PaginationDemo({ compact = false }: DemoProps) {
  const [page, setPage] = useState(2);
  const totalPages = 4;
  const items = PAGE_DATA[page] ?? PAGE_DATA[1];

  return (
    <div
      className={`mx-auto flex w-full max-w-[320px] flex-col justify-between overflow-hidden rounded-2xl border border-[#191F28]/15 bg-white p-3.5 shadow-xs ${
        compact ? 'h-[195px]' : 'h-[245px]'
      }`}
    >
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-bold text-[#3182F6]">상품 목록 · ?page={page}</span>
          <span className="text-[#8B95A1]">
            {page} / {totalPages} 페이지
          </span>
        </div>

        <ul className="space-y-1.5 pt-1">
          {items.slice(0, compact ? 2 : 3).map((item, idx) => (
            <li
              key={item}
              className="flex items-center justify-between rounded-xl bg-[#F9FAFB] px-3 py-2 text-[12px]"
            >
              <span className="font-medium text-[#191F28]">{item}</span>
              <span className="text-[10.5px] tabular-nums text-[#8B95A1]">
                #{(page - 1) * 3 + idx + 1}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Numbered Pagination matching navigation.png: < 1 (2) 3 4 > */}
      <nav
        aria-label="페이지 번호 탐색"
        className="flex items-center justify-center gap-1 border-t border-[#F2F4F6] pt-2.5"
      >
        <button
          type="button"
          disabled={page === 1}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          aria-label="이전 페이지"
          className="flex h-7 w-7 items-center justify-center rounded-full text-[#4E5968] transition-colors hover:bg-[#F2F4F6] disabled:opacity-30"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>

        {[1, 2, 3, 4].map((num) => {
          const isActive = page === num;
          return (
            <button
              key={num}
              type="button"
              onClick={() => setPage(num)}
              aria-current={isActive ? 'page' : undefined}
              className={`h-7 w-7 rounded-full text-[12px] font-bold transition-colors ${
                isActive
                  ? 'bg-[#3182F6] text-white shadow-[0_3px_8px_rgba(49,130,246,0.35)]'
                  : 'text-[#4E5968] hover:bg-[#F2F4F6]'
              }`}
            >
              {num}
            </button>
          );
        })}

        <button
          type="button"
          disabled={page === totalPages}
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          aria-label="다음 페이지"
          className="flex h-7 w-7 items-center justify-center rounded-full text-[#4E5968] transition-colors hover:bg-[#F2F4F6] disabled:opacity-30"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </nav>
    </div>
  );
}
