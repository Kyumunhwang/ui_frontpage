import { useState } from 'react';
import { fixCurrency, validateCurrency } from '../../../utils/formatValidators';
import { DemoFrame } from './DemoFrame';

export function CurrencyCheckDemo() {
  const [value, setValue] = useState('12000.0');
  const [suffix, setSuffix] = useState<'KRW' | '원'>('KRW');
  const result = validateCurrency(value);

  return (
    <DemoFrame
      inputLabel="KRW 금액 표기 테스트"
      value={value}
      onChange={setValue}
      placeholder="12,000 KRW"
      result={result}
      topControls={
        <>
          <span className="text-xs font-medium text-[#4E5968]">표기 통화 단위</span>
          <div className="flex items-center gap-1.5">
            {(['KRW', '원'] as const).map((unit) => (
              <button
                key={unit}
                type="button"
                onClick={() => {
                  setSuffix(unit);
                  setValue(fixCurrency(value, unit));
                }}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  suffix === unit
                    ? 'bg-[#3182F6] text-white'
                    : 'bg-white text-[#4E5968] border border-[#E5E8EB] hover:bg-[#F2F4F6]'
                }`}
              >
                {unit}
              </button>
            ))}
          </div>
        </>
      }
      presets={[
        { label: '정상: 12,000 KRW', value: '12,000 KRW', kind: 'valid' },
        { label: '정상: 12,000원', value: '12,000원', kind: 'valid' },
        { label: '오류: 12000.0', value: '12000.0', kind: 'invalid' },
        { label: '오류: 콤마/단위 누락', value: '12000', kind: 'invalid' },
      ]}
      onAutoFix={() => setValue(fixCurrency(value, suffix))}
      autoFixLabel="천 단위 콤마 + 통화 적용"
      onReset={() => setValue('12,000 KRW')}
    />
  );
}
