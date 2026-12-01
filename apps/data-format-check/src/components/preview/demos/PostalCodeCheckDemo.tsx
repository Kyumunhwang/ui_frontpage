import { useState } from 'react';
import { fixPostalCode, validatePostalCode } from '../../../utils/formatValidators';
import { DemoFrame } from './DemoFrame';

export function PostalCodeCheckDemo() {
  const [value, setValue] = useState('1234');
  const result = validatePostalCode(value);

  return (
    <DemoFrame
      inputLabel="우편번호 5자리 문자열 검증 테스트"
      value={value}
      onChange={setValue}
      placeholder="01234"
      result={result}
      topControls={
        <>
          <span className="text-xs font-medium text-[#4E5968]">INT 형변환 장애 재현</span>
          <button
            type="button"
            onClick={() => setValue(String(Number('01234')))}
            className="rounded-lg border border-[#F04452]/30 bg-[#FFF0F1] px-2.5 py-1 text-xs font-semibold text-[#F04452] transition hover:bg-[#FFE0E3]"
          >
            Number(&quot;01234&quot;) → &quot;1234&quot; 유실 시뮬레이션
          </button>
        </>
      }
      presets={[
        { label: '정상: 01234', value: '01234', kind: 'valid' },
        { label: '오류: 1234 (0 유실)', value: '1234', kind: 'invalid' },
        { label: '정상: 06236', value: '06236', kind: 'valid' },
        { label: '오류: 구 6자리', value: '123-456', kind: 'invalid' },
      ]}
      onAutoFix={() => setValue(fixPostalCode(value))}
      autoFixLabel="5자리 선행 0 복원"
      onReset={() => setValue('01234')}
    />
  );
}
