import { useState } from 'react';
import { fixUnit, validateUnit } from '../../../utils/formatValidators';
import { DemoFrame } from './DemoFrame';

export function UnitCheckDemo() {
  const [value, setValue] = useState('12.5');
  const [selectedUnit, setSelectedUnit] = useState<'%' | '명' | '건' | 'kg'>('%');
  const result = validateUnit(value, ['%', '명', '건', 'kg']);

  return (
    <DemoFrame
      inputLabel="수치 + 단위 결합 검증 테스트"
      value={value}
      onChange={setValue}
      placeholder="12.5% 또는 3명"
      result={result}
      topControls={
        <>
          <span className="text-xs font-medium text-[#4E5968]">자동 보정 대상 단위</span>
          <div className="flex items-center gap-1.5">
            {(['%', '명', '건', 'kg'] as const).map((unit) => (
              <button
                key={unit}
                type="button"
                onClick={() => setSelectedUnit(unit)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  selectedUnit === unit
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
        { label: '정상: 12.5%', value: '12.5%', kind: 'valid' },
        { label: '오류: 12.5', value: '12.5', kind: 'invalid' },
        { label: '정상: 3명', value: '3명', kind: 'valid' },
        { label: '오류: 3', value: '3', kind: 'invalid' },
      ]}
      onAutoFix={() => setValue(fixUnit(value, selectedUnit))}
      autoFixLabel={`'${selectedUnit}' 단위 결합`}
      onReset={() => setValue('12.5%')}
    />
  );
}
