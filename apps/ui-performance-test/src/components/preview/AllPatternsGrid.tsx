import { ArrowDown, ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  PERF_TEST_PATTERNS,
  type PerfPatternId,
} from '../../data/perfTest12Patterns';

interface AllPatternsGridProps {
  onSelectPattern: (id: PerfPatternId) => void;
}

function CardMiniVisual({ id }: { id: PerfPatternId }) {
  switch (id) {
    case 'response-time':
      return (
        <div className="relative mx-auto flex h-24 w-40 items-end justify-center">
          <svg viewBox="0 0 140 82" className="h-full w-full">
            <path
              d="M 14 70 A 56 56 0 0 1 126 70"
              fill="none"
              stroke="#E5E8EB"
              strokeWidth="13"
              strokeLinecap="round"
            />
            <path
              d="M 14 70 A 56 56 0 0 1 92 20"
              fill="none"
              stroke="#3182F6"
              strokeWidth="13"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute bottom-0 text-center">
            <div className="text-xl font-extrabold text-[#191F28]">0.6초</div>
            <div className="text-[10px] font-medium text-[#8B95A1]">평균 응답</div>
          </div>
        </div>
      );
    case 'tps':
      return (
        <div className="flex h-24 flex-col items-center justify-center">
          <div className="text-3xl font-extrabold tracking-tight text-[#3182F6]">
            1,200
          </div>
          <div className="mt-1 text-[11px] font-medium text-[#4E5968]">요청 / 1초</div>
        </div>
      );
    case 'concurrent-users':
      return (
        <div className="flex h-24 flex-col items-center justify-center">
          <div className="text-3xl font-extrabold tracking-tight text-[#3182F6]">
            5,000명
          </div>
          <div className="mt-1 text-[11px] font-medium text-[#4E5968]">동접 기준</div>
        </div>
      );
    case 'throughput':
      return (
        <div className="flex h-24 w-full items-center gap-2.5 px-2">
          <span className="text-[11px] font-bold text-[#4E5968]">분당</span>
          <div className="h-4 flex-1 overflow-hidden rounded-full bg-[#F2F4F6]">
            <div className="h-full w-[72%] rounded-full bg-[#3182F6]" />
          </div>
          <span className="text-[11px] font-extrabold text-[#3182F6]">72k</span>
        </div>
      );
    case 'load-test':
      return (
        <svg viewBox="0 0 200 96" className="h-24 w-full">
          <line x1="20" y1="80" x2="188" y2="80" stroke="#333D4B" strokeWidth="1.4" />
          <line x1="20" y1="10" x2="20" y2="80" stroke="#333D4B" strokeWidth="1.4" />
          <line x1="134" y1="10" x2="134" y2="80" stroke="#F04452" strokeWidth="1.3" />
          <path
            d="M 20 76 L 100 68 L 134 58 L 182 14"
            fill="none"
            stroke="#3182F6"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <text x="4" y="14" fontSize="8" fill="#4E5968">응답</text>
          <text x="126" y="92" fontSize="8" fontWeight="700" fill="#F04452">한계</text>
          <text x="148" y="92" fontSize="8" fill="#4E5968">사용자 수</text>
        </svg>
      );
    case 'stress-test':
      return (
        <div className="flex h-24 w-full flex-col items-center justify-center gap-1.5 px-2">
          <div className="w-full rounded-lg border border-[#191F28] py-1.5 text-[11px] font-bold text-[#191F28]">
            예상의 3배 사용자
          </div>
          <ArrowDown className="h-3.5 w-3.5 text-[#8B95A1]" />
          <div className="flex w-full items-center justify-between rounded-lg bg-[#E8F3FF] px-2.5 py-1.5 text-[11px] font-bold text-[#1B64DA]">
            <span>무너지는 지점 확인</span>
            <CheckCircle2 className="h-3.5 w-3.5 text-[#3182F6]" />
          </div>
        </div>
      );
    case 'spike-test':
      return (
        <svg viewBox="0 0 200 96" className="h-24 w-full">
          <line x1="16" y1="78" x2="188" y2="78" stroke="#333D4B" strokeWidth="1.4" />
          <line x1="16" y1="10" x2="16" y2="78" stroke="#333D4B" strokeWidth="1.4" />
          <path
            d="M 16 66 L 72 66 L 88 14 L 104 66 L 186 66"
            fill="none"
            stroke="#F04452"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <text x="72" y="91" fontSize="8.5" fontWeight="700" fill="#F04452">
            순간 폭주
          </text>
        </svg>
      );
    case 'soak-test':
      return (
        <svg viewBox="0 0 200 96" className="h-24 w-full">
          <line x1="16" y1="78" x2="188" y2="78" stroke="#333D4B" strokeWidth="1.4" />
          <line x1="16" y1="10" x2="16" y2="78" stroke="#333D4B" strokeWidth="1.4" />
          <line x1="16" y1="42" x2="186" y2="42" stroke="#3182F6" strokeWidth="2.2" />
          <line x1="16" y1="70" x2="186" y2="46" stroke="#F04452" strokeWidth="1.8" />
          <text x="135" y="36" fontSize="8" fontWeight="700" fill="#F04452">
            메모리 증가
          </text>
          <text x="88" y="91" fontSize="8" fill="#4E5968">24시간</text>
        </svg>
      );
    case 'bottleneck':
      return (
        <div className="flex h-24 flex-col items-center justify-center gap-2">
          <div className="flex items-center gap-1">
            <span className="rounded-lg border border-[#191F28] px-2.5 py-1 text-[11px] font-bold text-[#191F28]">
              웹
            </span>
            <ArrowRight className="h-3 w-3 text-[#8B95A1]" />
            <span className="rounded-lg border border-[#191F28] px-2.5 py-1 text-[11px] font-bold text-[#191F28]">
              API
            </span>
            <ArrowRight className="h-3 w-3 text-[#8B95A1]" />
            <span className="rounded-lg border border-[#F04452] bg-[#FFF0F1] px-2.5 py-1 text-[11px] font-bold text-[#F04452]">
              DB
            </span>
          </div>
          <span className="text-[10px] font-bold text-[#F04452]">
            DB 쿼리 3초 → 전체가 느려짐
          </span>
        </div>
      );
    case 'breaking-point':
      return (
        <svg viewBox="0 0 200 96" className="h-24 w-full">
          <line x1="16" y1="78" x2="188" y2="78" stroke="#333D4B" strokeWidth="1.4" />
          <line x1="16" y1="10" x2="16" y2="78" stroke="#333D4B" strokeWidth="1.4" />
          <path
            d="M 16 70 L 122 62 L 180 14"
            fill="none"
            stroke="#3182F6"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="122" cy="62" r="4.5" fill="#F04452" />
          <text x="108" y="52" fontSize="8.5" fontWeight="700" fill="#F04452">
            임계점
          </text>
          <text x="84" y="91" fontSize="8" fill="#4E5968">사용자 수</text>
        </svg>
      );
    case 'error-rate':
      return (
        <div className="relative mx-auto flex h-24 w-40 items-end justify-center">
          <svg viewBox="0 0 140 82" className="h-full w-full">
            <path
              d="M 14 70 A 56 56 0 0 1 126 70"
              fill="none"
              stroke="#E5E8EB"
              strokeWidth="13"
              strokeLinecap="round"
            />
            <path
              d="M 14 70 A 56 56 0 0 1 19 54"
              fill="none"
              stroke="#F04452"
              strokeWidth="13"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute bottom-0 text-center">
            <div className="text-xl font-extrabold text-[#F04452]">0.2%</div>
            <div className="text-[10px] font-medium text-[#8B95A1]">
              실패 / 전체 요청
            </div>
          </div>
        </div>
      );
    case 'resource-utilization':
      return (
        <div className="flex h-24 w-full flex-col justify-center gap-3 px-2 text-left">
          <div className="flex items-center gap-2">
            <span className="w-10 text-[11px] font-bold text-[#4E5968]">CPU</span>
            <div className="h-3.5 flex-1 overflow-hidden rounded-full bg-[#F2F4F6]">
              <div className="h-full w-[65%] rounded-full bg-[#3182F6]" />
            </div>
            <span className="w-8 text-right text-[11px] font-bold text-[#191F28]">
              65%
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-10 text-[11px] font-bold text-[#4E5968]">메모리</span>
            <div className="h-3.5 flex-1 overflow-hidden rounded-full bg-[#F2F4F6]">
              <div className="h-full w-[88%] rounded-full bg-[#333D4B]" />
            </div>
            <span className="w-8 text-right text-[11px] font-bold text-[#191F28]">
              88%
            </span>
          </div>
        </div>
      );
  }
}

export function AllPatternsGrid({ onSelectPattern }: AllPatternsGridProps) {
  return (
    <div className="mx-auto max-w-6xl px-5 py-7 sm:px-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="inline-block rounded-lg bg-[#E8F3FF] px-2.5 py-1 text-[11px] font-bold text-[#1B64DA]">
            PERFORMANCE TEST REFERENCE
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#191F28]">
            성능 테스트 용어 12가지
          </h2>
          <p className="mt-1 text-sm text-[#4E5968]">
            카드를 클릭하면 실시간 부하 시뮬레이터와 복사 가능한 React · HTML 코드를 확인할 수 있습니다.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PERF_TEST_PATTERNS.map((pattern) => (
          <button
            key={pattern.id}
            type="button"
            onClick={() => onSelectPattern(pattern.id)}
            className="group flex flex-col justify-between rounded-3xl border border-[#E5E8EB] bg-white p-5 text-center shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#3182F6]/50 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="rounded-md bg-[#F2F4F6] px-2 py-0.5 font-extrabold text-[#4E5968] group-hover:bg-[#3182F6] group-hover:text-white transition">
                  {pattern.number}
                </span>
                <span className="font-semibold text-[#8B95A1]">
                  {pattern.category}
                </span>
              </div>

              <h3 className="mt-2 text-lg font-extrabold text-[#191F28]">
                {pattern.titleKo}
              </h3>
              <p className="text-xs font-semibold text-[#3182F6]">
                {pattern.titleEn}
              </p>
            </div>

            <div className="my-4 w-full">
              <CardMiniVisual id={pattern.id} />
            </div>

            <div className="border-t border-[#F2F4F6] pt-3 text-xs font-semibold text-[#4E5968]">
              {pattern.oneLiner}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
