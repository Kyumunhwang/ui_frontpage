import React, { useState } from 'react';
import { FolderTree, ChevronRight, ArrowLeft, CheckCircle2, XCircle } from 'lucide-react';

interface TreeNode {
  id: string;
  label: string;
  children?: TreeNode[];
}

interface TreeTask {
  id: string;
  prompt: string;
  targetNodeId: string;
  targetLabel: string;
}

const IA_TREE: TreeNode = {
  id: 'home',
  label: '홈',
  children: [
    {
      id: 'fashion',
      label: '패션',
      children: [
        { id: 'tops', label: '상의' },
        { id: 'shoes', label: '신발' },
        { id: 'outer', label: '아우터' },
      ],
    },
    {
      id: 'living',
      label: '리빙',
      children: [
        { id: 'kitchen', label: '주방' },
        { id: 'bedding', label: '침구' },
        { id: 'storage', label: '수납·정리' },
      ],
    },
  ],
};

const TASKS: TreeTask[] = [
  {
    id: 't1',
    prompt: '요리할 때 쓰는 "코팅 프라이팬"을 찾으려면 어디로 가시겠어요?',
    targetNodeId: 'kitchen',
    targetLabel: '홈 > 리빙 > 주방',
  },
  {
    id: 't2',
    prompt: '출근할 때 신을 "스니커즈 운동화"를 찾으려면 어디로 가시겠어요?',
    targetNodeId: 'shoes',
    targetLabel: '홈 > 패션 > 신발',
  },
  {
    id: 't3',
    prompt: '겨울용 "구스다운 이불"을 구매하려면 어느 메뉴를 누르시겠어요?',
    targetNodeId: 'bedding',
    targetLabel: '홈 > 리빙 > 침구',
  },
];

export const TreeTestDemo: React.FC = () => {
  const [taskIdx, setTaskIdx] = useState(0);
  const [path, setPath] = useState<TreeNode[]>([IA_TREE]);
  const [backtracks, setBacktracks] = useState(0);
  const [outcome, setOutcome] = useState<'idle' | 'direct' | 'indirect' | 'fail'>('idle');

  const task = TASKS[taskIdx];
  const current = path[path.length - 1];

  const selectNode = (node: TreeNode) => {
    const nextPath = [...path, node];
    setPath(nextPath);

    if (!node.children) {
      if (node.id === task.targetNodeId) {
        setOutcome(backtracks === 0 ? 'direct' : 'indirect');
      } else {
        setOutcome('fail');
      }
    }
  };

  const goBack = () => {
    if (path.length <= 1 || outcome !== 'idle') return;
    setBacktracks((b) => b + 1);
    setPath((prev) => prev.slice(0, -1));
  };

  const resetTask = (nextIdx = taskIdx) => {
    setTaskIdx(nextIdx);
    setPath([IA_TREE]);
    setBacktracks(0);
    setOutcome('idle');
  };

  return (
    <div className="space-y-3">
      {/* Task Selector */}
      <div className="flex gap-1.5">
        {TASKS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            onClick={() => resetTask(i)}
            className={`flex-1 py-1.5 rounded-xl text-xs font-bold border transition-all ${
              taskIdx === i
                ? 'border-[#3182F6] bg-[#E8F3FF] text-[#3182F6]'
                : 'border-[#E5E8EB] bg-white text-[#4E5968]'
            }`}
          >
            과업 {i + 1}
          </button>
        ))}
      </div>

      {/* Prompt Card */}
      <div className="rounded-2xl bg-[#E8F3FF] border border-[#D1E4FF] p-3.5 space-y-1">
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#3182F6]">
          <FolderTree className="w-3.5 h-3.5" />
          트리 테스트 과업 (디자인 힌트 배제)
        </div>
        <p className="text-[13px] font-bold text-[#191F28] leading-snug">
          {task.prompt}
        </p>
      </div>

      {/* Pure Text IA Navigation */}
      <div className="rounded-3xl bg-white border border-[#E5E8EB] p-4 shadow-card space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 text-xs text-[#8B95A1] flex-wrap">
            {path.map((node, i) => (
              <React.Fragment key={node.id}>
                {i > 0 && <ChevronRight className="w-3 h-3" />}
                <span
                  className={
                    i === path.length - 1
                      ? 'font-bold text-[#3182F6]'
                      : 'font-medium text-[#4E5968]'
                  }
                >
                  {node.label}
                </span>
              </React.Fragment>
            ))}
          </div>

          {path.length > 1 && outcome === 'idle' && (
            <button
              type="button"
              onClick={goBack}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#4E5968] hover:text-[#191F28]"
            >
              <ArrowLeft className="w-3 h-3" />
              상위로
            </button>
          )}
        </div>

        {outcome === 'idle' ? (
          <div className="space-y-2">
            {current.children?.map((child) => (
              <button
                key={child.id}
                type="button"
                onClick={() => selectNode(child)}
                className="w-full flex items-center justify-between px-4 py-3 rounded-2xl bg-[#F9FAFB] hover:bg-[#E8F3FF] border border-[#E5E8EB] hover:border-[#3182F6] text-xs font-semibold text-[#191F28] transition-all"
              >
                <span>{child.label}</span>
                <ChevronRight className="w-4 h-4 text-[#8B95A1]" />
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            <div
              className={`rounded-2xl p-3.5 flex items-start gap-2.5 text-xs ${
                outcome === 'fail'
                  ? 'bg-rose-50 text-rose-700 border border-rose-200'
                  : 'bg-[#E8F3FF] text-[#1B64DA] border border-[#D1E4FF]'
              }`}
            >
              {outcome === 'fail' ? (
                <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
              ) : (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              )}
              <div className="space-y-1">
                <div className="font-bold">
                  {outcome === 'direct' && '직행 성공 (Direct Success)!'}
                  {outcome === 'indirect' &&
                    `간접 성공 (Indirect Success · 되돌아가기 ${backtracks}회)`}
                  {outcome === 'fail' && '탐색 실패 (다른 하위 메뉴를 선택했습니다)'}
                </div>
                <div>정답 경로: {task.targetLabel}</div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => resetTask(taskIdx)}
              className="w-full py-2.5 rounded-xl bg-[#191F28] text-white text-xs font-semibold hover:bg-[#333D4B]"
            >
              현재 과업 다시 테스트하기
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
