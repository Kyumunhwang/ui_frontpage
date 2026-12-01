import { useState } from 'react';
import { CheckCircle2, Clock, Mail, RotateCcw, ShieldAlert } from 'lucide-react';

type EmailState = 'sent' | 'verified' | 'expired' | 'used' | 'spam';

export function EmailAuthDemo() {
  const [email, setEmail] = useState('test01@qa.com');
  const [state, setState] = useState<EmailState>('sent');
  const [cooldown, setCooldown] = useState(0);

  const handleOpenLink = () => {
    if (state === 'verified') {
      setState('used');
      return;
    }
    setState('verified');
  };

  const handleResend = () => {
    setState('sent');
    setCooldown(60);
    const interval = window.setInterval(() => {
      setCooldown((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const reset = () => {
    setEmail('test01@qa.com');
    setState('sent');
    setCooldown(0);
  };

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="rounded-2xl bg-white p-6 border border-[#E5E8EB] shadow-sm text-center">
        <h3 className="text-lg font-bold text-[#191F28]">이메일 인증</h3>
        <p className="text-xs text-[#8B95A1] mt-0.5 mb-5">링크·코드</p>

        {/* Envelope icon matching reference image */}
        <div
          className={`mx-auto mb-5 flex h-16 w-24 items-center justify-center rounded-xl border transition ${
            state === 'verified'
              ? 'border-[#00B386]/40 bg-[#E6F9F3] text-[#00B386]'
              : state === 'expired' || state === 'used'
              ? 'border-[#F04452]/40 bg-[#FFEBEE] text-[#F04452]'
              : state === 'spam'
              ? 'border-[#F59E0B]/40 bg-[#FEF3C7] text-[#B45309]'
              : 'border-[#3182F6]/30 bg-[#F9FAFB] text-[#3182F6]'
          }`}
        >
          {state === 'verified' ? (
            <CheckCircle2 className="w-8 h-8" />
          ) : state === 'expired' ? (
            <Clock className="w-8 h-8" />
          ) : state === 'used' ? (
            <ShieldAlert className="w-8 h-8" />
          ) : (
            <Mail className="w-8 h-8" />
          )}
        </div>

        <div className="flex justify-center gap-2 mb-4">
          <button
            type="button"
            onClick={handleOpenLink}
            className="rounded-full bg-[#3182F6] px-7 py-2 text-xs font-semibold text-white hover:bg-[#1B64DA] transition shadow-sm"
          >
            링크 열기
          </button>
          <button
            type="button"
            onClick={handleResend}
            disabled={cooldown > 0}
            className="rounded-full border border-[#E5E8EB] px-4 py-2 text-xs font-medium text-[#4E5968] hover:bg-[#F2F4F6] disabled:opacity-50 transition"
          >
            {cooldown > 0 ? `${cooldown}초 후 재발송` : '메일 재발송'}
          </button>
        </div>

        <div className="min-h-[38px] text-xs leading-relaxed">
          {state === 'sent' && (
            <p className="text-[#4E5968]">
              <strong className="text-[#191F28]">{email}</strong> 주소로 매직 링크를 보냈습니다.
            </p>
          )}
          {state === 'verified' && (
            <p className="font-semibold text-[#00B386]">
              이메일 소유 인증 완료! 원래 탭이 자동으로 로그인됩니다.
            </p>
          )}
          {state === 'expired' && (
            <p className="font-medium text-[#F04452]">
              링크 유효시간(15분)이 만료되었습니다. 메일 재발송을 눌러주세요.
            </p>
          )}
          {state === 'used' && (
            <p className="font-medium text-[#F04452]">
              이미 사용된 일회용 링크입니다. (메일 스캐너 봇 선점 방지)
            </p>
          )}
          {state === 'spam' && (
            <p className="font-medium text-[#B45309]">
              메일이 오지 않으면 스팸함 또는 프로모션함을 확인해 주세요.
            </p>
          )}
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-white/80 border border-[#E5E8EB] p-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-semibold text-[#4E5968]">예외 케이스 시뮬레이션</span>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1 text-[11px] text-[#8B95A1] hover:text-[#3182F6]"
          >
            <RotateCcw className="w-3 h-3" /> 초기화
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setState('verified')}
            className="rounded-lg bg-[#E8F3FF] px-2.5 py-1 text-[11px] font-medium text-[#3182F6] hover:bg-[#3182F6] hover:text-white transition"
          >
            링크 인증 완료
          </button>
          <button
            type="button"
            onClick={() => setState('expired')}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FFEBEE] hover:text-[#F04452] transition"
          >
            링크 만료
          </button>
          <button
            type="button"
            onClick={() => setState('used')}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FFEBEE] hover:text-[#F04452] transition"
          >
            이미 사용된 링크
          </button>
          <button
            type="button"
            onClick={() => setState('spam')}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FEF3C7] hover:text-[#B45309] transition"
          >
            스팸함 미수신
          </button>
        </div>
      </div>
    </div>
  );
}
