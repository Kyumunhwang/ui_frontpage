import { useState } from 'react';
import { Check, ChevronRight, CheckCircle2, X } from 'lucide-react';

interface TermsAgreementDemoProps {
  onNextPattern?: () => void;
}

interface TermOption {
  id: string;
  label: string;
  required: boolean;
  summary: string;
}

const TERM_OPTIONS: TermOption[] = [
  {
    id: 'service',
    label: '서비스 이용약관 동의',
    required: true,
    summary: '서비스 이용 규칙 및 회원 권리·의무에 대한 기본 약관입니다.',
  },
  {
    id: 'privacy',
    label: '개인정보 수집 및 이용 동의',
    required: true,
    summary: '계정 식별과 안전한 서비스 제공을 위한 최소 정보만 수집합니다.',
  },
  {
    id: 'finance',
    label: '전자금융거래 이용약관',
    required: true,
    summary: '간편 결제 및 정산 처리 시 적용되는 전자금융거래 보호 약관입니다.',
  },
  {
    id: 'marketing',
    label: '맞춤형 혜택 알림 수신 동의',
    required: false,
    summary: '신규 기능 소식과 맞춤형 혜택 안내를 받아보실 수 있습니다.',
  },
];

export function TermsAgreementDemo({ onNextPattern }: TermsAgreementDemoProps) {
  const [checked, setChecked] = useState<Record<string, boolean>>({
    service: true,
    privacy: true,
    finance: true,
    marketing: false,
  });
  const [detailTerm, setDetailTerm] = useState<TermOption | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const allChecked = TERM_OPTIONS.every((item) => checked[item.id]);
  const requiredOk = TERM_OPTIONS.filter((i) => i.required).every((i) => checked[i.id]);

  const toggleAll = () => {
    const next = !allChecked;
    setChecked(Object.fromEntries(TERM_OPTIONS.map((i) => [i.id, next])));
  };

  const toggleOne = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  if (submitted) {
    return (
      <div className="flex h-full flex-col items-center justify-center bg-white p-6 text-center animate-popIn">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E8F3FF] text-[#3182F6]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-4 text-lg font-bold text-[#191F28]">약관 동의가 완료되었어요</h3>
        <p className="mt-1.5 text-xs text-[#4E5968]">
          필수 3건 동의 완료 · 선택 알림 {checked.marketing ? '수신' : '미수신'}
        </p>
        <div className="mt-6 w-full space-y-2">
          {onNextPattern && (
            <button
              type="button"
              onClick={onNextPattern}
              className="w-full rounded-2xl bg-[#3182F6] py-3 text-sm font-bold text-white hover:bg-[#1B64DA]"
            >
              다음 단계(07 프로필 설정) 보기
            </button>
          )}
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="w-full rounded-2xl bg-[#F2F4F6] py-2.5 text-xs font-semibold text-[#4E5968] hover:bg-[#E5E8EB]"
          >
            체크 상태 다시 테스트
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full flex-col justify-between bg-white p-5">
      <div>
        <span className="text-xs font-medium text-[#8B95A1]">필수·선택 한눈에</span>
        <h3 className="mt-2 text-lg font-bold text-[#191F28]">
          서비스 이용을 위해
          <br />
          약관에 동의해 주세요
        </h3>

        <button
          type="button"
          onClick={toggleAll}
          className="mt-4 flex w-full items-center gap-3 rounded-2xl bg-[#F2F4F6] p-3.5 text-left transition hover:bg-[#EAECEF]"
        >
          <span
            className={`flex h-5 w-5 items-center justify-center rounded-md transition ${
              allChecked ? 'bg-[#3182F6] text-white' : 'border border-[#D1D6DB] bg-white'
            }`}
          >
            {allChecked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
          </span>
          <span className="text-sm font-bold text-[#191F28]">전체 동의</span>
        </button>

        <ul className="mt-3 space-y-1">
          {TERM_OPTIONS.map((item) => {
            const on = Boolean(checked[item.id]);
            return (
              <li key={item.id} className="flex items-center justify-between rounded-xl px-1 py-1.5">
                <button
                  type="button"
                  onClick={() => toggleOne(item.id)}
                  className="flex flex-1 items-center gap-2.5 text-left"
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md transition ${
                      on ? 'bg-[#3182F6] text-white' : 'border border-[#D1D6DB] bg-white'
                    }`}
                  >
                    {on && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                  </span>
                  <span className="text-xs font-medium text-[#4E5968]">
                    <span className={item.required ? 'font-bold text-[#3182F6]' : 'text-[#8B95A1]'}>
                      {item.required ? '[필수] ' : '[선택] '}
                    </span>
                    {item.label}
                  </span>
                </button>
                <button
                  type="button"
                  aria-label={`${item.label} 상세 보기`}
                  onClick={() => setDetailTerm(item)}
                  className="rounded-lg p-1 text-[#8B95A1] hover:bg-[#F2F4F6] hover:text-[#4E5968]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <button
        type="button"
        disabled={!requiredOk}
        onClick={() => setSubmitted(true)}
        className={`w-full rounded-2xl py-3.5 text-sm font-bold transition ${
          requiredOk
            ? 'bg-[#3182F6] text-white shadow-sm shadow-[#3182F6]/20 hover:bg-[#1B64DA]'
            : 'cursor-not-allowed bg-[#E5E8EB] text-[#8B95A1]'
        }`}
      >
        {requiredOk ? '동의하고 시작' : '필수 약관에 동의해 주세요'}
      </button>

      {detailTerm && (
        <div className="absolute inset-0 z-20 flex items-end bg-black/40 p-3 backdrop-blur-[1px]">
          <div className="w-full rounded-2xl bg-white p-4 shadow-xl animate-popIn">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#3182F6]">
                {detailTerm.required ? '필수 약관' : '선택 약관'}
              </span>
              <button
                type="button"
                onClick={() => setDetailTerm(null)}
                className="rounded-lg p-1 text-[#8B95A1] hover:bg-[#F2F4F6]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <h4 className="mt-1 text-sm font-bold text-[#191F28]">{detailTerm.label}</h4>
            <p className="mt-2 text-xs leading-relaxed text-[#4E5968]">{detailTerm.summary}</p>
            <button
              type="button"
              onClick={() => {
                setChecked((prev) => ({ ...prev, [detailTerm.id]: true }));
                setDetailTerm(null);
              }}
              className="mt-4 w-full rounded-xl bg-[#3182F6] py-2.5 text-xs font-bold text-white"
            >
              확인 후 동의
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
