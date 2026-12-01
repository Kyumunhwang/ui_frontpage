import { useState } from 'react';
import { fixIdFormat, validateIdFormat } from '../../../utils/formatValidators';
import { DemoFrame } from './DemoFrame';

export function IdFormatCheckDemo() {
  const [prefix, setPrefix] = useState<'ORD' | 'USR' | 'PAY'>('ORD');
  const [value, setValue] = useState('ORD-1');
  const result = validateIdFormat(value, prefix);

  return (
    <DemoFrame
      inputLabel="업무 식별자(ID) 규칙 검증 테스트"
      value={value}
      onChange={setValue}
      placeholder={`${prefix}-20261126-0001`}
      result={result}
      topControls={
        <>
          <span className="text-xs font-medium text-[#4E5968]">도메인 접두어 (Prefix)</span>
          <div className="flex items-center gap-1.5">
            {(['ORD', 'USR', 'PAY'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => {
                  setPrefix(p);
                  setValue(`${p}-20261126-0001`);
                }}
                className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition ${
                  prefix === p
                    ? 'bg-[#3182F6] text-white'
                    : 'bg-white text-[#4E5968] border border-[#E5E8EB] hover:bg-[#F2F4F6]'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </>
      }
      presets={[
        { label: '정상 ID', value: `${prefix}-20261126-0001`, kind: 'valid' },
        { label: '오류: 자릿수 축약', value: `${prefix}-1`, kind: 'invalid' },
        { label: '오류: 잘못된 날짜', value: `${prefix}-20260230-0001`, kind: 'invalid' },
        { label: '오류: 소문자', value: `${prefix.toLowerCase()}-20261126-0001`, kind: 'invalid' },
      ]}
      onAutoFix={() => setValue(fixIdFormat(value, prefix))}
      autoFixLabel="접두어+날짜+4자리 보정"
      onReset={() => setValue(`${prefix}-20261126-0001`)}
    />
  );
}
