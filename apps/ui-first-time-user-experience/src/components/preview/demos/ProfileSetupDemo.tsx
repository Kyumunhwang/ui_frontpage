import { useState } from 'react';
import { Plus, User, CheckCircle2 } from 'lucide-react';

interface ProfileSetupDemoProps {
  onNextPattern?: () => void;
}

const AVATAR_PRESETS = [
  { bg: 'bg-[#E8F3FF]', iconColor: 'text-[#3182F6]', label: '블루' },
  { bg: 'bg-[#E6F9F0]', iconColor: 'text-[#00B87C]', label: '민트' },
  { bg: 'bg-[#FFF3D6]', iconColor: 'text-[#FF9F0A]', label: '앰버' },
  { bg: 'bg-[#F3EEFF]', iconColor: 'text-[#7C5DFA]', label: '퍼플' },
];

export function ProfileSetupDemo({ onNextPattern }: ProfileSetupDemoProps) {
  const [nickname, setNickname] = useState('디자인하는우디');
  const [presetIndex, setPresetIndex] = useState(0);
  const [saved, setSaved] = useState(false);

  const trimmed = nickname.trim();
  const isValid = trimmed.length >= 2 && trimmed.length <= 12;
  const preset = AVATAR_PRESETS[presetIndex];

  if (saved) {
    return (
      <div className="flex h-full flex-col items-center justify-center bg-white p-6 text-center animate-popIn">
        <div className={`flex h-16 w-16 items-center justify-center rounded-full ${preset.bg}`}>
          <CheckCircle2 className={`h-8 w-8 ${preset.iconColor}`} />
        </div>
        <h3 className="mt-4 text-lg font-bold text-[#191F28]">{trimmed}님, 반가워요!</h3>
        <p className="mt-1.5 text-xs text-[#4E5968]">프로필이 깔끔하게 저장되었어요.</p>
        <div className="mt-6 w-full space-y-2">
          {onNextPattern && (
            <button
              type="button"
              onClick={onNextPattern}
              className="w-full rounded-2xl bg-[#3182F6] py-3 text-sm font-bold text-white hover:bg-[#1B64DA]"
            >
              다음 단계(08 스켈레톤) 보기
            </button>
          )}
          <button
            type="button"
            onClick={() => setSaved(false)}
            className="w-full rounded-2xl bg-[#F2F4F6] py-2.5 text-xs font-semibold text-[#4E5968] hover:bg-[#E5E8EB]"
          >
            프로필 다시 수정하기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between bg-white p-6">
      <div>
        <span className="text-xs font-medium text-[#8B95A1]">나만의 첫 인상</span>
        <h3 className="mt-2 text-lg font-bold text-[#191F28]">어떻게 불러드릴까요?</h3>
      </div>

      <div className="my-auto flex flex-col items-center">
        <button
          type="button"
          onClick={() => setPresetIndex((i) => (i + 1) % AVATAR_PRESETS.length)}
          className={`group relative flex h-20 w-20 items-center justify-center rounded-full transition hover:scale-105 ${preset.bg}`}
          aria-label="아바타 색상 변경"
        >
          <User className={`h-10 w-10 ${preset.iconColor}`} />
          <span className="absolute bottom-0 right-0 flex h-7 w-7 items-center justify-center rounded-full bg-[#3182F6] text-white shadow ring-2 ring-white transition group-hover:scale-110">
            <Plus className="h-4 w-4 stroke-[2.5]" />
          </span>
        </button>
        <span className="mt-2 text-[11px] text-[#8B95A1]">아이콘을 눌러 테마 변경 ({preset.label})</span>

        <div className="mt-6 w-full">
          <input
            type="text"
            value={nickname}
            maxLength={12}
            onChange={(e) => setNickname(e.target.value)}
            placeholder="닉네임 입력"
            className={`w-full border-b-2 bg-transparent pb-2 text-center text-lg font-bold text-[#191F28] outline-none transition placeholder:text-[#B0B8C1] ${
              isValid ? 'border-[#3182F6]' : 'border-[#F04452]'
            }`}
          />
          <p
            className={`mt-2 text-center text-xs font-medium ${
              isValid ? 'text-[#3182F6]' : 'text-[#F04452]'
            }`}
          >
            {isValid
              ? `사용 가능한 닉네임이에요 (${trimmed.length}/12)`
              : '공백 제외 2~12자로 입력해 주세요'}
          </p>
        </div>
      </div>

      <button
        type="button"
        disabled={!isValid}
        onClick={() => setSaved(true)}
        className="w-full rounded-2xl bg-[#3182F6] py-3.5 text-sm font-bold text-white transition hover:bg-[#1B64DA] disabled:bg-[#E5E8EB] disabled:text-[#8B95A1]"
      >
        저장하고 계속
      </button>
    </div>
  );
}
