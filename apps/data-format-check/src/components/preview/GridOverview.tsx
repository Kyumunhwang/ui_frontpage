import { ArrowUpRight } from 'lucide-react';
import type { DataFormatId, DataFormatPattern, FormatCategory } from '../../data/dataFormatPatterns';
import { useState } from 'react';

interface GridOverviewProps {
  patterns: DataFormatPattern[];
  onSelectPattern: (id: DataFormatId) => void;
}

const CATEGORIES: Array<'전체' | FormatCategory> = [
  '전체',
  '날짜 · 시간',
  '연락처 · 계정',
  '수치 · 단위',
  '식별 · 상태 · 보안',
];

export function GridOverview({ patterns, onSelectPattern }: GridOverviewProps) {
  const [selectedCategory, setSelectedCategory] = useState<'전체' | FormatCategory>('전체');

  const visiblePatterns =
    selectedCategory === '전체'
      ? patterns
      : patterns.filter((p) => p.category === selectedCategory);

  return (
    <section className="flex-1 overflow-y-auto p-4 sm:p-7">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Top Hero Banner */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 rounded-2xl border border-[#E5E8EB] bg-white p-6 shadow-sm">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#E8F3FF] px-3 py-1 text-xs font-semibold text-[#3182F6]">
              DB 컬럼 정의서 · API 데이터 품질 기준 12선
            </span>
            <h2 className="mt-2.5 text-xl sm:text-2xl font-bold tracking-tight text-[#191F28]">
              컬럼별로 확인하는 데이터 형식 12가지
            </h2>
            <p className="mt-1 text-sm text-[#4E5968]">
              카드를 클릭하면 실시간 입력 검증, 자동 보정(Auto-fix), 그리고 즉시 복사 가능한 TypeScript/JS 유틸리티 코드로 이동합니다.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  selectedCategory === cat
                    ? 'bg-[#3182F6] text-white shadow-sm'
                    : 'bg-[#F2F4F6] text-[#4E5968] hover:bg-[#E5E8EB]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 4x3 Showcase Grid matching data_format_check.png */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {visiblePatterns.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectPattern(item.id)}
              className="group relative flex flex-col justify-between rounded-2xl border border-[#E5E8EB] bg-white p-5 text-left shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-[#3182F6]/50 hover:shadow-md"
            >
              {/* Card Title (Centered style like reference image) */}
              <div className="text-center">
                <div className="flex items-center justify-between text-[11px] text-[#8B95A1] mb-1">
                  <span className="font-mono font-bold text-[#3182F6]">#{item.number}</span>
                  <span className="inline-flex items-center gap-0.5 font-medium opacity-0 transition group-hover:opacity-100 text-[#3182F6]">
                    테스트하기 <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#191F28]">{item.titleKo}</h3>
                <p className="text-xs font-medium text-[#3182F6]">{item.titleEn}</p>
              </div>

              {/* Inner Monospace Sample Box */}
              <div className="mt-4 rounded-xl border border-[#E5E8EB] bg-[#F5F6F8] p-3 space-y-1.5 min-h-[116px] flex flex-col justify-center">
                {item.samples.map((sample, idx) => {
                  const isInvalid = sample.status === 'invalid';
                  return (
                    <div
                      key={`${sample.value}-${idx}`}
                      className={`rounded-md px-2.5 py-1.5 font-mono text-xs transition ${
                        isInvalid
                          ? 'bg-[#FFF0F1] text-[#F04452] font-medium'
                          : 'text-[#191F28] font-medium'
                      }`}
                    >
                      {sample.value}
                    </div>
                  );
                })}
              </div>

              {/* Bottom Rule Caption */}
              <div className="mt-3.5 text-center text-xs font-medium text-[#6B7684]">
                {item.ruleSummary}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
