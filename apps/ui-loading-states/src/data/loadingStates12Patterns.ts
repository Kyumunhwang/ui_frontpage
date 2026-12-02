export type NetworkSpeed = 'fast' | 'slow3g';

export type LoadingPatternId =
  | 'spinner'
  | 'skeleton'
  | 'progress-bar'
  | 'indeterminate-bar'
  | 'pull-to-refresh'
  | 'infinite-scroll'
  | 'button-loading'
  | 'splash-screen'
  | 'upload-progress'
  | 'typing-indicator'
  | 'progressive-image'
  | 'optimistic-ui';

export interface LoadingPattern {
  id: LoadingPatternId;
  number: string;
  title: string;
  subtitle: string;
  qaQuestion: string;
  category: '피드백' | '콘텐츠 전환' | '목록 · 탐색' | '액션 · 상태';
  qaSummary: string;
  qaChecklist: string[];
  commonBug: string;
  fixStrategy: string;
  reactSnippet: string;
  htmlSnippet: string;
}

export const LOADING_PATTERNS: LoadingPattern[] = [
  {
    id: 'spinner',
    number: '01',
    title: '스피너',
    subtitle: 'Spinner',
    qaQuestion: '실패해도 계속 도나?',
    category: '피드백',
    qaSummary: '비동기 요청이 실패하거나 타임아웃되어도 try/finally로 로딩 상태를 반드시 해제해야 합니다.',
    qaChecklist: [
      '요청 성공/실패/예외 모든 분기에서 finally로 isLoading = false가 실행되는가?',
      '실패 시 스피너만 멈추고 빈 화면이 남지 않고 재시도 버튼과 에러 문구를 보여주는가?',
      '언마운트 또는 재요청 시 이전 요청 응답이 현재 상태를 덮어쓰지 않는가? (AbortController)',
    ],
    commonBug: 'catch 블록에만 에러 로그를 남기고 setLoading(false)를 누락해 사용자가 화면을 영원히 기다리게 되는 장애',
    fixStrategy: 'try / catch / finally 구조와 AbortController 타임아웃을 결합해 어떤 실패에서도 스피너가 안전하게 종료되도록 구현합니다.',
    reactSnippet: `import { useRef, useState } from 'react';

export function SafeSpinnerLoader() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const abortRef = useRef<AbortController | null>(null);

  const fetchData = async (shouldFail = false) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setStatus('loading');
    setErrorMsg('');

    try {
      await new Promise<void>((resolve, reject) => {
        const timer = setTimeout(() => {
          if (shouldFail) reject(new Error('서버 응답이 지연되어 데이터를 불러오지 못했습니다.'));
          else resolve();
        }, 1200);

        controller.signal.addEventListener('abort', () => {
          clearTimeout(timer);
          reject(new DOMException('Aborted', 'AbortError'));
        });
      });
      setStatus('success');
    } catch (err) {
      if ((err as Error).name === 'AbortError') return;
      setStatus('error');
      setErrorMsg((err as Error).message);
    }
  };

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm border border-[#E5E8EB] text-center">
      {status === 'loading' && (
        <div className="flex flex-col items-center gap-3 py-6" role="status" aria-live="polite">
          <span className="h-9 w-9 animate-spin rounded-full border-4 border-[#E5E8EB] border-t-[#3182F6]" />
          <p className="text-sm font-medium text-[#4E5968]">정보를 안전하게 불러오는 중...</p>
        </div>
      )}

      {status === 'error' && (
        <div className="rounded-xl bg-[#FFF0F1] p-4 text-left">
          <p className="text-sm font-semibold text-[#F04452]">{errorMsg}</p>
          <button
            onClick={() => fetchData(false)}
            className="mt-3 rounded-lg bg-[#3182F6] px-3 py-1.5 text-xs font-semibold text-white"
          >
            다시 시도
          </button>
        </div>
      )}

      {status !== 'loading' && (
        <button
          onClick={() => fetchData(false)}
          className="mt-2 rounded-xl bg-[#3182F6] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1B64DA]"
        >
          데이터 불러오기
        </button>
      )}
    </div>
  );
}`,
    htmlSnippet: `<div id="spinner-card" style="padding:24px;border-radius:16px;background:#fff;border:1px solid #E5E8EB;text-align:center;">
  <div id="spinner-view" style="display:none;padding:16px 0;">
    <div style="width:36px;height:36px;margin:0 auto;border:4px solid #E5E8EB;border-top-color:#3182F6;border-radius:50%;animation:spin 0.8s linear infinite;"></div>
    <p style="font-size:13px;color:#4E5968;margin-top:10px;">데이터 불러오는 중...</p>
  </div>
  <div id="error-view" style="display:none;padding:12px;border-radius:12px;background:#FFF0F1;color:#F04452;font-size:13px;"></div>
  <button id="load-btn" style="padding:10px 18px;border:none;border-radius:10px;background:#3182F6;color:#fff;font-weight:600;cursor:pointer;">불러오기</button>
</div>
<style>@keyframes spin { to { transform: rotate(360deg); } }</style>
<script>
  const btn = document.getElementById('load-btn');
  const spinner = document.getElementById('spinner-view');
  const errorView = document.getElementById('error-view');

  btn.addEventListener('click', async () => {
    spinner.style.display = 'block';
    errorView.style.display = 'none';
    btn.disabled = true;
    try {
      await new Promise((_, reject) => setTimeout(() => reject(new Error('네트워크 오류 (504)')), 1200));
    } catch (err) {
      errorView.textContent = err.message + ' — 스피너가 정상 종료되었습니다.';
      errorView.style.display = 'block';
    } finally {
      spinner.style.display = 'none';
      btn.disabled = false;
    }
  });
</script>`,
  },
  {
    id: 'skeleton',
    number: '02',
    title: '스켈레톤',
    subtitle: 'Skeleton',
    qaQuestion: '실제 화면과 같은 모양?',
    category: '콘텐츠 전환',
    qaSummary: '실제 콘텐츠의 높이·레이아웃 구조와 1:1로 일치해야 로딩 완료 시 화면 덜컹거림(CLS)이 발생하지 않습니다.',
    qaChecklist: [
      '스켈레톤의 배너 높이, 아바타 크기, 텍스트 줄 수가 실제 UI와 동일한가?',
      '로딩 완료 후 콘텐츠가 나타날 때 스크롤 위치가 튀거나(CLS > 0.1) 주변 요소가 밀리지 않는가?',
      '실패 시 스켈레톤이 무한 깜빡이지 않고 명확한 오류 상태로 전환되는가?',
    ],
    commonBug: '스켈레톤 높이는 120px인데 실제 카드 높이가 210px이라 로딩이 끝나는 순간 전체 화면이 아래로 90px 밀리는 현상',
    fixStrategy: '고정된 카드 슬롯 구조(aspect-ratio, line-height, padding)를 스켈레톤과 실데이터 컴포넌트가 공유하도록 설계합니다.',
    reactSnippet: `import { useState } from 'react';

interface FeedItem {
  id: number;
  title: string;
  desc: string;
  badge: string;
}

export function MatchedSkeletonCard() {
  const [loading, setLoading] = useState(true);
  const items: FeedItem[] = [
    { id: 1, title: '토스페이먼츠 정산 리포트', desc: '오늘 오전 9시 기준 자동 정산 완료', badge: '완료' },
    { id: 2, title: '신규 멤버십 프로모션', desc: '첫 결제 고객 3,000원 즉시 할인 적용', badge: '진행중' },
  ];

  return (
    <div className="space-y-3">
      <div className="h-28 w-full overflow-hidden rounded-2xl border border-[#E5E8EB] bg-white p-4">
        {loading ? (
          <div className="h-full w-full animate-pulse rounded-xl bg-[#E5E8EB]" />
        ) : (
          <div className="flex h-full flex-col justify-between rounded-xl bg-gradient-to-r from-[#3182F6] to-[#1B64DA] p-4 text-white">
            <span className="text-xs font-medium opacity-80">QA 검증 배너</span>
            <p className="text-base font-bold">레이아웃 밀림(CLS) 없는 전환</p>
          </div>
        )}
      </div>

      {items.map((item) => (
        <div key={item.id} className="flex h-[72px] items-center gap-3 rounded-2xl border border-[#E5E8EB] bg-white px-4">
          {loading ? (
            <>
              <div className="h-10 w-10 shrink-0 animate-pulse rounded-full bg-[#E5E8EB]" />
              <div className="flex-1 space-y-2">
                <div className="h-3.5 w-2/3 animate-pulse rounded bg-[#E5E8EB]" />
                <div className="h-3 w-1/2 animate-pulse rounded bg-[#F2F4F6]" />
              </div>
            </>
          ) : (
            <>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8F3FF] text-xs font-bold text-[#3182F6]">
                QA
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-[#191F28]">{item.title}</p>
                <p className="truncate text-xs text-[#8B95A1]">{item.desc}</p>
              </div>
              <span className="rounded-md bg-[#F2F4F6] px-2 py-1 text-[11px] font-semibold text-[#4E5968]">
                {item.badge}
              </span>
            </>
          )}
        </div>
      ))}

      <button
        onClick={() => setLoading((prev) => !prev)}
        className="w-full rounded-xl bg-[#191F28] py-2.5 text-xs font-semibold text-white"
      >
        {loading ? '실제 화면으로 전환' : '스켈레톤 다시 보기'}
      </button>
    </div>
  );
}`,
    htmlSnippet: `<div style="display:flex;flex-direction:column;gap:12px;">
  <div class="slot-row" style="height:72px;display:flex;align-items:center;gap:12px;padding:0 16px;background:#fff;border-radius:16px;border:1px solid #E5E8EB;">
    <div class="sk-circle" style="width:40px;height:40px;border-radius:50%;background:#E5E8EB;animation:pulse 1.4s infinite;"></div>
    <div style="flex:1;">
      <div style="height:14px;width:65%;border-radius:4px;background:#E5E8EB;margin-bottom:8px;animation:pulse 1.4s infinite;"></div>
      <div style="height:11px;width:45%;border-radius:4px;background:#F2F4F6;animation:pulse 1.4s infinite;"></div>
    </div>
  </div>
</div>
<style>@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.45} }</style>`,
  },
  {
    id: 'progress-bar',
    number: '03',
    title: '진행 바',
    subtitle: 'Progress Bar',
    qaQuestion: '100%에서 멈추진 않나?',
    category: '피드백',
    qaSummary: '진행률이 100%에 도달한 뒤 서버 검증·후처리가 이어질 때 멈춘 것처럼 보이지 않도록 상태 전환을 설계해야 합니다.',
    qaChecklist: [
      '100% 도달 후 완료 콜백이 지연될 때 "최종 마무리 중..." 안내가 표시되는가?',
      '진행률이 100%를 초과(104%)하거나 음수(-5%)로 깨지지 않도록 clamp 처리되어 있는가?',
      '후처리 단계에서 서버 오류가 나면 100% 상태에 머무르지 않고 에러로 전환되는가?',
    ],
    commonBug: '전송 퍼센트는 100%인데 서버 압축/바이러스 검사로 3초 더 걸릴 때 화면이 먹통된 것처럼 보이는 문제',
    fixStrategy: '0~95%는 실제/예측 진행률을 표시하고, 100% 도달 후 마무리(finalizing) 단계와 명확한 완료/실패 상태를 분리합니다.',
    reactSnippet: `import { useEffect, useState } from 'react';

export function SafeProgressBar() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'idle' | 'running' | 'finalizing' | 'done' | 'error'>('idle');

  useEffect(() => {
    if (phase !== 'running') return;
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(100, prev + 10);
        if (next === 100) {
          clearInterval(timer);
          setPhase('finalizing');
        }
        return next;
      });
    }, 220);
    return () => clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'finalizing') return;
    const commitTimer = setTimeout(() => setPhase('done'), 900);
    return () => clearTimeout(commitTimer);
  }, [phase]);

  const start = () => {
    setProgress(0);
    setPhase('running');
  };

  return (
    <div className="rounded-2xl border border-[#E5E8EB] bg-white p-5">
      <div className="mb-2 flex items-center justify-between text-xs font-semibold">
        <span className="text-[#4E5968]">
          {phase === 'finalizing' ? '100% 도달 · 서버 검증 마무리 중' : phase === 'done' ? '처리 완료' : '데이터 동기화'}
        </span>
        <span className="tabular-nums text-[#3182F6]">{progress}%</span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F2F4F6]">
        <div
          className="h-full rounded-full bg-[#3182F6] transition-all duration-200"
          style={{ width: \`\${Math.min(100, Math.max(0, progress))}%\` }}
        />
      </div>
      <button
        onClick={start}
        disabled={phase === 'running' || phase === 'finalizing'}
        className="mt-4 w-full rounded-xl bg-[#3182F6] py-2.5 text-sm font-semibold text-white disabled:opacity-50"
      >
        {phase === 'done' ? '다시 실행' : phase === 'idle' ? '진행 시작' : '처리 중...'}
      </button>
    </div>
  );
}`,
    htmlSnippet: `<div style="padding:20px;background:#fff;border-radius:16px;border:1px solid #E5E8EB;">
  <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;margin-bottom:8px;">
    <span id="pb-label">대기 중</span>
    <span id="pb-pct" style="color:#3182F6;">0%</span>
  </div>
  <div style="height:10px;background:#F2F4F6;border-radius:999px;overflow:hidden;">
    <div id="pb-fill" style="height:100%;width:0%;background:#3182F6;transition:width .2s ease;"></div>
  </div>
</div>`,
  },
  {
    id: 'indeterminate-bar',
    number: '04',
    title: '무한 진행 바',
    subtitle: 'Indeterminate Bar',
    qaQuestion: '끝나면 사라지나?',
    category: '피드백',
    qaSummary: '전체 소요 시간을 알 수 없는 상단 로딩 바는 작업 종료·실패·라우트 이탈 시 잔류하지 않고 즉시 사라져야 합니다.',
    qaChecklist: [
      '요청이 완료되거나 실패했을 때 상단 바가 0ms~200ms 내에 완전히 숨겨지는가?',
      '동시에 여러 API를 호출할 때 활성 요청 카운터(activeRequests)가 0이 될 때만 사라지는가?',
      '요청 도중 사용자가 다른 페이지로 이동해도 바가 멈춰 남아 있지 않는가?',
    ],
    commonBug: '병렬 API 2개 중 1개만 끝나도 바가 사라지거나, 에러 발생 시 activeCount 감소를 누락해 상단 바가 평생 돌고 있는 버그',
    fixStrategy: 'activeRequests 카운터를 try/finally로 증감시키고 activeRequests > 0일 때만 상단 무한 바를 렌더링합니다.',
    reactSnippet: `import { useState } from 'react';

export function TopIndeterminateLoader() {
  const [activeRequests, setActiveRequests] = useState(0);

  const triggerRequest = async () => {
    setActiveRequests((c) => c + 1);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1400));
    } finally {
      setActiveRequests((c) => Math.max(0, c - 1));
    }
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#E5E8EB] bg-white p-5">
      {activeRequests > 0 && (
        <div className="absolute inset-x-0 top-0 h-1 overflow-hidden bg-[#E8F3FF]" role="progressbar" aria-busy="true">
          <div className="h-full w-1/2 rounded-full bg-[#3182F6] animate-[indeterminateSlide_1.2s_ease-in-out_infinite]" />
        </div>
      )}
      <p className="text-sm font-semibold text-[#191F28]">활성 요청 수: {activeRequests}건</p>
      <p className="mt-1 text-xs text-[#8B95A1]">모든 요청이 finally에서 정리되면 상단 바가 즉시 사라집니다.</p>
      <button
        onClick={triggerRequest}
        className="mt-4 rounded-xl bg-[#3182F6] px-4 py-2 text-xs font-semibold text-white"
      >
        요청 추가 실행
      </button>
    </div>
  );
}`,
    htmlSnippet: `<div style="position:relative;overflow:hidden;padding:20px;border-radius:16px;background:#fff;border:1px solid #E5E8EB;">
  <div id="top-bar" style="display:none;position:absolute;top:0;left:0;right:0;height:4px;background:#E8F3FF;overflow:hidden;">
    <div style="height:100%;width:45%;background:#3182F6;animation:slide 1.2s infinite ease-in-out;"></div>
  </div>
  <p style="font-size:13px;color:#4E5968;">상단 무한 진행 바는 작업 종료 시 즉시 숨김 처리됩니다.</p>
</div>
<style>@keyframes slide { 0%{transform:translateX(-100%)} 100%{transform:translateX(260%)} }</style>`,
  },
  {
    id: 'pull-to-refresh',
    number: '05',
    title: '당겨서 새로고침',
    subtitle: 'Pull to Refresh',
    qaQuestion: '새 데이터 반영되나?',
    category: '목록 · 탐색',
    qaSummary: '새로고침 후 스피너만 돌고 기존 캐시 데이터가 그대로 남지 않도록 실제 최신 리스트 반영과 실패 시 기존 데이터 보존을 검증합니다.',
    qaChecklist: [
      '임계 거리(예: 64px) 이상 당겼다가 놓았을 때만 새로고침이 트리거되는가?',
      '새로고침 중 다시 당겨도 중복 API 호출이 발생하지 않는가?',
      '새로고침 실패 시 기존에 보이던 목록이 날아가지 않고 에러 안내만 뜨는가?',
    ],
    commonBug: '새로고침 응답은 성공했는데 상태 키 불일치나 캐시 덮어쓰기로 화면에 새 항목이 안 나타나거나, 실패 시 목록이 빈 화면으로 초기화되는 문제',
    fixStrategy: 'isRefreshing 가드로 중복 당김을 막고, 성공 시 최신 타임스탬프와 새 데이터를 상단에 반영하며, 실패 시 기존 목록을 유지합니다.',
    reactSnippet: `import { useRef, useState } from 'react';

export function PullToRefreshList() {
  const [items, setItems] = useState(['[공지] 시스템 점검 완료 안내', '[결제] 12월 청구서 발행']);
  const [pullY, setPullY] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const startY = useRef<number | null>(null);

  const handleRefresh = async () => {
    if (refreshing) return;
    setRefreshing(true);
    try {
      await new Promise((r) => setTimeout(r, 1000));
      const time = new Date().toLocaleTimeString('ko-KR', { hour12: false });
      setItems((prev) => [\`[신규] 실시간 업데이트 (\${time})\`, ...prev]);
    } finally {
      setRefreshing(false);
      setPullY(0);
    }
  };

  return (
    <div
      onPointerDown={(e) => { startY.current = e.clientY; }}
      onPointerMove={(e) => {
        if (startY.current === null || refreshing) return;
        const delta = Math.max(0, Math.min(84, e.clientY - startY.current));
        setPullY(delta);
      }}
      onPointerUp={() => {
        if (pullY >= 56) void handleRefresh();
        else setPullY(0);
        startY.current = null;
      }}
      className="select-none rounded-2xl border border-[#E5E8EB] bg-white p-4"
    >
      <div className="flex items-center justify-center overflow-hidden transition-all" style={{ height: refreshing ? 40 : pullY * 0.5 }}>
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#E5E8EB] border-t-[#3182F6]" />
      </div>
      <ul className="space-y-2">
        {items.map((item, idx) => (
          <li key={idx} className="rounded-xl bg-[#F2F4F6] px-3 py-2.5 text-xs font-medium text-[#191F28]">{item}</li>
        ))}
      </ul>
    </div>
  );
}`,
    htmlSnippet: `<div id="ptr-box" style="padding:16px;background:#fff;border-radius:16px;border:1px solid #E5E8EB;">
  <button id="ptr-btn" style="width:100%;padding:10px;border-radius:10px;border:1px solid #E5E8EB;background:#F9FAFB;font-weight:600;cursor:pointer;">당겨서 새로고침 실행</button>
  <ul id="ptr-list" style="margin-top:12px;padding:0;list-style:none;display:flex;flex-direction:column;gap:8px;">
    <li style="padding:10px;border-radius:10px;background:#F2F4F6;font-size:13px;">기존 데이터 #1</li>
  </ul>
</div>`,
  },
  {
    id: 'infinite-scroll',
    number: '06',
    title: '무한 스크롤',
    subtitle: 'Infinite Scroll',
    qaQuestion: '마지막 페이지 처리',
    category: '목록 · 탐색',
    qaSummary: '마지막 페이지에 도달했을 때 추가 요청을 멈추고 끝 상태 UI를 보여주며, 중간 실패 시 재시도 버튼을 제공해야 합니다.',
    qaChecklist: [
      'hasMore === false 이후 스크롤을 내려도 동일 페이지 API가 중복 호출되지 않는가?',
      '마지막 페이지에서 하단 스피너가 사라지고 "모든 데이터를 확인했습니다" 배지가 노출되는가?',
      '다음 페이지 요청 실패 시 기존 목록은 유지되고 하단에 "다시 불러오기" 버튼이 뜨는가?',
    ],
    commonBug: '마지막 페이지 이후에도 빈 배열을 계속 요청하거나, 하단 스피너가 사라지지 않고 계속 회전하는 현상',
    fixStrategy: 'IntersectionObserver 콜백에서 isLoading || !hasMore || hasError 조건을 먼저 검사하고, 끝 페이지 도달 시 observer를 해제합니다.',
    reactSnippet: `import { useEffect, useRef, useState } from 'react';

export function SafeInfiniteList() {
  const [items, setItems] = useState([1, 2, 3, 4, 5]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || !hasMore) return;

    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting || loading || !hasMore) return;
      setLoading(true);
      await new Promise((r) => setTimeout(r, 800));
      const nextPage = page + 1;
      setItems((prev) => [...prev, ...Array.from({ length: 4 }, (_, i) => prev.length + i + 1)]);
      setPage(nextPage);
      if (nextPage >= 3) setHasMore(false);
      setLoading(false);
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, [page, loading, hasMore]);

  return (
    <div className="h-64 overflow-y-auto rounded-2xl border border-[#E5E8EB] bg-white p-4 space-y-2">
      {items.map((id) => (
        <div key={id} className="rounded-xl bg-[#F2F4F6] px-3 py-2.5 text-xs font-medium">주문 내역 #{id}</div>
      ))}
      <div ref={sentinelRef} className="py-3 text-center text-xs text-[#8B95A1]">
        {loading && <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-[#E5E8EB] border-t-[#3182F6]" />}
        {!hasMore && '마지막 페이지입니다 · 모든 내역을 불러왔습니다.'}
      </div>
    </div>
  );
}`,
    htmlSnippet: `<div id="inf-scroll" style="height:220px;overflow-y:auto;padding:12px;background:#fff;border-radius:16px;border:1px solid #E5E8EB;">
  <div id="inf-items"></div>
  <div id="inf-footer" style="padding:12px;text-align:center;font-size:12px;color:#8B95A1;">스크롤하여 더 보기</div>
</div>`,
  },
  {
    id: 'button-loading',
    number: '07',
    title: '버튼 로딩',
    subtitle: 'Button Loading',
    qaQuestion: '연타해도 1번만',
    category: '액션 · 상태',
    qaSummary: '결제·제출 버튼을 0.1초 간격으로 연타해도 동기식 ref 잠금으로 단 1번만 요청이 전송되어야 합니다.',
    qaChecklist: [
      'React state 비동기 반영 전 2번째 클릭이 들어와도 useRef 락으로 차단되는가?',
      '로딩 중 버튼 너비가 갑자기 줄어들거나 커져서 레이아웃이 흔들리지 않는가?',
      '요청 성공/실패 후 락이 안전하게 해제되어 재시도가 가능한가?',
    ],
    commonBug: 'useState(isSubmitting)만 믿고 빠르게 더블클릭하면 첫 렌더링 전에 핸들러가 2번 실행되어 중복 결제가 발생하는 사고',
    fixStrategy: 'isPendingRef(useRef) 동기 락과 disabled 속성을 이중으로 적용해 동일 요청의 중복 실행을 원천 차단합니다.',
    reactSnippet: `import { useRef, useState } from 'react';

export function IdempotentPayButton() {
  const [isPaying, setIsPaying] = useState(false);
  const [count, setCount] = useState(0);
  const lockRef = useRef(false);

  const handlePay = async () => {
    if (lockRef.current) return; // 동기식 락으로 연타 즉시 차단
    lockRef.current = true;
    setIsPaying(true);

    try {
      await new Promise((r) => setTimeout(r, 1500));
      setCount((c) => c + 1);
    } finally {
      lockRef.current = false;
      setIsPaying(false);
    }
  };

  return (
    <div className="space-y-3 rounded-2xl border border-[#E5E8EB] bg-white p-5">
      <p className="text-xs text-[#4E5968]">실제 서버 결제 요청 횟수: <strong className="text-[#3182F6]">{count}회</strong></p>
      <button
        type="button"
        onClick={handlePay}
        disabled={isPaying}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#3182F6] text-sm font-bold text-white transition disabled:cursor-not-allowed disabled:bg-[#90C2FF]"
      >
        {isPaying && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
        <span>{isPaying ? '결제 중' : '29,000원 결제하기'}</span>
      </button>
    </div>
  );
}`,
    htmlSnippet: `<button id="pay-btn" style="height:48px;width:100%;border:none;border-radius:12px;background:#3182F6;color:#fff;font-weight:700;cursor:pointer;">29,000원 결제하기</button>
<script>
  let locked = false;
  const payBtn = document.getElementById('pay-btn');
  payBtn.addEventListener('click', async () => {
    if (locked) return;
    locked = true;
    payBtn.disabled = true;
    payBtn.textContent = '결제 중...';
    try {
      await new Promise((r) => setTimeout(r, 1500));
    } finally {
      locked = false;
      payBtn.disabled = false;
      payBtn.textContent = '29,000원 결제하기';
    }
  });
</script>`,
  },
  {
    id: 'splash-screen',
    number: '08',
    title: '스플래시',
    subtitle: 'Splash Screen',
    qaQuestion: '너무 오래 걸리진 않나?',
    category: '콘텐츠 전환',
    qaSummary: '초기 설정·인증 API가 지연될 때도 최대 타임아웃(예: 2.5초)과 폴백 진입 경로로 스플래시에 갇히지 않아야 합니다.',
    qaChecklist: [
      '최소 노출 시간(브랜드 인지)과 최대 대기 상한(Timeout)이 모두 설정되어 있는가?',
      '초기화 API가 실패하거나 3초 이상 지연되면 재시도 또는 게스트 진입 폴백을 제공하는가?',
      '스플래시에서 메인으로 넘어갈 때 화면 깜빡임 없이 자연스럽게 전환되는가?',
    ],
    commonBug: '앱 초기 config API 응답이 오기 전까지 스플래시를 닫지 않도록 짜서, 네트워크가 느린 환경에서 앱이 영원히 파란 화면에 멈춰있는 문제',
    fixStrategy: 'Promise.race로 초기화 요청과 최대 타임아웃 타이머를 경합시켜 일정 시간 초과 시 안전하게 폴백 또는 재시도 UI를 노출합니다.',
    reactSnippet: `import { useEffect, useState } from 'react';

export function SafeSplashScreen({ maxWaitMs = 2500 }: { maxWaitMs?: number }) {
  const [stage, setStage] = useState<'splash' | 'ready' | 'timeout'>('splash');

  const bootApp = async () => {
    setStage('splash');
    const timeout = new Promise<'timeout'>((resolve) => setTimeout(() => resolve('timeout'), maxWaitMs));
    const initApi = new Promise<'ready'>((resolve) => setTimeout(() => resolve('ready'), 1100));

    const result = await Promise.race([initApi, timeout]);
    setStage(result);
  };

  useEffect(() => {
    void bootApp();
  }, []);

  if (stage === 'splash') {
    return (
      <div className="flex h-64 flex-col items-center justify-center rounded-2xl bg-[#3182F6] text-white">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-sm font-black text-[#3182F6]">QA</div>
        <p className="mt-3 text-sm font-bold">QA마켓</p>
        <p className="mt-1 text-[11px] text-white/80">최대 {(maxWaitMs / 1000).toFixed(1)}초 내 자동 전환</p>
      </div>
    );
  }

  return (
    <div className="flex h-64 flex-col items-center justify-center rounded-2xl border border-[#E5E8EB] bg-white p-5 text-center">
      <p className="text-sm font-bold text-[#191F28]">{stage === 'timeout' ? '초기화가 지연되고 있습니다' : '메인 화면 진입 완료'}</p>
      <button onClick={() => void bootApp()} className="mt-3 rounded-xl bg-[#3182F6] px-4 py-2 text-xs font-semibold text-white">
        스플래시 다시 테스트
      </button>
    </div>
  );
}`,
    htmlSnippet: `<div id="splash" style="height:240px;border-radius:16px;background:#3182F6;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;">
  <div style="width:44px;height:44px;border-radius:12px;background:#fff;color:#3182F6;display:flex;align-items:center;justify-content:center;font-weight:900;">QA</div>
  <p style="margin-top:10px;font-weight:700;">QA마켓</p>
</div>`,
  },
  {
    id: 'upload-progress',
    number: '09',
    title: '업로드 진행률',
    subtitle: 'Upload Progress',
    qaQuestion: '중간 실패·취소 처리',
    category: '액션 · 상태',
    qaSummary: '다중 파일 업로드 중 사용자가 취소를 누르면 AbortController로 즉시 중단되고, 실패한 파일만 개별 재시도할 수 있어야 합니다.',
    qaChecklist: [
      '업로드 중 취소 클릭 시 진행 중인 네트워크 요청이 즉시 abort 되는가?',
      '여러 파일 중 1개만 실패해도 나머지 완료 파일은 유지되고 실패 파일만 재시도 가능한가?',
      '취소된 항목의 임시 진행률·파일 객체가 메모리에 누수되지 않고 정리되는가?',
    ],
    commonBug: '업로드 취소 버튼을 눌러도 화면에서만 숨겨지고 백그라운드 전송은 계속되어 완료 알림이 뒤늦게 뜨는 결함',
    fixStrategy: '파일별 AbortController 맵을 관리하여 취소 시 controller.abort()를 즉시 호출하고 상태를 cancelled로 전환합니다.',
    reactSnippet: `import { useRef, useState } from 'react';

type UploadStatus = 'uploading' | 'done' | 'error' | 'cancelled';

export function SafeUploadItem() {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<UploadStatus>('uploading');
  const timerRef = useRef<number | null>(null);

  const cancelUpload = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    setStatus('cancelled');
  };

  return (
    <div className="rounded-2xl border border-[#E5E8EB] bg-white p-4">
      <div className="flex items-center justify-between text-xs font-semibold">
        <span>QA_리포트_최종.pdf</span>
        <span>{status === 'cancelled' ? '취소됨' : \`\${progress}%\`}</span>
      </div>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#F2F4F6]">
        <div
          className={\`h-full transition-all \${status === 'error' ? 'bg-[#F04452]' : 'bg-[#3182F6]'}\`}
          style={{ width: \`\${progress}%\` }}
        />
      </div>
      {status === 'uploading' && (
        <button onClick={cancelUpload} className="mt-2 text-xs font-semibold text-[#F04452]">
          전송 취소
        </button>
      )}
    </div>
  );
}`,
    htmlSnippet: `<div style="padding:16px;background:#fff;border-radius:16px;border:1px solid #E5E8EB;">
  <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:600;">
    <span>QA_스크린샷.png</span>
    <button onclick="this.parentElement.nextElementSibling.textContent='취소됨'" style="border:none;background:none;color:#F04452;cursor:pointer;font-weight:700;">취소</button>
  </div>
  <div style="margin-top:8px;font-size:12px;color:#3182F6;">업로드 진행 중 (64%)</div>
</div>`,
  },
  {
    id: 'typing-indicator',
    number: '10',
    title: '입력 중 표시',
    subtitle: 'Typing Indicator',
    qaQuestion: '상대가 나가면 사라지나?',
    category: '액션 · 상태',
    qaSummary: '채팅/AI 응답 대기 중 상대방이 퇴장하거나 소켓 연결이 끊기면 일정 시간(TTL) 후 말풍선이 자동 소멸해야 합니다.',
    qaChecklist: [
      '상대방의 typing_stop 이벤트가 유실되어도 TTL(예: 3초) 만료 시 자동 제거되는가?',
      '상대방이 채팅방을 나가거나 네트워크가 끊기면 즉시 입력 중 표시가 사라지는가?',
      '실제 메시지가 도착하면 애니메이션 종료를 기다리지 않고 즉시 말풍선으로 교체되는가?',
    ],
    commonBug: '상대방이 글자를 치다가 앱을 강제 종료하면 typing_stop 이벤트가 오지 않아 내 화면에 "..." 말풍선이 며칠째 떠 있는 버그',
    fixStrategy: 'typing_start 수신 시 TTL 타이머를 갱신하고, 상대 이탈·메시지 수신·타임아웃 발생 시 즉시 isTyping = false로 정리합니다.',
    reactSnippet: `import { useEffect, useState } from 'react';

export function SafeTypingChat() {
  const [peerOnline, setPeerOnline] = useState(true);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (!peerOnline) {
      setIsTyping(false);
      return;
    }
    if (!isTyping) return;
    const ttlTimer = setTimeout(() => setIsTyping(false), 3000); // 3초 TTL 자동 만료
    return () => clearTimeout(ttlTimer);
  }, [isTyping, peerOnline]);

  return (
    <div className="space-y-3 rounded-2xl border border-[#E5E8EB] bg-white p-4">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-[#191F28]">상담원 {peerOnline ? '접속 중' : '퇴장함'}</span>
        <button onClick={() => setPeerOnline((v) => !v)} className="text-[#3182F6] font-semibold">
          {peerOnline ? '상대방 퇴장 시뮬레이션' : '다시 입장'}
        </button>
      </div>
      {isTyping && peerOnline && (
        <div className="inline-flex items-center gap-1 rounded-2xl bg-[#F2F4F6] px-3.5 py-2.5">
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8B95A1]" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8B95A1] [animation-delay:150ms]" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8B95A1] [animation-delay:300ms]" />
        </div>
      )}
    </div>
  );
}`,
    htmlSnippet: `<div style="display:inline-flex;gap:4px;padding:10px 14px;border-radius:16px;background:#F2F4F6;">
  <span style="width:6px;height:6px;border-radius:50%;background:#8B95A1;animation:bounce 1s infinite;"></span>
  <span style="width:6px;height:6px;border-radius:50%;background:#8B95A1;animation:bounce 1s .15s infinite;"></span>
  <span style="width:6px;height:6px;border-radius:50%;background:#8B95A1;animation:bounce 1s .3s infinite;"></span>
</div>`,
  },
  {
    id: 'progressive-image',
    number: '11',
    title: '점진적 이미지',
    subtitle: 'Progressive Image',
    qaQuestion: '끝까지 선명해지나?',
    category: '콘텐츠 전환',
    qaSummary: '저해상도 블러(LQIP) 플레이스홀더에서 고해상도 원본으로 완전히 선명하게 전환되고, 로딩 실패 시 깨진 아이콘을 가려야 합니다.',
    qaChecklist: [
      '원본 이미지 onLoad 완료 전까지 블러가 유지되고, 완료 즉시 선명한 상태로 cross-fade 되는가?',
      '고해상도 이미지 URL이 404/실패할 때 영원히 흐릿한 상태나 엑박(broken icon)으로 남지 않는가?',
      '이미 캐시된 이미지는 불필요한 블러 깜빡임 없이 즉시 선명하게 렌더링되는가?',
    ],
    commonBug: 'onLoad 이벤트 누락이나 CSS transition 실수로 고화질 이미지가 다 받아졌는데도 filter: blur(12px)가 풀리지 않고 계속 뿌옇게 보이는 현상',
    fixStrategy: '고해상도 이미지의 onLoad와 onError를 명시적으로 핸들링하여 blur 클래스를 해제하거나 폴백 UI로 전환합니다.',
    reactSnippet: `import { useState } from 'react';

export function ProgressiveBlurImage({ src, alt }: { src: string; alt: string }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative h-44 w-full overflow-hidden rounded-2xl bg-[#E5E8EB]">
      {!failed ? (
        <img
          src={src}
          alt={alt}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={\`h-full w-full object-cover transition-all duration-500 \${
            loaded ? 'scale-100 blur-0 opacity-100' : 'scale-105 blur-md opacity-75'
          }\`}
        />
      ) : (
        <div className="flex h-full items-center justify-center bg-[#FFF0F1] text-xs font-semibold text-[#F04452]">
          고해상도 이미지를 불러올 수 없습니다.
        </div>
      )}
    </div>
  );
}`,
    htmlSnippet: `<div style="position:relative;height:160px;border-radius:16px;overflow:hidden;background:#E5E8EB;">
  <img src="https://example.com/photo.jpg" alt="샘플"
       onload="this.style.filter='blur(0)';this.style.transform='scale(1)';"
       style="width:100%;height:100%;object-fit:cover;filter:blur(12px);transform:scale(1.06);transition:all .45s ease;" />
</div>`,
  },
  {
    id: 'optimistic-ui',
    number: '12',
    title: '낙관적 업데이트',
    subtitle: 'Optimistic UI',
    qaQuestion: '실패하면 되돌리나?',
    category: '액션 · 상태',
    qaSummary: '사용자 액션 즉시 UI를 먼저 반영하되, 서버 저장 실패 시 직전 상태로 정확히 롤백하고 실패 원인을 알려야 합니다.',
    qaChecklist: [
      '클릭 즉시 좋아요 수와 아이콘 색상이 대기 없이 반영되는가?',
      '서버 저장 실패 시 낙관적으로 올렸던 카운트와 활성 상태가 이전 값으로 원복되는가?',
      '저장 중 연속 클릭 시 이전 요청과 경쟁 상태(Race Condition)가 발생하지 않는가?',
    ],
    commonBug: '좋아요 버튼을 누르자마자 13으로 올려놓고 서버 저장은 실패했는데 UI를 되돌리지 않아 새로고침하면 12로 돌아가는 불일치',
    fixStrategy: '요청 직전 상태(prevLiked, prevCount)를 스냅샷으로 저장해 두고 catch 분기에서 즉시 스냅샷으로 롤백합니다.',
    reactSnippet: `import { useState } from 'react';

export function OptimisticLikeButton() {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(12);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const toggleLike = async (shouldFail = false) => {
    if (saving) return;
    const snapshot = { liked, count };

    // 1. 낙관적 선반영
    setLiked(!snapshot.liked);
    setCount(snapshot.liked ? snapshot.count - 1 : snapshot.count + 1);
    setSaving(true);
    setError('');

    try {
      await new Promise<void>((resolve, reject) =>
        setTimeout(() => (shouldFail ? reject(new Error('저장에 실패해 이전 상태로 되돌렸습니다.')) : resolve()), 900)
      );
    } catch (err) {
      // 2. 실패 시 스냅샷으로 정확히 롤백
      setLiked(snapshot.liked);
      setCount(snapshot.count);
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-2xl border border-[#E5E8EB] bg-white p-5 text-center">
      <button
        onClick={() => void toggleLike(false)}
        className={\`rounded-full px-5 py-2.5 text-sm font-bold transition \${
          liked ? 'bg-[#3182F6] text-white' : 'bg-[#F2F4F6] text-[#4E5968]'
        }\`}
      >
        ♥ 좋아요 {count}
      </button>
      <p className="mt-2 text-xs text-[#8B95A1]">{saving ? '저장 중...' : error || '클릭 즉시 반영'}</p>
    </div>
  );
}`,
    htmlSnippet: `<button id="like-btn" style="padding:10px 20px;border:none;border-radius:999px;background:#F2F4F6;font-weight:700;cursor:pointer;">♥ 좋아요 <span id="like-cnt">12</span></button>
<script>
  let liked = false, count = 12;
  const btn = document.getElementById('like-btn');
  const cnt = document.getElementById('like-cnt');
  btn.addEventListener('click', async () => {
    const prev = { liked, count };
    liked = !liked; count += liked ? 1 : -1;
    cnt.textContent = count;
    try {
      await new Promise((_, reject) => setTimeout(() => reject(new Error('실패')), 900));
    } catch {
      liked = prev.liked; count = prev.count;
      cnt.textContent = count;
    }
  });
</script>`,
  },
];
