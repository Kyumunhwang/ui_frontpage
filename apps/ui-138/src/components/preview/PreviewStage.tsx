import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Columns2,
  Image as ImageIcon,
  ImageOff,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { getPicsImageUrl } from '../../data/themeCategories';
import type { MotionPattern, ThemeCategoryMeta } from '../../data/types';
import { Part1Demos } from './demos/Part1Demos';
import { Part2Demos } from './demos/Part2Demos';

export type PreviewTabMode = 'demo' | 'reference' | 'compare';

interface PreviewStageProps {
  theme: ThemeCategoryMeta;
  themePatterns: MotionPattern[];
  activePattern: MotionPattern | null;
  onSelectPattern: (pattern: MotionPattern) => void;
}

export function PreviewStage({
  theme,
  themePatterns,
  activePattern,
  onSelectPattern,
}: PreviewStageProps) {
  const [tabMode, setTabMode] = useState<PreviewTabMode>('demo');
  const [replayKey, setReplayKey] = useState(0);
  const [imgError, setImgError] = useState(false);

  const picsUrl = getPicsImageUrl(theme.picsFileName);

  useEffect(() => {
    setImgError(false);
  }, [theme.id]);

  const handleReplay = () => {
    setReplayKey((k) => k + 1);
  };

  return (
    <main className="flex-1 overflow-y-auto px-4 py-5 sm:px-7">
      <div className="mx-auto max-w-3xl space-y-5">
        {/* Theme & Pattern Header Card */}
        <section className="rounded-3xl border border-[#E5E8EB] bg-white p-5 shadow-2xs dark:border-[#262B35] dark:bg-[#181B21]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-[#3182F6] px-2.5 py-1 text-xs font-extrabold text-white">
                THEME {theme.number}
              </span>
              <span className="rounded-lg bg-[#E8F3FF] px-2.5 py-1 text-xs font-bold text-[#3182F6] dark:bg-[#3182F6]/20 dark:text-[#60A5FA]">
                {theme.group} · {theme.patternCount}종
              </span>
              {activePattern && (
                <span className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-xs font-bold text-[#4E5968] dark:bg-[#232732] dark:text-[#D1D5DB]">
                  #{activePattern.globalIndex} / 138 · {activePattern.shortDef}
                </span>
              )}
            </div>

            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
              {theme.phase === 'step1' ? 'Part 1 · 라이브 구현 완료' : 'Part 2 · 라이브 구현 완료'}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-baseline gap-2">
            <h2 className="text-xl font-black tracking-tight text-[#191F28] sm:text-2xl dark:text-white">
              {activePattern ? activePattern.titleKo : theme.titleKo}
            </h2>
            <span className="text-sm font-bold text-[#3182F6] dark:text-[#60A5FA]">
              {activePattern ? activePattern.titleEn : theme.titleEn}
            </span>
          </div>

          <p className="mt-2 text-sm leading-relaxed text-[#4E5968] dark:text-[#D1D5DB]">
            {activePattern ? activePattern.descriptionKo : theme.descriptionKo}
          </p>

          {/* Theme Sub-pattern Selector */}
          {themePatterns.length > 0 && (
            <div className="mt-4 border-t border-[#F2F4F6] pt-3.5 dark:border-[#262B35]">
              <p className="mb-2 text-[11px] font-bold text-[#8B95A1] dark:text-[#9CA3AF]">
                {theme.titleKo} 세부 패턴 ({themePatterns.length}개)
              </p>
              <div className="flex flex-wrap gap-1.5">
                {themePatterns.map((p) => {
                  const isActive = activePattern?.id === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => onSelectPattern(p)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition ${
                        isActive
                          ? 'border-[#3182F6] bg-[#3182F6] text-white shadow-[0_4px_12px_rgba(49,130,246,0.25)]'
                          : 'border-[#E5E8EB] bg-[#F9FAFB] text-[#4E5968] hover:border-[#3182F6] hover:text-[#3182F6] dark:border-[#2C323D] dark:bg-[#1E222B] dark:text-[#D1D5DB]'
                      }`}
                    >
                      <span className="font-mono text-[10px] opacity-80">{p.number}</span>
                      <span>{p.titleKo}</span>
                      <span className="hidden text-[10px] opacity-70 sm:inline">({p.titleEn})</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* Preview Stage Container */}
        <section className="rounded-3xl border border-[#E5E8EB] bg-white p-5 shadow-2xs dark:border-[#262B35] dark:bg-[#181B21]">
          {/* Stage Controls */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div
              role="tablist"
              aria-label="프리뷰 모드 선택"
              className="inline-flex rounded-xl border border-[#E5E8EB] bg-[#F2F4F6] p-1 dark:border-[#2C323D] dark:bg-[#12151B]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tabMode === 'demo'}
                onClick={() => setTabMode('demo')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  tabMode === 'demo'
                    ? 'bg-white text-[#3182F6] shadow-2xs dark:bg-[#1E222B] dark:text-[#60A5FA]'
                    : 'text-[#6B7684] hover:text-[#191F28] dark:text-[#9CA3AF]'
                }`}
              >
                <Play className="h-3.5 w-3.5" />
                라이브 데모 보기
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tabMode === 'reference'}
                onClick={() => setTabMode('reference')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  tabMode === 'reference'
                    ? 'bg-white text-[#3182F6] shadow-2xs dark:bg-[#1E222B] dark:text-[#60A5FA]'
                    : 'text-[#6B7684] hover:text-[#191F28] dark:text-[#9CA3AF]'
                }`}
              >
                <ImageIcon className="h-3.5 w-3.5" />
                레퍼런스 시안 보기
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tabMode === 'compare'}
                onClick={() => setTabMode('compare')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  tabMode === 'compare'
                    ? 'bg-white text-[#3182F6] shadow-2xs dark:bg-[#1E222B] dark:text-[#60A5FA]'
                    : 'text-[#6B7684] hover:text-[#191F28] dark:text-[#9CA3AF]'
                }`}
              >
                <Columns2 className="h-3.5 w-3.5" />
                나란히 비교
              </button>
            </div>

            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E8EB] bg-white px-3 py-1.5 text-xs font-bold text-[#4E5968] shadow-2xs transition hover:border-[#3182F6] hover:text-[#3182F6] dark:border-[#2C323D] dark:bg-[#1E222B] dark:text-[#D1D5DB]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              다시 재생
            </button>
          </div>

          {/* Stage Canvas */}
          <div className={tabMode === 'compare' ? 'grid grid-cols-1 gap-4 xl:grid-cols-2' : 'block'}>
            {(tabMode === 'demo' || tabMode === 'compare') && (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E5E8EB] bg-[#F8FAFC] p-5 dark:border-[#262B35] dark:bg-[#12151B]">
                <div className="mb-3 flex w-full items-center justify-between text-[11px] font-bold text-[#8B95A1]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    INTERACTIVE LIVE STAGE
                  </span>
                  <span>{activePattern ? activePattern.titleEn : theme.titleEn}</span>
                </div>
                <div key={`${activePattern?.id ?? theme.id}-${replayKey}`} className="flex w-full justify-center">
                  {activePattern ? (
                    theme.phase === 'step1' ? (
                      <Part1Demos patternId={activePattern.id} />
                    ) : (
                      <Part2Demos patternId={activePattern.id} />
                    )
                  ) : null}
                </div>
              </div>
            )}

            {(tabMode === 'reference' || tabMode === 'compare') && (
              <div className="flex flex-col rounded-2xl border border-[#E5E8EB] bg-[#F8FAFC] p-4 dark:border-[#262B35] dark:bg-[#12151B]">
                <div className="mb-2.5 flex items-center justify-between text-[11px] font-bold text-[#8B95A1]">
                  <span className="inline-flex items-center gap-1.5">
                    <ImageIcon className="h-3.5 w-3.5 text-[#3182F6]" />
                    pics/{theme.picsFileName}
                  </span>
                  <span className="rounded bg-[#E8F3FF] px-2 py-0.5 text-[10px] text-[#3182F6] dark:bg-[#3182F6]/20 dark:text-[#60A5FA]">
                    원본 레퍼런스
                  </span>
                </div>

                {imgError ? (
                  <div className="flex min-h-60 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[#D1D6DB] bg-white p-6 text-center dark:border-[#2C323D] dark:bg-[#181B21]">
                    <ImageOff className="h-7 w-7 text-[#8B95A1]" />
                    <p className="text-xs font-bold text-[#4E5968] dark:text-[#D1D5DB]">
                      레퍼런스 이미지를 아직 찾을 수 없습니다
                    </p>
                    <span className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 font-mono text-[11px] text-[#6B7684] dark:bg-[#232732] dark:text-[#9CA3AF]">
                      pics/{theme.picsFileName}
                    </span>
                    <p className="text-[11px] text-[#8B95A1]">
                      폴백 모드로 안전하게 보호되었으며 라이브 데모는 정상 작동합니다.
                    </p>
                  </div>
                ) : (
                  <div className="overflow-hidden rounded-xl border border-[#E5E8EB] bg-[#0B1017] dark:border-[#262B35]">
                    <img
                      src={picsUrl}
                      alt={`${theme.titleKo} 레퍼런스 시안`}
                      onError={() => setImgError(true)}
                      className="mx-auto max-h-[440px] w-full object-contain"
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* UX & QA Guide Card */}
        <section className="rounded-3xl border border-[#E5E8EB] bg-white p-5 shadow-2xs dark:border-[#262B35] dark:bg-[#181B21]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4.5 w-4.5 text-[#3182F6] dark:text-[#60A5FA]" />
            <h3 className="text-sm font-extrabold text-[#191F28] dark:text-white">
              실무 UX 설계 · QA 체크포인트
            </h3>
          </div>
          {activePattern ? (
            <ul className="mt-3 space-y-2">
              {activePattern.uxGuide.map((tip, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 rounded-2xl border border-[#F2F4F6] bg-[#F9FAFB] px-3.5 py-2.5 text-xs leading-relaxed text-[#4E5968] dark:border-[#262B35] dark:bg-[#12151B] dark:text-[#D1D5DB]"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3182F6] dark:text-[#60A5FA]" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-3 rounded-2xl border border-[#F2F4F6] bg-[#F9FAFB] p-3.5 text-xs text-[#4E5968] dark:border-[#262B35] dark:bg-[#12151B] dark:text-[#D1D5DB]">
              <p className="inline-flex items-center gap-1.5 font-bold text-[#191F28] dark:text-white">
                <Sparkles className="h-3.5 w-3.5 text-[#3182F6]" />
                {theme.titleKo} ({theme.patternCount}개 패턴)
              </p>
              <p className="mt-1">
                이 카테고리는 Step 2 확장 영역입니다. 상단 [레퍼런스 시안 보기] 탭에서 `pics/{theme.picsFileName}` 원본 시안을 바로 확인하고 우측 바이브코딩 프롬프트를 복사해 사용할 수 있습니다.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
