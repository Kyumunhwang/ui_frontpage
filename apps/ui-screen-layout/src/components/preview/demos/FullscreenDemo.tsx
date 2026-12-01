import { useEffect, useState } from 'react';
import { Maximize2, Minimize2, Pause, Play } from 'lucide-react';

export function FullscreenDemo() {
  const [playing, setPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [progress, setProgress] = useState(28);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 2));
    }, 300);
    return () => window.clearInterval(timer);
  }, [playing]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullscreen]);

  const playerContent = (
    <div
      className={`relative flex flex-col justify-between overflow-hidden bg-[#191F28] text-white transition-all ${
        isFullscreen ? 'fixed inset-0 z-50 h-dvh w-screen p-6' : 'h-64 rounded-2xl p-4'
      }`}
    >
      {/* Top corner crop bracket + Exit/Expand button */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <span className="inline-block h-4 w-4 border-l-2 border-t-2 border-white/60" />
          <span className="text-[11px] font-bold text-white/80">
            {isFullscreen ? '전체 화면 재생 중 (ESC로 종료)' : '100% 몰입형 뷰'}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setIsFullscreen((v) => !v)}
          className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-white/25"
        >
          {isFullscreen ? (
            <>
              <Minimize2 className="h-3.5 w-3.5" />
              축소하기
            </>
          ) : (
            <>
              <Maximize2 className="h-3.5 w-3.5" />
              전체 화면
            </>
          )}
        </button>
      </div>

      {/* Center Play Control */}
      <div className="flex flex-col items-center justify-center">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? '일시정지' : '재생'}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/25 transition hover:scale-105 hover:bg-[#3182F6]"
        >
          {playing ? <Pause className="h-7 w-7" /> : <Play className="ml-0.5 h-7 w-7 fill-white" />}
        </button>
        <p className="mt-3 text-xs font-semibold text-white/80">
          QA마켓 티셔츠 룩북 필름 {playing ? '· 재생 중' : '· 일시정지'}
        </p>
      </div>

      {/* Bottom Progress Bar */}
      <div className="space-y-1.5">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/20">
          <div
            className="h-full rounded-full bg-[#3182F6] transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between text-[10px] text-white/60">
          <span>00:{String(Math.floor((progress / 100) * 58)).padStart(2, '0')}</span>
          <span>00:58</span>
        </div>
      </div>
    </div>
  );

  return <div className="p-4">{playerContent}</div>;
}
