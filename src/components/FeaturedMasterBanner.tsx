import React from 'react';
import { BookOpen, Copy, ExternalLink, Eye, Github, Sparkles } from 'lucide-react';
import { ShowcaseProject } from '../data/showcaseCatalog';
import { sanitizeAppUrl, sanitizeHttpUrl } from '../utils/urlSecurity';

interface FeaturedMasterBannerProps {
  project: ShowcaseProject;
  searchQuery: string;
  onQuickPreview: (project: ShowcaseProject) => void;
  onCopyPrompt: (project: ShowcaseProject) => void;
  onTagClick: (tag: string) => void;
}

const FEATURED_CHIPS = [
  '벤토 그리드',
  '플로팅 라벨',
  'OTP 입력',
  '마퀴',
  '스태거',
  '앵커링',
  '글래스모피즘',
  '뉴모피즘',
];

export const FeaturedMasterBanner: React.FC<FeaturedMasterBannerProps> = ({
  project,
  searchQuery,
  onQuickPreview,
  onCopyPrompt,
  onTagClick,
}) => {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchedTerms = normalizedQuery
    ? project.patterns.filter((term) => term.toLowerCase().includes(normalizedQuery))
    : [];

  return (
    <section
      aria-label="00번 마스터 추천 사전 배너"
      className="col-span-full mb-6 overflow-hidden rounded-3xl border border-[#3182F6]/25 bg-gradient-to-br from-white via-[#F8FBFF] to-[#EEF5FF] p-6 shadow-sm transition-all dark:border-[#3182F6]/35 dark:from-[#181B21] dark:via-[#171C26] dark:to-[#131A29] sm:p-7"
    >
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        {/* Left Info */}
        <div className="max-w-3xl space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#191F28] px-3 py-1 font-mono text-[11px] font-extrabold tracking-wide text-[#FCD34D] dark:bg-[#0F1115]">
              <BookOpen className="h-3 w-3" />
              MASTER DICTIONARY · 00
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#3182F6] px-3 py-1 text-[11px] font-bold text-white shadow-sm shadow-[#3182F6]/25">
              <Sparkles className="h-3 w-3" />
              바이브코딩 필수 기준 사전
            </span>
            {matchedTerms.length > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                검색 일치: {matchedTerms.slice(0, 3).join(', ')}
                {matchedTerms.length > 3 ? ` 외 ${matchedTerms.length - 3}개` : ''}
              </span>
            )}
          </div>

          <h2 className="text-xl font-extrabold tracking-tight text-[#191F28] dark:text-white sm:text-2xl">
            {project.title}{' '}
            <span className="block text-sm font-semibold text-[#4E5968] dark:text-[#9CA3AF] sm:inline sm:text-base">
              ({project.subtitle})
            </span>
          </h2>

          <p className="text-sm leading-relaxed text-[#4E5968] dark:text-[#D1D5DB]">
            {project.description}
          </p>

          {/* Representative Keyword Chips */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {FEATURED_CHIPS.map((chip) => {
              const isMatch =
                normalizedQuery.length > 0 && chip.toLowerCase().includes(normalizedQuery);
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => onTagClick(chip)}
                  title={`"${chip}" 키워드로 검색`}
                  className={`rounded-xl px-2.5 py-1 text-xs font-semibold transition-colors ${
                    isMatch
                      ? 'bg-[#3182F6] text-white shadow-sm'
                      : 'border border-[#D8E5F8] bg-white/90 text-[#333D4B] hover:border-[#3182F6] hover:bg-[#E8F3FF] hover:text-[#3182F6] dark:border-[#2C3546] dark:bg-[#1E2430] dark:text-[#D1D5DB] dark:hover:border-[#3182F6] dark:hover:text-[#60A5FA]'
                  }`}
                >
                  #{chip}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Action Buttons */}
        <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row lg:w-72 lg:flex-col">
          <a
            href={sanitizeAppUrl(project.liveUrl, '/apps/ui-names-100-showcase/')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#3182F6] px-4 py-3 text-sm font-bold text-white shadow-md shadow-[#3182F6]/25 transition hover:bg-[#1B64DA] active:scale-[0.99]"
          >
            <span>100개 사전 열기</span>
            <ExternalLink className="h-4 w-4" />
          </a>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onQuickPreview(project)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D1D6DB] bg-white px-3 py-2.5 text-xs font-bold text-[#191F28] transition hover:border-[#3182F6] hover:text-[#3182F6] dark:border-[#2C323D] dark:bg-[#1E222B] dark:text-white dark:hover:border-[#3182F6]"
            >
              <Eye className="h-3.5 w-3.5" />
              인앱 미리보기
            </button>

            <a
              href={sanitizeHttpUrl(project.githubUrl, 'https://github.com/Kyumunhwang/ui_100')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D1D6DB] bg-white px-3 py-2.5 text-xs font-bold text-[#191F28] transition hover:border-[#191F28] dark:border-[#2C323D] dark:bg-[#1E222B] dark:text-white dark:hover:border-white"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
          </div>

          <button
            type="button"
            onClick={() => onCopyPrompt(project)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#3182F6]/30 bg-[#E8F3FF]/70 px-3 py-2.5 text-xs font-bold text-[#1B64DA] transition hover:bg-[#D5E8FF] dark:border-[#3182F6]/40 dark:bg-[#3182F6]/15 dark:text-[#60A5FA] dark:hover:bg-[#3182F6]/25"
          >
            <Copy className="h-3.5 w-3.5" />
            바이브코딩 기준 프롬프트 복사
          </button>
        </div>
      </div>
    </section>
  );
};
