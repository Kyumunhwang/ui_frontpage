import type { ReactNode } from 'react';
import { CheckCircle2, AlertCircle, Wand2, RotateCcw } from 'lucide-react';
import type { ValidationResult } from '../../../utils/formatValidators';

export interface DemoPreset {
  label: string;
  value: string;
  kind?: 'valid' | 'invalid';
}

interface DemoFrameProps {
  inputLabel: string;
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  result: ValidationResult;
  presets: DemoPreset[];
  onAutoFix?: () => void;
  autoFixLabel?: string;
  onReset?: () => void;
  topControls?: ReactNode;
  extraInsight?: ReactNode;
}

export function DemoFrame({
  inputLabel,
  value,
  onChange,
  placeholder,
  result,
  presets,
  onAutoFix,
  autoFixLabel = '자동 보정 적용',
  onReset,
  topControls,
  extraInsight,
}: DemoFrameProps) {
  return (
    <div className="space-y-4">
      {topControls && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F9FAFB] px-3.5 py-2.5 border border-[#E5E8EB]">
          {topControls}
        </div>
      )}

      <div>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <label className="text-xs font-semibold text-[#4E5968]">{inputLabel}</label>
          <div className="flex flex-wrap items-center gap-1.5">
            {presets.map((preset) => {
              const isSelected = value === preset.value;
              const isInvalidPreset = preset.kind === 'invalid';
              return (
                <button
                  key={`${preset.label}-${preset.value}`}
                  type="button"
                  onClick={() => onChange(preset.value)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors border ${
                    isSelected
                      ? isInvalidPreset
                        ? 'bg-[#FFF0F1] text-[#F04452] border-[#F04452]/40'
                        : 'bg-[#E8F3FF] text-[#3182F6] border-[#3182F6]/40'
                      : isInvalidPreset
                      ? 'bg-white text-[#F04452] border-[#F2D5D8] hover:bg-[#FFF0F1]'
                      : 'bg-white text-[#4E5968] border-[#E5E8EB] hover:bg-[#F2F4F6]'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className={`flex-1 rounded-xl border px-3.5 py-2.5 font-mono text-sm outline-none transition-all ${
              result.valid
                ? 'border-[#D1D6DB] bg-white text-[#191F28] focus:border-[#3182F6] focus:ring-2 focus:ring-[#3182F6]/15'
                : 'border-[#F04452]/60 bg-[#FFF0F1]/60 text-[#F04452] focus:border-[#F04452] focus:ring-2 focus:ring-[#F04452]/15'
            }`}
          />
          <div className="flex items-center gap-2">
            {onAutoFix && !result.valid && (
              <button
                type="button"
                onClick={onAutoFix}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#3182F6] px-3.5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#1B64DA] whitespace-nowrap"
              >
                <Wand2 className="h-3.5 w-3.5" />
                {autoFixLabel}
              </button>
            )}
            {onReset && (
              <button
                type="button"
                onClick={onReset}
                title="기본 예시로 초기화"
                className="inline-flex items-center justify-center rounded-xl border border-[#E5E8EB] bg-white px-3 py-2.5 text-xs font-medium text-[#4E5968] transition hover:bg-[#F2F4F6]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Live Validation Result Banner */}
      <div
        className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-xs transition-colors ${
          result.valid
            ? 'border-[#00B37E]/25 bg-[#E8FAF3] text-[#087452]'
            : 'border-[#F04452]/30 bg-[#FFF0F1] text-[#F04452]'
        }`}
      >
        {result.valid ? (
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00B37E]" />
        ) : (
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#F04452]" />
        )}
        <div className="space-y-1 min-w-0 flex-1">
          <div className="font-semibold">
            {result.valid ? '검증 통과 (PASS)' : '형식 오류 감지 (FAIL)'}
          </div>
          <p className="leading-relaxed">{result.message}</p>
          {result.normalized && result.normalized !== value && (
            <div className="pt-1 font-mono text-[11px] opacity-90">
              정규화 결과: <span className="font-semibold underline">{result.normalized}</span>
            </div>
          )}
        </div>
      </div>

      {extraInsight}
    </div>
  );
}
