import React from 'react';
import { PatternId } from '../../../data/modernPatterns';
import { DemoProps } from './types';
import { WhiteSpaceDemo } from './WhiteSpaceDemo';
import { RoundedCornersDemo } from './RoundedCornersDemo';
import { BigTypeDemo } from './BigTypeDemo';
import { OneAccentColorDemo } from './OneAccentColorDemo';
import { SoftShadowDemo } from './SoftShadowDemo';
import { HairlineDividerDemo } from './HairlineDividerDemo';
import { CardLayoutDemo } from './CardLayoutDemo';
import { NeutralGraysDemo } from './NeutralGraysDemo';
import { DarkModeDemo } from './DarkModeDemo';

export const DEMO_MAP: Record<PatternId, React.FC<DemoProps>> = {
  '01': WhiteSpaceDemo,
  '02': RoundedCornersDemo,
  '03': BigTypeDemo,
  '04': OneAccentColorDemo,
  '05': SoftShadowDemo,
  '06': HairlineDividerDemo,
  '07': CardLayoutDemo,
  '08': NeutralGraysDemo,
  '09': DarkModeDemo,
};
