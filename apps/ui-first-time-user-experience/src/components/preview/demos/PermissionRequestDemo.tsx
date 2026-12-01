import { useState } from 'react';
import { MapPin, Bell, Camera, Check, RotateCcw } from 'lucide-react';

interface PermissionRequestDemoProps {
  onNextPattern?: () => void;
}

type PermissionKind = 'location' | 'notification' | 'camera';

const PERMISSION_MAP: Record<
  PermissionKind,
  { label: string; question: string; reason: string; icon: typeof MapPin }
> = {
  location: {
    label: '위치',
    question: '위치를 써도 될까요?',
    reason: '내 주변 매장 거리와 빠른 도착 예정 시간을 바로 알려드리기 위해 필요해요.',
    icon: MapPin,
  },
  notification: {
    label: '알림',
    question: '알림을 보내도 될까요?',
    reason: '중요한 결제 내역과 진행 상태가 바뀔 때만 놓치지 않게 알려드릴게요.',
    icon: Bell,
  },
  camera: {
    label: '카메라',
    question: '카메라를 써도 될까요?',
    reason: 'QR 코드 스캔과 신분증 촬영을 한 번에 간편하게 처리할 수 있어요.',
    icon: Camera,
  },
};

export function PermissionRequestDemo({ onNextPattern }: PermissionRequestDemoProps) {
  const [kind, setKind] = useState<PermissionKind>('location');
  const [decision, setDecision] = useState<'pending' | 'allowed' | 'later'>('pending');

  const meta = PERMISSION_MAP[kind];
  const Icon = meta.icon;

  const switchKind = (next: PermissionKind) => {
    setKind(next);
    setDecision('pending');
  };

  return (
    <div className="relative flex h-full flex-col justify-between bg-[#F2F4F6] p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-[#8B95A1]">처음 한 번만 물어요</span>
        <div className="flex rounded-xl bg-white p-0.5 shadow-sm ring-1 ring-[#E5E8EB]">
          {(Object.keys(PERMISSION_MAP) as PermissionKind[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => switchKind(k)}
              className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
                kind === k ? 'bg-[#3182F6] text-white' : 'text-[#4E5968] hover:text-[#191F28]'
              }`}
            >
              {PERMISSION_MAP[k].label}
            </button>
          ))}
        </div>
      </div>

      <div className="my-auto flex items-center justify-center">
        {decision === 'pending' ? (
          <div className="w-full rounded-[22px] bg-white p-5 text-center shadow-xl shadow-black/5 animate-popIn">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8F3FF] text-[#3182F6]">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="mt-3.5 text-base font-bold text-[#191F28]">{meta.question}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4E5968]">{meta.reason}</p>

            <div className="mt-5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setDecision('later')}
                className="rounded-xl bg-[#F2F4F6] py-2.5 text-sm font-semibold text-[#4E5968] transition hover:bg-[#E5E8EB]"
              >
                나중에
              </button>
              <button
                type="button"
                onClick={() => setDecision('allowed')}
                className="relative rounded-xl bg-[#3182F6] py-2.5 text-sm font-bold text-white shadow-sm shadow-[#3182F6]/25 transition hover:bg-[#1B64DA]"
              >
                허용
              </button>
            </div>
          </div>
        ) : (
          <div className="w-full rounded-[22px] bg-white p-5 text-center shadow-sm animate-popIn">
            <div
              className={`mx-auto flex h-11 w-11 items-center justify-center rounded-full ${
                decision === 'allowed'
                  ? 'bg-[#E8F3FF] text-[#3182F6]'
                  : 'bg-[#F2F4F6] text-[#4E5968]'
              }`}
            >
              {decision === 'allowed' ? <Check className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
            </div>
            <h3 className="mt-3 text-base font-bold text-[#191F28]">
              {decision === 'allowed'
                ? `${meta.label} 권한이 허용되었어요`
                : `${meta.label} 권한을 나중에 설정해요`}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4E5968]">
              {decision === 'allowed'
                ? '시스템 권한 팝업 전환 시 거부율을 크게 낮출 수 있습니다.'
                : '거절해도 기본 기능은 정상 동작하며, 필요할 때 다시 안내합니다.'}
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setDecision('pending')}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#F2F4F6] py-2.5 text-xs font-semibold text-[#4E5968] hover:bg-[#E5E8EB]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                팝업 다시 테스트
              </button>
              {onNextPattern && (
                <button
                  type="button"
                  onClick={onNextPattern}
                  className="w-full rounded-xl bg-[#3182F6] py-2.5 text-xs font-bold text-white hover:bg-[#1B64DA]"
                >
                  다음 단계(04 코치마크) 보기
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <p className="text-center text-[11px] text-[#8B95A1]">
        권한 종류를 전환해 사전 안내 문구를 비교해 보세요
      </p>
    </div>
  );
}
