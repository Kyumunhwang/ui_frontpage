import { useEffect, useRef, useState } from 'react';
import type { DemoComponentProps } from './SpinnerDemo';

interface UploadTask {
  id: string;
  name: string;
  size: string;
  progress: number;
  status: 'uploading' | 'done' | 'error' | 'cancelled';
}

const INITIAL_TASKS: UploadTask[] = [
  { id: 'f1', name: '결제영수증_스캔본.pdf', size: '2.4 MB', progress: 0, status: 'uploading' },
  { id: 'f2', name: 'QA_버그_스크린샷.png', size: '4.1 MB', progress: 0, status: 'uploading' },
  { id: 'f3', name: '로그_추출_데이터.json', size: '1.2 MB', progress: 0, status: 'uploading' },
];

export function UploadProgressDemo({ networkSpeed, forceError, onLog }: DemoComponentProps) {
  const [tasks, setTasks] = useState<UploadTask[]>(INITIAL_TASKS);
  const controllersRef = useRef<Record<string, AbortController>>({});

  const stepMs = networkSpeed === 'fast' ? 180 : 480;

  const startSingleTask = (taskId: string) => {
    controllersRef.current[taskId]?.abort();
    const controller = new AbortController();
    controllersRef.current[taskId] = controller;

    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, progress: 0, status: 'uploading' } : t))
    );

    const timer = window.setInterval(() => {
      if (controller.signal.aborted) {
        window.clearInterval(timer);
        return;
      }

      setTasks((prev) =>
        prev.map((task) => {
          if (task.id !== taskId || task.status !== 'uploading') return task;
          const next = Math.min(100, task.progress + 14);

          if (forceError && task.id === 'f2' && next >= 55) {
            window.clearInterval(timer);
            onLog(`[${task.name}] 56% 지점에서 업로드 오류 발생`, 'error');
            return { ...task, progress: 56, status: 'error' };
          }

          if (next >= 100) {
            window.clearInterval(timer);
            onLog(`[${task.name}] 업로드 완료`, 'success');
            return { ...task, progress: 100, status: 'done' };
          }

          return { ...task, progress: next };
        })
      );
    }, stepMs);

    controller.signal.addEventListener('abort', () => {
      window.clearInterval(timer);
    });
  };

  useEffect(() => {
    INITIAL_TASKS.forEach((t) => startSingleTask(t.id));
    return () => {
      Object.values(controllersRef.current).forEach((c) => c.abort());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [networkSpeed, forceError]);

  const cancelTask = (taskId: string, name: string) => {
    controllersRef.current[taskId]?.abort();
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: 'cancelled' } : t))
    );
    onLog(`[${name}] AbortController.abort() 호출 → 전송 즉시 중단`, 'warn');
  };

  const resetAll = () => {
    INITIAL_TASKS.forEach((t) => startSingleTask(t.id));
    onLog('전체 파일 업로드 재시작', 'info');
  };

  return (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#191F28]">첨부파일 업로드 (3건)</span>
          <span className="text-[11px] text-[#8B95A1]">개별 취소 · 재시도 가능</span>
        </div>

        {tasks.map((task) => (
          <div key={task.id} className="rounded-2xl border border-[#E5E8EB] bg-white p-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-[#191F28]">{task.name}</p>
                <p className="text-[11px] text-[#8B95A1]">
                  {task.size} ·{' '}
                  {task.status === 'uploading'
                    ? `${task.progress}% 전송 중`
                    : task.status === 'done'
                      ? '완료'
                      : task.status === 'cancelled'
                        ? '사용자 취소됨'
                        : '전송 실패'}
                </p>
              </div>

              {task.status === 'uploading' && (
                <button
                  type="button"
                  onClick={() => cancelTask(task.id, task.name)}
                  className="shrink-0 rounded-lg bg-[#FFF0F1] px-2.5 py-1 text-[11px] font-bold text-[#F04452]"
                >
                  취소
                </button>
              )}

              {(task.status === 'error' || task.status === 'cancelled') && (
                <button
                  type="button"
                  onClick={() => startSingleTask(task.id)}
                  className="shrink-0 rounded-lg bg-[#E8F3FF] px-2.5 py-1 text-[11px] font-bold text-[#3182F6]"
                >
                  재시도
                </button>
              )}

              {task.status === 'done' && (
                <span className="shrink-0 rounded-lg bg-[#E6F9F0] px-2 py-1 text-[11px] font-bold text-[#03B26C]">
                  완료
                </span>
              )}
            </div>

            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#F2F4F6]">
              <div
                className={`h-full rounded-full transition-all duration-200 ${
                  task.status === 'error'
                    ? 'bg-[#F04452]'
                    : task.status === 'cancelled'
                      ? 'bg-[#B0B8C1]'
                      : task.status === 'done'
                        ? 'bg-[#03B26C]'
                        : 'bg-[#3182F6]'
                }`}
                style={{ width: `${task.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={resetAll}
        className="mt-3 w-full rounded-xl bg-[#3182F6] py-3 text-xs font-bold text-white hover:bg-[#1B64DA]"
      >
        전체 업로드 다시 테스트
      </button>
    </div>
  );
}
