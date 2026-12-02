import React, { useState } from 'react';

export const DemoPart2: React.FC<{ num: number }> = ({ num }) => {
  const [accOpen, setAccOpen] = useState(true);
  const [topTab, setTopTab] = useState(2);
  const [botTab, setBotTab] = useState(0);
  const [page, setPage] = useState(3);
  const [prog, setProg] = useState(62);

  switch (num) {
    case 31:
      return (
        <div className="flex w-32 items-center gap-2 rounded-xl border border-[#E5E8EB] bg-white p-2 dark:border-[#374151] dark:bg-[#232732]">
          <div className="flex-1 space-y-1">
            <div className="h-2 w-12 rounded bg-[#191F28] dark:bg-white" />
            <div className="h-1.5 w-10 rounded bg-[#D1D6DB]" />
            <div className="h-2 w-7 rounded bg-[#F59E0B]" />
          </div>
          <div className="h-10 w-10 rounded-lg bg-[#FCD34D]/60" />
        </div>
      );
    case 32:
      return (
        <div className="w-32 overflow-hidden rounded-xl border border-[#E5E8EB] bg-white dark:border-[#374151] dark:bg-[#232732]">
          <div className="flex items-center justify-between bg-[#191F28] px-2 py-1.5">
            <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
            <div className="flex gap-1">
              <span className="h-1 w-3 rounded bg-white/60" />
              <span className="h-1 w-3 rounded bg-white/60" />
            </div>
          </div>
          <div className="h-8 bg-[#F9FAFB] dark:bg-[#1A1D24]" />
        </div>
      );
    case 33:
      return (
        <div className="w-32 overflow-hidden rounded-xl border border-[#E5E8EB] bg-[#F9FAFB] dark:border-[#374151] dark:bg-[#232732]">
          <div className="h-8" />
          <div className="flex justify-around bg-[#191F28] py-2">
            <span className="h-1 w-4 rounded bg-white/50" />
            <span className="h-1 w-4 rounded bg-white/50" />
            <span className="h-1 w-4 rounded bg-white/50" />
          </div>
        </div>
      );
    case 34:
      return (
        <div className="flex h-14 w-32 overflow-hidden rounded-xl border border-[#E5E8EB] bg-white dark:border-[#374151] dark:bg-[#232732]">
          <div className="flex w-9 flex-col justify-center gap-1 bg-[#FDE68A]/50 px-1.5">
            <span className="h-1 w-5 rounded bg-[#191F28]" />
            <span className="h-1 w-5 rounded bg-[#191F28]" />
            <span className="h-1 w-5 rounded bg-[#191F28]" />
          </div>
          <div className="flex-1 p-2">
            <div className="h-1.5 w-14 rounded bg-[#E5E8EB]" />
            <div className="mt-1.5 h-1.5 w-10 rounded bg-[#E5E8EB]" />
          </div>
        </div>
      );
    case 35:
      return (
        <div className="w-20 overflow-hidden rounded-xl border border-[#E5E8EB] bg-white shadow-sm dark:border-[#374151] dark:bg-[#232732]">
          <div className="h-7 bg-[#FCD34D]/60" />
          <div className="space-y-1 p-2">
            <div className="h-1.5 w-10 rounded bg-[#191F28] dark:bg-white" />
            <div className="h-1 w-8 rounded bg-[#D1D6DB]" />
          </div>
        </div>
      );
    case 36:
      return (
        <div className="grid w-28 grid-cols-3 gap-1.5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-5 rounded bg-[#E5E8EB] dark:bg-[#374151]" />
          ))}
        </div>
      );
    case 37:
      return (
        <div className="grid h-14 w-28 grid-cols-3 grid-rows-2 gap-1">
          <div className="col-span-2 row-span-2 rounded-lg bg-[#FCD34D]/70" />
          <div className="rounded-lg bg-[#E5E8EB] dark:bg-[#374151]" />
          <div className="rounded-lg bg-[#F59E0B]" />
        </div>
      );
    case 38:
      return (
        <div className="w-28 space-y-1.5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
              <span className="h-1.5 flex-1 rounded bg-[#191F28]/70 dark:bg-white/60" />
            </div>
          ))}
        </div>
      );
    case 39:
      return (
        <div className="w-28 overflow-hidden rounded-lg border border-[#D1D6DB] bg-white dark:border-[#374151] dark:bg-[#232732]">
          <div className="grid grid-cols-3 gap-1 bg-[#F2F4F6] p-1 dark:bg-[#1A1D24]">
            <span className="h-1 rounded bg-[#191F28]" />
            <span className="h-1 rounded bg-[#191F28]" />
            <span className="h-1 rounded bg-[#191F28]" />
          </div>
          <div className="grid grid-cols-3 gap-1 p-1.5">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className="h-1 rounded bg-[#D1D6DB] dark:bg-[#4B5563]" />
            ))}
          </div>
        </div>
      );
    case 40:
      return (
        <div className="w-28 space-y-1" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={() => setAccOpen((v) => !v)}
            className="flex w-full items-center justify-between rounded-md border border-[#E5E8EB] bg-white px-2 py-1 text-[9px] font-bold dark:border-[#374151] dark:bg-[#232732]"
          >
            <span>FAQ 질문</span>
            <span>{accOpen ? '⌃' : '⌄'}</span>
          </button>
          {accOpen && (
            <div className="rounded-md bg-[#F2F4F6] px-2 py-1 text-[9px] text-[#6B7684] dark:bg-[#1A1D24]">
              클릭해서 접기/펼치기
            </div>
          )}
        </div>
      );
    case 41:
      return (
        <div className="flex flex-col items-center gap-1.5">
          <div className="flex items-center gap-1.5">
            <div className="h-8 w-5 rounded bg-[#E5E8EB] dark:bg-[#374151]" />
            <div className="h-10 w-14 rounded-lg bg-[#FCD34D]" />
            <div className="h-8 w-5 rounded bg-[#E5E8EB] dark:bg-[#374151]" />
          </div>
          <div className="flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#191F28]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#D1D6DB]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#D1D6DB]" />
          </div>
        </div>
      );
    case 42:
      return (
        <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#B48A5A] text-base font-bold text-white">
          👤
          <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-[#F59E0B]" />
        </div>
      );
    case 43:
      return (
        <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2F4F6] text-base dark:bg-[#232732]">
          ✉
          <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#F59E0B] px-1 text-[9px] font-extrabold text-white">
            3
          </span>
        </div>
      );
    case 44:
      return (
        <div className="flex flex-col items-center gap-1">
          <div className="h-6 w-8 rounded border border-dashed border-[#9CA3AF]" />
          <div className="h-1.5 w-10 rounded bg-[#191F28] dark:bg-white" />
          <div className="h-2.5 w-9 rounded-full bg-[#F59E0B]" />
        </div>
      );
    case 45:
      return (
        <div className="flex gap-3 border-b border-[#E5E8EB] text-[10px]" onClick={(e) => e.stopPropagation()}>
          {['추천', '팔로잉', '저장'].map((t, i) => (
            <button
              key={t}
              type="button"
              onClick={() => setTopTab(i)}
              className={`pb-1 font-bold ${
                topTab === i
                  ? 'border-b-2 border-[#F59E0B] text-[#191F28] dark:text-white'
                  : 'text-[#9CA3AF]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      );
    case 46:
      return (
        <div
          className="flex w-28 flex-col overflow-hidden rounded-xl border border-[#E5E8EB] bg-white dark:border-[#374151] dark:bg-[#232732]"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="h-8 bg-[#F9FAFB] dark:bg-[#1A1D24]" />
          <div className="flex justify-around bg-[#191F28] py-1.5">
            {[0, 1, 2, 3].map((i) => (
              <button
                key={i}
                type="button"
                aria-label={`탭 ${i + 1}`}
                onClick={() => setBotTab(i)}
                className={`h-2 w-2 rounded-full ${botTab === i ? 'bg-[#F59E0B]' : 'bg-white/40'}`}
              />
            ))}
          </div>
        </div>
      );
    case 47:
      return (
        <div className="flex h-10 w-10 flex-col items-center justify-center gap-1 rounded-xl bg-[#F2F4F6] dark:bg-[#232732]">
          <span className="h-0.5 w-5 rounded bg-[#191F28] dark:bg-white" />
          <span className="h-0.5 w-5 rounded bg-[#191F28] dark:bg-white" />
          <span className="h-0.5 w-5 rounded bg-[#191F28] dark:bg-white" />
        </div>
      );
    case 48:
      return (
        <div className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl bg-[#F2F4F6] dark:bg-[#232732]">
          <span className="h-0.5 w-5 rounded bg-[#191F28] dark:bg-white" />
          <span className="h-0.5 w-5 rounded bg-[#191F28] dark:bg-white" />
        </div>
      );
    case 49:
      return (
        <div className="flex h-10 w-10 flex-col items-center justify-center gap-1 rounded-xl bg-[#F2F4F6] dark:bg-[#232732]">
          <span className="h-0.5 w-5 rounded bg-[#191F28] dark:bg-white" />
          <span className="h-0.5 w-3.5 rounded bg-[#191F28] dark:bg-white" />
          <span className="h-0.5 w-2 rounded bg-[#191F28] dark:bg-white" />
        </div>
      );
    case 50:
      return (
        <div className="flex h-10 w-10 flex-col items-center justify-center gap-1 rounded-xl bg-[#F2F4F6] dark:bg-[#232732]">
          <span className="h-1 w-1 rounded-full bg-[#191F28] dark:bg-white" />
          <span className="h-1 w-1 rounded-full bg-[#191F28] dark:bg-white" />
          <span className="h-1 w-1 rounded-full bg-[#191F28] dark:bg-white" />
        </div>
      );
    case 51:
      return (
        <div className="flex h-10 w-10 items-center justify-center gap-1 rounded-xl bg-[#F2F4F6] dark:bg-[#232732]">
          <span className="h-1 w-1 rounded-full bg-[#191F28] dark:bg-white" />
          <span className="h-1 w-1 rounded-full bg-[#191F28] dark:bg-white" />
          <span className="h-1 w-1 rounded-full bg-[#191F28] dark:bg-white" />
        </div>
      );
    case 52:
      return (
        <div className="grid h-10 w-10 grid-cols-3 place-items-center rounded-xl bg-[#F2F4F6] p-2 dark:bg-[#232732]">
          {Array.from({ length: 9 }).map((_, i) => (
            <span key={i} className="h-1.5 w-1.5 rounded-[2px] bg-[#191F28] dark:bg-white" />
          ))}
        </div>
      );
    case 53:
      return (
        <div className="flex items-center gap-1 text-[10px]">
          <span className="text-[#8B95A1]">홈 ›</span>
          <span className="text-[#8B95A1]">신발 ›</span>
          <span className="font-bold text-[#191F28] dark:text-white">러닝화</span>
        </div>
      );
    case 54:
      return (
        <div className="flex items-center gap-1 text-[10px]" onClick={(e) => e.stopPropagation()}>
          {[1, 2, 3, 4].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setPage(n)}
              className={`h-5 w-5 rounded-full font-bold ${
                page === n
                  ? 'bg-[#F59E0B] text-white'
                  : 'text-[#6B7684] hover:bg-[#F2F4F6] dark:hover:bg-[#232732]'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      );
    case 55:
      return (
        <div className="flex items-center gap-2 text-[10px]">
          <span className="rounded-full bg-[#F59E0B] px-1.5 py-0.5 font-bold text-white">2</span>
          <span className="font-bold text-[#8B95A1]">vs</span>
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#F59E0B] border-t-transparent" />
        </div>
      );
    case 56:
      return (
        <div className="relative h-14 w-16 rounded-lg border border-[#E5E8EB] bg-[#F9FAFB] dark:border-[#374151] dark:bg-[#232732]">
          <span className="absolute bottom-1.5 right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#F59E0B] text-[10px] font-black text-white">
            ↑
          </span>
        </div>
      );
    case 57:
      return (
        <div className="flex items-center gap-2">
          <div className="flex h-12 w-10 items-center justify-center rounded-md border bg-white text-[8px] font-bold dark:border-[#374151] dark:bg-[#232732]">
            Popup
          </div>
          <span className="text-[10px] font-bold text-[#8B95A1]">vs</span>
          <div className="flex h-12 w-10 items-center justify-center rounded-md bg-[#191F28]/90 text-[8px] font-bold text-white">
            Modal
          </div>
        </div>
      );
    case 58:
      return (
        <div className="flex items-center gap-1.5 text-[8px] font-bold">
          <div className="rounded border bg-white px-2 py-1 dark:border-[#374151] dark:bg-[#232732]">
            <span className="rounded bg-[#F59E0B] px-1.5 py-0.5 text-white">확인</span>
          </div>
          <span className="text-[#8B95A1]">vs</span>
          <div className="flex gap-1 rounded border bg-white px-1.5 py-1 dark:border-[#374151] dark:bg-[#232732]">
            <span className="rounded bg-[#E5E8EB] px-1 py-0.5 text-[#4E5968]">취소</span>
            <span className="rounded bg-[#F59E0B] px-1 py-0.5 text-white">확인</span>
          </div>
        </div>
      );
    case 59:
      return (
        <div className="flex items-center gap-2">
          <div className="relative h-12 w-9 overflow-hidden rounded border bg-[#F2F4F6] dark:border-[#374151] dark:bg-[#232732]">
            <div className="absolute inset-x-0 bottom-0 h-5 rounded-t-md bg-[#D6C7B2]" />
          </div>
          <span className="text-[10px] font-bold text-[#8B95A1]">vs</span>
          <div className="relative h-12 w-9 overflow-hidden rounded border bg-[#F2F4F6] dark:border-[#374151] dark:bg-[#232732]">
            <div className="absolute inset-y-0 right-0 w-4 bg-white dark:bg-[#374151]" />
          </div>
        </div>
      );
    case 60:
      return (
        <div className="flex items-center gap-1.5">
          <div className="rounded-full bg-[#191F28] px-2 py-0.5 text-[8px] text-white">저장됨</div>
          <span className="text-[10px] font-bold text-[#8B95A1]">vs</span>
          <div className="rounded bg-[#191F28] px-2 py-0.5 text-[8px] text-white">
            삭제 <span className="text-[#F59E0B]">취소</span>
          </div>
        </div>
      );
    case 61:
      return (
        <div className="flex items-center gap-1.5 text-[8px]">
          <span className="rounded bg-[#191F28] px-1.5 py-0.5 text-white">Tip</span>
          <span className="text-[10px] font-bold text-[#8B95A1]">vs</span>
          <span className="rounded border bg-white px-1.5 py-0.5 font-bold shadow-sm dark:border-[#374151] dark:bg-[#232732]">
            Popover
          </span>
        </div>
      );
    case 62:
      return (
        <div className="w-28 overflow-hidden rounded-lg border border-[#E5E8EB] bg-white dark:border-[#374151] dark:bg-[#232732]">
          <div className="flex items-center justify-between bg-[#FCD34D] px-2 py-0.5 text-[9px] font-bold text-[#191F28]">
            <span>공지 배너</span>
            <span>×</span>
          </div>
          <div className="h-7" />
        </div>
      );
    case 63:
      return (
        <div className="flex w-28 items-center gap-2">
          <span className="h-7 w-7 animate-pulse rounded-full bg-[#E5E8EB] dark:bg-[#374151]" />
          <div className="flex-1 space-y-1.5">
            <div className="h-2 w-full animate-pulse rounded bg-[#E5E8EB] dark:bg-[#374151]" />
            <div className="h-2 w-2/3 animate-pulse rounded bg-[#F2F4F6] dark:bg-[#2D3340]" />
          </div>
        </div>
      );
    case 64:
      return (
        <span className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-[#E5E8EB] border-t-[#F59E0B] dark:border-[#374151] dark:border-t-[#F59E0B]" />
      );
    case 65:
      return (
        <div
          className="w-28 cursor-pointer space-y-1"
          onClick={(e) => {
            e.stopPropagation();
            setProg((p) => (p >= 100 ? 30 : p + 15));
          }}
        >
          <div className="text-center text-[10px] font-extrabold tabular-nums">{prog}%</div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E5E8EB] dark:bg-[#374151]">
            <div
              className="h-full rounded-full bg-[#F59E0B] transition-all duration-300"
              style={{ width: `${prog}%` }}
            />
          </div>
        </div>
      );
    default:
      return null;
  }
};
