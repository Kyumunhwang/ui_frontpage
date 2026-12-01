import { ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface DemoProps {
  compact?: boolean;
}

const HIERARCHY = [
  {
    label: '홈',
    title: '전체 카테고리',
    children: ['상의', '아우터', '팬츠'],
  },
  {
    label: '상의',
    title: '상의 카테고리',
    children: ['티셔츠', '니트/스웨터', '셔츠'],
  },
  {
    label: '티셔츠',
    title: '코튼 오버핏 반팔 티셔츠',
    children: [],
  },
];

export function BreadcrumbDemo({ compact = false }: DemoProps) {
  const [depth, setDepth] = useState(3);
  const currentTrail = HIERARCHY.slice(0, depth);
  const currentNode = currentTrail[currentTrail.length - 1];

  return (
    <div
      className={`mx-auto flex w-full max-w-[320px] flex-col justify-between overflow-hidden rounded-2xl border border-[#191F28]/15 bg-white p-3.5 shadow-xs ${
        compact ? 'h-[195px]' : 'h-[240px]'
      }`}
    >
      {/* Breadcrumb Bar matching navigation.png: 홈 > 상의 > 티셔츠 */}
      <nav aria-label="현재 위치 경로" className="rounded-xl bg-[#F9FAFB] px-3 py-2.5">
        <ol className="flex flex-wrap items-center gap-1 text-[13px]">
          {currentTrail.map((node, idx) => {
            const isLast = idx === currentTrail.length - 1;
            return (
              <li key={node.label} className="flex items-center gap-1">
                {idx > 0 && (
                  <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-[#B0B8C1]" />
                )}
                {isLast ? (
                  <span aria-current="page" className="font-bold text-[#191F28]">
                    {node.label}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setDepth(idx + 1)}
                    className="font-bold text-[#3182F6] transition-colors hover:underline"
                  >
                    {node.label}
                  </button>
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Current Level Preview */}
      <div className="my-auto space-y-2 pt-2">
        <p className="text-[11px] font-semibold text-[#8B95A1]">지금 위치까지 경로 ({depth}단계)</p>
        <p className="text-[14px] font-bold text-[#191F28]">{currentNode.title}</p>

        {currentNode.children.length > 0 ? (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {currentNode.children.map((child, idx) => (
              <button
                key={child}
                type="button"
                onClick={() => {
                  if (idx === 0 && depth < 3) setDepth(depth + 1);
                }}
                className={`rounded-lg border px-2.5 py-1 text-[11.5px] font-semibold transition-colors ${
                  idx === 0
                    ? 'border-[#3182F6]/30 bg-[#EEF5FF] text-[#3182F6] hover:bg-[#DCEBFE]'
                    : 'border-[#E5E8EB] bg-white text-[#8B95A1]'
                }`}
              >
                {child} {idx === 0 ? '→' : ''}
              </button>
            ))}
          </div>
        ) : (
          <p className="text-[11.5px] text-[#4E5968]">
            상위 경로(&lsquo;홈&rsquo; 또는 &lsquo;상의&rsquo;)를 클릭해 바로 이동해 보세요.
          </p>
        )}
      </div>

      <div className="text-right text-[10.5px] font-medium text-[#8B95A1]">
        {depth < 3 ? '파란 칩을 누르면 하위 경로로 내려갑니다' : '상위 경로 클릭 시 즉시 복귀'}
      </div>
    </div>
  );
}
