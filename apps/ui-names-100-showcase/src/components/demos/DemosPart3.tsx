import React, { useEffect, useState } from 'react';

export const DemoPart3: React.FC<{ num: number }> = ({ num }) => {
  const [count, setCount] = useState(1280);
  const [typedLen, setTypedLen] = useState(4);
  const [scrambleIdx, setScrambleIdx] = useState(0);
  const [ripples, setRipples] = useState<number[]>([]);
  const [liked, setLiked] = useState(false);
  const [swiped, setSwiped] = useState(false);
  const [sec, setSec] = useState(59);

  useEffect(() => {
    if (num === 67) {
      const id = setInterval(() => setTypedLen((v) => (v >= 4 ? 1 : v + 1)), 500);
      return () => clearInterval(id);
    }
    if (num === 68) {
      const id = setInterval(() => setScrambleIdx((v) => (v + 1) % 3), 650);
      return () => clearInterval(id);
    }
    if (num === 94) {
      const id = setInterval(() => setSec((s) => (s <= 10 ? 59 : s - 1)), 1000);
      return () => clearInterval(id);
    }
    return undefined;
  }, [num]);

  switch (num) {
    case 66:
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FCD34D] shadow-sm">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#191F28] text-[10px] font-bold text-white">
            ◉
          </span>
        </div>
      );
    case 67:
      return (
        <div className="text-sm font-extrabold tracking-tight">
          {'반가워요'.slice(0, typedLen)}
          <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-[#F59E0B] align-middle" />
        </div>
      );
    case 68:
      return (
        <div className="font-mono text-xs font-extrabold">
          {['UX 사#7%', 'UX %전!', 'UX 사전'][scrambleIdx]}
        </div>
      );
    case 69:
      return (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setCount((c) => c + 123);
          }}
          className="text-base font-black tabular-nums text-[#F59E0B]"
        >
          {count.toLocaleString()}
          <span className="ml-0.5 text-[10px] font-bold text-[#191F28] dark:text-white">명 ↑</span>
        </button>
      );
    case 70:
      return (
        <div className="text-sm font-black tracking-tight">
          REV<span className="border-l-2 border-[#F59E0B] pl-0.5 text-[#D1D6DB]">EAL</span>
        </div>
      );
    case 71:
      return (
        <div className="flex gap-1.5">
          <span className="h-5 w-5 rounded bg-[#FDE68A]/50" />
          <span className="h-5 w-5 rounded bg-[#FCD34D]/80" />
          <span className="h-5 w-5 rounded bg-[#F59E0B]" />
        </div>
      );
    case 72:
      return (
        <div className="flex items-center gap-1.5">
          <div className="space-y-1">
            <span className="block h-0.5 w-4 bg-[#9CA3AF]" />
            <span className="block h-0.5 w-6 bg-[#9CA3AF]" />
          </div>
          <span className="h-6 w-6 rounded-lg bg-[#F59E0B]" />
          <span className="text-xs font-bold">→</span>
        </div>
      );
    case 73:
      return (
        <div className="flex items-center gap-2">
          <div className="flex flex-col gap-1 rounded-lg bg-[#F2F4F6] p-1.5 dark:bg-[#232732]">
            <span className="h-2 w-8 rounded bg-[#F59E0B]" />
            <span className="h-2 w-8 rounded bg-[#D1D6DB] dark:bg-[#4B5563]" />
          </div>
          <span className="text-xs font-bold">↑</span>
        </div>
      );
    case 74:
      return (
        <div className="relative h-12 w-24">
          <div className="absolute left-0 top-0 h-7 w-14 rounded-lg bg-[#E5E8EB] dark:bg-[#374151]" />
          <div className="absolute right-0 top-2.5 h-8 w-16 rounded-lg bg-[#F59E0B]/85 shadow" />
        </div>
      );
    case 75:
      return (
        <div className="w-28 overflow-hidden rounded-lg bg-[#191F28] py-1 text-[9px] font-bold text-[#FCD34D]">
          <div className="inline-block whitespace-nowrap animate-marquee">
            SALE · SALE · SALE · SALE · SALE · SALE ·&nbsp;
          </div>
        </div>
      );
    case 76:
      return (
        <button
          type="button"
          onClick={(e) => e.stopPropagation()}
          className="rounded-lg bg-[#F59E0B] px-3 py-1 text-[11px] font-bold text-white transition hover:-translate-y-0.5 hover:shadow-md"
        >
          구매하기 ↗
        </button>
      );
    case 77:
      return (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            const id = Date.now();
            setRipples((r) => [...r.slice(-2), id]);
          }}
          className="relative overflow-hidden rounded-full bg-[#F59E0B] px-5 py-1.5 text-[10px] font-bold text-white"
        >
          Tap
          {ripples.map((id) => (
            <span
              key={id}
              className="animate-ripple pointer-events-none absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/60"
            />
          ))}
        </button>
      );
    case 78:
      return (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setLiked((v) => !v);
          }}
          className={`text-xl transition-transform duration-200 ${
            liked ? 'scale-125 text-[#F59E0B]' : 'scale-100 text-[#D97706]'
          }`}
        >
          {liked ? '💥' : '💛'}
        </button>
      );
    case 79:
      return (
        <div className="flex w-20 flex-col gap-1">
          <span className="h-1.5 w-10 rounded-full bg-[#F59E0B]" />
          <span className="ml-2 h-1.5 w-10 rounded-full bg-[#FBBF24]" />
          <span className="ml-4 h-1.5 w-10 rounded-full bg-[#FDE68A]" />
        </div>
      );
    case 80:
      return (
        <div className="relative h-6 w-24 overflow-hidden rounded-md bg-[#E5E8EB] dark:bg-[#374151]">
          <div className="animate-shimmer absolute inset-0 bg-gradient-to-r from-transparent via-white/75 to-transparent" />
        </div>
      );
    case 81:
      return (
        <div className="flex items-center gap-1">
          <div className="h-9 w-8 rounded bg-[#E5E8EB] dark:bg-[#374151]" />
          <span className="text-xs font-bold text-[#F59E0B]">←</span>
          <div className="h-9 w-8 rounded border border-[#191F28] bg-white dark:border-[#4B5563] dark:bg-[#232732]" />
        </div>
      );
    case 82:
      return (
        <div className="flex items-center gap-1.5">
          <div className="h-5 w-5 rounded bg-[#F59E0B]" />
          <span className="text-xs">→</span>
          <div className="h-9 w-10 rounded-lg bg-[#F59E0B] shadow-sm" />
        </div>
      );
    case 83:
      return (
        <div className="flex h-12 w-12 flex-col items-center justify-center rounded-xl border bg-[#F9FAFB] text-xs dark:border-[#374151] dark:bg-[#232732]">
          <span className="h-3 w-3 rounded-full border-2 border-[#D1D6DB]" />
          <span className="text-[11px] font-bold">↓</span>
        </div>
      );
    case 84:
      return (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setSwiped((v) => !v);
          }}
          className="flex w-28 overflow-hidden rounded-lg border border-[#191F28] bg-white text-[9px] font-bold dark:border-[#4B5563] dark:bg-[#232732]"
        >
          <span className={`flex-1 py-1.5 transition-all ${swiped ? '-ml-4' : ''}`}>밀어보기</span>
          <span className="bg-[#F59E0B] px-2 py-1.5 text-white">삭제</span>
        </button>
      );
    case 85:
      return (
        <div className="relative flex h-9 w-9 items-center justify-center">
          <span className="animate-pulse-ring absolute inset-0 rounded-full border-2 border-[#F59E0B]" />
          <span className="h-4 w-4 rounded-full bg-[#F59E0B]" />
        </div>
      );
    case 86:
      return (
        <div className="flex items-center gap-2">
          <span className="h-6 w-7 rounded bg-[#F59E0B]" />
          <span className="text-xs text-[#8B95A1]">→</span>
          <span className="h-6 w-7 rounded border-2 border-dashed border-[#9CA3AF]" />
        </div>
      );
    case 87:
      return (
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FCD34D] text-xs font-black text-[#191F28]">
          ↙ ↗
        </div>
      );
    case 88:
      return (
        <div className="relative flex items-center gap-1">
          <span className="h-7 w-4 rounded bg-[#E5E8EB] dark:bg-[#374151]" />
          <span className="h-9 w-8 rounded bg-[#F59E0B]" />
          <span className="h-7 w-4 rounded bg-[#E5E8EB] dark:bg-[#374151]" />
          <span className="absolute inset-y-0 left-1/2 w-px border-l border-dashed border-[#191F28]" />
        </div>
      );
    case 89:
      return (
        <div className="flex h-12 w-10 flex-col items-center justify-center gap-1 rounded-lg bg-[#F2F4F6] p-1 dark:bg-[#232732]">
          <span className="h-3.5 w-3.5 rounded-full bg-[#F59E0B]" />
          <span className="h-1 w-5 rounded bg-[#191F28] dark:bg-white" />
          <span className="text-[7px] text-[#8B95A1]">• • •</span>
        </div>
      );
    case 90:
      return (
        <div className="flex h-11 w-24 items-center gap-1.5 rounded-lg bg-[#191F28] px-2">
          <span className="h-4 w-4 rounded-full bg-[#F59E0B] ring-2 ring-white/40" />
          <span className="h-2.5 flex-1 rounded bg-white" />
        </div>
      );
    case 91:
      return (
        <div className="text-center leading-tight">
          <div className="text-[9px] text-[#9CA3AF] line-through">390,000원</div>
          <div className="text-xs font-black text-[#191F28] dark:text-white">249,000원</div>
        </div>
      );
    case 92:
      return (
        <div className="flex items-end gap-1">
          <div className="h-8 w-6 rounded bg-[#E5E8EB] dark:bg-[#374151]" />
          <div className="h-11 w-7 rounded border border-[#191F28] bg-[#FCD34D]" />
          <div className="h-8 w-6 rounded bg-[#E5E8EB] dark:bg-[#374151]" />
        </div>
      );
    case 93:
      return (
        <div className="text-center">
          <div className="text-[10px] font-bold">👥 2,300명</div>
          <div className="text-[10px] text-[#F59E0B]">★★★★★ 4.9</div>
        </div>
      );
    case 94:
      return (
        <div className="flex items-center gap-1 font-mono text-[10px] font-extrabold tabular-nums">
          <span className="rounded bg-[#191F28] px-1.5 py-0.5 text-white">02</span>:
          <span className="rounded bg-[#191F28] px-1.5 py-0.5 text-white">14</span>:
          <span className="rounded bg-[#191F28] px-1.5 py-0.5 text-[#FCD34D]">{sec}</span>
        </div>
      );
    case 95:
      return (
        <div className="w-20 overflow-hidden rounded-lg border border-[#E5E8EB] bg-white dark:border-[#374151] dark:bg-[#232732]">
          <div className="h-3 bg-[#F59E0B]" />
          <div className="space-y-1 p-1.5">
            <div className="h-1 w-12 rounded bg-[#E5E8EB]" />
            <div className="h-1 w-10 rounded bg-[#E5E8EB]" />
          </div>
        </div>
      );
    case 96:
      return (
        <div className="flex gap-1.5">
          <div className="h-9 w-8 rounded-lg border bg-white p-1.5">
            <div className="h-1 w-4 rounded bg-[#191F28]" />
          </div>
          <div className="h-9 w-8 rounded-lg bg-[#191F28] p-1.5">
            <div className="h-1 w-4 rounded bg-[#F59E0B]" />
          </div>
        </div>
      );
    case 97:
      return (
        <div className="flex h-12 w-24 items-center justify-center rounded-xl bg-gradient-to-br from-[#FCD34D] to-[#F59E0B] p-2">
          <div className="h-7 w-16 rounded-lg border border-white/50 bg-white/30 backdrop-blur-sm" />
        </div>
      );
    case 98:
      return (
        <div className="flex h-12 w-20 items-center justify-center rounded-xl bg-[#EAE6DF]">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#EAE6DF] text-[10px] text-[#6B7684] shadow-[4px_4px_8px_#cfc9bf,-4px_-4px_8px_#ffffff]">
            ○
          </span>
        </div>
      );
    case 99:
      return (
        <div className="h-10 w-20 rounded-xl bg-gradient-to-r from-[#FDE68A] via-[#F59E0B] to-[#D97706]" />
      );
    case 100:
      return (
        <div className="flex h-10 w-18 items-center rounded-xl bg-white px-2.5 shadow-[0_8px_20px_rgba(25,31,40,0.18)] dark:bg-[#232732]">
          <div className="h-1.5 w-8 rounded bg-[#191F28] dark:bg-white" />
        </div>
      );
    default:
      return null;
  }
};
