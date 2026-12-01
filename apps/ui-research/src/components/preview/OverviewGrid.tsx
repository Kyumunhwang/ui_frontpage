import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ResearchPattern, ResearchPatternId } from '../../data/researchPatterns';

interface OverviewGridProps {
  patterns: ResearchPattern[];
  lastSelectedId?: ResearchPatternId;
  onSelectPattern: (id: ResearchPatternId) => void;
}

const ThumbnailIllustration: React.FC<{ id: ResearchPatternId }> = ({ id }) => {
  switch (id) {
    case 'user-interview':
      return (
        <div className="w-full h-full flex flex-col justify-center gap-2.5 px-4">
          <div className="self-start bg-white border border-[#E5E8EB] shadow-xs rounded-2xl rounded-bl-sm px-3 py-2 text-[11px] font-semibold text-[#191F28]">
            장바구니에 담고 왜 안 샀어요?
          </div>
          <div className="self-end bg-[#3182F6] text-white rounded-2xl rounded-br-sm px-3 py-1.5 text-[11px] font-bold tracking-widest shadow-xs">
            ···
          </div>
        </div>
      );

    case 'usability-test':
      return (
        <div className="w-full h-full flex items-center justify-center p-3">
          <div className="w-full h-full bg-white rounded-xl border border-[#E5E8EB] p-2.5 relative flex flex-col justify-between shadow-xs">
            <div className="space-y-1.5">
              <div className="w-16 h-2 rounded-full bg-[#E5E8EB]" />
              <div className="w-24 h-2 rounded-full bg-[#F2F4F6]" />
            </div>
            {/* Dotted path & question mark */}
            <svg
              viewBox="0 0 120 44"
              className="w-28 h-10 mx-auto overflow-visible"
              aria-hidden="true"
            >
              <path
                d="M12 8 L76 22 L38 36"
                fill="none"
                stroke="#3182F6"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <text
                x="53"
                y="29"
                fill="#EF4444"
                fontSize="13"
                fontWeight="700"
              >
                ?
              </text>
              <polygon
                points="62,28 65,39 68,35 73,35"
                fill="#191F28"
              />
            </svg>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold text-[#8B95A1] tabular-nums">
                14.3초
              </span>
              <span className="px-3 py-1 rounded-md bg-[#B0B8C1] text-white text-[10px] font-semibold">
                결제
              </span>
            </div>
          </div>
        </div>
      );

    case 'ab-test':
      return (
        <div className="w-full h-full flex items-end justify-center gap-7 pb-4 pt-5">
          <div className="flex flex-col items-center gap-1.5">
            <span className="text-[11px] font-semibold text-[#4E5968] tabular-nums">
              2.5%
            </span>
            <div className="w-11 h-5 rounded-md bg-[#B0B8C1]" />
            <span className="text-[11px] font-bold text-[#191F28]">A</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <span className="text-[11px] font-bold text-[#3182F6] tabular-nums">
              2.8%
            </span>
            <div className="w-11 h-7 rounded-md bg-[#3182F6] shadow-xs" />
            <span className="text-[11px] font-bold text-[#191F28]">B</span>
          </div>
        </div>
      );

    case 'card-sorting':
      return (
        <div className="w-full h-full p-3 flex items-center justify-center">
          <div className="w-full h-full rounded-xl border border-dashed border-[#D1D6DB] bg-white/70 grid grid-cols-2 relative overflow-hidden">
            <div className="border-r border-dashed border-[#D1D6DB] p-2 flex flex-col items-center gap-1.5">
              <span className="text-[9px] font-semibold text-[#8B95A1]">의류</span>
              <span className="px-2 py-0.5 rounded bg-white border border-[#E5E8EB] text-[9px] font-semibold text-[#3182F6] shadow-xs -rotate-3">
                티셔츠
              </span>
              <span className="px-2 py-0.5 rounded bg-white border border-[#E5E8EB] text-[9px] font-semibold text-[#3182F6] shadow-xs">
                니트
              </span>
              <span className="px-2 py-0.5 rounded bg-white border border-[#E5E8EB] text-[9px] font-semibold text-[#3182F6] shadow-xs rotate-2">
                청바지
              </span>
            </div>
            <div className="p-2 flex flex-col items-center justify-between">
              <span className="text-[9px] font-semibold text-[#8B95A1]">주방</span>
              <span className="px-2 py-0.5 rounded bg-white border border-[#E5E8EB] text-[9px] font-semibold text-[#191F28] shadow-xs rotate-6 -translate-x-5">
                머그컵
              </span>
              <span className="px-2 py-0.5 rounded bg-white border border-[#E5E8EB] text-[9px] font-semibold text-[#191F28] shadow-xs -rotate-6 -translate-x-4">
                도마
              </span>
              <span className="px-2 py-0.5 rounded bg-white border border-[#E5E8EB] text-[9px] font-semibold text-[#191F28] shadow-xs rotate-3">
                프라이팬
              </span>
            </div>
          </div>
        </div>
      );

    case 'tree-test':
      return (
        <div className="w-full h-full flex flex-col items-center justify-center p-2.5">
          <div className="px-4 py-1 rounded-md bg-[#3182F6] text-white text-[10px] font-bold shadow-xs">
            홈
          </div>
          <svg viewBox="0 0 180 20" className="w-40 h-4" aria-hidden="true">
            <path d="M90 0 V10 M45 10 H135 M45 10 V20 M135 10 V20" stroke="#B0B8C1" strokeWidth="1.3" fill="none" />
          </svg>
          <div className="flex items-center justify-center gap-12">
            <div className="px-3 py-1 rounded-md bg-white border border-[#D1D6DB] text-[9px] font-semibold text-[#4E5968]">
              패션
            </div>
            <div className="px-3 py-1 rounded-md bg-white border border-[#D1D6DB] text-[9px] font-semibold text-[#4E5968]">
              리빙
            </div>
          </div>
          <svg viewBox="0 0 180 18" className="w-44 h-3.5" aria-hidden="true">
            <path d="M45 0 V8 M25 8 H65 M25 8 V18 M65 8 V18 M135 0 V8 M115 8 H155 M115 8 V18 M155 8 V18" stroke="#D1D6DB" strokeWidth="1.2" fill="none" />
          </svg>
          <div className="flex items-center justify-center gap-2">
            {['상의', '신발', '주방', '침구'].map((leaf) => (
              <span
                key={leaf}
                className="px-2 py-0.5 rounded bg-white border border-[#E5E8EB] text-[9px] font-medium text-[#4E5968]"
              >
                {leaf}
              </span>
            ))}
          </div>
        </div>
      );

    case 'survey':
      return (
        <div className="w-full h-full p-3 flex items-center justify-center">
          <div className="w-full bg-white rounded-xl border border-[#E5E8EB] p-3 shadow-xs space-y-2">
            <div className="text-[10px] font-bold text-[#191F28]">
              배송은 만족스러웠나요?
            </div>
            {[
              { label: '매우 만족', pct: 39, width: '62%', highlight: true },
              { label: '만족', pct: 17, width: '32%', highlight: false },
              { label: '보통', pct: 6, width: '16%', highlight: false },
            ].map((row) => (
              <div key={row.label} className="grid grid-cols-[44px_1fr_28px] items-center gap-2 text-[9px]">
                <span className="text-[#4E5968] font-medium truncate">{row.label}</span>
                <div className="h-1.5 rounded-full bg-[#F2F4F6] overflow-hidden">
                  <div
                    className={`h-full rounded-full ${row.highlight ? 'bg-[#3182F6]' : 'bg-[#B0B8C1]'}`}
                    style={{ width: row.width }}
                  />
                </div>
                <span className="text-right font-semibold text-[#191F28] tabular-nums">
                  {row.pct}%
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'diary-study':
      return (
        <div className="w-full h-full flex flex-col items-center justify-center px-3 gap-2.5">
          <div className="grid grid-cols-7 gap-1 w-full">
            {['월', '화', '수', '목', '금', '토', '일'].map((day, idx) => {
              const active = idx < 2;
              return (
                <div key={day} className="flex flex-col items-center gap-1">
                  <span
                    className={`text-[9px] font-semibold ${
                      active ? 'text-[#3182F6]' : 'text-[#8B95A1]'
                    }`}
                  >
                    {day}
                  </span>
                  <div
                    className={`w-full h-7 rounded-md border flex flex-col justify-center items-center gap-0.5 ${
                      active
                        ? 'bg-white border-[#D1E4FF] shadow-xs'
                        : 'bg-[#E5E8EB]/70 border-transparent'
                    }`}
                  >
                    {active && (
                      <>
                        <span className="w-3 h-0.5 rounded bg-[#3182F6]" />
                        <span className="w-2.5 h-0.5 rounded bg-[#B0B8C1]" />
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <span className="text-[10px] font-semibold text-[#4E5968]">
            2일째 기록 중
          </span>
        </div>
      );

    case 'heatmap':
      return (
        <div className="w-full h-full p-3.5 flex items-center justify-center">
          <div className="w-full h-full bg-white rounded-xl border border-[#E5E8EB] p-2.5 relative overflow-hidden flex flex-col justify-between">
            <div className="h-3.5 w-3/4 rounded bg-[#F2F4F6]" />
            <div className="h-9 w-full rounded bg-[#F2F4F6]" />
            <div className="h-3.5 w-1/3 rounded bg-[#E5E8EB]" />
            {/* Heat spots */}
            <div
              className="absolute w-14 h-14 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
              style={{
                left: '28%',
                top: '20%',
                background:
                  'radial-gradient(circle, rgba(239,68,68,0.75) 0%, rgba(251,146,60,0.45) 40%, rgba(250,204,21,0) 75%)',
              }}
            />
            <div
              className="absolute w-11 h-11 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
              style={{
                left: '52%',
                top: '54%',
                background:
                  'radial-gradient(circle, rgba(239,68,68,0.65) 0%, rgba(251,146,60,0.35) 45%, rgba(250,204,21,0) 75%)',
              }}
            />
            <div
              className="absolute w-7 h-7 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
              style={{
                left: '26%',
                top: '85%',
                background:
                  'radial-gradient(circle, rgba(239,68,68,0.6) 0%, rgba(251,146,60,0.25) 50%, rgba(250,204,21,0) 75%)',
              }}
            />
          </div>
        </div>
      );

    case 'funnel-analysis':
      return (
        <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 px-5 py-3">
          {[
            { label: '상품 보기 100%', width: '88%', bg: 'bg-[#3182F6]' },
            { label: '장바구니 38%', width: '74%', bg: 'bg-[#5B9DF9]' },
            { label: '결제 시작 16%', width: '62%', bg: 'bg-[#7BB2FA]' },
            { label: '구매 완료 12%', width: '54%', bg: 'bg-[#99C5FB]' },
          ].map((bar) => (
            <div
              key={bar.label}
              className={`${bar.bg} text-white text-[9px] font-bold py-1 rounded-md text-center shadow-2xs`}
              style={{ width: bar.width }}
            >
              {bar.label}
            </div>
          ))}
        </div>
      );
  }
};

export const OverviewGrid: React.FC<OverviewGridProps> = ({
  patterns,
  lastSelectedId,
  onSelectPattern,
}) => {
  return (
    <div className="flex-1 overflow-y-auto p-5 sm:p-8 lg:p-10">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#E8F3FF] text-[#3182F6] text-xs font-bold mb-2">
              How to Research · 9 Patterns
            </span>
            <h2 className="text-2xl sm:text-[28px] font-bold text-[#191F28] tracking-tight">
              프로덕트 UX 리서치 방법론 라이브러리
            </h2>
            <p className="text-sm text-[#4E5968] mt-1">
              카드를 클릭하면 실제 동작하는 인터랙티브 데모와 프로젝트에 바로 복붙할 수 있는 코드를 확인할 수 있습니다.
            </p>
          </div>
        </div>

        {/* 3x3 Reference Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {patterns.map((pattern) => {
            const isHighlighted = lastSelectedId === pattern.id;
            return (
              <button
                key={pattern.id}
                type="button"
                onClick={() => onSelectPattern(pattern.id)}
                className={`group text-left bg-white rounded-[22px] p-4 transition-all duration-200 border-2 ${
                  isHighlighted
                    ? 'border-[#3182F6] shadow-cardHover'
                    : 'border-transparent shadow-card hover:border-[#3182F6] hover:shadow-cardHover hover:-translate-y-0.5'
                }`}
              >
                {/* Illustration Stage */}
                <div className="h-[132px] w-full rounded-2xl bg-[#F8F9FA] border border-[#F2F4F6] overflow-hidden mb-3.5">
                  <ThumbnailIllustration id={pattern.id} />
                </div>

                {/* Card Footer */}
                <div className="flex items-start justify-between gap-2 px-1">
                  <div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-[15px] font-bold text-[#3182F6] tabular-nums">
                        {pattern.number}
                      </span>
                      <span
                        className={`text-[17px] font-bold tracking-tight transition-colors ${
                          isHighlighted
                            ? 'text-[#3182F6]'
                            : 'text-[#191F28] group-hover:text-[#3182F6]'
                        }`}
                      >
                        {pattern.title}
                      </span>
                    </div>
                    <div className="text-[12px] font-medium text-[#8B95A1] mt-0.5">
                      {pattern.englishTitle}
                    </div>
                  </div>
                  <span className="w-7 h-7 rounded-full bg-[#F2F4F6] group-hover:bg-[#E8F3FF] text-[#8B95A1] group-hover:text-[#3182F6] flex items-center justify-center transition-colors shrink-0 mt-0.5">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
