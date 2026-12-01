import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, MessageSquare, RotateCcw } from 'lucide-react';

export function SmsAuthDemo() {
  const [phone, setPhone] = useState('010-1234-5678');
  const [sentCode, setSentCode] = useState('482913');
  const [inputCode, setInputCode] = useState('');
  const [seconds, setSeconds] = useState(175);
  const [status, setStatus] = useState<'sent' | 'verified' | 'mismatch' | 'delayed' | 'invalidPhone' | 'expired'>('sent');

  useEffect(() => {
    if (seconds <= 0 || status === 'verified') return;
    const t = window.setInterval(() => {
      setSeconds((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(t);
  }, [seconds, status]);

  const sendSms = () => {
    const digitsOnly = phone.replace(/\D/g, '');
    if (!/^010\d{8}$/.test(digitsOnly)) {
      setStatus('invalidPhone');
      return;
    }
    const nextCode = String(Math.floor(100000 + Math.random() * 900000));
    setSentCode(nextCode);
    setInputCode('');
    setSeconds(180);
    setStatus('sent');
  };

  const verifyCode = () => {
    if (seconds <= 0 || status === 'expired') {
      setStatus('expired');
      return;
    }
    setStatus(inputCode.trim() === sentCode ? 'verified' : 'mismatch');
  };

  const reset = () => {
    setPhone('010-1234-5678');
    setSentCode('482913');
    setInputCode('');
    setSeconds(175);
    setStatus('sent');
  };

  const min = Math.floor(seconds / 60);
  const sec = String(seconds % 60).padStart(2, '0');

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="rounded-2xl bg-white p-6 border border-[#E5E8EB] shadow-sm">
        <div className="text-center mb-4">
          <h3 className="text-lg font-bold text-[#191F28]">문자 인증</h3>
          <p className="text-xs text-[#8B95A1] mt-0.5">인증번호 발송</p>
        </div>

        {/* Simulated SMS banner matching reference card */}
        <button
          type="button"
          onClick={() => {
            if (status !== 'delayed' && status !== 'expired') {
              setInputCode(sentCode);
              setStatus('sent');
            }
          }}
          className={`w-full rounded-xl border px-3.5 py-2.5 text-left transition mb-4 ${
            status === 'delayed'
              ? 'border-[#F59E0B] bg-[#FEF3C7]/60'
              : 'border-[#3182F6] bg-[#E8F3FF]/70 hover:bg-[#E8F3FF]'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#191F28]">
              <MessageSquare className="w-3.5 h-3.5 text-[#3182F6]" />
              {status === 'delayed' ? '문자 수신 대기 중...' : `인증번호 ${sentCode}`}
            </span>
            <span className="text-[11px] font-mono text-[#3182F6]">
              {min}:{sec}
            </span>
          </div>
          <p className="text-[11px] text-[#3182F6] mt-0.5">
            {status === 'delayed'
              ? '통신사 지연 시 스팸 차단함(1588)을 확인해 주세요'
              : '유효 시간 내에 입력 · 탭하면 자동완성됩니다'}
          </p>
        </button>

        <div className="flex gap-2 mb-2.5">
          <input
            type="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (status === 'invalidPhone') setStatus('sent');
            }}
            placeholder="010-0000-0000"
            className={`flex-1 rounded-xl border px-3 py-2 text-xs outline-none ${
              status === 'invalidPhone'
                ? 'border-[#F04452] focus:ring-2 focus:ring-[#F04452]/15'
                : 'border-[#E5E8EB] focus:border-[#3182F6]'
            }`}
          />
          <button
            type="button"
            onClick={sendSms}
            className="rounded-xl bg-[#F2F4F6] px-3 py-2 text-xs font-semibold text-[#4E5968] hover:bg-[#E5E8EB] transition"
          >
            재발송
          </button>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            value={inputCode}
            onChange={(e) => setInputCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="인증번호 입력"
            className="flex-1 rounded-xl border border-[#E5E8EB] px-3 py-2 text-xs outline-none focus:border-[#3182F6]"
          />
          <button
            type="button"
            onClick={verifyCode}
            className="rounded-xl bg-[#3182F6] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1B64DA] transition"
          >
            확인
          </button>
        </div>

        <div className="mt-3 min-h-[20px] flex items-center justify-center text-xs">
          {status === 'verified' && (
            <span className="inline-flex items-center gap-1 font-semibold text-[#00B386]">
              <CheckCircle2 className="w-3.5 h-3.5" /> 휴대폰 문자 인증이 완료되었습니다
            </span>
          )}
          {status === 'mismatch' && (
            <span className="inline-flex items-center gap-1 font-medium text-[#F04452]">
              <AlertCircle className="w-3.5 h-3.5" /> 인증번호가 일치하지 않습니다
            </span>
          )}
          {status === 'invalidPhone' && (
            <span className="inline-flex items-center gap-1 font-medium text-[#F04452]">
              <AlertCircle className="w-3.5 h-3.5" /> 010으로 시작하는 11자리 번호를 입력하세요
            </span>
          )}
          {status === 'expired' && (
            <span className="inline-flex items-center gap-1 font-medium text-[#F04452]">
              <AlertCircle className="w-3.5 h-3.5" /> 인증번호 유효시간(3분)이 만료되었습니다
            </span>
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
            onClick={() => {
              setInputCode(sentCode);
              setSeconds(175);
              setStatus('verified');
            }}
            className="rounded-lg bg-[#E8F3FF] px-2.5 py-1 text-[11px] font-medium text-[#3182F6] hover:bg-[#3182F6] hover:text-white transition"
          >
            수신 및 자동완성
          </button>
          <button
            type="button"
            onClick={() => setStatus('delayed')}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FEF3C7] hover:text-[#B45309] transition"
          >
            수신 지연/스팸함
          </button>
          <button
            type="button"
            onClick={() => {
              setPhone('010-123');
              setStatus('invalidPhone');
            }}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FFEBEE] hover:text-[#F04452] transition"
          >
            잘못된 번호 형식
          </button>
          <button
            type="button"
            onClick={() => {
              setSeconds(0);
              setStatus('expired');
            }}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4E5968] hover:bg-[#FFEBEE] hover:text-[#F04452] transition"
          >
            유효시간 만료
          </button>
        </div>
      </div>
    </div>
  );
}
