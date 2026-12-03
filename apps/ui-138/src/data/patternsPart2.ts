import { THEME_10_TO_12_PATTERNS } from './part2/theme10to12';
import { THEME_13_TO_15_PATTERNS } from './part2/theme13to15';
import { THEME_16_TO_18_PATTERNS } from './part2/theme16to18';
import type { MotionPattern } from './types';

/**
 * Step 2: Themes 10 ~ 18 (70 patterns)
 * Combined with PATTERNS_PART1 (68 patterns) = 138 total patterns across 18 themes.
 */
export const PATTERNS_PART2: MotionPattern[] = [
  ...THEME_10_TO_12_PATTERNS,
  ...THEME_13_TO_15_PATTERNS,
  ...THEME_16_TO_18_PATTERNS,
];
