import { useState } from 'react';
import { fixEmail, validateEmail } from '../../../utils/formatValidators';
import { DemoFrame } from './DemoFrame';

export function EmailCheckDemo() {
  const [value, setValue] = useState('test01@qa');
  const result = validateEmail(value);
  const [localPart, domainPart] = value.split('@');

  return (
    <DemoFrame
      inputLabel="이메일 형식 검증 테스트"
      value={value}
      onChange={setValue}
      placeholder="test01@qa.com"
      result={result}
      presets={[
        { label: '정상 예시', value: 'test01@qa.com', kind: 'valid' },
        { label: '오류: TLD 누락', value: 'test01@qa', kind: 'invalid' },
        { label: '오류: 공백 포함', value: ' test01@qa.com ', kind: 'invalid' },
        { label: '오류: 연속 점(..)', value: 'test..01@qa.com', kind: 'invalid' },
      ]}
      onAutoFix={() => setValue(fixEmail(value))}
      autoFixLabel="공백 제거 및 도메인 보정"
      onReset={() => setValue('test01@qa.com')}
      extraInsight={
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="rounded-xl border border-[#E5E8EB] bg-[#F9FAFB] px-3 py-2">
            <span className="text-[#8B95A1]">아이디 (Local)</span>
            <div className="mt-0.5 font-mono font-semibold text-[#191F28] truncate">
              {localPart || '-'}
            </div>
          </div>
          <div className="rounded-xl border border-[#E5E8EB] bg-[#F9FAFB] px-3 py-2">
            <span className="text-[#8B95A1]">도메인 (Domain)</span>
            <div className="mt-0.5 font-mono font-semibold text-[#191F28] truncate">
              {domainPart || '-'}
            </div>
          </div>
        </div>
      }
    />
  );
}
