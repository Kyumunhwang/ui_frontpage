import { useState } from 'react';
import { applyMasking, validateMasking } from '../../../utils/formatValidators';
import { DemoFrame } from './DemoFrame';

type MaskTarget = 'phone' | 'email' | 'name';

const MASK_PRESETS: Record<MaskTarget, { valid: string; raw: string; label: string }> = {
  phone: { valid: '010-****-5678', raw: '010-1234-5678', label: '휴대폰' },
  email: { valid: 'tes***@qa.com', raw: 'test01@qa.com', label: '이메일' },
  name: { valid: '홍*동', raw: '홍길동', label: '성명' },
};

export function MaskingCheckDemo() {
  const [target, setTarget] = useState<MaskTarget>('phone');
  const [value, setValue] = useState('010-1234-5678');
  const result = validateMasking(value, target);

  const handleTargetChange = (nextTarget: MaskTarget) => {
    setTarget(nextTarget);
    setValue(MASK_PRESETS[nextTarget].raw);
  };

  return (
    <DemoFrame
      inputLabel={`${MASK_PRESETS[target].label} 개인정보 마스킹 검증 테스트`}
      value={value}
      onChange={setValue}
      placeholder={MASK_PRESETS[target].valid}
      result={result}
      topControls={
        <>
          <span className="text-xs font-medium text-[#4E5968]">개인정보(PII) 항목</span>
          <div className="flex items-center gap-1.5">
            {(['phone', 'email', 'name'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => handleTargetChange(t)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  target === t
                    ? 'bg-[#3182F6] text-white'
                    : 'bg-white text-[#4E5968] border border-[#E5E8EB] hover:bg-[#F2F4F6]'
                }`}
              >
                {MASK_PRESETS[t].label}
              </button>
            ))}
          </div>
        </>
      }
      presets={[
        { label: `정상: ${MASK_PRESETS[target].valid}`, value: MASK_PRESETS[target].valid, kind: 'valid' },
        { label: `오류(평문 노출): ${MASK_PRESETS[target].raw}`, value: MASK_PRESETS[target].raw, kind: 'invalid' },
      ]}
      onAutoFix={() => setValue(applyMasking(value, target))}
      autoFixLabel="안전 마스킹 적용"
      onReset={() => setValue(MASK_PRESETS[target].valid)}
    />
  );
}
