import { ITEMS_01_30 } from './itemsPart1';
import { ITEMS_31_65 } from './itemsPart2';
import { ITEMS_66_100 } from './itemsPart3';
import { UiNameItem } from './types';

export * from './types';

export const UI_NAMES_100: UiNameItem[] = [
  ...ITEMS_01_30,
  ...ITEMS_31_65,
  ...ITEMS_66_100,
];

export const VS_PAIR_ITEMS = UI_NAMES_100.filter((item) => item.isVsPair);
