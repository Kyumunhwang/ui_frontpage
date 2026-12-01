import React, { useRef, useState } from 'react';
import { Flame, Eye, EyeOff, RotateCcw, MousePointerClick } from 'lucide-react';

interface HeatPoint {
  id: number;
  x: number;
  y: number;
  zone: 'valid' | 'dead';
  timestamp: number;
}

const INITIAL_POINTS: HeatPoint[] = [
  { id: 1, x: 28, y: 17, zone: 'valid', timestamp: 1000 },
  { id: 2, x: 30, y: 19, zone: 'valid', timestamp: 1200 },
  { id: 3, x: 52, y: 48, zone: 'dead', timestamp: 1500 },
  { id: 4, x: 25, y: 84, zone: 'valid', timestamp: 1800 },
];

export const HeatmapDemo: React.FC = () => {
  const [points, setPoints] = useState<HeatPoint[]>(INITIAL_POINTS);
  const [showHeat, setShowHeat] = useState(true);
  const [showPins, setShowPins] = useState(false);
  const [rageCount, setRageCount] = useState(0);
  const surfaceRef = useRef<HTMLDivElement>(null);

  const handleCanvasClick = (
    e: React.MouseEvent,
    zone: 'valid' | 'dead' = 'dead'
  ) => {
    e.stopPropagation();
    if (!surfaceRef.current) return;
    const rect = surfaceRef.current.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    const now = Date.now();

    const nearbyRecent = points.filter(
      (p) =>
        now - p.timestamp < 1400 &&
        Math.hypot(p.x - x, p.y - y) < 12
    );
    if (nearbyRecent.length >= 2) {
      setRageCount((r) => r + 1);
    }

    setPoints((prev) => [
      ...prev,
      { id: now + Math.random(), x, y, zone, timestamp: now },
    ]);
  };

  const deadClicks = points.filter((p) => p.zone === 'dead').length;

  return (
    <div className="space-y-3 select-none">
      {/* Control Strip */}
      <div className="rounded-2xl bg-white border border-[#E5E8EB] p-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-bold text-[#191F28]">
          <Flame className="w-4 h-4 text-orange-500" />
          화면 아무 곳이나 클릭해 히트맵 기록
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowHeat((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${
              showHeat
                ? 'border-[#3182F6] bg-[#E8F3FF] text-[#3182F6]'
                : 'border-[#E5E8EB] text-[#4E5968]'
            }`}
          >
            {showHeat ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
            열지도
          </button>
          <button
            type="button"
            onClick={() => setShowPins((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${
              showPins
                ? 'border-[#3182F6] bg-[#E8F3FF] text-[#3182F6]'
                : 'border-[#E5E8EB] text-[#4E5968]'
            }`}
          >
            <MousePointerClick className="w-3 h-3" />
            좌표 핀
          </button>
          <button
            type="button"
            onClick={() => {
              setPoints(INITIAL_POINTS);
              setRageCount(0);
            }}
            className="p-1.5 rounded-lg border border-[#E5E8EB] text-[#4E5968] hover:bg-[#F9FAFB]"
            title="초기화"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Interactive Surface */}
      <div
        ref={surfaceRef}
        onClick={(e) => handleCanvasClick(e, 'dead')}
        className="relative rounded-3xl bg-white border border-[#E5E8EB] p-4 shadow-card space-y-3 overflow-hidden cursor-crosshair"
      >
        {/* Top Search Bar (Valid CTA) */}
        <div
          onClick={(e) => handleCanvasClick(e, 'valid')}
          className="h-10 rounded-xl bg-[#F2F4F6] px-3.5 flex items-center justify-between text-xs text-[#4E5968] hover:ring-1 hover:ring-[#3182F6]"
        >
          <span>상품명, 브랜드를 검색해 보세요</span>
          <span className="text-[10px] font-bold text-[#3182F6]">검색</span>
        </div>

        {/* Non-clickable Banner (Dead Click Trap) */}
        <div
          onClick={(e) => handleCanvasClick(e, 'dead')}
          className="rounded-2xl bg-[#F9FAFB] border border-[#E5E8EB] p-4 space-y-1"
        >
          <span className="text-[10px] font-bold text-[#8B95A1]">
            비활성 배너 (Dead Click 감지 영역)
          </span>
          <div className="text-sm font-bold text-[#191F28]">
            이번 주 인기 리빙 특가 모음
          </div>
          <p className="text-[11px] text-[#4E5968]">
            버튼처럼 보이지만 링크가 없는 영역을 사용자가 누르는지 확인합니다.
          </p>
        </div>

        {/* Action Buttons (Valid CTAs) */}
        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={(e) => handleCanvasClick(e, 'valid')}
            className="flex-1 py-2.5 rounded-xl bg-[#3182F6] text-white text-xs font-bold"
          >
            바로 구매하기
          </button>
          <button
            type="button"
            onClick={(e) => handleCanvasClick(e, 'valid')}
            className="px-4 py-2.5 rounded-xl bg-[#F2F4F6] text-[#4E5968] text-xs font-bold"
          >
            찜하기
          </button>
        </div>

        {/* Heatmap Overlay */}
        {showHeat && (
          <div className="pointer-events-none absolute inset-0">
            {points.map((pt) => (
              <div
                key={pt.id}
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  left: `${pt.x}%`,
                  top: `${pt.y}%`,
                  width: '76px',
                  height: '76px',
                  background:
                    'radial-gradient(circle, rgba(239,68,68,0.62) 0%, rgba(251,146,60,0.34) 42%, rgba(250,204,21,0) 75%)',
                }}
              />
            ))}
          </div>
        )}

        {/* Coordinate Pin Overlay */}
        {showPins && (
          <div className="pointer-events-none absolute inset-0">
            {points.map((pt) => (
              <div
                key={pt.id}
                className={`absolute w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white shadow-xs ${
                  pt.zone === 'valid' ? 'bg-[#3182F6]' : 'bg-rose-500'
                }`}
                style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Live Metrics Summary */}
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="rounded-2xl bg-white border border-[#E5E8EB] p-2.5">
          <div className="text-[10px] text-[#8B95A1]">누적 클릭</div>
          <div className="text-xs font-bold text-[#191F28] tabular-nums">
            {points.length}회
          </div>
        </div>
        <div className="rounded-2xl bg-white border border-[#E5E8EB] p-2.5">
          <div className="text-[10px] text-[#8B95A1]">비활성 오클릭</div>
          <div className="text-xs font-bold text-rose-500 tabular-nums">
            {deadClicks}회
          </div>
        </div>
        <div className="rounded-2xl bg-white border border-[#E5E8EB] p-2.5">
          <div className="text-[10px] text-[#8B95A1]">분노 클릭(연타)</div>
          <div className="text-xs font-bold text-orange-500 tabular-nums">
            {rageCount}회
          </div>
        </div>
      </div>
    </div>
  );
};
