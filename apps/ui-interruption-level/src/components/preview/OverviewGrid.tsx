import { ArrowUpRight, Bell, Info, MessageSquare, Plus } from 'lucide-react';
import {
  FEEDBACK_PATTERNS,
  INTERRUPTION_LEVEL_META,
  InterruptionLevel,
  PatternId,
} from '../../data/feedbackGuidePatterns';

interface OverviewGridProps {
  levelFilter: InterruptionLevel | 'all';
  onSelectPattern: (id: PatternId) => void;
}

function PatternThumbnail({ id }: { id: PatternId }) {
  switch (id) {
    case 'toast':
      return (
        <div className="flex h-full flex-col justify-between p-3.5">
          <div className="space-y-1.5">
            <div className="h-2 w-24 rounded-full bg-[#333D4B]" />
            <div className="h-1.5 w-32 rounded-full bg-[#E5E8EB]" />
          </div>
          <div className="rounded-lg bg-[#3182F6] py-1.5 text-center text-[11px] font-semibold text-white">
            저장하기
          </div>
          <div className="mx-auto rounded-full bg-[#191F28] px-3 py-1 text-[10px] font-medium text-white shadow">
            포폴을 저장했어요
          </div>
        </div>
      );
    case 'snackbar':
      return (
        <div className="flex h-full flex-col justify-between p-3.5">
          <div className="rounded-lg border border-[#E5E8EB] bg-white px-2.5 py-2 text-[11px] font-semibold text-[#191F28]">
            A사 지원서
          </div>
          <div className="flex items-center justify-between rounded-lg bg-[#191F28] px-3 py-2 text-[10px] text-white">
            <span>지원서를 삭제했어요</span>
            <span className="font-bold text-[#4E9AF8]">되돌리기</span>
          </div>
        </div>
      );
    case 'banner':
      return (
        <div className="flex h-full flex-col justify-between p-3">
          <div className="flex items-center justify-between rounded-lg bg-[#E8F3FF] px-2.5 py-1.5 text-[10px] font-semibold text-[#191F28]">
            <span className="flex items-center gap-1">
              <Info className="h-3 w-3 text-[#3182F6]" />
              서류 마감이 3일 남았어요
            </span>
            <span className="text-[#8B95A1]">✕</span>
          </div>
          <div className="space-y-1.5 px-1">
            <div className="h-2 w-24 rounded-full bg-[#333D4B]" />
            <div className="h-1.5 w-full rounded-full bg-[#E5E8EB]" />
            <div className="h-1.5 w-3/4 rounded-full bg-[#E5E8EB]" />
          </div>
        </div>
      );
    case 'modal':
      return (
        <div className="relative flex h-full items-center justify-center rounded-xl bg-[#191F28]/45 p-3">
          <div className="w-full max-w-[195px] rounded-xl bg-white p-3 text-center shadow-lg">
            <p className="text-[11px] font-bold text-[#191F28]">
              지원서를 제출할까요?
            </p>
            <p className="mt-0.5 text-[9px] text-[#8B95A1]">
              제출하면 고칠 수 없어요
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-1.5">
              <div className="rounded-md bg-[#F2F4F6] py-1 text-[10px] font-semibold text-[#4E5968]">
                취소
              </div>
              <div className="rounded-md bg-[#3182F6] py-1 text-[10px] font-semibold text-white">
                제출
              </div>
            </div>
          </div>
        </div>
      );
    case 'bottom-sheet':
      return (
        <div className="relative flex h-full items-end overflow-hidden rounded-xl bg-[#191F28]/35">
          <div className="w-full rounded-t-xl bg-white px-3.5 pb-2.5 pt-2 shadow-lg">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-[#D1D6DB]" />
            <div className="space-y-1 text-[10px] font-semibold">
              <div className="text-[#191F28]">공유하기</div>
              <div className="text-[#191F28]">이름 바꾸기</div>
              <div className="text-[#F04452]">삭제하기</div>
            </div>
          </div>
        </div>
      );
    case 'inline-error':
      return (
        <div className="flex h-full flex-col justify-center p-3.5">
          <span className="text-[10px] font-semibold text-[#4E5968]">
            이메일
          </span>
          <div className="mt-1 rounded-lg border border-[#F04452] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#191F28]">
            woody@mail
          </div>
          <span className="mt-1 text-[10px] font-medium text-[#F04452]">
            이메일 형식을 확인해 주세요
          </span>
        </div>
      );
    case 'tooltip':
      return (
        <div className="flex h-full flex-col justify-center px-4">
          <div className="relative mb-2 w-fit self-center rounded-md bg-[#191F28] px-2.5 py-1 text-[10px] font-medium text-white">
            최근 3개월 지원 기준이에요
            <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-[#191F28]" />
          </div>
          <div className="flex items-center gap-1 text-[11px] text-[#4E5968]">
            <span>서류 합격률</span>
            <Info className="h-3 w-3 text-[#3182F6]" />
          </div>
          <div className="text-lg font-extrabold text-[#191F28]">24%</div>
        </div>
      );
    case 'coach-mark':
      return (
        <div className="relative flex h-full flex-col justify-center rounded-xl bg-[#191F28]/60 p-3.5 text-white">
          <p className="text-[11px] font-bold">여기서 포폴을 올려요</p>
          <span className="mt-1.5 w-fit rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#191F28]">
            알겠어요
          </span>
          <div className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#3182F6] ring-2 ring-white">
            <Plus className="h-4 w-4 text-white" />
          </div>
        </div>
      );
    case 'badge':
      return (
        <div className="flex h-full flex-col items-center justify-center gap-2.5">
          <div className="flex items-center gap-5">
            <div className="relative">
              <Bell className="h-5 w-5 text-[#191F28]" />
              <span className="absolute -right-1.5 -top-1 flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-[#F04452] px-1 text-[8px] font-bold text-white ring-2 ring-[#F9FAFB]">
                2
              </span>
            </div>
            <div className="relative">
              <MessageSquare className="h-5 w-5 text-[#191F28]" />
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#F04452] ring-2 ring-[#F9FAFB]" />
            </div>
          </div>
          <span className="text-[11px] font-semibold text-[#191F28]">
            새 피드백이 2개 왔어요
          </span>
        </div>
      );
  }
}

export function OverviewGrid({
  levelFilter,
  onSelectPattern,
}: OverviewGridProps) {
  const visiblePatterns =
    levelFilter === 'all'
      ? FEEDBACK_PATTERNS
      : FEEDBACK_PATTERNS.filter((p) => p.interruptionLevel === levelFilter);

  return (
    <div className="custom-scrollbar flex-1 overflow-y-auto p-6 lg:p-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#E8F3FF] px-3 py-1 text-xs font-bold text-[#3182F6]">
              9가지 UI/UX 알림 &amp; 피드백 패턴
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#191F28]">
              방해 강도 기준 전체 한눈에 보기
            </h2>
            <p className="mt-1 text-sm text-[#4E5968]">
              카드를 클릭하면 인터랙티브 프리뷰와 React / 순수 HTML 복사용 코드로 바로 이동합니다.
            </p>
          </div>
          <div className="text-xs font-semibold text-[#8B95A1]">
            표시 중: {visiblePatterns.length} / {FEEDBACK_PATTERNS.length}개 패턴
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visiblePatterns.map((pattern) => {
            const meta = INTERRUPTION_LEVEL_META[pattern.interruptionLevel];
            return (
              <button
                key={pattern.id}
                type="button"
                onClick={() => onSelectPattern(pattern.id)}
                className="group flex flex-col rounded-[22px] border border-[#E5E8EB] bg-white p-4 text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#3182F6]/40 hover:shadow-[0_12px_28px_rgba(49,130,246,0.10)]"
              >
                {/* Visual Miniature Preview */}
                <div className="h-[132px] w-full overflow-hidden rounded-2xl bg-[#F7F8FA] ring-1 ring-[#EEF0F3]">
                  <PatternThumbnail id={pattern.id} />
                </div>

                {/* Card Footer Info */}
                <div className="mt-3.5 flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-base font-extrabold text-[#3182F6] tabular-nums">
                        {pattern.number}
                      </span>
                      <h3 className="text-base font-extrabold text-[#191F28]">
                        {pattern.titleKo}
                      </h3>
                    </div>
                    <p className="text-xs font-medium text-[#8B95A1]">
                      {pattern.titleEn}
                    </p>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${meta.badgeBg} ${meta.badgeText}`}
                  >
                    강도 {pattern.interruptionLevel}
                  </span>
                </div>

                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#4E5968]">
                  {pattern.shortSummary}
                </p>

                <div className="mt-3 flex items-center justify-between border-t border-[#F2F4F6] pt-2.5 text-[11px] font-semibold text-[#3182F6]">
                  <span>데모 &amp; 코드 보기</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
