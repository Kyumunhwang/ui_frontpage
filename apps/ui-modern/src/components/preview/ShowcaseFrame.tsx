import React from 'react';
import { Columns2, RotateCcw } from 'lucide-react';
import { ModernPattern } from '../../data/modernPatterns';
import { DEMO_MAP } from './demos';

interface ShowcaseFrameProps {
  pattern: ModernPattern;
  mode: 'before' | 'after';
  compareSplit: boolean;
  onChangeMode: (mode: 'before' | 'after') => void;
  onToggleSplit: () => void;
}

export const ShowcaseFrame: React.FC<ShowcaseFrameProps> = ({
  pattern,
  mode,
  compareSplit,
  onChangeMode,
  onToggleSplit,
}) => {
  const DemoComponent = DEMO_MAP[pattern.id];
  const isAfter = mode === 'after';

  return (
    <div className="rounded-[24px] bg-white p-5 sm:p-6 shadow-[0_4px_20px_rgba(25,31,40,0.05)] border border-black/[0.04]">
      {/* Top Toolbar: Left Before/After Badge & Switch, Right Split Mode */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          {/* Status Pill Badge matching modern.png ('전' / '후') */}
          <span
            className={`inline-flex items-center justify-center rounded-full px-3 py-1 text-xs font-bold tracking-tight transition-colors duration-300 ${
              compareSplit
                ? 'bg-[#191F28] text-white'
                : isAfter
                  ? 'bg-[#3182F6] text-white'
                  : 'bg-[#8B95A1] text-white'
            }`}
          >
            {compareSplit ? '비교' : isAfter ? '후' : '전'}
          </span>

          {/* Segmented Switch */}
          <div
            role="tablist"
            aria-label="전후 상태 전환"
            className="inline-flex rounded-full bg-[#F2F4F6] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={!compareSplit && mode === 'before'}
              onClick={() => {
                if (compareSplit) onToggleSplit();
                onChangeMode('before');
              }}
              className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all ${
                !compareSplit && mode === 'before'
                  ? 'bg-white text-[#191F28] shadow-sm'
                  : 'text-[#6B7684] hover:text-[#191F28]'
              }`}
            >
              전 (Before)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!compareSplit && mode === 'after'}
              onClick={() => {
                if (compareSplit) onToggleSplit();
                onChangeMode('after');
              }}
              className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all ${
                !compareSplit && mode === 'after'
                  ? 'bg-[#3182F6] text-white shadow-sm'
                  : 'text-[#6B7684] hover:text-[#191F28]'
              }`}
            >
              후 (After)
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleSplit}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
              compareSplit
                ? 'bg-[#E8F3FF] text-[#3182F6]'
                : 'bg-[#F2F4F6] text-[#4E5968] hover:bg-[#E5E8EB]'
            }`}
          >
            <Columns2 className="h-3.5 w-3.5" />
            <span>나란히 비교</span>
          </button>

          {!compareSplit && (
            <button
              type="button"
              onClick={() => onChangeMode(isAfter ? 'before' : 'after')}
              title="전/후 즉시 전환"
              className="inline-flex items-center gap-1 rounded-xl bg-[#F2F4F6] px-2.5 py-1.5 text-xs font-semibold text-[#4E5968] hover:bg-[#E5E8EB] transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">전환</span>
            </button>
          )}
        </div>
      </div>

      {/* Live Preview Stage */}
      {compareSplit ? (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <div className="relative flex min-h-[290px] flex-col items-center justify-center rounded-[20px] bg-[#F7F8FA] p-6 border border-[#E5E8EB]/80">
            <span className="absolute top-3.5 left-3.5 rounded-full bg-[#8B95A1] px-2.5 py-0.5 text-[11px] font-bold text-white">
              전 · Before
            </span>
            <DemoComponent mode="before" />
          </div>
          <div className="relative flex min-h-[290px] flex-col items-center justify-center rounded-[20px] bg-[#F2F4F6] p-6 border border-[#3182F6]/25">
            <span className="absolute top-3.5 left-3.5 rounded-full bg-[#3182F6] px-2.5 py-0.5 text-[11px] font-bold text-white">
              후 · After
            </span>
            <DemoComponent mode="after" />
          </div>
        </div>
      ) : (
        <div
          className={`relative flex min-h-[310px] items-center justify-center rounded-[20px] p-6 sm:p-10 transition-colors duration-500 ${
            isAfter ? 'bg-[#F2F4F6]' : 'bg-[#F7F8FA]'
          }`}
        >
          {/* Floating Corner Badge inside Preview Canvas */}
          <span
            className={`absolute top-4 left-4 rounded-full px-3 py-1 text-[11px] font-bold transition-colors duration-300 ${
              isAfter ? 'bg-[#3182F6] text-white' : 'bg-[#8B95A1] text-white'
            }`}
          >
            {isAfter ? '후 · 모던 UI' : '전 · 개선 필요'}
          </span>

          <DemoComponent mode={mode} />
        </div>
      )}
    </div>
  );
};
