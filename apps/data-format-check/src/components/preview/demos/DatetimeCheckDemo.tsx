import { useState } from 'react';
import { fixDatetime, validateDatetime } from '../../../utils/formatValidators';
import { DemoFrame } from './DemoFrame';

export function DatetimeCheckDemo() {
  const [value, setValue] = useState('26/11/26 9:21');
  const result = validateDatetime(value);

  return (
    <DemoFrame
      inputLabel="실시간 DATETIME 입력 테스트"
      value={value}
      onChange={setValue}
      placeholder="YYYY-MM-DD HH:mm:ss"
      result={result}
      presets={[
        { label: '정상 예시', value: '2026-11-26 09:21:29', kind: 'valid' },
        { label: '오류: 2자리 연도/슬래시', value: '26/11/26 9:21', kind: 'invalid' },
        { label: '오류: ISO T 구분자', value: '2026-11-26T09:21:29', kind: 'invalid' },
        { label: '오류: 범위 초과', value: '2026-11-26 25:61:00', kind: 'invalid' },
      ]}
      onAutoFix={() => setValue(fixDatetime(value))}
      autoFixLabel="표준 포맷으로 보정"
      onReset={() => setValue('2026-11-26 09:21:29')}
    />
  );
}
