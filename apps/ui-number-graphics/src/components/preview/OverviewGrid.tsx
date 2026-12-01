import { ArrowUpRight } from 'lucide-react';
import {
  NUMBER_GRAPHICS_PATTERNS,
  PatternId,
  PurposeTag,
} from '../../data/numberGraphicsPatterns';
import { PatternThumbnail } from './PatternThumbnail';

interface OverviewGridProps {
  activeFilter: '전체' | PurposeTag;
  onSelectPattern: (id: PatternId) => void;
}

export function OverviewGrid({ activeFilter, onSelectPattern }: OverviewGridProps) {
  const patterns =
    activeFilter === '전체'
      ? NUMBER_GRAPHICS_PATTERNS
      : NUMBER_GRAPHICS_PATTERNS.filter((p) => p.tags.includes(activeFilter));

  return (
    <div className="max-w-5xl mx-auto py-6 px-4 sm:px-8 animate-fade-slide-up">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#E8F3FF] text-[#3182F6] text-[11px] font-bold mb-2">
            9 DATA GRAPHICS PATTERNS
          </span>
          <h2 className="text-2xl font-extrabold text-[#191F28] tracking-tight">
            어떤 숫자를 어떤 그림으로 보여줄까?
          </h2>
          <p className="text-sm text-[#6B7684] mt-1">
            카드를 클릭하면 인터랙티브 데모 조작과 복사용 소스 코드를 바로 확인할 수 있습니다.
          </p>
        </div>
        <span className="text-xs font-semibold text-[#8B95A1] tabular-nums">
          표시 중 {patterns.length} / {NUMBER_GRAPHICS_PATTERNS.length}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {patterns.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectPattern(item.id)}
            className="group text-left rounded-[24px] bg-white p-4 shadow-xs border border-[#E5E8EB]/80 hover:border-[#3182F6]/40 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col"
          >
            {/* Reference-style light inner card preview stage */}
            <div className="w-full h-40 rounded-2xl bg-[#F9FAFB] border border-[#F2F4F6] flex items-center justify-center p-3 overflow-hidden group-hover:bg-[#F4F8FF]/60 transition-colors">
              <PatternThumbnail id={item.id} />
            </div>

            <div className="mt-3.5 px-1 flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-extrabold text-[#3182F6] tabular-nums">
                    {item.index}
                  </span>
                  <span className="text-[17px] font-extrabold text-[#191F28] tracking-tight">
                    {item.titleKo}
                  </span>
                </div>
                <div className="text-xs font-medium text-[#8B95A1] mt-0.5">
                  {item.titleEn}
                </div>
              </div>

              <span className="inline-flex items-center gap-0.5 px-2 py-1 rounded-lg bg-[#F2F4F6] text-[11px] font-bold text-[#4E5968] group-hover:bg-[#E8F3FF] group-hover:text-[#3182F6] transition-colors">
                {item.purpose}
                <ArrowUpRight className="w-3 h-3" />
              </span>
            </div>

            <p className="mt-2 px-1 text-xs text-[#6B7684] leading-relaxed line-clamp-2">
              {item.oneLiner}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
