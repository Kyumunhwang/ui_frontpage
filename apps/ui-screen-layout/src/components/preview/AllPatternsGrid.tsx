import { ArrowUpRight, Play } from 'lucide-react';
import type { PatternId, ScreenLayoutPattern } from '../../data/screenLayout12Patterns';
import { LandscapeThumb } from './demos/LandscapeThumb';

interface AllPatternsGridProps {
  patterns: ScreenLayoutPattern[];
  onSelectPattern: (id: PatternId) => void;
}

function MiniatureSchematic({ id }: { id: PatternId }) {
  switch (id) {
    case 'card':
      return (
        <div className="w-36 rounded-xl border border-[#D1D6DB] bg-white p-2 shadow-2xs">
          <LandscapeThumb className="h-14 w-full" />
          <p className="mt-1.5 text-[10px] font-bold text-[#191F28]">QA마켓 티셔츠</p>
          <p className="text-[10px] font-extrabold text-[#3182F6]">18,000원</p>
        </div>
      );
    case 'list':
      return (
        <div className="w-40 space-y-2">
          {[1, 2, 3, 4].map((row) => (
            <div key={row} className="flex items-center gap-2">
              <span className="h-4 w-4 shrink-0 rounded-full bg-[#E5E8EB]" />
              <div className="flex-1 space-y-1">
                <div className="h-1.5 w-full rounded bg-[#D1D6DB]" />
                <div className="h-1 w-2/3 rounded bg-[#E5E8EB]" />
              </div>
            </div>
          ))}
        </div>
      );
    case 'grid-view':
      return (
        <div className="grid w-40 grid-cols-3 gap-1.5">
          {Array.from({ length: 6 }, (_, i) => (
            <LandscapeThumb key={i} variant="muted" className="h-10 w-full rounded-md" />
          ))}
        </div>
      );
    case 'accordion':
      return (
        <div className="w-40 space-y-2">
          <div className="rounded-lg border border-[#E5E8EB] bg-white p-2">
            <div className="flex items-center justify-between text-[10px] font-bold text-[#191F28]">
              <span>배송은 언제 오나요?</span>
              <span className="text-[#3182F6]">−</span>
            </div>
            <div className="mt-1.5 space-y-1">
              <div className="h-1 w-full rounded bg-[#D1D6DB]" />
              <div className="h-1 w-4/5 rounded bg-[#E5E8EB]" />
            </div>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-[#E5E8EB] bg-[#F8FAFC] px-2 py-1.5 text-[10px] font-bold text-[#191F28]">
            <span>교환할 수 있나요?</span>
            <span className="text-[#3182F6]">+</span>
          </div>
        </div>
      );
    case 'divider':
      return (
        <div className="w-40 space-y-2">
          <div className="space-y-1">
            <div className="h-1.5 w-full rounded bg-[#D1D6DB]" />
            <div className="h-1.5 w-4/5 rounded bg-[#D1D6DB]" />
          </div>
          <div className="h-0.5 w-full bg-[#1B64DA]" />
          <div className="space-y-1">
            <div className="h-1.5 w-full rounded bg-[#D1D6DB]" />
            <div className="h-1.5 w-3/4 rounded bg-[#D1D6DB]" />
          </div>
          <div className="h-0.5 w-full bg-[#1B64DA]" />
          <div className="h-1.5 w-5/6 rounded bg-[#D1D6DB]" />
        </div>
      );
    case 'section-header':
      return (
        <div className="w-40 space-y-2">
          <div>
            <div className="rounded bg-[#DDEAFF] px-2 py-0.5 text-[10px] font-bold text-[#1B64DA]">
              오늘
            </div>
            <div className="mt-1.5 space-y-1 px-1">
              <div className="h-1.5 w-full rounded bg-[#D1D6DB]" />
              <div className="h-1.5 w-4/5 rounded bg-[#E5E8EB]" />
            </div>
          </div>
          <div>
            <div className="rounded bg-[#DDEAFF] px-2 py-0.5 text-[10px] font-bold text-[#1B64DA]">
              어제
            </div>
            <div className="mt-1.5 space-y-1 px-1">
              <div className="h-1.5 w-5/6 rounded bg-[#D1D6DB]" />
            </div>
          </div>
        </div>
      );
    case 'sticky-header':
      return (
        <div className="flex items-center gap-2">
          <div className="h-28 w-28 overflow-hidden rounded-xl border border-[#191F28] bg-white">
            <div className="bg-[#DDEAFF] px-2 py-1 text-[10px] font-bold text-[#1B64DA]">
              결제 정보
            </div>
            <div className="space-y-1.5 p-2">
              {Array.from({ length: 6 }, (_, i) => (
                <div key={i} className="h-1.5 w-full rounded bg-[#D1D6DB]" />
              ))}
            </div>
          </div>
          <span className="text-xs font-bold text-[#8B95A1]">↑</span>
        </div>
      );
    case 'dim':
      return (
        <div className="flex h-28 w-28 items-center justify-center rounded-xl border border-[#191F28] bg-[#8B95A1]">
          <div className="rounded-lg bg-white px-5 py-2 text-[11px] font-extrabold text-[#191F28] shadow-md">
            팝업
          </div>
        </div>
      );
    case 'overlay':
      return (
        <div className="relative h-24 w-36">
          <div className="absolute left-0 top-3 h-16 w-24 rounded-xl border border-[#D1D6DB] bg-white" />
          <div className="absolute right-0 top-0 flex h-20 w-28 items-center justify-center rounded-xl border-2 border-[#3182F6] bg-[#DDEAFF]/90 text-[11px] font-bold text-[#191F28] shadow-sm">
            위에 한 겹
          </div>
        </div>
      );
    case 'fullscreen':
      return (
        <div className="relative flex h-28 w-28 items-center justify-center rounded-xl bg-[#191F28] text-white">
          <span className="absolute left-2.5 top-2.5 h-3 w-3 border-l-2 border-t-2 border-white/60" />
          <Play className="h-6 w-6 fill-white" />
        </div>
      );
    case 'splash':
      return (
        <div className="flex h-28 w-24 items-center justify-center rounded-xl border border-[#191F28] bg-[#1A64F2] text-sm font-black text-white shadow-sm">
          QA마켓
        </div>
      );
    case 'onboarding':
      return (
        <div className="flex h-28 w-24 flex-col items-center justify-between rounded-xl border border-[#191F28] bg-white p-2">
          <LandscapeThumb className="h-11 w-full rounded-md" />
          <span className="text-[9px] font-bold text-[#191F28]">관심 상품 저장</span>
          <div className="flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#3182F6]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#D1D6DB]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#D1D6DB]" />
          </div>
          <span className="w-full rounded bg-[#1A64F2] py-0.5 text-center text-[9px] font-bold text-white">
            다음
          </span>
        </div>
      );
  }
}

export function AllPatternsGrid({ patterns, onSelectPattern }: AllPatternsGridProps) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-block rounded-full bg-[#E8F3FF] px-3 py-1 text-xs font-bold text-[#3182F6]">
            SCREEN LAYOUT 12 PATTERNS
          </span>
          <h2 className="mt-2 text-2xl font-black tracking-tight text-[#191F28]">
            화면 구성 용어 12가지
          </h2>
          <p className="mt-1 text-sm text-[#4E5968]">
            카드를 클릭하면 실제 작동하는 인터랙티브 프리뷰와 복사용 코드 스니펫으로 바로 이동합니다.
          </p>
        </div>
        <span className="text-xs font-bold text-[#8B95A1]">총 {patterns.length}개 패턴</span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {patterns.map((pattern) => (
          <button
            key={pattern.id}
            type="button"
            onClick={() => onSelectPattern(pattern.id)}
            className="group flex flex-col items-center justify-between rounded-3xl border border-[#E5E8EB] bg-white p-5 text-center shadow-2xs transition-all hover:-translate-y-1 hover:border-[#3182F6] hover:shadow-[0_14px_30px_rgba(49,130,246,0.12)]"
          >
            <div className="flex w-full items-start justify-between">
              <span className="rounded-lg bg-[#F2F4F6] px-2 py-0.5 text-[11px] font-extrabold text-[#6B7684]">
                {pattern.number}
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#B0B8C1] transition group-hover:text-[#3182F6]" />
            </div>

            <div className="mt-1">
              <h3 className="text-lg font-extrabold text-[#191F28]">{pattern.titleKo}</h3>
              <p className="text-xs font-semibold text-[#3182F6]">{pattern.titleEn}</p>
            </div>

            <div className="my-5 flex h-32 w-full items-center justify-center">
              <MiniatureSchematic id={pattern.id} />
            </div>

            <div className="w-full border-t border-[#F2F4F6] pt-3">
              <span className="text-xs font-bold text-[#4E5968]">{pattern.shortDef}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
