import React, { useEffect, useState } from 'react';
import {
  Smartphone,
  Monitor,
  RotateCcw,
  Lightbulb,
  Target,
  BarChart3,
} from 'lucide-react';
import { ResearchPattern } from '../../data/researchPatterns';

interface DeviceFrameProps {
  pattern: ResearchPattern;
  children: React.ReactNode;
  onReset: () => void;
}

export const DeviceFrame: React.FC<DeviceFrameProps> = ({
  pattern,
  children,
  onReset,
}) => {
  const [frameMode, setFrameMode] = useState<'mobile' | 'web'>(
    pattern.recommendedFrame
  );
  const [guideOpen, setGuideOpen] = useState(true);

  useEffect(() => {
    setFrameMode(pattern.recommendedFrame);
  }, [pattern.id, pattern.recommendedFrame]);

  return (
    <div className="flex flex-col h-full min-w-0">
      {/* Top Pattern Summary & Controls */}
      <div className="bg-white border-b border-[#E5E8EB] px-5 py-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold text-[#3182F6] bg-[#E8F3FF] px-2.5 py-0.5 rounded-full">
                {pattern.number} · {pattern.category}
              </span>
              <span className="text-xs font-medium text-[#8B95A1]">
                {pattern.englishTitle}
              </span>
            </div>
            <h2 className="text-xl font-bold text-[#191F28] tracking-tight mt-1">
              {pattern.title}
            </h2>
            <p className="text-[13px] text-[#4E5968] mt-0.5">{pattern.tagline}</p>
          </div>

          {/* Frame Mode & Reset Controls */}
          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-xl bg-[#F2F4F6] p-1">
              <button
                type="button"
                onClick={() => setFrameMode('mobile')}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  frameMode === 'mobile'
                    ? 'bg-white text-[#191F28] shadow-xs'
                    : 'text-[#8B95A1] hover:text-[#4E5968]'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                모바일
              </button>
              <button
                type="button"
                onClick={() => setFrameMode('web')}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  frameMode === 'web'
                    ? 'bg-white text-[#191F28] shadow-xs'
                    : 'text-[#8B95A1] hover:text-[#4E5968]'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                웹 화면
              </button>
            </div>

            <button
              type="button"
              onClick={onReset}
              title="데모 상태 초기화"
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E5E8EB] bg-white hover:bg-[#F9FAFB] text-xs font-semibold text-[#4E5968] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              초기화
            </button>
          </div>
        </div>

        {/* Collapsible UX Research Context Drawer */}
        <div className="mt-3 pt-3 border-t border-[#F2F4F6]">
          <button
            type="button"
            onClick={() => setGuideOpen((v) => !v)}
            className="text-xs font-semibold text-[#3182F6] hover:text-[#1B64DA] flex items-center gap-1.5"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            {guideOpen ? '언제 쓸까 & UX 리서치 가이드 접기' : '언제 쓸까 & UX 리서치 가이드 보기'}
          </button>

          {guideOpen && (
            <div className="mt-2.5 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-[#F9FAFB] border border-[#E5E8EB] p-3 space-y-1.5">
                <div className="flex items-center gap-1.5 font-bold text-[#191F28]">
                  <Target className="w-3.5 h-3.5 text-[#3182F6]" />
                  언제 쓸까?
                </div>
                <ul className="space-y-1 text-[#4E5968] leading-relaxed list-disc pl-4">
                  {pattern.whenToUse.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-[#F9FAFB] border border-[#E5E8EB] p-3 space-y-2">
                <div>
                  <div className="flex items-center gap-1.5 font-bold text-[#191F28] mb-1">
                    <Lightbulb className="w-3.5 h-3.5 text-[#3182F6]" />
                    구현 UX 가이드
                  </div>
                  <ul className="space-y-1 text-[#4E5968] leading-relaxed list-disc pl-4">
                    {pattern.uxGuidelines.slice(0, 2).map((tip) => (
                      <li key={tip}>{tip}</li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center gap-1.5 flex-wrap pt-1 border-t border-[#E5E8EB]">
                  <BarChart3 className="w-3.5 h-3.5 text-[#3182F6] shrink-0" />
                  {pattern.keyMetrics.map((metric) => (
                    <span
                      key={metric}
                      className="px-2 py-0.5 rounded-md bg-white border border-[#E5E8EB] text-[11px] font-semibold text-[#4E5968]"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Live Preview Stage */}
      <div className="flex-1 overflow-y-auto p-5 sm:p-6 flex items-start justify-center bg-[#F2F4F6]">
        {frameMode === 'mobile' ? (
          <div className="w-full max-w-[390px] rounded-[40px] bg-[#191F28] p-3 shadow-device border border-[#333D4B]">
            {/* Mobile Notch & Status Bar */}
            <div className="bg-white rounded-[30px] overflow-hidden flex flex-col min-h-[580px]">
              <div className="px-6 pt-3 pb-2 flex items-center justify-between bg-white border-b border-[#F2F4F6]">
                <span className="text-[11px] font-bold text-[#191F28] tabular-nums">
                  9:41
                </span>
                <div className="w-20 h-4 rounded-full bg-[#191F28]" />
                <div className="flex items-center gap-1">
                  <span className="w-2.5 h-2 rounded-xs bg-[#191F28]" />
                  <span className="w-4 h-2 rounded-xs border border-[#191F28] p-[1px] flex">
                    <span className="w-full bg-[#191F28] rounded-[1px]" />
                  </span>
                </div>
              </div>

              {/* Interactive Demo Content */}
              <div className="flex-1 bg-[#F2F4F6] p-4 overflow-y-auto">
                {children}
              </div>

              {/* Home Indicator */}
              <div className="py-2.5 bg-white flex justify-center border-t border-[#F2F4F6]">
                <div className="w-28 h-1 rounded-full bg-[#D1D6DB]" />
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full max-w-[660px] rounded-2xl bg-white border border-[#E5E8EB] shadow-device overflow-hidden">
            {/* Browser Chrome */}
            <div className="px-4 py-2.5 bg-[#F9FAFB] border-b border-[#E5E8EB] flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
              </div>
              <div className="flex-1 bg-white border border-[#E5E8EB] rounded-lg px-3 py-1 text-[11px] text-[#8B95A1] font-medium truncate">
                https://app.product-research.kr/demo/{pattern.id}
              </div>
            </div>

            {/* Browser Viewport */}
            <div className="bg-[#F2F4F6] p-4 sm:p-5">{children}</div>
          </div>
        )}
      </div>
    </div>
  );
};
