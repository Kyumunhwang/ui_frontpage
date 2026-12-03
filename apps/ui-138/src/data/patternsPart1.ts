import { THEME_01_TO_03_PATTERNS } from './part1/theme01to03';
import { THEME_04_TO_06_PATTERNS } from './part1/theme04to06';
import { THEME_07_TO_09_PATTERNS } from './part1/theme07to09';
import type { MotionPattern } from './types';

export const PATTERNS_PART1: MotionPattern[] = [
  ...THEME_01_TO_03_PATTERNS,
  ...THEME_04_TO_06_PATTERNS,
  ...THEME_07_TO_09_PATTERNS,
];
