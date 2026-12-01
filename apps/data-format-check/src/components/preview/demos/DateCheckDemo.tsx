import { useState } from 'react';
import { fixDate, validateDate } from '../../../utils/formatValidators';
import { DemoFrame } from './DemoFrame';

export function DateCheckDemo() {
  const [value, setValue] = useState('2026-02-30');
  const result = validateDate(value);

  const parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  const yearNum = parts ? Number(parts[1]) : null;
  const isLeap =
    yearNum !== null &&
    ((yearNum % 4 === 0 && yearNum % 100 !== 0) || yearNum % 400 === 0);

  return (
    <DemoFrame
      inputLabel="달력 유효성 포함 DATE 입력 테스트"
      value={value}
      onChange={setValue}
      placeholder="YYYY-MM-DD"
      result={result}
      presets={[
        { label: '정상: 2월 말일', value: '2026-02-28', kind: 'valid' },
        { label: '오류: 2월 30일', value: '2026-02-30', kind: 'invalid' },
        { label: '윤년: 2024-02-29', value: '2024-02-29', kind: 'valid' },
        { label: '평년 오류: 2026-02-29', value: '2026-02-29', kind: 'invalid' },
        { label: '점(.) 구분자', value: '2026.02.28', kind: 'invalid' },
      ]}
      onAutoFix={() => setValue(fixDate(value))}
      autoFixLabel="유효 날짜로 보정"
      onReset={() => setValue('2026-02-28')}
      extraInsight={
        yearNum !== null && (
          <div className="flex items-center justify-between rounded-xl bg-[#F9FAFB] px-3.5 py-2.5 text-xs text-[#4E5968] border border-[#E5E8EB]">
            <span>{yearNum}년 윤년 판정</span>
            <span className="font-semibold text-[#191F28]">
              {isLeap ? '윤년 (2월 29일까지 존재)' : '평년 (2월 28일까지 존재)'}
            </span>
          </div>
        )
      }
    />
  );
}
