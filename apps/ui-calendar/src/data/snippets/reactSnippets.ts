export const REACT_SNIPPETS: Record<string, string> = {
  'inline-calendar': `import { useState } from 'react';

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

export function InlineCalendar() {
  const [viewDate, setViewDate] = useState(new Date(2026, 11, 1));
  const [selected, setSelected] = useState<Date>(new Date(2026, 11, 18));

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const totalCells = firstDay + daysInMonth > 35 ? 42 : 35;

  const cells = Array.from({ length: totalCells }, (_, idx) => {
    const date = new Date(year, month, idx - firstDay + 1);
    return { date, inMonth: date.getMonth() === month };
  });

  const isSameDay = (a: Date, b: Date) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

  return (
    <div className="w-full max-w-[340px] rounded-2xl border border-[#E5E8EB] bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setViewDate(new Date(year, month - 1, 1))}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-[#4E5968] hover:bg-[#F2F4F6]"
          aria-label="이전 달"
        >
          ‹
        </button>
        <span className="text-[15px] font-bold text-[#191F28]">
          {year}년 {month + 1}월
        </span>
        <button
          type="button"
          onClick={() => setViewDate(new Date(year, month + 1, 1))}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-[#4E5968] hover:bg-[#F2F4F6]"
          aria-label="다음 달"
        >
          ›
        </button>
      </div>

      <div className="mb-2 grid grid-cols-7 text-center text-xs font-medium text-[#8B95A1]">
        {WEEKDAYS.map((day) => (
          <div key={day} className="py-1">{day}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-1 text-center">
        {cells.map(({ date, inMonth }) => {
          const active = isSameDay(date, selected);
          return (
            <button
              key={date.toISOString()}
              type="button"
              onClick={() => {
                setSelected(date);
                if (!inMonth) setViewDate(new Date(date.getFullYear(), date.getMonth(), 1));
              }}
              className={[
                'mx-auto flex h-9 w-9 items-center justify-center rounded-xl text-sm font-medium transition',
                active
                  ? 'bg-[#3182F6] font-semibold text-white shadow-sm'
                  : inMonth
                    ? 'text-[#191F28] hover:bg-[#F2F4F6]'
                    : 'text-[#B0B8C1] hover:bg-[#F2F4F6]',
              ].join(' ')}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}`,

  'popover-calendar': `import { useEffect, useRef, useState } from 'react';

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

function formatDate(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return \`\${y}-\${m}-\${day}\`;
}

export function PopoverCalendar() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(new Date(2026, 11, 18));
  const [viewDate, setViewDate] = useState(new Date(2026, 11, 1));
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = Array.from({ length: firstDay + daysInMonth }, (_, i) =>
    i < firstDay ? null : new Date(year, month, i - firstDay + 1)
  );

  return (
    <div ref={containerRef} className="relative w-full max-w-[320px]">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={[
          'flex w-full items-center justify-between rounded-xl border bg-white px-4 py-3 text-left text-sm font-medium transition',
          open
            ? 'border-[#3182F6] ring-4 ring-[#3182F6]/10'
            : 'border-[#E5E8EB] hover:border-[#B0B8C1]',
        ].join(' ')}
      >
        <span className="text-[#191F28]">{formatDate(selected)}</span>
        <span className="text-xs text-[#8B95A1]">{open ? '닫기' : '선택'}</span>
      </button>

      {open && (
        <div className="absolute left-0 top-[calc(100%+8px)] z-30 w-full rounded-2xl border border-[#E5E8EB] bg-white p-4 shadow-xl">
          <div className="mb-3 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setViewDate(new Date(year, month - 1, 1))}
              className="rounded-lg px-2 py-1 text-sm text-[#4E5968] hover:bg-[#F2F4F6]"
            >
              ‹
            </button>
            <span className="text-sm font-bold text-[#191F28]">
              {year}년 {month + 1}월
            </span>
            <button
              type="button"
              onClick={() => setViewDate(new Date(year, month + 1, 1))}
              className="rounded-lg px-2 py-1 text-sm text-[#4E5968] hover:bg-[#F2F4F6]"
            >
              ›
            </button>
          </div>

          <div className="mb-1 grid grid-cols-7 text-center text-[11px] font-medium text-[#8B95A1]">
            {WEEKDAYS.map((w) => <div key={w} className="py-1">{w}</div>)}
          </div>

          <div className="grid grid-cols-7 gap-y-1 text-center">
            {cells.map((date, idx) => {
              if (!date) return <div key={\`empty-\${idx}\`} />;
              const isSelected = formatDate(date) === formatDate(selected);
              return (
                <button
                  key={date.toISOString()}
                  type="button"
                  onClick={() => {
                    setSelected(date);
                    setOpen(false);
                  }}
                  className={[
                    'mx-auto flex h-8 w-8 items-center justify-center rounded-lg text-xs font-medium transition',
                    isSelected
                      ? 'bg-[#3182F6] font-semibold text-white'
                      : 'text-[#191F28] hover:bg-[#F2F4F6]',
                  ].join(' ')}
                >
                  {date.getDate()}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}`,

  'bottom-sheet': `import { useState } from 'react';

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

export function BottomSheetCalendar() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(new Date(2026, 11, 24));
  const [draft, setDraft] = useState(new Date(2026, 11, 24));

  const year = draft.getFullYear();
  const month = draft.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = Array.from({ length: firstDay + daysInMonth }, (_, i) =>
    i < firstDay ? null : new Date(year, month, i - firstDay + 1)
  );

  const sameDay = (a: Date, b: Date) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

  return (
    <div className="relative mx-auto w-full max-w-[360px]">
      <button
        type="button"
        onClick={() => {
          setDraft(selected);
          setOpen(true);
        }}
        className="flex w-full items-center justify-between rounded-2xl border border-[#E5E8EB] bg-white px-4 py-3.5 text-left"
      >
        <div>
          <p className="text-xs text-[#8B95A1]">방문 예정일</p>
          <p className="mt-0.5 text-sm font-semibold text-[#191F28]">
            {selected.getFullYear()}년 {selected.getMonth() + 1}월 {selected.getDate()}일
          </p>
        </div>
        <span className="rounded-lg bg-[#E8F3FF] px-2.5 py-1 text-xs font-semibold text-[#3182F6]">
          변경
        </span>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 sm:items-center sm:p-4">
          <div className="w-full max-w-[400px] rounded-t-3xl bg-white px-5 pb-6 pt-3 shadow-2xl sm:rounded-3xl">
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[#D1D6DB]" />
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-bold text-[#191F28]">날짜 선택</h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-[#8B95A1] hover:text-[#191F28]"
              >
                닫기
              </button>
            </div>

            <div className="mb-2 grid grid-cols-7 text-center text-xs font-medium text-[#8B95A1]">
              {WEEKDAYS.map((w) => <div key={w} className="py-1">{w}</div>)}
            </div>

            <div className="grid grid-cols-7 gap-y-1.5 text-center">
              {cells.map((date, idx) => {
                if (!date) return <div key={\`empty-\${idx}\`} />;
                const active = sameDay(date, draft);
                return (
                  <button
                    key={date.toISOString()}
                    type="button"
                    onClick={() => setDraft(date)}
                    className={[
                      'mx-auto flex h-9 w-9 items-center justify-center rounded-xl text-sm font-medium transition',
                      active
                        ? 'bg-[#3182F6] font-semibold text-white'
                        : 'text-[#191F28] hover:bg-[#F2F4F6]',
                    ].join(' ')}
                  >
                    {date.getDate()}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                setSelected(draft);
                setOpen(false);
              }}
              className="mt-5 w-full rounded-2xl bg-[#3182F6] py-3.5 text-sm font-semibold text-white transition hover:bg-[#1B64DA]"
            >
              {draft.getMonth() + 1}월 {draft.getDate()}일 선택 완료
            </button>
          </div>
        </div>
      )}
    </div>
  );
}`,

  'month-picker': `import { useState } from 'react';

const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);

export function MonthPicker() {
  const [year, setYear] = useState(2026);
  const [selectedMonth, setSelectedMonth] = useState(10);

  return (
    <div className="w-full max-w-[340px] rounded-2xl border border-[#E5E8EB] bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setYear((y) => y - 1)}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-[#4E5968] hover:bg-[#F2F4F6]"
          aria-label="이전 연도"
        >
          ‹
        </button>
        <span className="text-[15px] font-bold text-[#191F28]">{year}년</span>
        <button
          type="button"
          onClick={() => setYear((y) => y + 1)}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-[#4E5968] hover:bg-[#F2F4F6]"
          aria-label="다음 연도"
        >
          ›
        </button>
      </div>

      <div className="grid grid-cols-4 gap-2.5">
        {MONTHS.map((m) => {
          const active = m === selectedMonth;
          return (
            <button
              key={m}
              type="button"
              onClick={() => setSelectedMonth(m)}
              className={[
                'h-12 rounded-xl text-sm font-semibold transition',
                active
                  ? 'bg-[#3182F6] text-white shadow-sm'
                  : 'bg-[#F2F4F6] text-[#333D4B] hover:bg-[#E5E8EB]',
              ].join(' ')}
            >
              {m}월
            </button>
          );
        })}
      </div>
    </div>
  );
}`,

  'wheel-picker': `import { useEffect, useRef, useState } from 'react';

const ITEM_HEIGHT = 40;
const YEARS = Array.from({ length: 60 }, (_, i) => 1970 + i);
const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);

interface ColumnProps<T extends number> {
  items: T[];
  value: T;
  format: (v: T) => string;
  onChange: (v: T) => void;
}

function WheelColumn<T extends number>({ items, value, format, onChange }: ColumnProps<T>) {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const idx = items.indexOf(value);
    if (listRef.current && idx >= 0) {
      listRef.current.scrollTo({ top: idx * ITEM_HEIGHT, behavior: 'smooth' });
    }
  }, [value, items]);

  const handleScroll = () => {
    if (!listRef.current) return;
    const idx = Math.round(listRef.current.scrollTop / ITEM_HEIGHT);
    const clamped = Math.max(0, Math.min(items.length - 1, idx));
    if (items[clamped] !== value) onChange(items[clamped]);
  };

  return (
    <div
      ref={listRef}
      onScroll={handleScroll}
      className="h-[200px] flex-1 snap-y snap-mandatory overflow-y-auto py-[80px] [scrollbar-width:none]"
    >
      {items.map((item) => {
        const active = item === value;
        return (
          <button
            key={item}
            type="button"
            onClick={() => onChange(item)}
            className={[
              'flex h-[40px] w-full snap-center items-center justify-center text-sm transition',
              active ? 'font-bold text-[#191F28]' : 'text-[#8B95A1]',
            ].join(' ')}
          >
            {format(item)}
          </button>
        );
      })}
    </div>
  );
}

export function WheelPicker() {
  const [year, setYear] = useState(1987);
  const [month, setMonth] = useState(8);
  const [day, setDay] = useState(15);

  const daysInMonth = new Date(year, month, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const safeDay = Math.min(day, daysInMonth);

  return (
    <div className="relative w-full max-w-[340px] rounded-2xl border border-[#E5E8EB] bg-white p-4">
      <div className="pointer-events-none absolute inset-x-4 top-1/2 h-[40px] -translate-y-1/2 rounded-xl border-y border-[#3182F6]/30 bg-[#E8F3FF]/60" />
      <div className="relative z-10 flex items-center">
        <WheelColumn items={YEARS} value={year} format={(v) => \`\${v}년\`} onChange={setYear} />
        <WheelColumn items={MONTHS} value={month} format={(v) => \`\${v}월\`} onChange={setMonth} />
        <WheelColumn items={days} value={safeDay} format={(v) => \`\${v}일\`} onChange={setDay} />
      </div>
    </div>
  );
}`,

  'date-input': `import { useState } from 'react';

function formatBirthDigits(raw: string) {
  const digits = raw.replace(/\\D/g, '').slice(0, 8);
  if (digits.length <= 4) return digits;
  if (digits.length <= 6) return \`\${digits.slice(0, 4)} / \${digits.slice(4)}\`;
  return \`\${digits.slice(0, 4)} / \${digits.slice(4, 6)} / \${digits.slice(6)}\`;
}

function validateDigits(digits: string): string | null {
  if (digits.length < 8) return null;
  const y = Number(digits.slice(0, 4));
  const m = Number(digits.slice(4, 6));
  const d = Number(digits.slice(6, 8));
  if (m < 1 || m > 12) return '올바른 월(01~12)을 입력해주세요.';
  const maxDay = new Date(y, m, 0).getDate();
  if (d < 1 || d > maxDay) return \`해당 월은 1~\${maxDay}일까지 입력 가능합니다.\`;
  return null;
}

export function DateInput() {
  const [digits, setDigits] = useState('198405');
  const error = validateDigits(digits);
  const isComplete = digits.length === 8 && !error;

  return (
    <div className="w-full max-w-[320px]">
      <label className="mb-2 block text-xs font-semibold text-[#4E5968]">
        생년월일
      </label>
      <input
        type="text"
        inputMode="numeric"
        value={formatBirthDigits(digits)}
        onChange={(e) => setDigits(e.target.value.replace(/\\D/g, '').slice(0, 8))}
        placeholder="YYYY / MM / DD"
        className={[
          'w-full rounded-xl border bg-white px-4 py-3 text-base font-semibold tracking-wider text-[#191F28] outline-none transition',
          error
            ? 'border-[#F04452] ring-4 ring-[#F04452]/10'
            : 'border-[#3182F6] ring-4 ring-[#3182F6]/10',
        ].join(' ')}
      />
      <p className={\`mt-2 text-xs \${error ? 'text-[#F04452]' : isComplete ? 'text-[#3182F6]' : 'text-[#8B95A1]'}\`}>
        {error ?? (isComplete ? '입력이 완료되었습니다.' : '숫자 8자리만')}
      </p>
    </div>
  );
}`,

  'time-slots': `import { useState } from 'react';

const SLOTS = [
  { time: '10:00', available: true },
  { time: '10:30', available: true },
  { time: '11:00', available: false },
  { time: '11:30', available: true },
  { time: '14:00', available: true },
  { time: '14:30', available: true },
  { time: '15:00', available: true },
  { time: '16:00', available: false },
  { time: '16:30', available: true },
];

export function TimeSlots() {
  const [selected, setSelected] = useState('14:00');

  return (
    <div className="w-full max-w-[340px] rounded-2xl border border-[#E5E8EB] bg-white p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-bold text-[#191F28]">예약 시간 선택</span>
        <span className="text-xs font-medium text-[#3182F6]">선택됨: {selected}</span>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {SLOTS.map(({ time, available }) => {
          const active = selected === time;
          return (
            <button
              key={time}
              type="button"
              disabled={!available}
              onClick={() => setSelected(time)}
              className={[
                'h-12 rounded-xl border text-sm font-semibold transition',
                !available
                  ? 'cursor-not-allowed border-[#F2F4F6] bg-[#F9FAFB] text-[#B0B8C1] line-through'
                  : active
                    ? 'border-[#3182F6] bg-[#3182F6] text-white shadow-sm'
                    : 'border-[#E5E8EB] bg-white text-[#333D4B] hover:border-[#3182F6]/50 hover:bg-[#F9FAFB]',
              ].join(' ')}
            >
              {time}
            </button>
          );
        })}
      </div>
    </div>
  );
}`,

  'date-range': `import { useState } from 'react';

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

export function DateRangeCalendar() {
  const [start, setStart] = useState<Date | null>(new Date(2026, 11, 19));
  const [end, setEnd] = useState<Date | null>(new Date(2026, 11, 24));

  const year = 2026;
  const month = 11;
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = Array.from({ length: firstDay + daysInMonth }, (_, i) =>
    i < firstDay ? null : new Date(year, month, i - firstDay + 1)
  );

  const timeOf = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

  const handleSelect = (date: Date) => {
    if (!start || (start && end)) {
      setStart(date);
      setEnd(null);
      return;
    }
    if (timeOf(date) < timeOf(start)) {
      setEnd(start);
      setStart(date);
    } else {
      setEnd(date);
    }
  };

  return (
    <div className="w-full max-w-[340px] rounded-2xl border border-[#E5E8EB] bg-white p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-bold text-[#191F28]">2026년 12월</span>
        <span className="text-xs font-medium text-[#3182F6]">
          {start && end
            ? \`\${start.getDate()}일 ~ \${end.getDate()}일\`
            : start
              ? \`\${start.getDate()}일 ~ 종료일 선택\`
              : '시작일 선택'}
        </span>
      </div>

      <div className="mb-1 grid grid-cols-7 text-center text-xs font-medium text-[#8B95A1]">
        {WEEKDAYS.map((w) => <div key={w} className="py-1">{w}</div>)}
      </div>

      <div className="grid grid-cols-7 gap-y-1 text-center">
        {cells.map((date, idx) => {
          if (!date) return <div key={\`empty-\${idx}\`} />;
          const t = timeOf(date);
          const isStart = start ? t === timeOf(start) : false;
          const isEnd = end ? t === timeOf(end) : false;
          const inRange = start && end ? t > timeOf(start) && t < timeOf(end) : false;

          return (
            <button
              key={date.toISOString()}
              type="button"
              onClick={() => handleSelect(date)}
              className={[
                'mx-auto flex h-9 w-full items-center justify-center text-sm font-medium transition',
                isStart || isEnd
                  ? 'rounded-xl bg-[#3182F6] font-semibold text-white'
                  : inRange
                    ? 'bg-[#E8F3FF] text-[#1B64DA]'
                    : 'rounded-xl text-[#191F28] hover:bg-[#F2F4F6]',
              ].join(' ')}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}`,

  'preset-buttons': `import { useState } from 'react';

type PresetId = 'today' | '7d' | 'thisMonth' | 'lastMonth' | '3m';

const PRESETS: { id: PresetId; label: string }[] = [
  { id: 'today', label: '오늘' },
  { id: '7d', label: '최근 7일' },
  { id: 'thisMonth', label: '이번 달' },
  { id: 'lastMonth', label: '지난달' },
  { id: '3m', label: '최근 3개월' },
];

function computeRange(id: PresetId, base = new Date(2026, 11, 14)) {
  const fmt = (d: Date) =>
    \`\${String(d.getMonth() + 1).padStart(2, '0')}-\${String(d.getDate()).padStart(2, '0')}\`;
  const y = base.getFullYear();
  const m = base.getMonth();

  switch (id) {
    case 'today':
      return \`\${fmt(base)} ~ \${fmt(base)}\`;
    case '7d':
      return \`\${fmt(new Date(y, m, base.getDate() - 6))} ~ \${fmt(base)}\`;
    case 'thisMonth':
      return \`\${fmt(new Date(y, m, 1))} ~ \${fmt(base)}\`;
    case 'lastMonth':
      return \`\${fmt(new Date(y, m - 1, 1))} ~ \${fmt(new Date(y, m, 0))}\`;
    case '3m':
      return \`\${fmt(new Date(y, m - 3, base.getDate()))} ~ \${fmt(base)}\`;
  }
}

export function PresetButtons() {
  const [selected, setSelected] = useState<PresetId>('7d');

  return (
    <div className="w-full max-w-[340px] rounded-2xl border border-[#E5E8EB] bg-white p-5">
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((preset) => {
          const active = selected === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => setSelected(preset.id)}
              className={[
                'rounded-full px-3.5 py-2 text-xs font-semibold transition',
                active
                  ? 'bg-[#3182F6] text-white shadow-sm'
                  : 'bg-[#F2F4F6] text-[#4E5968] hover:bg-[#E5E8EB]',
              ].join(' ')}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      <div className="mt-5 rounded-xl border border-[#E5E8EB] bg-[#F9FAFB] px-3.5 py-2.5 text-xs font-medium text-[#333D4B]">
        {computeRange(selected)}
      </div>
    </div>
  );
}`,
};
