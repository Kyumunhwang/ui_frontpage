import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Smartphone,
  Monitor,
  Wifi,
  BatteryFull,
} from 'lucide-react';
import type { OnboardingPattern, PatternId } from '../../data/onboardingPatterns';
import { SplashScreenDemo } from './demos/SplashScreenDemo';
import { OnboardingDemo } from './demos/OnboardingDemo';
import { PermissionRequestDemo } from './demos/PermissionRequestDemo';
import { CoachMarkDemo } from './demos/CoachMarkDemo';
import { SocialLoginDemo } from './demos/SocialLoginDemo';
import { TermsAgreementDemo } from './demos/TermsAgreementDemo';
import { ProfileSetupDemo } from './demos/ProfileSetupDemo';
import { SkeletonDemo } from './demos/SkeletonDemo';
import { WelcomeScreenDemo } from './demos/WelcomeScreenDemo';

interface DeviceFrameProps {
  pattern: OnboardingPattern;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  onJumpTo: (id: PatternId) => void;
}

export function DeviceFrame({
  pattern,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
  onJumpTo,
}: DeviceFrameProps) {
  const [replaySeed, setReplaySeed] = useState(0);
  const [surface, setSurface] = useState<'mobile' | 'web'>('mobile');

  const renderDemo = () => {
    switch (pattern.id) {
      case 'splash':
        return <SplashScreenDemo onNextPattern={() => onJumpTo('onboarding')} />;
      case 'onboarding':
        return <OnboardingDemo onNextPattern={() => onJumpTo('permission')} />;
      case 'permission':
        return <PermissionRequestDemo onNextPattern={() => onJumpTo('coach-mark')} />;
      case 'coach-mark':
        return <CoachMarkDemo onNextPattern={() => onJumpTo('social-login')} />;
      case 'social-login':
        return <SocialLoginDemo onNextPattern={() => onJumpTo('terms')} />;
      case 'terms':
        return <TermsAgreementDemo onNextPattern={() => onJumpTo('profile')} />;
      case 'profile':
        return <ProfileSetupDemo onNextPattern={() => onJumpTo('skeleton')} />;
      case 'skeleton':
        return <SkeletonDemo onNextPattern={() => onJumpTo('welcome')} />;
      case 'welcome':
        return <WelcomeScreenDemo onRestartFlow={() => onJumpTo('splash')} />;
    }
  };

  return (
    <div className="flex h-full flex-col">
      {/* Pattern Title & Toolbar */}
      <div className="flex flex-wrap items-start justify-between gap-3 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-[#3182F6] px-2 py-0.5 text-xs font-extrabold text-white">
              {pattern.number}
            </span>
            <h2 className="text-xl font-extrabold tracking-tight text-[#191F28]">
              {pattern.title}
            </h2>
            <span className="text-xs font-semibold text-[#8B95A1]">{pattern.englishTitle}</span>
            <span className="hidden rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#4E5968] ring-1 ring-[#E5E8EB] sm:inline-flex">
              {pattern.stage}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[#4E5968]">{pattern.summary}</p>
        </div>

        {/* Preview Controls */}
        <div className="flex items-center gap-1.5">
          <div className="flex rounded-xl bg-white p-1 ring-1 ring-[#E5E8EB]">
            <button
              type="button"
              onClick={() => setSurface('mobile')}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                surface === 'mobile' ? 'bg-[#3182F6] text-white' : 'text-[#4E5968] hover:text-[#191F28]'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              모바일
            </button>
            <button
              type="button"
              onClick={() => setSurface('web')}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                surface === 'web' ? 'bg-[#3182F6] text-white' : 'text-[#4E5968] hover:text-[#191F28]'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
              웹 카드
            </button>
          </div>

          <button
            type="button"
            onClick={() => setReplaySeed((s) => s + 1)}
            className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-1.5 text-[11px] font-bold text-[#4E5968] ring-1 ring-[#E5E8EB] transition hover:bg-[#F9FAFB] hover:text-[#191F28]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            초기화
          </button>
        </div>
      </div>

      {/* Live Interactive Device / Web Card Stage */}
      <div className="flex flex-1 flex-col items-center justify-center rounded-3xl border border-[#E5E8EB]/80 bg-white/60 p-4 backdrop-blur-sm sm:p-6">
        {surface === 'mobile' ? (
          <div className="relative flex h-[540px] w-full max-w-[330px] flex-col overflow-hidden rounded-[42px] border-[7px] border-[#191F28] bg-white shadow-2xl shadow-[#191F28]/15">
            {/* Status Bar */}
            <div className="flex shrink-0 items-center justify-between bg-white px-6 pb-2 pt-3 text-[11px] font-bold text-[#191F28]">
              <span>9:41</span>
              <div className="h-4 w-20 rounded-full bg-[#191F28]" />
              <div className="flex items-center gap-1.5">
                <Wifi className="h-3 w-3" />
                <BatteryFull className="h-3.5 w-3.5" />
              </div>
            </div>

            {/* Interactive Demo Content */}
            <div key={`${pattern.id}-${replaySeed}`} className="min-h-0 flex-1 overflow-y-auto">
              {renderDemo()}
            </div>

            {/* Home Indicator */}
            <div className="flex shrink-0 justify-center bg-white pb-2 pt-1.5">
              <div className="h-1 w-28 rounded-full bg-[#191F28]/20" />
            </div>
          </div>
        ) : (
          <div className="flex h-[480px] w-full max-w-[420px] flex-col overflow-hidden rounded-3xl border border-[#E5E8EB] bg-white shadow-xl shadow-black/5">
            {/* Browser Bar */}
            <div className="flex shrink-0 items-center gap-2 border-b border-[#F2F4F6] bg-[#F9FAFB] px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              <span className="ml-2 flex-1 rounded-md bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#8B95A1] ring-1 ring-[#E5E8EB]">
                app.firstflow.kr/{pattern.id}
              </span>
            </div>

            <div key={`${pattern.id}-${replaySeed}`} className="min-h-0 flex-1 overflow-y-auto">
              {renderDemo()}
            </div>
          </div>
        )}

        {/* Prev / Next Stepper */}
        <div className="mt-4 flex w-full max-w-[330px] items-center justify-between gap-2">
          <button
            type="button"
            disabled={!hasPrev}
            onClick={onPrev}
            className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-1.5 text-xs font-semibold text-[#4E5968] ring-1 ring-[#E5E8EB] transition hover:bg-[#F9FAFB] disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            이전 패턴
          </button>
          <span className="text-[11px] font-semibold text-[#8B95A1]">
            직접 클릭·입력해 보세요
          </span>
          <button
            type="button"
            disabled={!hasNext}
            onClick={onNext}
            className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-1.5 text-xs font-semibold text-[#4E5968] ring-1 ring-[#E5E8EB] transition hover:bg-[#F9FAFB] disabled:opacity-40"
          >
            다음 패턴
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
