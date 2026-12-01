import { useState } from 'react';
import { fixPhone, validatePhone } from '../../../utils/formatValidators';
import { DemoFrame } from './DemoFrame';

export function PhoneCheckDemo() {
  const [value, setValue] = useState('010-123-45678');
  const [allowRawDigits, setAllowRawDigits] = useState(true);
  const result = validatePhone(value, allowRawDigits);

  return (
    <DemoFrame
      inputLabel="휴대폰 번호 입력 테스트"
      value={value}
      onChange={setValue}
      placeholder="010-1234-5678"
      result={result}
      topControls={
        <>
          <span className="text-xs font-medium text-[#4E5968]">DB 저장 정책 옵션</span>
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#191F28]">
            <input
              type="checkbox"
              checked={allowRawDigits}
              onChange={(e) => setAllowRawDigits(e.target.checked)}
              className="h-4 w-4 rounded border-[#D1D6DB] text-[#3182F6] focus:ring-[#3182F6]"
            />
            하이픈 없는 11자리 숫자(01012345678)도 허용
          </label>
        </>
      }
      presets={[
        { label: '정상 하이픈', value: '010-1234-5678', kind: 'valid' },
        { label: '숫자 전용', value: '01012345678', kind: allowRawDigits ? 'valid' : 'invalid' },
        { label: '오류: 3-3-5 분할', value: '010-123-45678', kind: 'invalid' },
      ]}
      onAutoFix={() => setValue(fixPhone(value))}
      autoFixLabel="010-XXXX-XXXX 정렬"
      onReset={() => setValue('010-1234-5678')}
    />
  );
}
