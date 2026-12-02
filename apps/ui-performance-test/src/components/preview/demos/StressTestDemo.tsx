import { useState } from 'react';
import { AlertTriangle, ArrowDown, CheckCircle2, RotateCcw } from 'lucide-react';

type StressLevel = 1 | 2 | 3 | 5;

const STRESS_STATE: Record<
  StressLevel,
  {
    statusText: string;
    detailText: string;
    broken: boolean;
    errorPct: string;
    threadsUsed: string;
  }
> = {
  1: {
    statusText: '정상 부하 범위 유지',
    detailText: '1배 예상 부하에서는 모든 요청이 0.6초 이내로 처리됩니다.',
    broken: false,
    errorPct: '0.0%',
    threadsUsed: '42 / 200',
  },
  2: {
    statusText: '응답 지연 · 대기열 누적 시작',
    detailText: '2배 과부하 진입: 스레드 풀 사용량이 80%를 넘어 대기열이 생깁니다.',
    broken: false,
    errorPct: '0.4%',
    threadsUsed: '168 / 200',
  },
  3: {
    statusText: '무너지는 지점 확인',
    detailText: '예상의 3배 유입 시 DB 커넥션 풀 고갈 및 503 에러가 발생합니다.',
    broken: true,
    errorPct: '8.7%',
    threadsUsed: '200 / 200 (포화)',
  },
  5: {
    statusText: '서킷 브레이커 차단 · 429 방어',
    detailText: '5배 극한 부하: Rate Limiter가 초과 요청을 차단해 코어 장애를 막습니다.',
    broken: true,
    errorPct: '34.0%',
    threadsUsed: '200 / 200 (방어 중)',
  },
};

export function StressTestDemo() {
  const [level, setLevel] = useState<StressLevel>(3);
  const [recovered, setRecovered] = useState(false);

  const info = STRESS_STATE[level];

  return (
    <div className="space-y-5">
      <div className="mx-auto max-w-sm rounded-3xl border border-[#E5E8EB] bg-white p-6 text-center shadow-sm">
        <div className="my-2 flex flex-col items-center gap-2.5">
          <div className="w-full rounded-xl border-[1.5px] border-[#191F28] bg-white px-4 py-3 text-sm font-extrabold text-[#191F28]">
            예상의 {level}배 사용자
          </div>

          <ArrowDown className="h-5 w-5 text-[#8B95A1]" />

          <div
            className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-bold transition-colors ${
              info.broken
                ? 'bg-[#E8F3FF] text-[#1B64DA]'
                : 'bg-[#F2F4F6] text-[#4E5968]'
            }`}
          >
            <span>{info.statusText}</span>
            {info.broken ? (
              <CheckCircle2 className="h-5 w-5 shrink-0 text-[#3182F6]" />
            ) : (
              <AlertTriangle className="h-4 w-4 shrink-0 text-[#8B95A1]" />
            )}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2 text-left">
          <div className="rounded-xl bg-[#F7F8FA] p-2.5">
            <div className="text-[10px] font-semibold text-[#8B95A1]">워커 스레드</div>
            <div className="mt-0.5 font-mono text-xs font-bold text-[#191F28]">
              {info.threadsUsed}
            </div>
          </div>
          <div className="rounded-xl bg-[#F7F8FA] p-2.5">
            <div className="text-[10px] font-semibold text-[#8B95A1]">에러율</div>
            <div
              className={`mt-0.5 font-mono text-xs font-bold ${
                info.broken ? 'text-[#F04452]' : 'text-[#3182F6]'
              }`}
            >
              {info.errorPct}
            </div>
          </div>
        </div>

        <p className="mt-4 text-xs font-semibold text-[#4E5968]">한계를 넘겨서</p>
      </div>

      <div className="rounded-2xl border border-[#E5E8EB] bg-[#F9FAFB] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-[#191F28]">부하 배율 단계 선택</span>
          <div className="flex gap-1.5">
            {([1, 2, 3, 5] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setLevel(m);
                  setRecovered(false);
                }}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  level === m
                    ? 'bg-[#3182F6] text-white'
                    : 'border border-[#E5E8EB] bg-white text-[#4E5968] hover:bg-[#F2F4F6]'
                }`}
              >
                {m}배
              </button>
            ))}
          </div>
        </div>

        <p className="text-xs leading-relaxed text-[#4E5968]">{info.detailText}</p>

        {info.broken && (
          <div className="flex items-center justify-between rounded-xl border border-[#D5E8FF] bg-[#F5F9FF] px-3 py-2 text-xs">
            <span className="font-medium text-[#1B64DA]">
              {recovered
                ? '1배수 복귀 후 12초 내 정상 응답 회복(Self-healing) 확인됨'
                : '장애 이후 부하 제거 시 자동 복구 여부를 검증하세요.'}
            </span>
            <button
              type="button"
              onClick={() => {
                setLevel(1);
                setRecovered(true);
              }}
              className="ml-2 inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#3182F6] px-2.5 py-1 text-[11px] font-bold text-white"
            >
              <RotateCcw className="h-3 w-3" />
              복구 테스트
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
