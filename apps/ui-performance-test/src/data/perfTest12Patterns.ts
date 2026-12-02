import {
  PERF_PATTERN_META,
  type PerfCategory,
  type PerfPattern,
  type PerfPatternId,
} from './perfTest12Meta';
import { SNIPPETS_PART_A } from './perfTest12SnippetsA';
import { SNIPPETS_PART_B } from './perfTest12SnippetsB';

export type { PerfCategory, PerfPattern, PerfPatternId };

const ALL_SNIPPETS = {
  ...SNIPPETS_PART_A,
  ...SNIPPETS_PART_B,
};

export const PERF_TEST_PATTERNS: PerfPattern[] = PERF_PATTERN_META.map((meta) => ({
  ...meta,
  ...ALL_SNIPPETS[meta.id],
}));
