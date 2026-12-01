import { useState } from 'react';
import { Monitor, RotateCcw, Shield, Smartphone } from 'lucide-react';
import type { AuthPatternMeta } from '../../data/auth12Patterns';
import { PasswordAuthDemo } from './demos/PasswordAuthDemo';
import { SocialLoginDemo } from './demos/SocialLoginDemo';
import { SsoAuthDemo } from './demos/SsoAuthDemo';
import { BiometricAuthDemo } from './demos/BiometricAuthDemo';
import { PinAuthDemo } from './demos/PinAuthDemo';
import { OtpAuthDemo } from './demos/OtpAuthDemo';
import { SmsAuthDemo } from './demos/SmsAuthDemo';
import { EmailAuthDemo } from './demos/EmailAuthDemo';
import { IdentityVerifyDemo } from './demos/IdentityVerifyDemo';
import { TwoFactorAuthDemo } from './demos/TwoFactorAuthDemo';
import { SessionTokenDemo } from './demos/SessionTokenDemo';
import { PasswordResetDemo } from './demos/PasswordResetDemo';

interface DeviceFrameProps {
  pattern: AuthPatternMeta;
}

export function DeviceFrame({ pattern }: DeviceFrameProps) {
  const [device, setDevice] = useState<'mobile' | 'web'>('mobile');
  const [resetKey, setResetKey] = useState(0);

  const renderDemo = () => {
    switch (pattern.id) {
      case 'password':
        return <PasswordAuthDemo key={resetKey} />;
      case 'social':
        return <SocialLoginDemo key={resetKey} />;
      case 'sso':
        return <SsoAuthDemo key={resetKey} />;
      case 'biometric':
        return <BiometricAuthDemo key={resetKey} />;
      case 'pin':
        return <PinAuthDemo key={resetKey} />;
      case 'otp':
        return <OtpAuthDemo key={resetKey} />;
      case 'sms':
        return <SmsAuthDemo key={resetKey} />;
      case 'email':
        return <EmailAuthDemo key={resetKey} />;
      case 'identity':
        return <IdentityVerifyDemo key={resetKey} />;
      case '2fa':
        return <TwoFactorAuthDemo key={resetKey} />;
      case 'session':
        return <SessionTokenDemo key={resetKey} />;
      case 'reset':
        return <PasswordResetDemo key={resetKey} />;
    }
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Top pattern info banner */}
      <div className="rounded-2xl bg-white p-5 border border-[#E5E8EB] shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-[#E8F3FF] px-2 py-0.5 text-[11px] font-bold text-[#3182F6]">
                {pattern.number} · {pattern.engLabel}
              </span>
              <span className="rounded-md bg-[#F2F4F6] px-2 py-0.5 text-[11px] font-medium text-[#4E5968]">
                {pattern.category}
              </span>
              <span className="inline-flex items-center gap-1 rounded-md bg-[#F2F4F6] px-2 py-0.5 text-[11px] font-medium text-[#4E5968]">
                <Shield className="w-3 h-3 text-[#3182F6]" /> 보안 수준: {pattern.securityLevel}
              </span>
            </div>
            <h2 className="mt-2 text-xl font-extrabold text-[#191F28]">
              {pattern.title}{' '}
              <span className="text-sm font-semibold text-[#8B95A1]">— {pattern.subtitle}</span>
            </h2>
            <p className="mt-1.5 text-sm text-[#4E5968] leading-relaxed">{pattern.summary}</p>
          </div>

          {/* Device / Reset toolbar */}
          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-xl bg-[#F2F4F6] p-1">
              <button
                type="button"
                onClick={() => setDevice('mobile')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  device === 'mobile'
                    ? 'bg-white text-[#191F28] shadow-sm'
                    : 'text-[#8B95A1] hover:text-[#4E5968]'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" /> 모바일
              </button>
              <button
                type="button"
                onClick={() => setDevice('web')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  device === 'web'
                    ? 'bg-white text-[#191F28] shadow-sm'
                    : 'text-[#8B95A1] hover:text-[#4E5968]'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" /> 웹 카드
              </button>
            </div>
            <button
              type="button"
              onClick={() => setResetKey((k) => k + 1)}
              className="inline-flex items-center gap-1 rounded-xl border border-[#E5E8EB] bg-white px-3 py-1.5 text-xs font-semibold text-[#4E5968] hover:border-[#3182F6] hover:text-[#3182F6] transition"
            >
              <RotateCcw className="w-3.5 h-3.5" /> 데모 리셋
            </button>
          </div>
        </div>
      </div>

      {/* Live interactive preview frame */}
      <div className="flex justify-center rounded-2xl bg-[#EAECEF]/70 border border-[#E5E8EB] p-6 sm:p-8">
        {device === 'mobile' ? (
          <div className="w-full max-w-[400px] rounded-[36px] border-[8px] border-[#191F28] bg-[#F2F4F6] shadow-xl overflow-hidden">
            {/* Phone notch / status bar */}
            <div className="flex items-center justify-between bg-white/90 px-6 py-2.5 border-b border-[#E5E8EB]/60 text-[11px] font-semibold text-[#191F28]">
              <span>09:41</span>
              <span className="h-3.5 w-16 rounded-full bg-[#191F28]" />
              <span>5G</span>
            </div>
            <div className="p-4 sm:p-5 min-h-[430px] flex flex-col justify-center">
              {renderDemo()}
            </div>
            <div className="flex justify-center pb-2.5 pt-1 bg-[#F2F4F6]">
              <span className="h-1 w-24 rounded-full bg-[#191F28]/20" />
            </div>
          </div>
        ) : (
          <div className="w-full max-w-[560px] rounded-2xl border border-[#E5E8EB] bg-[#F2F4F6] shadow-lg overflow-hidden">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 bg-white px-4 py-2.5 border-b border-[#E5E8EB]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#F04452]/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#00B386]/70" />
              <div className="ml-2 flex-1 rounded-md bg-[#F2F4F6] px-3 py-1 text-[11px] text-[#8B95A1] truncate">
                https://auth.service.kr/login/{pattern.id}
              </div>
            </div>
            <div className="p-6 min-h-[410px] flex flex-col justify-center">
              {renderDemo()}
            </div>
          </div>
        )}
      </div>

      {/* UX Principles & Edge Cases */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white p-5 border border-[#E5E8EB]">
          <h3 className="text-sm font-bold text-[#191F28] mb-3">핵심 UX 설계 원칙</h3>
          <p className="text-xs text-[#3182F6] font-medium mb-3">
            추천 적용처: {pattern.whenToUse}
          </p>
          <ul className="space-y-2.5">
            {pattern.uxPrinciples.map((principle, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-[#4E5968] leading-relaxed">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#E8F3FF] text-[10px] font-bold text-[#3182F6]">
                  {idx + 1}
                </span>
                <span>{principle}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl bg-white p-5 border border-[#E5E8EB]">
          <h3 className="text-sm font-bold text-[#191F28] mb-3">실무 예외(Edge Case) 대응 가이드</h3>
          <div className="space-y-2.5">
            {pattern.edgeCases.map((edge, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[#E5E8EB] bg-[#F9FAFB] p-3"
              >
                <div className="text-xs font-bold text-[#191F28]">{edge.title}</div>
                <div className="mt-1 text-[11px] text-[#8B95A1]">발생 조건: {edge.trigger}</div>
                <div className="mt-1 text-[11px] text-[#4E5968] leading-relaxed">
                  <strong className="text-[#3182F6]">대응:</strong> {edge.handling}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
