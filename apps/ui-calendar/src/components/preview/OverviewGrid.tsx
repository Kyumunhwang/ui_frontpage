import { CALENDAR_PATTERNS, type PatternId } from '../../data/calendarPatterns';

interface OverviewGridProps {
  activePatternId: PatternId;
  onSelectPattern: (id: PatternId) => void;
}

function MiniCalendarCells({
  selectedDays = [18],
  rangeDays = [],
}: {
  selectedDays?: number[];
  rangeDays?: number[];
}) {
  const days = Array.from({ length: 21 }, (_, idx) => idx + 6);
  return (
    <div className="w-full">
      <div className="mb-1.5 grid grid-cols-7 text-center text-[9px] font-medium text-[#8B95A1]">
        {['일', '월', '화', '수', '목', '금', '토'].map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-y-1 text-center text-[10px]">
        {days.map((d) => {
          const isSelected = selectedDays.includes(d);
          const inRange = rangeDays.includes(d);
          return (
            <div
              key={d}
              className={[
                'mx-auto flex h-5 w-5 items-center justify-center rounded-md font-medium',
                isSelected
                  ? 'bg-[#3182F6] font-bold text-white'
                  : inRange
                    ? 'bg-[#E8F3FF] font-semibold text-[#1B64DA]'
                    : 'text-[#333D4B]',
              ].join(' ')}
            >
              {d}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function renderThumbnail(id: PatternId) {
  switch (id) {
    case 'inline-calendar':
      return (
        <div className="flex h-full w-full items-center justify-center rounded-xl border border-[#E5E8EB] bg-white p-3">
          <MiniCalendarCells selectedDays={[18]} />
        </div>
      );
    case 'popover-calendar':
      return (
        <div className="flex h-full w-full flex-col justify-start gap-1.5">
          <div className="rounded-lg border-2 border-[#3182F6] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#191F28]">
            2026-12-18
          </div>
          <div className="flex-1 rounded-xl border border-[#3182F6]/35 bg-white p-2.5 shadow-sm">
            <MiniCalendarCells selectedDays={[18]} />
          </div>
        </div>
      );
    case 'bottom-sheet':
      return (
        <div className="relative flex h-full w-full flex-col justify-end overflow-hidden rounded-xl bg-[#4E5968]">
          <div className="rounded-t-2xl bg-white px-3 pb-3 pt-2 shadow-lg">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-[#D1D6DB]" />
            <MiniCalendarCells selectedDays={[24]} rangeDays={[25, 26]} />
          </div>
        </div>
      );
    case 'month-picker':
      return (
        <div className="grid h-full w-full grid-cols-4 gap-1.5 rounded-xl border border-[#E5E8EB] bg-white p-3">
          {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
            <div
              key={m}
              className={[
                'flex items-center justify-center rounded-lg text-[10px] font-semibold',
                m === 10
                  ? 'bg-[#3182F6] text-white'
                  : 'bg-[#F2F4F6] text-[#333D4B]',
              ].join(' ')}
            >
              {m}월
            </div>
          ))}
        </div>
      );
    case 'wheel-picker':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl border border-[#E5E8EB] bg-white px-4">
          <div className="absolute inset-x-3 top-1/2 h-7 -translate-y-1/2 rounded-lg border-y border-[#3182F6]/35 bg-[#E8F3FF]/70" />
          <div className="relative z-10 grid w-full grid-cols-3 text-center text-[11px] leading-6">
            <div className="text-[#8B95A1]">
              <div>1985</div>
              <div>1986</div>
              <div className="font-bold text-[#191F28]">1987</div>
              <div>1988</div>
              <div>1989</div>
            </div>
            <div className="text-[#8B95A1]">
              <div>6월</div>
              <div>7월</div>
              <div className="font-bold text-[#191F28]">8월</div>
              <div>9월</div>
              <div>10월</div>
            </div>
            <div className="text-[#8B95A1]">
              <div>13일</div>
              <div>14일</div>
              <div className="font-bold text-[#191F28]">15일</div>
              <div>16일</div>
              <div>17일</div>
            </div>
          </div>
        </div>
      );
    case 'date-input':
      return (
        <div className="flex h-full w-full flex-col justify-center rounded-xl border border-[#E5E8EB] bg-white px-4">
          <div className="rounded-xl border-2 border-[#3182F6] px-3 py-2 text-sm font-semibold tracking-wide text-[#191F28]">
            1984 / 05
          </div>
          <div className="mt-1.5 text-[10px] text-[#8B95A1]">숫자 8자리만</div>
        </div>
      );
    case 'time-slots':
      return (
        <div className="grid h-full w-full grid-cols-3 gap-1.5 rounded-xl border border-[#E5E8EB] bg-white p-3">
          {[
            ['10:00', true],
            ['10:30', true],
            ['11:00', false],
            ['11:30', true],
            ['14:00', true],
            ['14:30', true],
            ['15:00', true],
            ['16:00', false],
            ['16:30', true],
          ].map(([time, ok]) => (
            <div
              key={String(time)}
              className={[
                'flex items-center justify-center rounded-lg border text-[10px] font-semibold',
                time === '14:00'
                  ? 'border-[#3182F6] bg-[#3182F6] text-white'
                  : ok
                    ? 'border-[#E5E8EB] bg-white text-[#333D4B]'
                    : 'border-[#F2F4F6] bg-[#F9FAFB] text-[#B0B8C1]',
              ].join(' ')}
            >
              {time}
            </div>
          ))}
        </div>
      );
    case 'date-range':
      return (
        <div className="flex h-full w-full items-center justify-center rounded-xl border border-[#E5E8EB] bg-white p-3">
          <MiniCalendarCells
            selectedDays={[19, 24]}
            rangeDays={[20, 21, 22, 23]}
          />
        </div>
      );
    case 'preset-buttons':
      return (
        <div className="flex h-full w-full flex-col justify-between rounded-xl border border-[#E5E8EB] bg-white p-3.5">
          <div className="flex flex-wrap gap-1.5">
            {['오늘', '최근 7일', '이번 달', '지난달', '최근 3개월'].map((label) => (
              <span
                key={label}
                className={[
                  'rounded-full px-2.5 py-1 text-[10px] font-semibold',
                  label === '최근 7일'
                    ? 'bg-[#3182F6] text-white'
                    : 'bg-[#F2F4F6] text-[#4E5968]',
                ].join(' ')}
              >
                {label}
              </span>
            ))}
          </div>
          <div className="rounded-lg border border-[#E5E8EB] bg-[#F9FAFB] px-2.5 py-1.5 text-[10px] font-medium text-[#4E5968]">
            12-08 ~ 12-14
          </div>
        </div>
      );
  }
}

export function OverviewGrid({
  activePatternId,
  onSelectPattern,
}: OverviewGridProps) {
  return (
    <div className="custom-scrollbar h-full overflow-y-auto bg-[#0B162C] p-6 sm:p-8">
      <div className="mx-auto max-w-[960px]">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#3182F6]/20 px-3 py-1 text-xs font-semibold text-[#6BA8FF]">
              9가지 UI/UX 패턴 한눈에 보기
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">
              날짜 & 시간 선택 패턴 쇼케이스
            </h2>
            <p className="mt-1 text-sm text-[#94A3B8]">
              카드를 클릭하면 인터랙티브 프리뷰와 복사용 코드 스니펫으로 바로 이동합니다.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {CALENDAR_PATTERNS.map((pattern) => {
            const isSelected = pattern.id === activePatternId;
            return (
              <button
                key={pattern.id}
                type="button"
                onClick={() => onSelectPattern(pattern.id)}
                className={[
                  'group flex flex-col rounded-3xl bg-white p-4 text-left transition-all duration-200 hover:-translate-y-1',
                  isSelected
                    ? 'ring-4 ring-[#3182F6] shadow-[0_0_32px_rgba(49,130,246,0.45)]'
                    : 'shadow-lg hover:ring-2 hover:ring-[#3182F6]/60',
                ].join(' ')}
              >
                <div className="mb-3.5 h-[196px] w-full overflow-hidden rounded-2xl bg-[#F9FAFB] p-2">
                  {renderThumbnail(pattern.id)}
                </div>

                <div className="flex items-baseline gap-2 px-1">
                  <span className="text-base font-extrabold text-[#3182F6]">
                    {pattern.number}
                  </span>
                  <span className="text-base font-bold text-[#191F28] group-hover:text-[#3182F6]">
                    {pattern.title}
                  </span>
                </div>
                <div className="mt-0.5 px-1 text-xs font-medium text-[#8B95A1]">
                  {pattern.englishTitle}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
