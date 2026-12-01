import { useCallback, useState } from 'react';
import { CheckCircle2, Info, RotateCcw, Smartphone, Sparkles } from 'lucide-react';
import type { CalendarPatternMeta, PatternId } from '../../data/calendarPatterns';
import { BottomSheetCalendarDemo } from './demos/BottomSheetCalendarDemo';
import { DateInputDemo } from './demos/DateInputDemo';
import { DateRangeDemo } from './demos/DateRangeDemo';
import { InlineCalendarDemo } from './demos/InlineCalendarDemo';
import { MonthPickerDemo } from './demos/MonthPickerDemo';
import { PopoverCalendarDemo } from './demos/PopoverCalendarDemo';
import { PresetButtonsDemo } from './demos/PresetButtonsDemo';
import { TimeSlotsDemo } from './demos/TimeSlotsDemo';
import { WheelPickerDemo } from './demos/WheelPickerDemo';

interface DeviceFrameProps {
  pattern: CalendarPatternMeta;
}

function renderDemo(
  id: PatternId,
  resetSeed: number,
  onValueChange: (value: string) => void
) {
  const key = `${id}-${resetSeed}`;
  switch (id) {
    case 'inline-calendar':
      return <InlineCalendarDemo key={key} onValueChange={onValueChange} />;
    case 'popover-calendar':
      return <PopoverCalendarDemo key={key} onValueChange={onValueChange} />;
    case 'bottom-sheet':
      return <BottomSheetCalendarDemo key={key} onValueChange={onValueChange} />;
    case 'month-picker':
      return <MonthPickerDemo key={key} onValueChange={onValueChange} />;
    case 'wheel-picker':
      return <WheelPickerDemo key={key} onValueChange={onValueChange} />;
    case 'date-input':
      return <DateInputDemo key={key} onValueChange={onValueChange} />;
    case 'time-slots':
      return <TimeSlotsDemo key={key} onValueChange={onValueChange} />;
    case 'date-range':
      return <DateRangeDemo key={key} onValueChange={onValueChange} />;
    case 'preset-buttons':
      return <PresetButtonsDemo key={key} onValueChange={onValueChange} />;
  }
}

export function DeviceFrame({ pattern }: DeviceFrameProps) {
  const [resetSeed, setResetSeed] = useState(0);
  const [liveValue, setLiveValue] = useState('');

  const handleValueChange = useCallback((val: string) => {
    setLiveValue(val);
  }, []);

  return (
    <div className="flex h-full flex-col overflow-y-auto custom-scrollbar">
      {/* Pattern Title & Summary Banner */}
      <div className="border-b border-[#E5E8EB] bg-white px-6 py-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center rounded-md bg-[#E8F3FF] px-2 py-0.5 text-xs font-bold text-[#3182F6]">
                {pattern.number}
              </span>
              <span className="rounded-md bg-[#F2F4F6] px-2 py-0.5 text-[11px] font-semibold text-[#4E5968]">
                {pattern.category}
              </span>
              <span className="text-xs font-medium text-[#8B95A1]">
                {pattern.englishTitle}
              </span>
            </div>
            <h2 className="mt-2 text-xl font-bold tracking-tight text-[#191F28]">
              {pattern.title}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[#4E5968]">
              {pattern.summary}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setResetSeed((s) => s + 1)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E8EB] bg-white px-3 py-2 text-xs font-semibold text-[#4E5968] transition hover:bg-[#F9FAFB] active:scale-95"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>초기화</span>
          </button>
        </div>

        {/* Live State Readout */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F9FAFB] px-3.5 py-2.5 text-xs">
          <div className="flex items-center gap-2 text-[#4E5968]">
            <span className="inline-block h-2 w-2 rounded-full bg-[#3182F6]" />
            <span className="font-medium">실시간 선택 상태</span>
          </div>
          <span className="font-bold text-[#191F28]">
            {liveValue || '선택 대기 중'}
          </span>
        </div>
      </div>

      {/* Interactive Device Stage */}
      <div className="flex flex-1 flex-col items-center px-5 py-6">
        <div className="w-full max-w-[400px] rounded-[28px] border border-[#E5E8EB] bg-white p-4 shadow-[0_12px_36px_rgba(25,31,40,0.06)]">
          {/* App Mockup Header */}
          <div className="mb-4 flex items-center justify-between border-b border-[#F2F4F6] pb-3">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F2F4F6] text-[#4E5968]">
                <Smartphone className="h-3.5 w-3.5" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#191F28]">
                  {pattern.scenarioTitle}
                </div>
                <div className="text-[11px] text-[#8B95A1]">
                  {pattern.scenarioSubtitle}
                </div>
              </div>
            </div>
            <span className="rounded-full bg-[#E8F3FF] px-2 py-0.5 text-[10px] font-bold text-[#3182F6]">
              LIVE
            </span>
          </div>

          {/* Demo Canvas */}
          <div className="flex min-h-[300px] items-start justify-center rounded-2xl bg-[#F2F4F6]/70 p-4">
            {renderDemo(pattern.id, resetSeed, handleValueChange)}
          </div>
        </div>

        {/* UX Design Guide Cards */}
        <div className="mt-6 grid w-full max-w-[540px] gap-3">
          <div className="rounded-2xl border border-[#E5E8EB] bg-white p-4">
            <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold text-[#191F28]">
              <Sparkles className="h-4 w-4 text-[#3182F6]" />
              <span>언제 사용하면 좋을까요?</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {pattern.recommendedFor.map((item) => (
                <span
                  key={item}
                  className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-xs font-medium text-[#333D4B]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E5E8EB] bg-white p-4">
            <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold text-[#191F28]">
              <CheckCircle2 className="h-4 w-4 text-[#3182F6]" />
              <span>핵심 UX 설계 포인트</span>
            </div>
            <ul className="space-y-1.5">
              {pattern.uxPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2 text-xs leading-relaxed text-[#4E5968]"
                >
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#3182F6]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-start gap-2 rounded-2xl border border-[#E5E8EB] bg-[#F9FAFB] px-4 py-3 text-xs text-[#4E5968]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8B95A1]" />
            <div>
              <span className="font-bold text-[#191F28]">주의할 점: </span>
              {pattern.avoidWhen}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
