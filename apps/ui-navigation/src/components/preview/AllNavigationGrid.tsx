import { ArrowUpRight } from 'lucide-react';
import { NavigationPattern, NavigationPatternId } from '../../data/navigation12Patterns';
import { renderNavigationDemo } from './demoRegistry';

interface AllNavigationGridProps {
  patterns: NavigationPattern[];
  onInspectDetail: (id: NavigationPatternId) => void;
}

export function AllNavigationGrid({ patterns, onInspectDetail }: AllNavigationGridProps) {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header className="rounded-2xl border border-[#E5E8EB] bg-white px-6 py-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[12px] font-bold tracking-wide text-[#3182F6]">
            NAVIGATION &amp; ROUTING UX · 12 PATTERNS
          </span>
          <span className="rounded-full bg-[#EEF5FF] px-3 py-1 text-[11.5px] font-bold text-[#3182F6]">
            각 카드에서 직접 클릭·스크롤해 보세요
          </span>
        </div>
        <h2 className="mt-2 text-[22px] font-bold tracking-tight text-[#191F28]">
          디자인 QA 내비게이션 용어 12가지
        </h2>
        <p className="mt-1 text-[13.5px] text-[#4E5968]">
          앱바부터 맨 위로 버튼까지, 화면 이동과 상태 복원에 쓰이는 12가지 핵심 내비게이션 패턴을
          한눈에 비교하고 상세 코드까지 바로 복사할 수 있습니다.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {patterns.map((pattern) => (
          <article
            key={pattern.id}
            className="flex flex-col overflow-hidden rounded-[22px] border border-[#E5E8EB] bg-white shadow-[0_6px_20px_rgba(25,31,40,0.04)] transition-shadow hover:shadow-[0_10px_28px_rgba(49,130,246,0.1)]"
          >
            <div className="flex items-start justify-between px-5 pt-5">
              <div>
                <span className="text-[11px] font-bold tabular-nums text-[#8B95A1]">
                  {pattern.number} · {pattern.category}
                </span>
                <h3 className="mt-0.5 text-[18px] font-bold text-[#191F28]">{pattern.titleKo}</h3>
                <p className="text-[12px] font-semibold text-[#3182F6]">{pattern.titleEn}</p>
              </div>

              <button
                type="button"
                onClick={() => onInspectDetail(pattern.id)}
                className="inline-flex items-center gap-1 rounded-xl bg-[#F2F4F6] px-2.5 py-1.5 text-[11.5px] font-semibold text-[#191F28] transition-colors hover:bg-[#3182F6] hover:text-white"
              >
                <span>코드 보기</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex flex-1 items-center justify-center px-4 py-4">
              <div className="w-full rounded-2xl border border-[#F2F4F6] bg-[#F9FAFB] p-3">
                {renderNavigationDemo(pattern.id, true)}
              </div>
            </div>

            <div className="border-t border-[#F2F4F6] bg-[#FAFBFD] px-5 py-3 text-center">
              <span className="text-[12.5px] font-semibold text-[#4E5968]">{pattern.oneLiner}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
