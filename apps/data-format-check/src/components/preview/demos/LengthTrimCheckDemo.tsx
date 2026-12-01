import { useState } from 'react';
import { fixLengthTrim, validateLengthTrim } from '../../../utils/formatValidators';
import { DemoFrame } from './DemoFrame';

export function LengthTrimCheckDemo() {
  const [maxLength, setMaxLength] = useState(20);
  const [value, setValue] = useState(' QA ');
  const result = validateLengthTrim(value, 2, maxLength);

  const visibleWhitespace = value.replace(/ /g, '·');
  const charCount = [...value].length;

  return (
    <DemoFrame
      inputLabel="앞뒤 공백(Trim) 및 최대 길이 검증 테스트"
      value={value}
      onChange={setValue}
      placeholder="QA Market"
      result={result}
      topControls={
        <>
          <span className="text-xs font-medium text-[#4E5968]">
            컬럼 최대 길이 제한: <strong className="text-[#191F28]">{maxLength}자</strong>
          </span>
          <input
            type="range"
            min={5}
            max={30}
            value={maxLength}
            onChange={(e) => setMaxLength(Number(e.target.value))}
            className="w-36 accent-[#3182F6]"
          />
        </>
      }
      presets={[
        { label: "정상: 'QA Market'", value: 'QA Market', kind: 'valid' },
        { label: "오류: ' QA '", value: ' QA ', kind: 'invalid' },
        { label: '오류: 연속 공백', value: 'QA   Market', kind: 'invalid' },
        {
          label: '오류: 길이 초과',
          value: 'QA Market Long Service Title Example',
          kind: 'invalid',
        },
      ]}
      onAutoFix={() => setValue(fixLengthTrim(value, maxLength))}
      autoFixLabel="Trim + 공백/길이 정제"
      onReset={() => setValue('QA Market')}
      extraInsight={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <div className="rounded-xl border border-[#E5E8EB] bg-[#F9FAFB] px-3 py-2">
            <span className="text-[#8B95A1]">공백 가시화 (· = 스페이스)</span>
            <div className="mt-0.5 font-mono font-semibold text-[#191F28] break-all">
              &apos;{visibleWhitespace}&apos;
            </div>
          </div>
          <div className="rounded-xl border border-[#E5E8EB] bg-[#F9FAFB] px-3 py-2">
            <span className="text-[#8B95A1]">현재 글자 수 / 제한</span>
            <div
              className={`mt-0.5 font-mono font-semibold ${
                charCount > maxLength ? 'text-[#F04452]' : 'text-[#191F28]'
              }`}
            >
              {charCount} / {maxLength}자
            </div>
          </div>
        </div>
      }
    />
  );
}
