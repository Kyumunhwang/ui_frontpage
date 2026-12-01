import { useEffect, useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  WEEKDAYS_KO,
  buildMonthGrid,
  formatKoreanDate,
  isSameDay,
} from '../../../utils/dateUtils';
import type { DemoComponentProps } from './types';

export function BottomSheetCalendarDemo({ onValueChange }: DemoComponentProps) {
  const [open, setOpen] = useState(true);
  const [confirmedDate, setConfirmedDate] = useState<Date>(() => new Date(2026, 11, 24));
  const [draftDate, setDraftDate] = useState<Date>(() => new Date(2026, 11, 24));
  const [viewDate, setViewDate] = useState<Date>(() => new Date(2026, 11, 1));

  useEffect(() => {
    onValueChange?.(formatKoreanDate(confirmedDate));
  }, [confirmedDate, onValueChange]);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const cells = buildMonthGrid(year, month);

  const openSheet = () => {
    setDraftDate(confirmedDate);
    setViewDate(new Date(confirmedDate.getFullYear(), confirmedDate.getMonth(), 1));
    setOpen(true);
  };

  const handleConfirm = () => {
    setConfirmedDate(draftDate);
    setOpen(false);
  };

  return (
    <div className="relative h-[430px] w-full max-w-[336px] overflow-hidden rounded-[24px] border border-[#E5E8EB] bg-[#F9FAFB] shadow-sm">
      {/* Underlying Mobile Screen */}
      <div className="flex h-full flex-col justify-between p-5">
        <div>
          <div className="mb-1 text-xs font-semibold text-[#3182F6]">방문 수거 신청</div>
          <h4 className="text-lg font-bold tracking-tight text-[#191F28]">
            기사님이 언제 방문할까요?
          </h4>
          <p className="mt-1 text-xs text-[#8B95A1]">
            오전 9시 ~ 오후 6시 사이에 방문합니다.
          </p>

          <button
            type="button"
            onClick={openSheet}
            className="mt-5 flex w-full items-center justify-between rounded-2xl border border-[#E5E8EB] bg-white px-4 py-4 text-left shadow-xs transition hover:border-[#3182F6]"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F3FF] text-[#3182F6]">
                <CalendarDays className="h-5 w-5" />
              </div>
              <div>
                <div className="text-[11px] font-medium text-[#8B95A1]">방문 희망일</div>
                <div className="mt-0.5 text-sm font-bold text-[#191F28]">
                  {formatKoreanDate(confirmedDate)}
                </div>
              </div>
            </div>
            <span className="rounded-lg bg-[#F2F4F6] px-2.5 py-1.5 text-xs font-semibold text-[#4E5968]">
              변경
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={openSheet}
          className="w-full rounded-2xl bg-[#3182F6] py-3.5 text-sm font-semibold text-white transition hover:bg-[#1B64DA]"
        >
          날짜 다시 선택하기
        </button>
      </div>

      {/* Dimmed Backdrop + Bottom Sheet inside Frame */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="animate-fade-in absolute inset-0 z-20 flex items-end bg-[#191F28]/55 backdrop-blur-[1px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-sheet-up w-full rounded-t-[24px] bg-white px-4 pb-4 pt-2.5 shadow-[0_-10px_30px_rgba(0,0,0,0.16)]"
          >
            <div className="mx-auto mb-3 h-1 w-9 rounded-full bg-[#D1D6DB]" />

            <div className="mb-3 flex items-center justify-between px-1">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setViewDate(new Date(year, month - 1, 1))}
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-[#4E5968] hover:bg-[#F2F4F6]"
                  aria-label="이전 달"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="text-sm font-bold text-[#191F28]">
                  {year}년 {month + 1}월
                </span>
                <button
                  type="button"
                  onClick={() => setViewDate(new Date(year, month + 1, 1))}
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-[#4E5968] hover:bg-[#F2F4F6]"
                  aria-label="다음 달"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-[#8B95A1] hover:bg-[#F2F4F6] hover:text-[#191F28]"
                aria-label="닫기"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mb-1 grid grid-cols-7 text-center text-[11px] font-medium text-[#8B95A1]">
              {WEEKDAYS_KO.map((w) => (
                <div key={w} className="py-1">
                  {w}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-y-0.5 text-center">
              {cells.slice(0, 35).map((cell) => {
                const isSelected = isSameDay(cell.date, draftDate);
                return (
                  <button
                    key={cell.iso}
                    type="button"
                    onClick={() => setDraftDate(cell.date)}
                    className={[
                      'mx-auto flex h-8 w-8 items-center justify-center rounded-xl text-xs font-medium transition',
                      isSelected
                        ? 'bg-[#3182F6] font-bold text-white shadow-sm'
                        : cell.isCurrentMonth
                          ? 'text-[#191F28] hover:bg-[#F2F4F6]'
                          : 'text-[#B0B8C1] hover:bg-[#F2F4F6]',
                    ].join(' ')}
                  >
                    {cell.day}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleConfirm}
              className="mt-3.5 w-full rounded-xl bg-[#3182F6] py-3 text-xs font-bold text-white transition hover:bg-[#1B64DA] active:scale-[0.99]"
            >
              {draftDate.getMonth() + 1}월 {draftDate.getDate()}일 선택 완료
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
