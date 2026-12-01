import { useEffect, useState } from 'react';
import { CalendarRange } from 'lucide-react';
import { addDays, diffDays, formatIsoDate, formatShortMonthDay } from '../../../utils/dateUtils';
import type { DemoComponentProps } from './types';

type PresetId = 'today' | '7d' | 'thisMonth' | 'lastMonth' | '3m';

interface PresetOption {
  id: PresetId;
  label: string;
}

const PRESETS: PresetOption[] = [
  { id: 'today', label: '오늘' },
  { id: '7d', label: '최근 7일' },
  { id: 'thisMonth', label: '이번 달' },
  { id: 'lastMonth', label: '지난달' },
  { id: '3m', label: '최근 3개월' },
];

const REFERENCE_TODAY = new Date(2026, 11, 14);

function getPresetRange(id: PresetId): { start: Date; end: Date } {
  const y = REFERENCE_TODAY.getFullYear();
  const m = REFERENCE_TODAY.getMonth();

  switch (id) {
    case 'today':
      return { start: REFERENCE_TODAY, end: REFERENCE_TODAY };
    case '7d':
      return { start: addDays(REFERENCE_TODAY, -6), end: REFERENCE_TODAY };
    case 'thisMonth':
      return { start: new Date(y, m, 1), end: REFERENCE_TODAY };
    case 'lastMonth':
      return { start: new Date(y, m - 1, 1), end: new Date(y, m, 0) };
    case '3m':
      return { start: new Date(y, m - 3, REFERENCE_TODAY.getDate()), end: REFERENCE_TODAY };
  }
}

export function PresetButtonsDemo({ onValueChange }: DemoComponentProps) {
  const [selectedPreset, setSelectedPreset] = useState<PresetId>('7d');
  const { start, end } = getPresetRange(selectedPreset);
  const totalDays = diffDays(start, end) + 1;

  useEffect(() => {
    const activeLabel = PRESETS.find((p) => p.id === selectedPreset)?.label ?? '';
    onValueChange?.(`${activeLabel} (${formatShortMonthDay(start)} ~ ${formatShortMonthDay(end)})`);
  }, [selectedPreset, start, end, onValueChange]);

  return (
    <div className="w-full max-w-[332px] rounded-2xl border border-[#E5E8EB] bg-white p-5 shadow-[0_4px_20px_rgba(25,31,40,0.04)]">
      <div className="mb-3 text-xs font-semibold text-[#4E5968]">조회 기간 선택</div>

      <div className="flex flex-wrap gap-2">
        {PRESETS.map((preset) => {
          const active = selectedPreset === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => setSelectedPreset(preset.id)}
              className={[
                'rounded-full px-3.5 py-2 text-xs font-semibold transition-all active:scale-95',
                active
                  ? 'bg-[#3182F6] text-white shadow-[0_4px_12px_rgba(49,130,246,0.28)]'
                  : 'bg-[#F2F4F6] text-[#4E5968] hover:bg-[#E5E8EB]',
              ].join(' ')}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 rounded-xl border border-[#E5E8EB] bg-[#F9FAFB] px-3.5 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#191F28]">
            <CalendarRange className="h-4 w-4 text-[#3182F6]" />
            <span>
              {formatShortMonthDay(start)} ~ {formatShortMonthDay(end)}
            </span>
          </div>
          <span className="rounded-md bg-[#E8F3FF] px-2 py-0.5 text-[11px] font-bold text-[#3182F6]">
            {totalDays}일간
          </span>
        </div>
        <div className="mt-1.5 text-[11px] text-[#8B95A1]">
          {formatIsoDate(start)} ~ {formatIsoDate(end)}
        </div>
      </div>
    </div>
  );
}
