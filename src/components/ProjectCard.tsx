import React from 'react';
import { Copy, ExternalLink, Eye, Sparkles } from 'lucide-react';
import { PreviewTheme, ShowcaseProject } from '../data/showcaseCatalog';
import { sanitizeAppUrl } from '../utils/urlSecurity';

interface ProjectCardProps {
  project: ShowcaseProject;
  searchQuery: string;
  onQuickPreview: (project: ShowcaseProject) => void;
  onCopyPrompt: (project: ShowcaseProject) => void;
  onTagClick: (pattern: string) => void;
}

const MiniPreviewIllustration: React.FC<{ theme: PreviewTheme; accentColor: string }> = ({
  theme,
  accentColor,
}) => {
  switch (theme) {
    case 'feedback':
      return (
        <div className="flex h-full w-full flex-col justify-center gap-2 px-5">
          <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2 shadow-sm dark:bg-[#232732]">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              <div className="h-2 w-24 rounded-full bg-[#E5E8EB] dark:bg-[#374151]" />
            </div>
            <span className="rounded-md bg-[#E8F3FF] px-1.5 py-0.5 text-[9px] font-bold text-[#3182F6]">
              Toast
            </span>
          </div>
          <div className="ml-6 flex items-center justify-between rounded-xl bg-[#191F28] px-3 py-2 text-white shadow-md dark:bg-[#3182F6]">
            <div className="h-2 w-20 rounded-full bg-white/70" />
            <span className="text-[9px] font-semibold text-white/90">실행 취소</span>
          </div>
        </div>
      );
    case 'overlay-vs':
      return (
        <div className="grid h-full w-full grid-cols-2 gap-2.5 p-4">
          <div className="flex flex-col items-center justify-center rounded-xl border border-[#E5E8EB] bg-white p-2 shadow-sm dark:border-[#2F3542] dark:bg-[#232732]">
            <div className="mb-1.5 h-6 w-10 rounded-md bg-indigo-100 dark:bg-indigo-500/20" />
            <span className="text-[9px] font-semibold text-[#4E5968] dark:text-[#D1D5DB]">Modal</span>
          </div>
          <div className="flex flex-col items-center justify-end rounded-xl border border-[#E5E8EB] bg-white p-2 shadow-sm dark:border-[#2F3542] dark:bg-[#232732]">
            <div className="h-5 w-full rounded-t-lg bg-[#3182F6]/20" />
            <span className="mt-1 text-[9px] font-semibold text-[#4E5968] dark:text-[#D1D5DB]">Sheet</span>
          </div>
        </div>
      );
    case 'empty':
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-500 dark:bg-emerald-500/15">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="h-2 w-24 rounded-full bg-[#D1D6DB] dark:bg-[#374151]" />
          <div className="rounded-lg bg-[#3182F6] px-3 py-1 text-[9px] font-semibold text-white">
            다시 시작하기
          </div>
        </div>
      );
    case 'navigation':
      return (
        <div className="flex h-full w-full flex-col justify-between p-4">
          <div className="flex items-center gap-1.5">
            <span className="rounded-md bg-[#3182F6] px-2 py-0.5 text-[9px] font-semibold text-white">홈</span>
            <span className="rounded-md bg-white px-2 py-0.5 text-[9px] text-[#8B95A1] dark:bg-[#232732]">탐색</span>
            <span className="rounded-md bg-white px-2 py-0.5 text-[9px] text-[#8B95A1] dark:bg-[#232732]">내정보</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5 rounded-xl bg-white p-2 shadow-sm dark:bg-[#232732]">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <div className={`h-2.5 w-2.5 rounded-full ${i === 0 ? 'bg-[#3182F6]' : 'bg-[#D1D6DB] dark:bg-[#4B5563]'}`} />
                <div className="h-1 w-4 rounded-full bg-[#E5E8EB] dark:bg-[#374151]" />
              </div>
            ))}
          </div>
        </div>
      );
    case 'menu-button':
      return (
        <div className="grid h-full w-full grid-cols-3 gap-2 p-4">
          {['≡', '⋮', '⋯', '⊞', '⊡', '+'].map((sym, idx) => (
            <div
              key={idx}
              className="flex items-center justify-center rounded-xl bg-white text-sm font-bold text-[#4E5968] shadow-sm dark:bg-[#232732] dark:text-[#E5E7EB]"
              style={idx === 5 ? { backgroundColor: accentColor, color: '#fff' } : undefined}
            >
              {sym}
            </div>
          ))}
        </div>
      );
    case 'search':
      return (
        <div className="flex h-full w-full flex-col justify-center gap-2 px-5">
          <div className="flex items-center gap-2 rounded-xl border border-[#3182F6]/40 bg-white px-3 py-2 shadow-sm dark:bg-[#232732]">
            <span className="h-2.5 w-2.5 rounded-full border-2 border-[#3182F6]" />
            <div className="h-2 w-20 rounded-full bg-[#3182F6]/30" />
          </div>
          <div className="flex gap-1.5">
            <span className="rounded-full bg-white px-2 py-0.5 text-[9px] font-medium text-[#4E5968] dark:bg-[#232732] dark:text-[#D1D5DB]">
              #인기
            </span>
            <span className="rounded-full bg-[#E8F3FF] px-2 py-0.5 text-[9px] font-semibold text-[#3182F6] dark:bg-[#3182F6]/20">
              자동완성
            </span>
          </div>
        </div>
      );
    case 'layout':
      return (
        <div className="grid h-full w-full grid-cols-3 grid-rows-2 gap-2 p-4">
          <div className="col-span-2 row-span-1 rounded-xl bg-[#3182F6]/15 p-2 dark:bg-[#3182F6]/25">
            <div className="h-2 w-12 rounded-full bg-[#3182F6]" />
          </div>
          <div className="col-span-1 row-span-2 rounded-xl bg-white shadow-sm dark:bg-[#232732]" />
          <div className="col-span-1 rounded-xl bg-white shadow-sm dark:bg-[#232732]" />
          <div className="col-span-1 rounded-xl bg-amber-400/20" />
        </div>
      );
    case 'modern':
      return (
        <div className="flex h-full w-full items-center justify-center gap-3 p-4">
          <div className="h-16 w-24 rounded-2xl bg-white p-2.5 shadow-md dark:bg-[#232732]">
            <div className="h-2.5 w-10 rounded-full bg-[#191F28] dark:bg-white" />
            <div className="mt-2 h-1.5 w-16 rounded-full bg-[#E5E8EB] dark:bg-[#374151]" />
            <div className="mt-3 h-3 w-10 rounded-lg bg-[#3182F6]" />
          </div>
          <div className="h-16 w-16 rounded-2xl bg-[#191F28] p-2.5 shadow-md dark:bg-[#0F1115]">
            <div className="h-2 w-8 rounded-full bg-white/80" />
            <div className="mt-2 h-2 w-10 rounded-full bg-[#3182F6]" />
          </div>
        </div>
      );
    case 'calendar':
      return (
        <div className="flex h-full w-full items-center justify-center p-3">
          <div className="w-full max-w-[180px] rounded-xl bg-white p-2.5 shadow-sm dark:bg-[#232732]">
            <div className="mb-1.5 flex items-center justify-between">
              <div className="h-2 w-10 rounded-full bg-[#191F28] dark:bg-white" />
              <div className="h-2 w-6 rounded-full bg-pink-400/50" />
            </div>
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: 14 }).map((_, i) => (
                <div
                  key={i}
                  className={`h-2.5 rounded-sm ${
                    i >= 4 && i <= 8
                      ? 'bg-[#3182F6]'
                      : 'bg-[#F2F4F6] dark:bg-[#374151]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      );
    case 'chart':
      return (
        <div className="flex h-full w-full items-end justify-center gap-2 px-6 pb-4 pt-6">
          {[35, 65, 48, 85, 60, 95].map((h, i) => (
            <div
              key={i}
              className="w-4 rounded-t-md transition-all"
              style={{
                height: `${h}%`,
                backgroundColor: i === 5 ? '#3182F6' : 'rgba(49, 130, 246, 0.25)',
              }}
            />
          ))}
        </div>
      );
    case 'commerce':
      return (
        <div className="grid h-full w-full grid-cols-2 gap-2.5 p-4">
          {[0, 1].map((i) => (
            <div key={i} className="flex flex-col justify-between rounded-xl bg-white p-2 shadow-sm dark:bg-[#232732]">
              <div className="h-8 w-full rounded-lg bg-orange-100 dark:bg-orange-500/20" />
              <div className="mt-1.5 flex items-center justify-between">
                <div className="h-2 w-10 rounded-full bg-[#D1D6DB] dark:bg-[#4B5563]" />
                <span className="text-[9px] font-bold text-orange-500">HOT</span>
              </div>
            </div>
          ))}
        </div>
      );
    case 'research':
      return (
        <div className="flex h-full w-full flex-col justify-center gap-1.5 px-6">
          <div className="h-3 w-full rounded-full bg-teal-500/80" />
          <div className="mx-auto h-3 w-4/5 rounded-full bg-teal-500/55" />
          <div className="mx-auto h-3 w-3/5 rounded-full bg-teal-500/35" />
          <div className="mt-0.5 text-center text-[9px] font-semibold text-teal-600 dark:text-teal-400">
            A/B · Funnel 68%
          </div>
        </div>
      );
    case 'ftue':
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-5 rounded-full bg-[#3182F6]" />
            <span className="h-2 w-2 rounded-full bg-[#D1D6DB] dark:bg-[#374151]" />
            <span className="h-2 w-2 rounded-full bg-[#D1D6DB] dark:bg-[#374151]" />
          </div>
          <div className="w-full max-w-[175px] rounded-xl bg-white px-3 py-2 text-center shadow-sm dark:bg-[#232732]">
            <p className="text-[10px] font-bold text-[#191F28] dark:text-white">환영합니다 👋</p>
            <div className="mx-auto mt-1.5 h-3 w-16 rounded-md bg-[#3182F6]" />
          </div>
        </div>
      );
    case 'interruption':
      return (
        <div className="flex h-full w-full flex-col justify-center gap-1.5 px-5">
          {[
            { label: 'Lv.1 뱃지', width: 'w-1/2', color: 'bg-emerald-400/70' },
            { label: 'Lv.3 배너', width: 'w-3/4', color: 'bg-amber-400/80' },
            { label: 'Lv.5 모달', width: 'w-full', color: 'bg-rose-500/85' },
          ].map((lvl) => (
            <div key={lvl.label} className="flex items-center gap-2">
              <span className="w-12 shrink-0 text-[9px] font-semibold text-[#4E5968] dark:text-[#D1D5DB]">
                {lvl.label}
              </span>
              <div className="h-2.5 flex-1 rounded-full bg-white dark:bg-[#232732]">
                <div className={`h-full rounded-full ${lvl.width} ${lvl.color}`} />
              </div>
            </div>
          ))}
        </div>
      );
    case 'number-graphics':
      return (
        <div className="flex h-full w-full items-center justify-center gap-2.5 px-4">
          <div className="flex flex-col rounded-xl bg-white px-3 py-2 shadow-sm dark:bg-[#232732]">
            <span className="text-[9px] font-semibold text-[#8B95A1]">매출 성장률</span>
            <span className="text-sm font-extrabold tabular-nums text-[#191F28] dark:text-white">
              +28.4%
            </span>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full border-4 border-[#3182F6] border-r-[#E5E8EB] text-[10px] font-bold text-[#3182F6] dark:border-r-[#374151]">
            78%
          </div>
        </div>
      );
    case 'text-effect':
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 px-5">
          <div className="flex items-center gap-1 text-sm font-extrabold tracking-tight text-[#191F28] dark:text-white">
            <span>Kinetic</span>
            <span className="rounded bg-violet-100 px-1.5 py-0.5 text-violet-600 dark:bg-violet-500/20 dark:text-violet-300">
              Type
            </span>
            <span className="inline-block h-4 w-0.5 animate-pulse bg-[#3182F6]" />
          </div>
          <span className="text-[9px] font-medium text-[#8B95A1]">Typewriter · Scramble · Blur-In</span>
        </div>
      );
    case 'button':
      return (
        <div className="flex h-full w-full flex-wrap items-center justify-center gap-1.5 px-4 py-3">
          <span className="rounded-lg bg-[#3182F6] px-2.5 py-1 text-[10px] font-bold text-white shadow-sm">
            기본
          </span>
          <span className="rounded-lg bg-[#1B64DA] px-2.5 py-1 text-[10px] font-bold text-white ring-2 ring-[#3182F6]/30">
            포커스
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-500 px-2.5 py-1 text-[10px] font-bold text-white">
            ✓ 성공
          </span>
          <span className="rounded-lg bg-[#E5E8EB] px-2.5 py-1 text-[10px] font-bold text-[#8B95A1] dark:bg-[#232732]">
            비활성
          </span>
        </div>
      );
    case 'visual-motion':
      return (
        <div className="flex h-full w-full items-center justify-center gap-2 px-5">
          <div className="h-12 w-12 -translate-y-1 rounded-xl border border-sky-200 bg-white p-2 shadow-md dark:border-sky-500/30 dark:bg-[#232732]">
            <div className="h-2 w-6 rounded-full bg-sky-500" />
            <div className="mt-1.5 h-1.5 w-8 rounded-full bg-[#E5E8EB] dark:bg-[#374151]" />
          </div>
          <div className="h-12 w-12 translate-y-1 rounded-xl border border-[#E5E8EB] bg-white p-2 shadow-sm dark:border-[#2F3542] dark:bg-[#232732]">
            <div className="h-2 w-5 rounded-full bg-[#3182F6]" />
            <div className="mt-1.5 h-1.5 w-7 rounded-full bg-[#E5E8EB] dark:bg-[#374151]" />
          </div>
          <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[9px] font-bold text-sky-600 dark:bg-sky-500/20 dark:text-sky-300">
            60fps
          </span>
        </div>
      );
    case 'auth':
      return (
        <div className="flex h-full w-full items-center justify-center gap-2.5 px-4">
          <div className="flex w-32 flex-col gap-1.5 rounded-xl border border-[#E5E8EB] bg-white p-2.5 shadow-sm dark:border-[#2F3542] dark:bg-[#232732]">
            <div className="h-2 w-16 rounded-full bg-[#3182F6]/25" />
            <div className="h-2 w-20 rounded-full bg-[#E5E8EB] dark:bg-[#374151]" />
            <div className="mt-0.5 rounded-full bg-[#3182F6] py-0.5 text-center text-[8px] font-bold text-white">
              로그인
            </div>
          </div>
          <div className="flex flex-col items-center gap-1 rounded-xl border border-[#E5E8EB] bg-white px-2.5 py-2 shadow-sm dark:border-[#2F3542] dark:bg-[#232732]">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E8F3FF] text-[10px] font-bold text-[#3182F6] dark:bg-[#3182F6]/20">
              2FA
            </span>
            <span className="text-[8px] font-semibold text-[#4E5968] dark:text-[#D1D5DB]">
              OTP · PIN
            </span>
          </div>
        </div>
      );
    case 'data-format':
      return (
        <div className="flex h-full w-full flex-col justify-center gap-1.5 px-5">
          <div className="rounded-xl border border-[#E5E8EB] bg-white p-2 shadow-sm dark:border-[#2F3542] dark:bg-[#232732]">
            <div className="flex items-center justify-between rounded-md px-2 py-1 font-mono text-[9px] font-semibold text-[#191F28] dark:text-white">
              <span>2026-11-26 09:21:29</span>
              <span className="rounded bg-emerald-50 px-1 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300">
                PASS
              </span>
            </div>
            <div className="mt-1 flex items-center justify-between rounded-md bg-[#FFF0F1] px-2 py-1 font-mono text-[9px] font-semibold text-[#F04452] dark:bg-rose-500/20 dark:text-rose-300">
              <span>2026-02-30 · ORD-1</span>
              <span>FAIL</span>
            </div>
          </div>
        </div>
      );
    case 'perf-test':
      return (
        <div className="flex h-full w-full items-center justify-center gap-2 px-4">
          <div className="flex flex-col rounded-xl border border-[#E5E8EB] bg-white px-3 py-2 shadow-sm dark:border-[#2F3542] dark:bg-[#232732]">
            <span className="text-[9px] font-semibold text-[#8B95A1]">응답 · TPS</span>
            <span className="text-xs font-extrabold tabular-nums text-[#3182F6]">
              0.6초 · 1,200
            </span>
          </div>
          <div className="flex flex-col items-center gap-1 rounded-xl border border-[#E5E8EB] bg-white px-2.5 py-2 shadow-sm dark:border-[#2F3542] dark:bg-[#232732]">
            <span className="rounded bg-[#FFF0F1] px-1.5 py-0.5 text-[9px] font-bold text-[#F04452] dark:bg-rose-500/20 dark:text-rose-300">
              병목 · 임계점
            </span>
            <span className="text-[8px] font-semibold text-[#4E5968] dark:text-[#D1D5DB]">
              에러율 0.2%
            </span>
          </div>
        </div>
      );
    case 'test-metrics':
      return (
        <div className="flex h-full w-full items-center justify-center gap-2 px-4">
          <div className="flex flex-col rounded-xl border border-[#E5E8EB] bg-white px-3 py-2 shadow-sm dark:border-[#2F3542] dark:bg-[#232732]">
            <span className="text-[9px] font-semibold text-[#8B95A1]">수행 · 통과율</span>
            <span className="text-xs font-extrabold tabular-nums text-[#3182F6]">
              98% · 92%
            </span>
          </div>
          <div className="flex flex-col items-center gap-1 rounded-xl border border-[#E5E8EB] bg-white px-2.5 py-2 shadow-sm dark:border-[#2F3542] dark:bg-[#232732]">
            <span className="rounded bg-[#FFF0F1] px-1.5 py-0.5 text-[9px] font-bold text-[#E53E3E] dark:bg-rose-500/20 dark:text-rose-300">
              남은 결함 5 Open
            </span>
            <span className="text-[8px] font-semibold text-[#4E5968] dark:text-[#D1D5DB]">
              차단 2건 · MTTR 2.5일
            </span>
          </div>
        </div>
      );
    case 'loading-states':
      return (
        <div className="flex h-full w-full items-center justify-center gap-2.5 px-4">
          <div className="flex flex-col items-center gap-1 rounded-xl border border-[#E5E8EB] bg-white px-3 py-2 shadow-sm dark:border-[#2F3542] dark:bg-[#232732]">
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#E5E8EB] border-t-[#3182F6]" />
            <span className="text-[8px] font-bold text-[#4E5968] dark:text-[#D1D5DB]">
              실패해도 도나?
            </span>
          </div>
          <div className="flex flex-col gap-1.5 rounded-xl border border-[#E5E8EB] bg-white px-3 py-2 shadow-sm dark:border-[#2F3542] dark:bg-[#232732]">
            <div className="flex items-center gap-1.5">
              <span className="rounded-full bg-[#3182F6] px-2 py-0.5 text-[8px] font-bold text-white">
                결제 중
              </span>
              <span className="text-[8px] font-semibold text-[#3182F6]">연타 1번만</span>
            </div>
            <div className="h-1.5 w-20 overflow-hidden rounded-full bg-[#F2F4F6] dark:bg-[#374151]">
              <div className="h-full w-[70%] rounded-full bg-[#3182F6]" />
            </div>
          </div>
        </div>
      );
  }
};

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  searchQuery,
  onQuickPreview,
  onCopyPrompt,
  onTagClick,
}) => {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const safeLiveUrl = sanitizeAppUrl(project.liveUrl);
  const opensInNewTab = Boolean(project.embedBlocked) && Boolean(safeLiveUrl);

  const previewClassName =
    'relative flex h-36 w-full cursor-pointer flex-col overflow-hidden border-b border-[#F2F4F6] bg-[#F8FAFC] transition-colors group-hover:bg-[#F2F6FC] dark:border-[#262B35] dark:bg-[#12151B] dark:group-hover:bg-[#161B24]';

  const previewContent = (
    <>
      <div className="flex items-center justify-between px-3 pt-2.5">
        <span className="rounded-lg bg-white/95 px-2 py-0.5 text-[11px] font-semibold text-[#4E5968] shadow-sm dark:bg-[#1E222B]/95 dark:text-[#D1D5DB]">
          {project.category}
        </span>
        <span className="flex items-center gap-1 rounded-lg bg-[#191F28]/75 px-2 py-0.5 text-[11px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
          {opensInNewTab ? (
            <>
              <ExternalLink className="h-3 w-3" />
              새 창 열기
            </>
          ) : (
            <>
              <Eye className="h-3 w-3" />
              퀵 프리뷰
            </>
          )}
        </span>
      </div>
      <div className="flex-1 overflow-hidden">
        <MiniPreviewIllustration theme={project.previewTheme} accentColor={project.accentColor} />
      </div>
    </>
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E8EB] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#D1D6DB] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] dark:border-[#262B35] dark:bg-[#181B21] dark:hover:border-[#374151] dark:hover:shadow-[0_12px_32px_rgba(0,0,0,0.35)]">
      {/* Mini Preview Header */}
      {opensInNewTab ? (
        <a
          href={safeLiveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} 새 창에서 열기`}
          className={previewClassName}
        >
          {previewContent}
        </a>
      ) : (
        <div
          onClick={() => onQuickPreview(project)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onQuickPreview(project);
            }
          }}
          className={previewClassName}
        >
          {previewContent}
        </div>
      )}

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2">
          <div className="flex items-start justify-between gap-2">
            <h2 className="text-lg font-bold tracking-tight text-[#191F28] dark:text-white">
              {project.title}
            </h2>
            {project.isCustom && (
              <span className="shrink-0 rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
                CUSTOM
              </span>
            )}
          </div>
          <p className="text-xs font-medium text-[#8B95A1]">{project.subtitle}</p>
        </div>

        <p className="mb-4 line-clamp-2 text-[13px] leading-relaxed text-[#4E5968] dark:text-[#9CA3AF]">
          {project.description}
        </p>

        {/* 9 Pattern Tag Chips */}
        <div className="mb-5 flex flex-wrap gap-1.5">
          {project.patterns.map((pattern) => {
            const isMatch =
              normalizedQuery.length > 0 && pattern.toLowerCase().includes(normalizedQuery);
            return (
              <button
                key={pattern}
                type="button"
                onClick={() => onTagClick(pattern)}
                title={`"${pattern}" 패턴으로 검색`}
                className={`rounded-lg px-2 py-1 text-[11px] font-medium transition-colors ${
                  isMatch
                    ? 'bg-[#3182F6] text-white shadow-sm'
                    : 'bg-[#F2F4F6] text-[#4E5968] hover:bg-[#E8F3FF] hover:text-[#3182F6] dark:bg-[#232732] dark:text-[#D1D5DB] dark:hover:bg-[#3182F6]/20 dark:hover:text-[#60A5FA]'
                }`}
              >
                {pattern}
              </button>
            );
          })}
        </div>

        {/* Footer Actions */}
        <div className="mt-auto flex items-center gap-2 border-t border-[#F2F4F6] pt-3.5 dark:border-[#262B35]">
          {safeLiveUrl ? (
            <a
              href={safeLiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#E8F3FF] px-3 py-2 text-xs font-bold text-[#3182F6] transition-colors hover:bg-[#D4E7FF] dark:bg-[#3182F6]/15 dark:text-[#60A5FA] dark:hover:bg-[#3182F6]/25"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              라이브 열기
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-1.5 rounded-xl bg-[#F2F4F6] px-3 py-2 text-xs font-bold text-[#8B95A1] dark:bg-[#232732] dark:text-[#6B7280]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              유효하지 않은 URL
            </button>
          )}

          <button
            type="button"
            onClick={() => onCopyPrompt(project)}
            title="바이브코딩 프롬프트 복사"
            className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#E5E8EB] bg-white px-3 py-2 text-xs font-semibold text-[#4E5968] transition-colors hover:bg-[#F2F4F6] dark:border-[#2C323D] dark:bg-[#1E222B] dark:text-[#D1D5DB] dark:hover:bg-[#262B35]"
          >
            <Copy className="h-3.5 w-3.5" />
            프롬프트
          </button>
        </div>
      </div>
    </article>
  );
};
