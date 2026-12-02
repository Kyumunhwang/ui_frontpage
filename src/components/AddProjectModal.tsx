import React, { useMemo, useState } from 'react';
import { AlertCircle, Check, Code2, Copy, Plus, X } from 'lucide-react';
import { ShowcaseCategory, ShowcaseProject } from '../data/showcaseCatalog';
import { isSafeHttpUrl, sanitizeHttpUrl } from '../utils/urlSecurity';

interface AddProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProject: (project: ShowcaseProject) => void;
}

const CATEGORIES: ShowcaseCategory[] = [
  '피드백/알림',
  '내비게이션/화면',
  '레이아웃/스타일',
  '모션 & 모바일',
  '인증 & 보안',
  '데이터 & QA',
  '데이터/커머스/리서치',
];

export const AddProjectModal: React.FC<AddProjectModalProps> = ({
  isOpen,
  onClose,
  onAddProject,
}) => {
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState<ShowcaseCategory>('피드백/알림');
  const [description, setDescription] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [patternsInput, setPatternsInput] = useState('');
  const [vibePrompt, setVibePrompt] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);
  const [urlError, setUrlError] = useState<string | null>(null);

  const generatedProject = useMemo<ShowcaseProject>(() => {
    const slug = (title || 'new-showcase')
      .toLowerCase()
      .replace(/[^a-z0-9가-힣]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const patterns = patternsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    return {
      id: `${slug || 'custom'}-${Date.now().toString().slice(-4)}`,
      title: title.trim() || '새 UI 쇼케이스',
      subtitle: subtitle.trim() || 'Custom UI Pattern Lab',
      description: description.trim() || '새로 추가한 인터랙티브 UI/UX 쇼케이스입니다.',
      category,
      liveUrl: sanitizeHttpUrl(liveUrl, 'https://example.onrender.com'),
      githubUrl: sanitizeHttpUrl(githubUrl, 'https://github.com/Kyumunhwang'),
      patterns: patterns.length > 0 ? patterns : ['패턴 1', '패턴 2', '패턴 3'],
      keywords: patterns,
      previewTheme: 'modern',
      accentColor: '#3182F6',
      vibePrompt:
        vibePrompt.trim() ||
        `React + Tailwind CSS로 ${title.trim() || '새 UI'} 패턴을 Toss 스타일로 구현해줘.`,
      isCustom: true,
    };
  }, [title, subtitle, category, description, liveUrl, githubUrl, patternsInput, vibePrompt]);

  const exportedCode = useMemo(() => {
    const clean = { ...generatedProject };
    delete clean.isCustom;
    return JSON.stringify(clean, null, 2);
  }, [generatedProject]);

  if (!isOpen) return null;

  const handleClose = () => {
    setUrlError(null);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !liveUrl.trim()) return;

    if (!isSafeHttpUrl(liveUrl)) {
      setUrlError('라이브 URL은 http:// 또는 https:// 로 시작하는 유효한 주소여야 합니다.');
      return;
    }

    if (githubUrl.trim() && !isSafeHttpUrl(githubUrl)) {
      setUrlError('GitHub URL은 http:// 또는 https:// 로 시작하는 유효한 주소여야 합니다.');
      return;
    }

    setUrlError(null);
    onAddProject(generatedProject);
    setTitle('');
    setSubtitle('');
    setDescription('');
    setLiveUrl('');
    setGithubUrl('');
    setPatternsInput('');
    setVibePrompt('');
    onClose();
  };

  const handleCopyCode = async () => {
    await navigator.clipboard.writeText(exportedCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="새 라이브러리 추가"
    >
      <div
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#E5E8EB] bg-white shadow-2xl dark:border-[#2C323D] dark:bg-[#15181E]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E5E8EB] px-6 py-4 dark:border-[#262B35]">
          <div>
            <h2 className="text-lg font-bold text-[#191F28] dark:text-white">
              새 쇼케이스 라이브러리 추가
            </h2>
            <p className="text-xs text-[#8B95A1]">
              현재 포털에 즉시 등록하고, 영구 반영용 `showcaseCatalog.ts` 코드도 복사할 수 있습니다.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="닫기"
            className="rounded-xl p-1.5 text-[#8B95A1] hover:bg-[#F2F4F6] hover:text-[#191F28] dark:hover:bg-[#232732] dark:hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 space-y-4 overflow-y-auto p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#4E5968] dark:text-[#D1D5DB]">
                프로젝트명 *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="예: 폼 입력 & 검증 패턴"
                className="w-full rounded-xl border border-[#E5E8EB] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#191F28] focus:border-[#3182F6] focus:bg-white focus:outline-none dark:border-[#2C323D] dark:bg-[#1E222B] dark:text-white"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#4E5968] dark:text-[#D1D5DB]">
                영문 서브타이틀
              </label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="예: Form & Validation Lab"
                className="w-full rounded-xl border border-[#E5E8EB] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#191F28] focus:border-[#3182F6] focus:bg-white focus:outline-none dark:border-[#2C323D] dark:bg-[#1E222B] dark:text-white"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#4E5968] dark:text-[#D1D5DB]">
                카테고리
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ShowcaseCategory)}
                className="w-full rounded-xl border border-[#E5E8EB] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#191F28] focus:border-[#3182F6] focus:bg-white focus:outline-none dark:border-[#2C323D] dark:bg-[#1E222B] dark:text-white"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#4E5968] dark:text-[#D1D5DB]">
                라이브 URL *
              </label>
              <input
                type="url"
                required
                value={liveUrl}
                onChange={(e) => {
                  setLiveUrl(e.target.value);
                  if (urlError) setUrlError(null);
                }}
                placeholder="https://my-ui-lab.onrender.com"
                className="w-full rounded-xl border border-[#E5E8EB] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#191F28] focus:border-[#3182F6] focus:bg-white focus:outline-none dark:border-[#2C323D] dark:bg-[#1E222B] dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#4E5968] dark:text-[#D1D5DB]">
              GitHub 저장소 URL
            </label>
            <input
              type="url"
              value={githubUrl}
              onChange={(e) => {
                setGithubUrl(e.target.value);
                if (urlError) setUrlError(null);
              }}
              placeholder="https://github.com/Kyumunhwang/..."
              className="w-full rounded-xl border border-[#E5E8EB] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#191F28] focus:border-[#3182F6] focus:bg-white focus:outline-none dark:border-[#2C323D] dark:bg-[#1E222B] dark:text-white"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#4E5968] dark:text-[#D1D5DB]">
              세부 패턴 키워드 (쉼표로 구분)
            </label>
            <input
              type="text"
              value={patternsInput}
              onChange={(e) => setPatternsInput(e.target.value)}
              placeholder="예: 텍스트 필드, 비밀번호 토글, OTP 입력, 스텝 폼, 파일 드롭존"
              className="w-full rounded-xl border border-[#E5E8EB] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#191F28] focus:border-[#3182F6] focus:bg-white focus:outline-none dark:border-[#2C323D] dark:bg-[#1E222B] dark:text-white"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#4E5968] dark:text-[#D1D5DB]">
              설명
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="이 쇼케이스가 다루는 핵심 UI/UX 패턴을 한 줄로 설명하세요."
              className="w-full rounded-xl border border-[#E5E8EB] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#191F28] focus:border-[#3182F6] focus:bg-white focus:outline-none dark:border-[#2C323D] dark:bg-[#1E222B] dark:text-white"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#4E5968] dark:text-[#D1D5DB]">
              바이브코딩 프롬프트 템플릿
            </label>
            <textarea
              rows={2}
              value={vibePrompt}
              onChange={(e) => setVibePrompt(e.target.value)}
              placeholder="AI 에이전트에게 바로 붙여넣을 프롬프트 문장을 입력하세요."
              className="w-full rounded-xl border border-[#E5E8EB] bg-[#F8FAFC] px-3.5 py-2 text-sm text-[#191F28] focus:border-[#3182F6] focus:bg-white focus:outline-none dark:border-[#2C323D] dark:bg-[#1E222B] dark:text-white"
            />
          </div>

          {/* Code Export Preview */}
          <div className="rounded-xl border border-[#E5E8EB] bg-[#F8FAFC] p-3 dark:border-[#2C323D] dark:bg-[#101217]">
            <div className="mb-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4E5968] dark:text-[#D1D5DB]">
                <Code2 className="h-3.5 w-3.5 text-[#3182F6]" />
                showcaseCatalog.ts 내보내기 코드
              </span>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-[#4E5968] shadow-sm hover:text-[#3182F6] dark:bg-[#1E222B] dark:text-[#D1D5DB]"
              >
                {copiedCode ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                {copiedCode ? '복사됨' : '코드 복사'}
              </button>
            </div>
            <pre className="max-h-28 overflow-auto text-[11px] leading-relaxed text-[#4E5968] dark:text-[#9CA3AF]">
              {exportedCode}
            </pre>
          </div>

          {urlError && (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-600 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{urlError}</span>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="rounded-xl border border-[#E5E8EB] px-4 py-2.5 text-sm font-semibold text-[#4E5968] hover:bg-[#F2F4F6] dark:border-[#2C323D] dark:text-[#D1D5DB] dark:hover:bg-[#232732]"
            >
              취소
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#3182F6] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1B64DA]"
            >
              <Plus className="h-4 w-4" />
              포털에 바로 추가
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
