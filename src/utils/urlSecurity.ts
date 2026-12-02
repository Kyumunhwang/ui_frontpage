import {
  PreviewTheme,
  ShowcaseCategory,
  ShowcaseProject,
} from '../data/showcaseCatalog';

const VALID_CATEGORIES: ReadonlySet<ShowcaseCategory> = new Set([
  '피드백/알림',
  '내비게이션/화면',
  '레이아웃/스타일',
  '모션 & 모바일',
  '인증 & 보안',
  '데이터 & QA',
  '데이터/커머스/리서치',
]);

const VALID_PREVIEW_THEMES: ReadonlySet<PreviewTheme> = new Set([
  'feedback',
  'overlay-vs',
  'empty',
  'navigation',
  'menu-button',
  'search',
  'layout',
  'modern',
  'calendar',
  'chart',
  'commerce',
  'research',
  'ftue',
  'interruption',
  'number-graphics',
  'text-effect',
  'button',
  'visual-motion',
  'auth',
  'data-format',
  'loading-states',
]);

/**
 * Validates whether a URL string uses an explicit http: or https: protocol
 * with a non-empty hostname, blocking javascript:, data:, vbscript:, and file: URIs.
 */
export function isSafeHttpUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;

  try {
    const parsed = new URL(trimmed);
    const isHttpProtocol =
      parsed.protocol === 'https:' || parsed.protocol === 'http:';
    return isHttpProtocol && parsed.hostname.length > 0;
  } catch {
    return false;
  }
}

/**
 * Returns the trimmed URL if it passes http/https validation, or the fallback string otherwise.
 */
export function sanitizeHttpUrl(rawUrl: string, fallback = ''): string {
  const trimmed = rawUrl.trim();
  return isSafeHttpUrl(trimmed) ? trimmed : fallback;
}

/**
 * Validates whether a URL is either a safe http/https URL or a safe same-origin
 * sub-app relative path under /apps/ (blocking protocol-relative // and traversal ..).
 */
export function isSafeAppUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/apps/') && !trimmed.includes('..') && !trimmed.startsWith('//')) {
    return /^\/apps\/[a-zA-Z0-9/_-]*$/.test(trimmed);
  }
  return isSafeHttpUrl(trimmed);
}

/**
 * Returns the trimmed URL if it passes http/https or safe /apps/ sub-path validation.
 */
export function sanitizeAppUrl(rawUrl: string, fallback = ''): string {
  const trimmed = rawUrl.trim();
  return isSafeAppUrl(trimmed) ? trimmed : fallback;
}

function sanitizeStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === 'string')
    .map((item) => item.trim())
    .filter(Boolean);
}

/**
 * Validates and sanitizes custom showcase entries loaded from untrusted storage
 * (e.g. localStorage) so corrupted objects or unsafe URL schemes cannot enter state.
 */
export function sanitizeCustomProjects(raw: unknown): ShowcaseProject[] {
  if (!Array.isArray(raw)) return [];

  const sanitized: ShowcaseProject[] = [];

  for (const item of raw) {
    if (typeof item !== 'object' || item === null) continue;
    const record = item as Record<string, unknown>;

    if (typeof record.id !== 'string' || !record.id.trim()) continue;
    if (typeof record.title !== 'string' || !record.title.trim()) continue;
    if (typeof record.liveUrl !== 'string' || !isSafeHttpUrl(record.liveUrl)) {
      continue;
    }

    const safeGithubUrl =
      typeof record.githubUrl === 'string'
        ? sanitizeHttpUrl(record.githubUrl, '')
        : '';

    const category: ShowcaseCategory =
      typeof record.category === 'string' &&
      VALID_CATEGORIES.has(record.category as ShowcaseCategory)
        ? (record.category as ShowcaseCategory)
        : '피드백/알림';

    const previewTheme: PreviewTheme =
      typeof record.previewTheme === 'string' &&
      VALID_PREVIEW_THEMES.has(record.previewTheme as PreviewTheme)
        ? (record.previewTheme as PreviewTheme)
        : 'modern';

    const patterns = sanitizeStringArray(record.patterns);
    const keywords = sanitizeStringArray(record.keywords);

    sanitized.push({
      id: record.id.trim(),
      title: record.title.trim(),
      subtitle:
        typeof record.subtitle === 'string' && record.subtitle.trim()
          ? record.subtitle.trim()
          : 'Custom UI Pattern Lab',
      description:
        typeof record.description === 'string' && record.description.trim()
          ? record.description.trim()
          : '새로 추가한 인터랙티브 UI/UX 쇼케이스입니다.',
      category,
      liveUrl: record.liveUrl.trim(),
      githubUrl: safeGithubUrl,
      patterns: patterns.length > 0 ? patterns : ['패턴 1'],
      keywords,
      previewTheme,
      accentColor:
        typeof record.accentColor === 'string' &&
        /^#[0-9a-fA-F]{3,8}$/.test(record.accentColor.trim())
          ? record.accentColor.trim()
          : '#3182F6',
      vibePrompt:
        typeof record.vibePrompt === 'string' && record.vibePrompt.trim()
          ? record.vibePrompt.trim()
          : `React + Tailwind CSS로 ${record.title.trim()} 패턴을 구현해줘.`,
      embedBlocked:
        typeof record.embedBlocked === 'boolean'
          ? record.embedBlocked
          : undefined,
      isCustom: true,
    });
  }

  return sanitized;
}
