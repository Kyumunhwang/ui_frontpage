import { renderDemos01to03 } from './Demos01to03';
import { renderDemos04to06 } from './Demos04to06';
import { renderDemos07to09 } from './Demos07to09';

interface Part1DemosProps {
  patternId: string;
}

export function Part1Demos({ patternId }: Part1DemosProps) {
  const rendered =
    renderDemos01to03(patternId) ??
    renderDemos04to06(patternId) ??
    renderDemos07to09(patternId);

  if (!rendered) {
    return (
      <div className="rounded-xl border border-slate-700 bg-[#0B1017] p-6 text-xs text-slate-300">
        선택된 패턴({patternId})의 데모를 불러올 수 없습니다.
      </div>
    );
  }

  return <>{rendered}</>;
}
