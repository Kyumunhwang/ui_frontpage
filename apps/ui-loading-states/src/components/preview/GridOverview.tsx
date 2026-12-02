import type { LoadingPattern, LoadingPatternId } from '../../data/loadingStates12Patterns';

interface GridOverviewProps {
  patterns: LoadingPattern[];
  onSelectPattern: (id: LoadingPatternId) => void;
}

function MiniPhoneWireframe({ id }: { id: LoadingPatternId }) {
  switch (id) {
    case 'spinner':
      return (
        <div className="flex h-full items-center justify-center">
          <div className="h-9 w-9 animate-spin rounded-full border-[3.5px] border-[#E5E8EB] border-t-[#3182F6]" />
        </div>
      );
    case 'skeleton':
      return (
        <div className="space-y-2 p-2.5">
          <div className="h-10 w-full rounded-lg bg-[#E5E8EB]" />
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="h-4 w-4 shrink-0 rounded-full bg-[#E5E8EB]" />
              <div className="flex-1 space-y-1">
                <div className="h-2 w-4/5 rounded bg-[#E5E8EB]" />
                <div className="h-1.5 w-3/5 rounded bg-[#F2F4F6]" />
              </div>
            </div>
          ))}
        </div>
      );
    case 'progress-bar':
      return (
        <div className="flex h-full flex-col items-center justify-center px-3">
          <span className="text-xs font-extrabold text-[#191F28]">70%</span>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#E5E8EB]">
            <div className="h-full w-[70%] rounded-full bg-[#3182F6]" />
          </div>
        </div>
      );
    case 'indeterminate-bar':
      return (
        <div className="relative flex h-full flex-col justify-center gap-2 p-3">
          <div className="absolute inset-x-0 top-1 h-1 overflow-hidden bg-[#E8F3FF]">
            <div className="animate-indeterminate h-full w-1/2 rounded-full bg-[#3182F6]" />
          </div>
          <div className="h-2 w-3/4 rounded bg-[#F2F4F6]" />
          <div className="h-2 w-full rounded bg-[#F2F4F6]" />
          <div className="h-2 w-2/3 rounded bg-[#F2F4F6]" />
        </div>
      );
    case 'pull-to-refresh':
      return (
        <div className="relative flex h-full flex-col items-center justify-start gap-1.5 p-2.5">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-[#E5E8EB] border-t-[#3182F6]" />
          <div className="h-5 w-full rounded-md border border-[#D1D6DB] bg-white" />
          <div className="h-5 w-full rounded-md border border-[#D1D6DB] bg-white" />
          <div className="h-5 w-full rounded-md border border-[#D1D6DB] bg-white" />
        </div>
      );
    case 'infinite-scroll':
      return (
        <div className="flex h-full flex-col justify-between p-2.5">
          <div className="space-y-1.5">
            <div className="h-5 w-full rounded-md border border-[#D1D6DB] bg-white" />
            <div className="h-5 w-full rounded-md border border-[#D1D6DB] bg-white" />
            <div className="h-5 w-full rounded-md border border-[#D1D6DB] bg-white" />
          </div>
          <div className="mx-auto h-4 w-4 animate-spin rounded-full border-2 border-[#E5E8EB] border-t-[#3182F6]" />
        </div>
      );
    case 'button-loading':
      return (
        <div className="flex h-full flex-col justify-between p-2.5">
          <div className="space-y-1.5">
            <div className="h-6 w-full rounded-md bg-[#F2F4F6]" />
            <div className="h-6 w-full rounded-md bg-[#F2F4F6]" />
          </div>
          <div className="flex h-7 w-full items-center justify-center gap-1.5 rounded-full bg-[#3182F6] text-[10px] font-bold text-white">
            <span className="h-2.5 w-2.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            결제 중
          </div>
        </div>
      );
    case 'splash-screen':
      return (
        <div className="flex h-full flex-col items-center justify-center bg-[#3182F6] text-white">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[10px] font-black text-[#3182F6]">
            QA
          </div>
          <span className="mt-1.5 text-[10px] font-bold">QA마켓</span>
        </div>
      );
    case 'upload-progress':
      return (
        <div className="flex h-full flex-col justify-center gap-3 p-2.5">
          {[75, 45, 95].map((pct, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="h-4 w-4 shrink-0 rounded bg-[#E5E8EB]" />
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#F2F4F6]">
                <div className="h-full rounded-full bg-[#3182F6]" style={{ width: `${pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      );
    case 'typing-indicator':
      return (
        <div className="flex h-full flex-col justify-center gap-2 p-2.5">
          <div className="ml-auto h-4 w-12 rounded-full bg-[#3182F6]" />
          <div className="h-4 w-14 rounded-full bg-[#E5E8EB]" />
          <div className="inline-flex w-11 items-center justify-center gap-1 rounded-full bg-[#E5E8EB] py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#6B7684]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#6B7684]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#6B7684]" />
          </div>
        </div>
      );
    case 'progressive-image':
      return (
        <div className="flex h-full flex-col justify-between p-2">
          <div className="grid h-10 grid-cols-5 grid-rows-2 overflow-hidden rounded">
            {Array.from({ length: 10 }).map((_, idx) => (
              <div key={idx} className={idx % 2 === 0 ? 'bg-[#90C2FF]' : 'bg-[#DBEAFE]'} />
            ))}
          </div>
          <div className="flex h-12 items-end justify-center overflow-hidden rounded bg-[#E8F3FF]">
            <svg viewBox="0 0 80 40" className="h-full w-full">
              <path d="M0 40 L26 12 L46 30 L62 18 L80 40 Z" fill="#3182F6" />
            </svg>
          </div>
        </div>
      );
    case 'optimistic-ui':
      return (
        <div className="flex h-full flex-col items-center justify-center p-2 text-center">
          <svg viewBox="0 0 24 24" className="h-9 w-9 fill-[#3182F6]">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <span className="mt-1.5 text-[11px] font-extrabold text-[#191F28]">좋아요 13</span>
          <span className="text-[9px] text-[#8B95A1]">저장 중...</span>
        </div>
      );
  }
}

export function GridOverview({ patterns, onSelectPattern }: GridOverviewProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="inline-block rounded-full bg-[#E8F3FF] px-3 py-1 text-xs font-bold text-[#3182F6]">
            QA CHECKLIST GALLERY
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#191F28]">
            로딩 표시 12가지, QA는 이걸 봐요
          </h2>
          <p className="mt-1 text-sm text-[#4E5968]">
            카드를 클릭하면 느린 네트워크(Slow 3G)와 실패 주입을 테스트할 수 있는 라이브 시뮬레이터로 이동합니다.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {patterns.map((pattern) => (
          <button
            key={pattern.id}
            type="button"
            onClick={() => onSelectPattern(pattern.id)}
            className="group flex flex-col items-center rounded-2xl border border-[#E5E8EB] bg-white p-5 text-center shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-[#3182F6] hover:shadow-md"
          >
            <div className="flex w-full items-center justify-between text-[11px] font-bold text-[#8B95A1]">
              <span>{pattern.number}</span>
              <span className="rounded-md bg-[#F2F4F6] px-2 py-0.5 text-[10px] text-[#4E5968] group-hover:bg-[#E8F3FF] group-hover:text-[#3182F6]">
                {pattern.category}
              </span>
            </div>

            <h3 className="mt-1 text-lg font-extrabold text-[#191F28]">{pattern.title}</h3>
            <p className="text-xs font-semibold text-[#3182F6]">{pattern.subtitle}</p>

            {/* Phone Wireframe */}
            <div className="my-4 h-[148px] w-[96px] overflow-hidden rounded-[18px] border-[2.5px] border-[#191F28] bg-white shadow-xs">
              <div className="flex justify-center pt-1.5">
                <div className="h-1 w-6 rounded-full bg-[#191F28]/30" />
              </div>
              <div className="h-[132px]">
                <MiniPhoneWireframe id={pattern.id} />
              </div>
            </div>

            <p className="mt-auto rounded-lg bg-[#F2F4F6] px-3 py-1.5 text-xs font-bold text-[#333D4B] group-hover:bg-[#E8F3FF] group-hover:text-[#3182F6]">
              {pattern.qaQuestion}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
