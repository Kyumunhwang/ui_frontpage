import { renderDemos10to12 } from './Demos10to12';
import { renderDemos13to15 } from './Demos13to15';
import { renderDemos16to18 } from './Demos16to18';

interface Part2DemosProps {
  patternId: string;
}

export function Part2Demos({ patternId }: Part2DemosProps) {
  const rendered =
    renderDemos10to12(patternId) ??
    renderDemos13to15(patternId) ??
    renderDemos16to18(patternId);

  if (!rendered) {
    return (
      <div className="rounded-xl border border-slate-700 bg-[#0B1017] p-6 text-xs text-slate-300">
        선택된 패턴({patternId})의 데모를 불러올 수 없습니다.
      </div>
    );
  }

  return <>{rendered}</>;
}
