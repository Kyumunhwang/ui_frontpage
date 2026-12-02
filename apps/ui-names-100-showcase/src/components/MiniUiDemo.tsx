import React from 'react';
import { DemoPart1 } from './demos/DemosPart1';
import { DemoPart2 } from './demos/DemosPart2';
import { DemoPart3 } from './demos/DemosPart3';

interface MiniUiDemoProps {
  num: number;
}

export const MiniUiDemo: React.FC<MiniUiDemoProps> = ({ num }) => {
  if (num <= 30) return <DemoPart1 num={num} />;
  if (num <= 65) return <DemoPart2 num={num} />;
  return <DemoPart3 num={num} />;
};
