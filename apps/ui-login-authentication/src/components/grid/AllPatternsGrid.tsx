import { useState } from 'react';
import { ArrowUpRight, Fingerprint, Mail } from 'lucide-react';
import { AUTH_CATEGORIES, AUTH_PATTERNS, type AuthCategory, type AuthPatternId } from '../../data/auth12Patterns';

interface AllPatternsGridProps {
  onSelectPattern: (id: AuthPatternId) => void;
}

function CardMiniPreview({ id }: { id: AuthPatternId }) {
  switch (id) {
    case 'password':
      return (
        <div className="w-full space-y-2">
          <div className="rounded-lg border border-[#3182F6] px-2.5 py-1.5 text-left text-[11px] text-[#191F28] font-medium">
            test01@qa.com
          </div>
          <div className="rounded-lg border border-[#3182F6] px-2.5 py-1.5 text-left text-[11px] tracking-widest text-[#191F28]">
            ••••••
          </div>
          <div className="rounded-full bg-[#3182F6] py-1.5 text-[11px] font-semibold text-white">
            로그인
          </div>
          <div className="flex justify-center gap-1.5 pt-1">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="h-2 w-2 rounded-full border border-[#D1D6DB]" />
            ))}
          </div>
          <p className="text-[10px] text-[#8B95A1]">비밀번호 불일치</p>
        </div>
      );
    case 'social':
      return (
        <div className="w-full flex flex-col items-center justify-center gap-4 py-2">
          <div className="flex items-center gap-3">
            {['G', 'K', 'A'].map((ch) => (
              <span
                key={ch}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E8EB] text-xs font-bold text-[#4E5968]"
              >
                {ch}
              </span>
            ))}
          </div>
          <div className="w-32 rounded-lg border border-[#E5E8EB] py-1.5 text-[11px] text-[#8B95A1]">
            대기
          </div>
        </div>
      );
    case 'sso':
      return (
        <div className="w-full flex flex-col items-center py-1">
          <span className="rounded-full bg-[#3182F6] px-6 py-1 text-[11px] font-bold text-white">
            SSO
          </span>
          <div className="h-3 w-px bg-[#D1D6DB]" />
          <div className="w-3/4 border-t border-x border-[#D1D6DB] h-2" />
          <div className="grid grid-cols-3 gap-1.5 w-full">
            {['서비스 A', '서비스 B', '서비스 C'].map((s) => (
              <span
                key={s}
                className="rounded border border-[#E5E8EB] py-1 text-[9px] text-[#4E5968]"
              >
                {s}
              </span>
            ))}
          </div>
          <p className="mt-3 text-[10px] font-medium text-[#3182F6]">한 번 로그인</p>
        </div>
      );
    case 'biometric':
      return (
        <div className="flex flex-col items-center justify-center py-3 gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#3182F6]/30 bg-[#E8F3FF]/50 text-[#3182F6]">
            <Fingerprint className="h-8 w-8" />
          </div>
          <p className="text-[11px] text-[#4E5968]">인식 중</p>
        </div>
      );
    case 'pin':
      return (
        <div className="w-full flex flex-col items-center gap-2.5">
          <div className="flex gap-1.5">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span
                key={i}
                className={`h-2 w-2 rounded-full ${
                  i === 0 ? 'bg-[#3182F6]' : 'border border-[#D1D6DB]'
                }`}
              />
            ))}
          </div>
          <div className="grid grid-cols-3 gap-1 w-28">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', ''].map((k, idx) =>
              k ? (
                <span
                  key={idx}
                  className={`rounded border py-0.5 text-[10px] font-semibold ${
                    k === '3'
                      ? 'bg-[#3182F6] border-[#3182F6] text-white'
                      : 'border-[#E5E8EB] text-[#4E5968]'
                  }`}
                >
                  {k}
                </span>
              ) : (
                <span key={idx} />
              )
            )}
          </div>
          <p className="text-[10px] text-[#8B95A1]">6자리 입력</p>
        </div>
      );
    case 'otp':
      return (
        <div className="w-full flex flex-col items-center gap-2 py-1">
          <div className="flex gap-1">
            {['4', '8', '2', '9', '1', '3'].map((d, i) => (
              <span
                key={i}
                className="flex h-8 w-6 items-center justify-center rounded border border-[#3182F6] text-xs font-bold text-[#191F28]"
              >
                {d}
              </span>
            ))}
          </div>
          <span className="text-[10px] font-mono text-[#4E5968]">0:28</span>
          <div className="h-1.5 w-36 rounded-full bg-[#E5E8EB] overflow-hidden">
            <div className="h-full w-11/12 bg-[#3182F6]" />
          </div>
          <span className="rounded-full bg-[#F2F4F6] px-3 py-1 text-[10px] text-[#4E5968]">
            재전송 1/3
          </span>
        </div>
      );
    case 'sms':
      return (
        <div className="w-full space-y-3 py-1">
          <div className="rounded-xl border border-[#3182F6] bg-[#E8F3FF]/70 px-3 py-2 text-left">
            <div className="text-[11px] font-bold text-[#191F28]">인증번호 482913</div>
            <div className="text-[10px] text-[#3182F6]">유효 시간 내에 입력</div>
          </div>
          <div className="rounded-lg border border-[#E5E8EB] px-3 py-1.5 text-[10px] text-[#8B95A1]">
            인증번호 입력
          </div>
        </div>
      );
    case 'email':
      return (
        <div className="flex flex-col items-center justify-center gap-3 py-3">
          <div className="flex h-12 w-16 items-center justify-center rounded-lg border border-[#3182F6]/40 bg-[#F9FAFB] text-[#3182F6]">
            <Mail className="h-6 w-6" />
          </div>
          <span className="rounded-full bg-[#3182F6] px-5 py-1 text-[11px] font-semibold text-white">
            링크 열기
          </span>
        </div>
      );
    case 'identity':
      return (
        <div className="w-full flex items-center justify-center gap-2 py-4">
          <div className="flex-1 rounded-lg border border-[#E5E8EB] p-2">
            <span className="block text-[9px] text-[#8B95A1]">가입 정보</span>
            <strong className="text-xs font-bold text-[#191F28]">김큐에이</strong>
          </div>
          <span className="text-xs font-bold text-[#4E5968]">?</span>
          <div className="flex-1 rounded-lg border border-[#E5E8EB] p-2">
            <span className="block text-[9px] text-[#8B95A1]">인증 정보</span>
            <strong className="text-xs font-bold text-[#191F28]">박큐에이</strong>
          </div>
        </div>
      );
    case '2fa':
      return (
        <div className="w-full py-2">
          <div className="flex items-center justify-between px-2 mb-3">
            {['비밀번호', '추가 확인', '로그인 완료'].map((label, idx) => (
              <div key={label} className="flex flex-col items-center gap-1">
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold ${
                    idx === 0
                      ? 'bg-[#3182F6] text-white'
                      : 'border border-[#E5E8EB] text-[#8B95A1]'
                  }`}
                >
                  {idx === 0 ? '✓' : idx === 1 ? '□' : '✓'}
                </span>
                <span className={`text-[9px] ${idx === 0 ? 'text-[#3182F6] font-semibold' : 'text-[#8B95A1]'}`}>
                  {label}
                </span>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-[#4E5968]">추가 인증 건너뛰기?</p>
        </div>
      );
    case 'session':
      return (
        <div className="w-full py-6 text-left">
          <div className="text-[10px] text-[#4E5968] mb-1.5">토큰</div>
          <div className="h-2 w-full rounded-full bg-[#E5E8EB] overflow-hidden">
            <div className="h-full w-4/5 rounded-full bg-[#3182F6]" />
          </div>
        </div>
      );
    case 'reset':
      return (
        <div className="w-full space-y-3 py-1">
          <div className="grid grid-cols-3 gap-1">
            <span className="rounded bg-[#3182F6] py-1.5 text-[10px] font-semibold text-white">
              링크 메일
            </span>
            <span className="rounded border border-[#E5E8EB] py-1.5 text-[10px] text-[#8B95A1]">
              새 비밀번호
            </span>
            <span className="rounded border border-[#E5E8EB] py-1.5 text-[10px] text-[#8B95A1]">
              새로 로그인
            </span>
          </div>
          <div className="text-[11px] font-semibold text-[#3182F6]">재설정 링크 요청</div>
          <div>
            <div className="text-[10px] text-[#8B95A1] mb-1">링크 유효 시간</div>
            <div className="mx-auto h-1.5 w-24 rounded-full bg-[#E5E8EB] overflow-hidden">
              <div className="h-full w-2/3 bg-[#3182F6]" />
            </div>
          </div>
        </div>
      );
  }
}

export function AllPatternsGrid({ onSelectPattern }: AllPatternsGridProps) {
  const [category, setCategory] = useState<'전체' | AuthCategory>('전체');

  const filtered =
    category === '전체'
      ? AUTH_PATTERNS
      : AUTH_PATTERNS.filter((p) => p.category === category);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
      {/* Header matching reference image */}
      <header className="text-center mb-8">
        <p className="text-sm font-semibold text-[#4E5968]">로그인 · 계정 확인</p>
        <h2 className="mt-1.5 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#191F28]">
          인증 방식 12가지
        </h2>
        <p className="mt-2 text-xs font-bold tracking-[0.2em] text-[#3182F6]">
          LOGIN & AUTHENTICATION
        </p>

        {/* Category Filter */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {AUTH_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                category === cat
                  ? 'bg-[#191F28] text-white'
                  : 'bg-white text-[#4E5968] border border-[#E5E8EB] hover:border-[#3182F6] hover:text-[#3182F6]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      {/* 3x4 Grid matching reference image */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectPattern(item.id)}
            className="group flex flex-col justify-between rounded-2xl border border-[#E5E8EB] bg-white p-5 text-center shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#3182F6] hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] text-[#8B95A1] mb-1">
                <span className="font-mono font-bold text-[#3182F6]">{item.number}</span>
                <span className="inline-flex items-center gap-0.5 opacity-0 group-hover:opacity-100 text-[#3182F6] font-semibold transition">
                  실습 & 코드 <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
              <h3 className="text-base font-extrabold text-[#191F28]">{item.title}</h3>
              <p className="mt-0.5 text-xs text-[#8B95A1]">{item.subtitle}</p>
            </div>

            <div className="my-4 flex min-h-[145px] items-center justify-center px-1">
              <CardMiniPreview id={item.id} />
            </div>

            <div className="pt-2 border-t border-[#F2F4F6] text-xs font-semibold text-[#3182F6]">
              {item.engLabel}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
