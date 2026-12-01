import { useState } from 'react';
import { fixTimeZone, validateTimeZone } from '../../../utils/formatValidators';
import { DemoFrame } from './DemoFrame';

export function TimeZoneCheckDemo() {
  const [value, setValue] = useState('09:00+09:00');
  const [targetTz, setTargetTz] = useState<'KST' | 'UTC'>('KST');
  const result = validateTimeZone(value);

  return (
    <DemoFrame
      inputLabel="시간대 오프셋(KST / UTC) 검증 테스트"
      value={value}
      onChange={setValue}
      placeholder="09:00+09:00 또는 00:00Z"
      result={result}
      topControls={
        <>
          <span className="text-xs font-medium text-[#4E5968]">자동 보정 목표 시간대</span>
          <div className="flex items-center gap-1.5">
            {(['KST', 'UTC'] as const).map((tz) => (
              <button
                key={tz}
                type="button"
                onClick={() => {
                  setTargetTz(tz);
                  setValue(fixTimeZone(value, tz));
                }}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  targetTz === tz
                    ? 'bg-[#3182F6] text-white'
                    : 'bg-white text-[#4E5968] border border-[#E5E8EB] hover:bg-[#F2F4F6]'
                }`}
              >
                {tz === 'KST' ? 'KST (+09:00)' : 'UTC (Z)'}
              </button>
            ))}
          </div>
        </>
      }
      presets={[
        { label: 'KST 표기', value: '09:00+09:00', kind: 'valid' },
        { label: 'UTC 표기', value: '00:00Z', kind: 'valid' },
        { label: '오류: 오프셋 누락', value: '09:00:00', kind: 'invalid' },
        { label: '오류: 잘못된 오프셋', value: '09:00+25:00', kind: 'invalid' },
      ]}
      onAutoFix={() => setValue(fixTimeZone(value, targetTz))}
      autoFixLabel={`${targetTz} 오프셋 부여`}
      onReset={() => setValue('09:00+09:00')}
      extraInsight={
        result.details && (
          <div className="flex items-center justify-between rounded-xl bg-[#E8F3FF]/60 px-3.5 py-2.5 text-xs text-[#1B64DA] border border-[#3182F6]/20">
            <span className="font-medium">동일 시점 환산</span>
            <span className="font-mono font-semibold">{result.details}</span>
          </div>
        )
      }
    />
  );
}
