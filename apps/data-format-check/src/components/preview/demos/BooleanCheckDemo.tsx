import { useState } from 'react';
import { CheckCircle2, AlertCircle, Wand2 } from 'lucide-react';
import {
  fixBooleanValue,
  validateBooleanColumn,
  type BooleanStyle,
} from '../../../utils/formatValidators';

export function BooleanCheckDemo() {
  const [style, setStyle] = useState<BooleanStyle>('Y/N');
  const [rawInput, setRawInput] = useState('Y, false, 1');

  const rows = rawInput
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item.length > 0);

  const result = validateBooleanColumn(rows, style);
  const allowedSet = style === 'Y/N' ? new Set(['Y', 'N']) : new Set(['true', 'false']);

  const handleUnify = () => {
    const unified = rows.map((item) => fixBooleanValue(item, style));
    setRawInput(unified.join(', '));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F9FAFB] px-3.5 py-2.5 border border-[#E5E8EB]">
        <span className="text-xs font-medium text-[#4E5968]">팀/DB 표준 상태값 규격</span>
        <div className="flex items-center gap-1.5">
          {(['Y/N', 'true/false'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStyle(s)}
              className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition ${
                style === s
                  ? 'bg-[#3182F6] text-white'
                  : 'bg-white text-[#4E5968] border border-[#E5E8EB] hover:bg-[#F2F4F6]'
              }`}
            >
              {s} 통일
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <label className="text-xs font-semibold text-[#4E5968]">
            컬럼 행 값 목록 (쉼표로 구분하여 입력)
          </label>
          <div className="flex flex-wrap gap-1.5">
            {[
              { label: '정상: Y, N', value: 'Y, N', invalid: false },
              { label: '오류: Y, false, 1', value: 'Y, false, 1', invalid: true },
              { label: '정상: true, false', value: 'true, false', invalid: false },
            ].map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setRawInput(preset.value)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-medium border transition ${
                  rawInput === preset.value
                    ? preset.invalid
                      ? 'bg-[#FFF0F1] text-[#F04452] border-[#F04452]/40'
                      : 'bg-[#E8F3FF] text-[#3182F6] border-[#3182F6]/40'
                    : preset.invalid
                    ? 'bg-white text-[#F04452] border-[#F2D5D8] hover:bg-[#FFF0F1]'
                    : 'bg-white text-[#4E5968] border-[#E5E8EB] hover:bg-[#F2F4F6]'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            placeholder="예: Y, N 또는 Y, false, 1"
            className={`flex-1 rounded-xl border px-3.5 py-2.5 font-mono text-sm outline-none transition ${
              result.valid
                ? 'border-[#D1D6DB] bg-white text-[#191F28] focus:border-[#3182F6]'
                : 'border-[#F04452]/60 bg-[#FFF0F1]/60 text-[#F04452]'
            }`}
          />
          {!result.valid && (
            <button
              type="button"
              onClick={handleUnify}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#3182F6] px-3.5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#1B64DA] whitespace-nowrap"
            >
              <Wand2 className="h-3.5 w-3.5" />
              {style} 규격으로 일괄 통일
            </button>
          )}
        </div>
      </div>

      {/* Per-row visual highlight */}
      <div className="rounded-xl border border-[#E5E8EB] bg-[#F9FAFB] p-3 space-y-1.5">
        <div className="text-[11px] font-semibold text-[#8B95A1]">행별 규격 검사 결과</div>
        <div className="flex flex-wrap gap-2">
          {rows.map((item, idx) => {
            const ok = allowedSet.has(item);
            return (
              <span
                key={`${item}-${idx}`}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-xs font-medium border ${
                  ok
                    ? 'bg-white text-[#191F28] border-[#E5E8EB]'
                    : 'bg-[#FFF0F1] text-[#F04452] border-[#F04452]/30'
                }`}
              >
                <span className="text-[10px] opacity-60">#{idx + 1}</span>
                {item}
              </span>
            );
          })}
        </div>
      </div>

      <div
        className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-xs ${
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
        <div>
          <div className="font-semibold">
            {result.valid ? '검증 통과 (PASS)' : '상태값 혼용 감지 (FAIL)'}
          </div>
          <p className="mt-0.5 leading-relaxed">{result.message}</p>
        </div>
      </div>
    </div>
  );
}
