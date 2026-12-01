import { useEffect, useState } from 'react';
import { RotateCcw, Sparkles, Check, Bell } from 'lucide-react';

interface SkeletonDemoProps {
  onNextPattern?: () => void;
}

const FEED_DATA = [
  {
    id: 1,
    badge: '추천',
    title: '맞춤 대시보드 구성 완료',
    subtitle: '자주 쓰는 항목 3개를 상단에 고정했어요',
    icon: Sparkles,
  },
  {
    id: 2,
    badge: '체크',
    title: '초기 보안 점검 통과',
    subtitle: '안전한 기기 등록 상태가 확인되었습니다',
    icon: Check,
  },
  {
    id: 3,
    badge: '알림',
    title: '첫 주간 리포트 예약됨',
    subtitle: '매주 월요일 오전 9시에 요약해 드려요',
    icon: Bell,
  },
];

export function SkeletonDemo({ onNextPattern }: SkeletonDemoProps) {
  const [loading, setLoading] = useState(true);
  const [autoMode, setAutoMode] = useState(true);

  useEffect(() => {
    if (!loading || !autoMode) return;
    const timer = window.setTimeout(() => setLoading(false), 1600);
    return () => window.clearTimeout(timer);
  }, [loading, autoMode]);

  return (
    <div className="flex h-full flex-col justify-between bg-white p-5">
      <div>
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-[#8B95A1]">
            {loading ? '불러오는 중' : '불러오기 완료'}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setAutoMode(false);
                setLoading((v) => !v);
              }}
              className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-semibold text-[#4E5968] hover:bg-[#E5E8EB]"
            >
              {loading ? '완료 화면 보기' : '스켈레톤 고정'}
            </button>
            <button
              type="button"
              onClick={() => {
                setAutoMode(true);
                setLoading(true);
              }}
              className="inline-flex items-center gap-1 rounded-lg bg-[#E8F3FF] px-2.5 py-1 text-[11px] font-bold text-[#3182F6]"
            >
              <RotateCcw className="h-3 w-3" />
              재현
            </button>
          </div>
        </div>

        <div className="mt-5 space-y-3">
          {loading
            ? [0, 1, 2].map((idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 rounded-2xl border border-[#F2F4F6] bg-[#F9FAFB] p-3.5"
                >
                  <div className="skeleton-shimmer h-11 w-11 shrink-0 rounded-xl" />
                  <div className="flex-1 space-y-2">
                    <div className="skeleton-shimmer h-3.5 w-3/4 rounded-full" />
                    <div className="skeleton-shimmer h-3 w-1/2 rounded-full" />
                  </div>
                </div>
              ))
            : FEED_DATA.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 rounded-2xl border border-[#E5E8EB]/70 bg-white p-3.5 shadow-sm animate-popIn"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F3FF] text-[#3182F6]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="rounded bg-[#E8F3FF] px-1.5 py-0.5 text-[10px] font-bold text-[#3182F6]">
                          {item.badge}
                        </span>
                        <p className="truncate text-xs font-bold text-[#191F28]">{item.title}</p>
                      </div>
                      <p className="mt-1 truncate text-[11px] text-[#4E5968]">{item.subtitle}</p>
                    </div>
                  </div>
                );
              })}
        </div>
      </div>

      {onNextPattern && (
        <button
          type="button"
          onClick={onNextPattern}
          className="w-full rounded-2xl bg-[#3182F6] py-3 text-sm font-bold text-white transition hover:bg-[#1B64DA]"
        >
          마지막 단계(09 웰컴 화면) 보기
        </button>
      )}
    </div>
  );
}
