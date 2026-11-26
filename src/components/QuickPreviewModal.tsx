import React, { useEffect, useState } from 'react';
import { AlertCircle, ExternalLink, Github, Monitor, Smartphone, Tablet, X } from 'lucide-react';
import { ShowcaseProject } from '../data/showcaseCatalog';
import { sanitizeHttpUrl } from '../utils/urlSecurity';

interface QuickPreviewModalProps {
  project: ShowcaseProject | null;
  onClose: () => void;
}

type ViewportMode = 'desktop' | 'tablet' | 'mobile';

export const QuickPreviewModal: React.FC<QuickPreviewModalProps> = ({ project, onClose }) => {
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!project) return;
    setIsLoading(true);
    setViewport('desktop');

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const safeLiveUrl = sanitizeHttpUrl(project.liveUrl);
  const safeGithubUrl = sanitizeHttpUrl(project.githubUrl);

  const viewportWidthClass =
    viewport === 'mobile'
      ? 'w-[390px] max-w-full'
      : viewport === 'tablet'
        ? 'w-[768px] max-w-full'
        : 'w-full';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} 퀵 프리뷰`}
    >
      <div
        className="flex h-[88vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[#E5E8EB] bg-white shadow-2xl dark:border-[#2C323D] dark:bg-[#15181E]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E8EB] px-4 py-3 dark:border-[#262B35] sm:px-5">
          <div className="flex items-center gap-3">
            <div>
              <h3 className="text-sm font-bold text-[#191F28] dark:text-white sm:text-base">
                {project.title}
              </h3>
              <p className="text-xs text-[#8B95A1]">{project.liveUrl}</p>
            </div>
          </div>

          {/* Viewport Switcher */}
          <div className="hidden items-center gap-1 rounded-xl bg-[#F2F4F6] p-1 dark:bg-[#20242C] md:flex">
            <button
              type="button"
              onClick={() => setViewport('desktop')}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                viewport === 'desktop'
                  ? 'bg-white text-[#191F28] shadow-sm dark:bg-[#2C323D] dark:text-white'
                  : 'text-[#8B95A1] hover:text-[#191F28] dark:hover:text-white'
              }`}
              title="데스크톱 뷰"
            >
              <Monitor className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewport('tablet')}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                viewport === 'tablet'
                  ? 'bg-white text-[#191F28] shadow-sm dark:bg-[#2C323D] dark:text-white'
                  : 'text-[#8B95A1] hover:text-[#191F28] dark:hover:text-white'
              }`}
              title="태블릿 뷰"
            >
              <Tablet className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewport('mobile')}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                viewport === 'mobile'
                  ? 'bg-white text-[#191F28] shadow-sm dark:bg-[#2C323D] dark:text-white'
                  : 'text-[#8B95A1] hover:text-[#191F28] dark:hover:text-white'
              }`}
              title="모바일 뷰"
            >
              <Smartphone className="h-4 w-4" />
            </button>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {safeGithubUrl && (
              <a
                href={safeGithubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E8EB] px-3 py-1.5 text-xs font-semibold text-[#4E5968] hover:bg-[#F2F4F6] dark:border-[#2C323D] dark:text-[#D1D5DB] dark:hover:bg-[#232732]"
              >
                <Github className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">GitHub</span>
              </a>
            )}
            {safeLiveUrl && (
              <a
                href={safeLiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#3182F6] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1B64DA]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                새 탭에서 열기
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="미리보기 닫기"
              className="rounded-xl p-1.5 text-[#8B95A1] hover:bg-[#F2F4F6] hover:text-[#191F28] dark:hover:bg-[#232732] dark:hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Notice Bar */}
        <div className="flex items-center justify-between gap-2 bg-[#F8FAFC] px-4 py-2 text-xs text-[#4E5968] dark:bg-[#1C2028] dark:text-[#9CA3AF]">
          <div className="flex items-center gap-1.5">
            <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#3182F6]" />
            <span>
              보안 헤더(X-Frame-Options)가 설정된 사이트는 임베드 미리보기가 제한될 수 있습니다. 화면이 보이지 않으면 우측 상단 <strong>새 탭에서 열기</strong>를 클릭하세요.
            </span>
          </div>
        </div>

        {/* Iframe Container */}
        <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#F2F4F6] p-3 dark:bg-[#0B0D11]">
          {!safeLiveUrl ? (
            <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-600 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>유효한 http:// 또는 https:// URL이 아니어서 미리보기를 차단했습니다.</span>
            </div>
          ) : project.embedBlocked ? (
            <a
              href={safeLiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-[#D1D6DB] bg-white p-6 text-center transition-colors hover:border-[#3182F6] hover:bg-[#F8FAFC] dark:border-[#2C323D] dark:bg-[#181B21] dark:hover:border-[#3182F6] dark:hover:bg-[#1E222B]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F3FF] text-[#3182F6] dark:bg-[#3182F6]/20 dark:text-[#60A5FA]">
                <ExternalLink className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#191F28] dark:text-white">
                  보안 헤더(X-Frame-Options)로 인해 임베드 미리보기가 제한된 사이트입니다
                </p>
                <p className="mt-1 text-xs text-[#8B95A1]">
                  화면을 클릭하면 <strong>{project.title}</strong> 사이트가 새 창에서 열립니다.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#3182F6] px-4 py-2 text-xs font-semibold text-white">
                <ExternalLink className="h-3.5 w-3.5" />
                새 창으로 열기
              </span>
            </a>
          ) : (
            <>
              {isLoading && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-[#4E5968] shadow-md dark:bg-[#1E222B] dark:text-[#D1D5DB]">
                    <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-[#3182F6] border-t-transparent" />
                    쇼케이스 불러오는 중...
                  </div>
                </div>
              )}
              <iframe
                src={safeLiveUrl}
                title={project.title}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                referrerPolicy="no-referrer"
                onLoad={() => setIsLoading(false)}
                className={`h-full rounded-xl border border-[#E5E8EB] bg-white shadow-lg transition-all duration-300 dark:border-[#2C323D] ${viewportWidthClass}`}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};
