import { ArrowUpRight, Bell } from 'lucide-react';
import {
  FEEDBACK_ALERT_PATTERNS,
  type PatternId,
} from '../../data/feedbackAlertPatterns';

interface AllPatternsGridProps {
  onSelectPattern: (id: PatternId) => void;
}

function PatternThumbnail({ id }: { id: PatternId }) {
  switch (id) {
    case 'toast':
      return (
        <div className="relative flex h-28 w-24 flex-col justify-between rounded-xl border border-[#191F28] bg-white p-2.5 shadow-sm">
          <div className="space-y-1.5">
            <div className="h-1.5 w-3/4 rounded-full bg-[#DCE1E8]" />
            <div className="h-1.5 w-full rounded-full bg-[#ECEFF3]" />
            <div className="h-1.5 w-5/6 rounded-full bg-[#ECEFF3]" />
            <div className="h-1.5 w-2/3 rounded-full bg-[#ECEFF3]" />
          </div>
          <div className="mx-auto rounded-full bg-[#1E2532] px-3 py-1 text-[8px] font-semibold text-white">
            저장했어요
          </div>
        </div>
      );

    case 'snackbar':
      return (
        <div className="relative flex h-28 w-24 flex-col justify-between rounded-xl border border-[#191F28] bg-white p-2 shadow-sm">
          <div className="space-y-1.5 p-0.5">
            <div className="h-1.5 w-4/5 rounded-full bg-[#DCE1E8]" />
            <div className="h-1.5 w-full rounded-full bg-[#ECEFF3]" />
            <div className="h-1.5 w-3/4 rounded-full bg-[#ECEFF3]" />
          </div>
          <div className="flex items-center justify-between rounded-md bg-[#1E2532] px-2 py-1.5 text-[7px] text-white">
            <span>삭제됨</span>
            <span className="font-bold text-[#60A5FA]">실행 취소</span>
          </div>
        </div>
      );

    case 'modal':
      return (
        <div className="relative flex h-28 w-24 items-center justify-center rounded-xl border border-[#191F28] bg-[#8C939E] p-2 shadow-sm">
          <div className="w-full rounded-lg bg-white p-2 text-center shadow-md">
            <p className="text-[8px] font-bold text-[#191F28]">약관 동의</p>
            <div className="my-1.5 space-y-1">
              <div className="h-1 w-full rounded-full bg-[#E5E8EB]" />
              <div className="mx-auto h-1 w-4/5 rounded-full bg-[#E5E8EB]" />
            </div>
            <div className="rounded bg-[#3182F6] py-0.5 text-[7px] font-bold text-white">
              동의
            </div>
          </div>
        </div>
      );

    case 'dialog':
      return (
        <div className="w-40 overflow-hidden rounded-xl border border-[#E5E8EB] bg-white shadow-sm">
          <div className="px-3 py-3 text-center">
            <p className="text-[10px] font-bold text-[#191F28]">삭제할까요?</p>
            <p className="mt-0.5 text-[8px] text-[#8B95A1]">되돌릴 수 없어요</p>
          </div>
          <div className="grid grid-cols-2 border-t border-[#E5E8EB] text-[9px] font-semibold">
            <div className="py-1.5 text-center text-[#4E5968]">취소</div>
            <div className="border-l border-[#E5E8EB] py-1.5 text-center font-bold text-[#F04452]">
              삭제
            </div>
          </div>
        </div>
      );

    case 'bottom-sheet':
      return (
        <div className="relative flex h-28 w-24 flex-col justify-end overflow-hidden rounded-xl border border-[#191F28] bg-[#8C939E] shadow-sm">
          <div className="rounded-t-xl bg-white px-2.5 pb-2.5 pt-1.5">
            <div className="mx-auto mb-2 h-1 w-5 rounded-full bg-[#D1D6DB]" />
            <p className="text-[8px] font-semibold text-[#191F28]">공유하기</p>
            <p className="mt-1.5 text-[8px] font-semibold text-[#191F28]">신고하기</p>
          </div>
        </div>
      );

    case 'tooltip':
      return (
        <div className="flex flex-col items-center">
          <div className="relative mb-2 rounded-lg bg-[#1E2532] px-3 py-1.5 text-center text-[8px] leading-snug text-white shadow">
            배송비는 주문 금액 기준
            <br />
            3만 원 이상 무료
            <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-[#1E2532]" />
          </div>
          <div className="flex h-6 w-6 items-center justify-center rounded-full border border-[#8B95A1] text-[10px] font-bold text-[#4E5968]">
            ?
          </div>
        </div>
      );

    case 'badge':
      return (
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-6">
            <div className="relative">
              <Bell className="h-7 w-7 text-[#191F28]" fill="currentColor" />
              <span className="absolute -right-1.5 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#3182F6] px-1 text-[8px] font-bold text-white ring-2 ring-white">
                3
              </span>
            </div>
            <div className="relative">
              <Bell className="h-7 w-7 text-[#191F28]" fill="currentColor" />
              <span className="absolute -right-2.5 -top-1 flex h-4 min-w-[22px] items-center justify-center rounded-full bg-[#3182F6] px-1 text-[8px] font-bold text-white ring-2 ring-white">
                99+
              </span>
            </div>
          </div>
          <span className="text-[9px] text-[#8B95A1]">큰 숫자도 깨지지 않게</span>
        </div>
      );

    case 'dot-indicator':
      return (
        <div className="flex flex-col items-center gap-2">
          <div className="relative">
            <Bell className="h-7 w-7 text-[#191F28]" fill="currentColor" />
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[#3182F6] ring-2 ring-white" />
          </div>
          <span className="text-[9px] text-[#8B95A1]">숫자 없이 새 소식만</span>
        </div>
      );

    case 'banner':
      return (
        <div className="flex h-28 w-28 flex-col overflow-hidden rounded-xl border border-[#191F28] bg-white shadow-sm">
          <div className="bg-[#DCEBFF] px-2 py-1.5 text-center text-[7px] font-bold text-[#1B64DA]">
            점검 안내 : 03:00~05:00
          </div>
          <div className="space-y-1.5 p-2.5">
            <div className="h-1.5 w-4/5 rounded-full bg-[#DCE1E8]" />
            <div className="h-1.5 w-full rounded-full bg-[#ECEFF3]" />
            <div className="h-1.5 w-3/4 rounded-full bg-[#ECEFF3]" />
            <div className="h-1.5 w-5/6 rounded-full bg-[#ECEFF3]" />
          </div>
        </div>
      );

    case 'inline-error':
      return (
        <div className="w-40 text-left">
          <p className="mb-1 text-[8px] font-semibold text-[#8B95A1]">비밀번호</p>
          <div className="rounded-md border border-[#F04452] bg-white px-2 py-1 text-[10px] font-medium text-[#191F28]">
            1234
          </div>
          <p className="mt-1 text-[8px] font-semibold text-[#F04452]">
            8자 이상 입력해 주세요
          </p>
        </div>
      );

    case 'progress-bar':
      return (
        <div className="w-40">
          <div className="mb-1.5 flex items-center justify-between text-[9px]">
            <span className="font-bold text-[#191F28]">업로드 중</span>
            <span className="font-bold text-[#3182F6]">65%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-[#E5E8EB]">
            <div className="h-full w-[65%] rounded-full bg-[#3182F6]" />
          </div>
          <p className="mt-1.5 text-center text-[8px] text-[#8B95A1]">3개 중 2개</p>
        </div>
      );

    case 'skeleton':
      return (
        <div className="w-36 space-y-2.5">
          {[1, 2, 3].map((row) => (
            <div key={row} className="flex items-center gap-2">
              <div className="h-6 w-6 shrink-0 rounded bg-[#ECEFF3]" />
              <div className="flex-1 space-y-1">
                <div className="h-1.5 w-full rounded bg-[#ECEFF3]" />
                <div className="h-1.5 w-2/3 rounded bg-[#F2F4F6]" />
              </div>
            </div>
          ))}
        </div>
      );
  }
}

export function AllPatternsGrid({ onSelectPattern }: AllPatternsGridProps) {
  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-extrabold tracking-tight text-[#191F28] sm:text-3xl">
          알림 · 피드백 용어 12가지
        </h2>
        <p className="mt-1.5 text-xs font-bold tracking-[0.16em] text-[#3182F6]">
          FEEDBACK &amp; ALERTS
        </p>
        <p className="mt-2 text-sm text-[#4E5968]">
          카드를 클릭하면 스마트폰 프리뷰에서 직접 조작해 보고, React · HTML 코드를 복사할 수 있어요.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEEDBACK_ALERT_PATTERNS.map((pattern) => (
          <button
            key={pattern.id}
            type="button"
            onClick={() => onSelectPattern(pattern.id)}
            className="group relative flex flex-col items-center justify-between rounded-3xl border border-[#E5E8EB] bg-white p-6 text-center shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#3182F6] hover:shadow-[0_12px_30px_-10px_rgba(49,130,246,0.22)]"
          >
            <div className="flex w-full items-center justify-between">
              <span className="rounded-lg bg-[#F2F4F6] px-2 py-0.5 text-[11px] font-bold text-[#8B95A1] group-hover:bg-[#E8F3FF] group-hover:text-[#3182F6]">
                {pattern.number}
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#B0B8C1] transition group-hover:text-[#3182F6]" />
            </div>

            <div className="mt-1">
              <h3 className="text-lg font-extrabold text-[#191F28]">{pattern.titleKo}</h3>
              <p className="text-xs font-semibold text-[#3182F6]">{pattern.titleEn}</p>
            </div>

            <div className="my-5 flex h-32 w-full items-center justify-center">
              <PatternThumbnail id={pattern.id} />
            </div>

            <div className="flex w-full items-center justify-center gap-2 border-t border-[#F2F4F6] pt-3.5">
              <span className="text-xs font-semibold text-[#4E5968]">{pattern.tagline}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
