export type AuthPatternId =
  | 'password'
  | 'social'
  | 'sso'
  | 'biometric'
  | 'pin'
  | 'otp'
  | 'sms'
  | 'email'
  | 'identity'
  | '2fa'
  | 'session'
  | 'reset';

export type AuthCategory =
  | '기본 · 소셜'
  | '간편 · 생체'
  | '코드 · 본인 확인'
  | '세션 · 계정 보안';

export interface EdgeCaseGuide {
  title: string;
  trigger: string;
  handling: string;
}

export interface AuthPatternMeta {
  id: AuthPatternId;
  number: string;
  title: string;
  subtitle: string;
  engLabel: string;
  category: AuthCategory;
  summary: string;
  whenToUse: string;
  securityLevel: '표준' | '높음' | '매우 높음';
  uxPrinciples: string[];
  edgeCases: EdgeCaseGuide[];
  codeReact: string;
  codeHtml: string;
}

export const AUTH_PATTERNS: AuthPatternMeta[] = [
  {
    id: 'password',
    number: '01',
    title: '아이디·비밀번호',
    subtitle: '가장 기본',
    engLabel: 'Password',
    category: '기본 · 소셜',
    summary:
      '이메일 또는 아이디와 비밀번호를 입력해 인증하는 가장 보편적인 로그인 패턴입니다. 실패 횟수 누적 및 계정 잠금 UX가 핵심입니다.',
    whenToUse: '모든 B2C·B2B 웹 서비스의 기본 인증 수단, 이메일 기반 계정 체계',
    securityLevel: '표준',
    uxPrinciples: [
      '이메일·비밀번호 불일치 시 어느 쪽이 틀렸는지 모호하게 안내해 계정 열거 공격을 방지합니다.',
      '비밀번호 표시/숨김 토글과 Caps Lock 경고를 제공해 불필요한 오타 실패를 줄입니다.',
      '실패 횟수(예: 5회)를 시각적으로 인지시키고 잠금 직전 비밀번호 재설정 경로를 노출합니다.',
    ],
    edgeCases: [
      {
        title: '비밀번호 5회 연속 불일치 (계정 잠금)',
        trigger: '동일 계정에 대해 5회 연속 잘못된 비밀번호 입력',
        handling: '일정 시간(예: 15분) 로그인 차단 또는 CAPTCHA·비밀번호 재설정 플로우로 유도합니다.',
      },
      {
        title: '미등록 이메일 또는 탈퇴 계정',
        trigger: 'DB에 존재하지 않는 이메일로 로그인 시도',
        handling: '보안상 "이메일 또는 비밀번호가 일치하지 않습니다"로 통일하되, 회원가입 안내 CTA를 보조 노출합니다.',
      },
      {
        title: '소셜 전용 가입 계정의 비밀번호 로그인 시도',
        trigger: '카카오/구글로 가입한 이메일로 일반 비밀번호 입력',
        handling: '비밀번호 미설정 계정임을 알리고 해당 소셜 로그인 버튼으로 자연스럽게 안내합니다.',
      },
    ],
    codeReact: `import { useState } from 'react';
import { Eye, EyeOff, Lock, AlertCircle } from 'lucide-react';

export function PasswordLoginCard() {
  const [email, setEmail] = useState('test01@qa.com');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [failCount, setFailCount] = useState(0);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const isLocked = failCount >= 5;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked) return;

    if (email === 'test01@qa.com' && password === '123456') {
      setError('');
      setFailCount(0);
      setSuccess(true);
      return;
    }

    const next = failCount + 1;
    setFailCount(next);
    setSuccess(false);
    setError(
      next >= 5
        ? '5회 실패로 계정이 일시 잠금되었습니다. 비밀번호를 재설정해 주세요.'
        : \`아이디 또는 비밀번호가 일치하지 않습니다. (\${next}/5)\`
    );
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-sm border border-[#E5E8EB]">
      <h2 className="text-lg font-bold text-[#191F28] text-center">아이디·비밀번호</h2>
      <p className="text-xs text-[#8B95A1] text-center mt-0.5 mb-5">가장 기본</p>

      <div className="space-y-2.5">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="이메일 입력"
          className="w-full rounded-xl border border-[#E5E8EB] px-3.5 py-2.5 text-sm outline-none focus:border-[#3182F6] focus:ring-2 focus:ring-[#3182F6]/15"
        />
        <div className="relative">
          <input
            type={showPw ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="비밀번호 입력"
            className="w-full rounded-xl border border-[#E5E8EB] px-3.5 py-2.5 pr-10 text-sm outline-none focus:border-[#3182F6] focus:ring-2 focus:ring-[#3182F6]/15"
          />
          <button
            type="button"
            onClick={() => setShowPw((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8B95A1]"
            aria-label="비밀번호 표시 전환"
          >
            {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLocked}
        className="mt-4 w-full rounded-xl bg-[#3182F6] py-2.5 text-sm font-semibold text-white hover:bg-[#1B64DA] disabled:bg-[#D1D6DB] transition"
      >
        {isLocked ? '계정 잠금됨' : '로그인'}
      </button>

      <div className="mt-4 flex items-center justify-center gap-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={\`h-2.5 w-2.5 rounded-full border \${
              i < failCount ? 'bg-[#F04452] border-[#F04452]' : 'border-[#D1D6DB]'
            }\`}
          />
        ))}
      </div>

      {error && (
        <p className="mt-2.5 flex items-center justify-center gap-1 text-xs text-[#F04452]">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {error}
        </p>
      )}
      {success && (
        <p className="mt-2.5 flex items-center justify-center gap-1 text-xs text-[#00B386] font-medium">
          <Lock className="w-3.5 h-3.5" /> 로그인에 성공했습니다.
        </p>
      )}
    </form>
  );
}`,
    codeHtml: `<div class="auth-card">
  <h2>아이디·비밀번호</h2>
  <p class="subtitle">가장 기본</p>
  <form id="pwForm">
    <input id="email" type="email" value="test01@qa.com" placeholder="이메일" required />
    <input id="password" type="password" placeholder="비밀번호" required />
    <button type="submit" id="submitBtn">로그인</button>
  </form>
  <div class="dots" id="attemptDots">
    <span></span><span></span><span></span><span></span><span></span>
  </div>
  <p id="statusMsg" class="msg"></p>
</div>

<style>
  .auth-card { width: 320px; padding: 24px; border-radius: 18px; background: #fff; border: 1px solid #e5e8eb; font-family: Pretendard, sans-serif; text-align: center; }
  .auth-card h2 { margin: 0; font-size: 18px; color: #191f28; }
  .subtitle { margin: 4px 0 18px; font-size: 12px; color: #8b95a1; }
  input { width: 100%; box-sizing: border-box; padding: 10px 12px; margin-bottom: 10px; border: 1px solid #e5e8eb; border-radius: 10px; font-size: 14px; }
  button { width: 100%; padding: 11px; border: 0; border-radius: 999px; background: #3182f6; color: #fff; font-weight: 600; cursor: pointer; }
  button:disabled { background: #d1d6db; cursor: not-allowed; }
  .dots { display: flex; justify-content: center; gap: 8px; margin-top: 14px; }
  .dots span { width: 10px; height: 10px; border-radius: 50%; border: 1.5px solid #d1d6db; }
  .dots span.fail { background: #f04452; border-color: #f04452; }
  .msg { margin-top: 10px; font-size: 12px; color: #f04452; min-height: 16px; }
</style>

<script>
  let fails = 0;
  document.getElementById('pwForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const pw = document.getElementById('password').value;
    const msg = document.getElementById('statusMsg');
    const dots = document.querySelectorAll('#attemptDots span');
    if (pw === '123456') {
      msg.style.color = '#00b386';
      msg.textContent = '로그인 성공!';
      return;
    }
    if (fails < 5) dots[fails].classList.add('fail');
    fails++;
    msg.style.color = '#f04452';
    msg.textContent = fails >= 5 ? '5회 실패로 계정이 잠금되었습니다.' : '비밀번호 불일치 (' + fails + '/5)';
    if (fails >= 5) document.getElementById('submitBtn').disabled = true;
  });
</script>`,
  },
  {
    id: 'social',
    number: '02',
    title: '소셜 로그인',
    subtitle: '구글·카카오·애플',
    engLabel: 'Social',
    category: '기본 · 소셜',
    summary:
      'OAuth 2.0 / OIDC 기반으로 외부 플랫폼 계정을 연동하여 별도 회원가입 폼 입력 없이 즉시 로그인하는 패턴입니다.',
    whenToUse: '회원가입 전환율을 극대화해야 하는 B2C 앱, 모바일 커머스, 콘텐츠 플랫폼',
    securityLevel: '높음',
    uxPrinciples: [
      '한국 사용자 기준 카카오·구글·애플 등 주력 제공자를 원형 또는 브랜드 규정 버튼으로 배치합니다.',
      '최근에 로그인한 소셜 제공자 배지("최근 사용")를 표시해 중복 계정 생성을 방지합니다.',
      'OAuth 팝업 진행 중에는 명확한 대기 상태와 취소 복구 경로를 제공합니다.',
    ],
    edgeCases: [
      {
        title: '사용자 동의 화면에서 취소/닫기',
        trigger: 'OAuth 권한 동의창에서 뒤로가기 또는 거부 클릭',
        handling: '에러 화면 대신 대기 상태로 복귀시키고 가벼운 안내 토스트("로그인이 취소되었어요")를 표시합니다.',
      },
      {
        title: '이메일 미제공 (애플 가리기/선택 동의 해제)',
        trigger: '소셜 응답에 email 필드가 비어 있는 경우',
        handling: '온보딩 단계에서 연락용 이메일 추가 입력 모달을 한 번만 노출합니다.',
      },
      {
        title: '기존 일반/타 소셜 계정과 이메일 중복',
        trigger: '동일 이메일로 이미 가입된 계정이 존재할 때',
        handling: '자동 병합(Account Takeover 위험)을 금지하고, 기존 계정 비밀번호 확인 후 연동을 승인받습니다.',
      },
    ],
    codeReact: `import { useState } from 'react';

type Provider = 'google' | 'kakao' | 'apple';

export function SocialLoginCard() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'connected' | 'cancelled'>('idle');
  const [provider, setProvider] = useState<Provider | null>(null);

  const startOAuth = (target: Provider) => {
    setProvider(target);
    setStatus('loading');
    setTimeout(() => {
      setStatus('connected');
    }, 900);
  };

  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-6 border border-[#E5E8EB] text-center">
      <h2 className="text-lg font-bold text-[#191F28]">소셜 로그인</h2>
      <p className="text-xs text-[#8B95A1] mt-0.5 mb-6">구글·카카오·애플</p>

      <div className="flex items-center justify-center gap-4 mb-6">
        {[
          { id: 'google' as const, label: 'G', name: 'Google' },
          { id: 'kakao' as const, label: 'K', name: 'Kakao' },
          { id: 'apple' as const, label: 'A', name: 'Apple' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => startOAuth(item.id)}
            className={\`h-12 w-12 rounded-full border text-base font-bold transition \${
              provider === item.id && status !== 'idle'
                ? 'border-[#3182F6] bg-[#E8F3FF] text-[#3182F6]'
                : 'border-[#E5E8EB] bg-white text-[#4E5968] hover:border-[#3182F6]'
            }\`}
            title={item.name}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-[#E5E8EB] bg-[#F9FAFB] py-2.5 px-4 text-xs font-medium text-[#4E5968]">
        {status === 'idle' && '대기'}
        {status === 'loading' && \`\${provider?.toUpperCase()} 인증 창 연결 중...\`}
        {status === 'connected' && \`\${provider?.toUpperCase()} 계정 연동 완료\`}
        {status === 'cancelled' && '사용자가 인증을 취소했습니다'}
      </div>
    </div>
  );
}`,
    codeHtml: `<div class="social-card">
  <h2>소셜 로그인</h2>
  <p class="subtitle">구글·카카오·애플</p>
  <div class="providers">
    <button onclick="connect('Google')">G</button>
    <button onclick="connect('Kakao')">K</button>
    <button onclick="connect('Apple')">A</button>
  </div>
  <div id="oauthStatus" class="status-box">대기</div>
</div>

<style>
  .social-card { width: 320px; padding: 24px; border-radius: 18px; background: #fff; border: 1px solid #e5e8eb; text-align: center; font-family: Pretendard, sans-serif; }
  .subtitle { font-size: 12px; color: #8b95a1; margin: 4px 0 20px; }
  .providers { display: flex; justify-content: center; gap: 16px; margin-bottom: 20px; }
  .providers button { width: 46px; height: 46px; border-radius: 50%; border: 1px solid #e5e8eb; background: #fff; font-weight: 700; color: #4e5968; cursor: pointer; }
  .providers button:hover { border-color: #3182f6; color: #3182f6; }
  .status-box { padding: 10px 14px; border-radius: 10px; border: 1px solid #e5e8eb; font-size: 13px; color: #4e5968; }
</style>

<script>
  function connect(name) {
    const el = document.getElementById('oauthStatus');
    el.textContent = name + ' 인증 진행 중...';
    setTimeout(() => { el.textContent = name + ' 로그인 완료'; el.style.color = '#3182f6'; }, 800);
  }
</script>`,
  },
  {
    id: 'sso',
    number: '03',
    title: 'SSO',
    subtitle: '한 번 로그인, 여러 서비스',
    engLabel: 'SSO',
    category: '기본 · 소셜',
    summary:
      'SAML 2.0 또는 OIDC 중앙 IdP(Identity Provider)를 통해 한 번의 인증으로 연결된 여러 사내·패밀리 서비스에 자동 로그인하는 패턴입니다.',
    whenToUse: 'B2B SaaS 엔터프라이즈 워크스페이스, 사내 통합 포털, 그룹사 패밀리 앱',
    securityLevel: '매우 높음',
    uxPrinciples: [
      '회사 이메일 도메인 입력 시 자동으로 해당 기업의 SSO 로그인 경로로 리다이렉트합니다.',
      '현재 어떤 서비스들이 단일 세션으로 연결되어 있는지 명확히 시각화합니다.',
      '로그아웃 시 현재 앱만 끊을지, 전체 SSO 세션(Single Logout)을 종료할지 안내합니다.',
    ],
    edgeCases: [
      {
        title: '특정 하위 서비스 접근 권한 없음 (RBAC 미할당)',
        trigger: 'IdP 인증은 성공했으나 서비스 B 라이선스/그룹 권한이 없는 경우',
        handling: '무한 리다이렉트 루프를 막고 "서비스 B 접근 권한이 없습니다. 관리자에게 요청하세요" 페이지를 렌더링합니다.',
      },
      {
        title: 'IdP 세션 만료 및 백채널 로그아웃',
        trigger: '관리자가 중앙 IdP에서 퇴사자 계정을 비활성화한 경우',
        handling: '토큰 검증 주기에 따라 즉시 세션을 종료하고 재인증 화면으로 전환합니다.',
      },
      {
        title: 'SAML/OIDC 서명 또는 시계 오차 오류',
        trigger: 'IdP와 SP 간 Clock Skew 초과 또는 인증서 만료',
        handling: '사용자에게 추상화된 오류 코드(예: SSO-403)와 IT 헬프데스크 문의 정보를 제공합니다.',
      },
    ],
    codeReact: `import { useState } from 'react';

export function SsoTopologyCard() {
  const [authenticated, setAuthenticated] = useState(false);
  const [restrictedService, setRestrictedService] = useState<string | null>(null);

  const services = ['서비스 A', '서비스 B', '서비스 C'];

  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-6 border border-[#E5E8EB] text-center">
      <h2 className="text-lg font-bold text-[#191F28]">SSO</h2>
      <p className="text-xs text-[#8B95A1] mt-0.5 mb-5">한 번 로그인, 여러 서비스</p>

      <button
        onClick={() => {
          setAuthenticated((v) => !v);
          setRestrictedService(null);
        }}
        className="rounded-full bg-[#3182F6] px-8 py-2 text-xs font-bold text-white hover:bg-[#1B64DA] transition"
      >
        {authenticated ? 'SSO 세션 활성 (로그아웃)' : 'SSO 통합 로그인'}
      </button>

      <div className="mx-auto my-3 h-5 w-px bg-[#D1D6DB]" />
      <div className="mx-8 border-t border-[#D1D6DB]" />

      <div className="mt-3 grid grid-cols-3 gap-2">
        {services.map((svc) => {
          const isBlocked = restrictedService === svc;
          return (
            <button
              key={svc}
              onClick={() => authenticated && setRestrictedService(isBlocked ? null : svc)}
              className={\`rounded-lg border py-2 px-1 text-[11px] font-medium transition \${
                !authenticated
                  ? 'border-[#E5E8EB] bg-[#F9FAFB] text-[#8B95A1]'
                  : isBlocked
                  ? 'border-[#F04452] bg-[#FFEBEE] text-[#F04452]'
                  : 'border-[#3182F6]/40 bg-[#E8F3FF] text-[#3182F6]'
              }\`}
            >
              {svc}
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-xs text-[#3182F6] font-medium">
        {authenticated
          ? restrictedService
            ? \`\${restrictedService} 접근 권한이 제한되어 있습니다.\`
            : '한 번 로그인으로 모든 서비스 연동됨'
          : '한 번 로그인'}
      </p>
    </div>
  );
}`,
    codeHtml: `<div class="sso-card">
  <h2>SSO</h2>
  <p class="subtitle">한 번 로그인, 여러 서비스</p>
  <button id="ssoBtn" class="sso-pill">SSO</button>
  <div class="tree-line"></div>
  <div class="services">
    <div class="svc">서비스 A</div>
    <div class="svc">서비스 B</div>
    <div class="svc">서비스 C</div>
  </div>
  <p id="ssoText" class="caption">한 번 로그인</p>
</div>

<style>
  .sso-card { width: 320px; padding: 24px; border-radius: 18px; background: #fff; border: 1px solid #e5e8eb; text-align: center; font-family: Pretendard, sans-serif; }
  .subtitle { font-size: 12px; color: #8b95a1; margin: 4px 0 18px; }
  .sso-pill { background: #3182f6; color: #fff; border: 0; border-radius: 999px; padding: 8px 30px; font-weight: 700; cursor: pointer; }
  .tree-line { width: 72%; height: 14px; margin: 8px auto 0; border-top: 1px solid #d1d6db; border-left: 1px solid #d1d6db; border-right: 1px solid #d1d6db; }
  .services { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
  .svc { border: 1px solid #e5e8eb; border-radius: 8px; padding: 8px 4px; font-size: 11px; color: #4e5968; }
  .svc.active { border-color: #3182f6; background: #e8f3ff; color: #3182f6; font-weight: 600; }
  .caption { margin-top: 14px; font-size: 12px; color: #3182f6; }
</style>

<script>
  let loggedIn = false;
  document.getElementById('ssoBtn').addEventListener('click', () => {
    loggedIn = !loggedIn;
    document.querySelectorAll('.svc').forEach(el => el.classList.toggle('active', loggedIn));
    document.getElementById('ssoText').textContent = loggedIn ? '3개 서비스 세션 연결 완료' : '한 번 로그인';
  });
</script>`,
  },
  {
    id: 'biometric',
    number: '04',
    title: '생체 인증',
    subtitle: '지문·얼굴',
    engLabel: 'Biometric',
    category: '간편 · 생체',
    summary:
      'WebAuthn(Passkey) 또는 네이티브 기기의 Face ID·지문 센서를 활용하여 비밀번호 입력 없이 공개키 서명으로 빠르게 인증하는 패턴입니다.',
    whenToUse: '모바일 금융·핀테크 앱, 간편결제 승인, 패스키(Passkey) 무비밀번호 로그인',
    securityLevel: '매우 높음',
    uxPrinciples: [
      '인식 중 동심원/스캔 애니메이션과 진동 피드백으로 센서 작동 여부를 즉시 전달합니다.',
      '생체 인증 실패 시 2~3회 내로 간편 비밀번호(PIN) 대체 인증 버튼을 즉시 노출합니다.',
      '생체 정보 원본은 서버에 저장되지 않고 기기 내 보안 영역(Secure Enclave)에서만 검증됨을 안내합니다.',
    ],
    edgeCases: [
      {
        title: '생체 인식 연속 실패 (손가락 물기·마스크 착용)',
        trigger: 'OS 생체 프롬프트에서 3회 연속 매칭 실패',
        handling: '잠금 전 즉시 대체 수단(간편 PIN 또는 비밀번호)으로 폴백할 수 있는 버튼을 제공합니다.',
      },
      {
        title: '기기 내 지문/얼굴 정보 변경 감지',
        trigger: 'OS에 새로운 지문이 추가되어 기존 키스토어 서명이 무효화된 경우',
        handling: '보안상 생체 인증을 자동 해지하고 본인확인 후 재등록하도록 안내합니다.',
      },
      {
        title: '생체 센서 미지원 브라우저 또는 권한 거부',
        trigger: 'PublicKeyCredential 미지원 환경이나 사용자가 생체 권한을 거절한 상태',
        handling: '사전 기능 탐지(`isUserVerifyingPlatformAuthenticatorAvailable`) 후 옵션에서 숨기거나 PIN으로 자동 전환합니다.',
      },
    ],
    codeReact: `import { useState } from 'react';
import { Fingerprint, CheckCircle2, AlertTriangle } from 'lucide-react';

export function BiometricCard() {
  const [state, setState] = useState<'scanning' | 'verified' | 'fallback'>('scanning');

  const triggerVerify = () => {
    setState('scanning');
    setTimeout(() => setState('verified'), 1000);
  };

  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-6 border border-[#E5E8EB] text-center">
      <h2 className="text-lg font-bold text-[#191F28]">생체 인증</h2>
      <p className="text-xs text-[#8B95A1] mt-0.5 mb-6">지문·얼굴</p>

      <button
        onClick={triggerVerify}
        className={\`mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 transition \${
          state === 'verified'
            ? 'border-[#00B386] bg-[#E6F9F3] text-[#00B386]'
            : state === 'fallback'
            ? 'border-[#F04452] bg-[#FFEBEE] text-[#F04452]'
            : 'border-[#3182F6] bg-[#E8F3FF]/60 text-[#3182F6] animate-pulse'
        }\`}
      >
        {state === 'verified' ? (
          <CheckCircle2 className="h-9 w-9" />
        ) : state === 'fallback' ? (
          <AlertTriangle className="h-9 w-9" />
        ) : (
          <Fingerprint className="h-10 w-10" />
        )}
      </button>

      <p className="mt-4 text-xs font-medium text-[#4E5968]">
        {state === 'scanning' && '인식 중'}
        {state === 'verified' && '생체 인증이 완료되었습니다'}
        {state === 'fallback' && '인식 실패 — PIN 번호로 전환해 주세요'}
      </p>

      <div className="mt-4 flex justify-center gap-2">
        <button
          onClick={triggerVerify}
          className="rounded-lg bg-[#3182F6] px-3 py-1.5 text-xs font-semibold text-white"
        >
          다시 스캔
        </button>
        <button
          onClick={() => setState('fallback')}
          className="rounded-lg border border-[#E5E8EB] px-3 py-1.5 text-xs font-medium text-[#4E5968]"
        >
          실패 시뮬레이션
        </button>
      </div>
    </div>
  );
}`,
    codeHtml: `<div class="bio-card">
  <h2>생체 인증</h2>
  <p class="subtitle">지문·얼굴</p>
  <button id="bioTrigger" class="bio-circle">👆</button>
  <p id="bioStatus" class="status">인식 중</p>
</div>

<style>
  .bio-card { width: 320px; padding: 24px; border-radius: 18px; background: #fff; border: 1px solid #e5e8eb; text-align: center; font-family: Pretendard, sans-serif; }
  .subtitle { font-size: 12px; color: #8b95a1; margin: 4px 0 22px; }
  .bio-circle { width: 76px; height: 76px; border-radius: 50%; border: 2px solid #3182f6; background: #e8f3ff; font-size: 30px; cursor: pointer; transition: 0.2s; }
  .bio-circle.done { border-color: #00b386; background: #e6f9f3; }
  .status { margin-top: 16px; font-size: 13px; color: #4e5968; }
</style>

<script>
  document.getElementById('bioTrigger').addEventListener('click', (e) => {
    const btn = e.currentTarget;
    const status = document.getElementById('bioStatus');
    btn.classList.remove('done');
    status.textContent = '지문 확인 중...';
    setTimeout(() => {
      btn.classList.add('done');
      status.textContent = '생체 인증 완료!';
    }, 800);
  });
</script>`,
  },
  {
    id: 'pin',
    number: '05',
    title: '간편 비밀번호',
    subtitle: '숫자 PIN',
    engLabel: 'PIN',
    category: '간편 · 생체',
    summary:
      '6자리 숫자 전용 커스텀 키패드와 도트 인디케이터를 통해 빠르고 일관된 재인증 및 결제 승인을 수행하는 패턴입니다.',
    whenToUse: '금융 앱 재실행 잠금 해제, 송금/결제 승인, 생체 인증 대체 수단',
    securityLevel: '높음',
    uxPrinciples: [
      '6개의 원형 인디케이터로 입력 진행 상태를 직관적으로 보여주고 마지막 자리 입력 시 자동 제출합니다.',
      '금융·보안 환경에서는 키패드 숫자 배열을 랜덤 재배치하거나 스크린샷 방지 옵션을 고려합니다.',
      '오류 시 흔들림(Shake) 모션과 함께 입력 도트를 즉시 초기화하여 재입력을 돕습니다.',
    ],
    edgeCases: [
      {
        title: '쉬운 숫자·연속 번호 등록 시도',
        trigger: '설정 단계에서 123456, 000000, 생년월일과 동일한 PIN 입력',
        handling: '등록 시점에 연속·반복 패턴 검증을 수행하고 사유를 구체적으로 안내합니다.',
      },
      {
        title: 'PIN 5회 연속 오류',
        trigger: '잘못된 6자리 PIN을 5회 연속 입력',
        handling: '간편 비밀번호를 잠그고 휴대폰 본인인증 또는 계정 비밀번호 확인 후 PIN을 재설정하게 합니다.',
      },
      {
        title: '키보드 접근성 및 물리 키 입력',
        trigger: '웹 환경에서 사용자가 마우스 클릭 대신 숫자 키보드로 입력 시도',
        handling: '커스텀 키패드와 함께 키보드 숫자·Backspace 이벤트를 바인딩해 이중 입력 편의성을 제공합니다.',
      },
    ],
    codeReact: `import { useState } from 'react';
import { Delete } from 'lucide-react';

export function PinKeypadCard() {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const handleDigit = (d: string) => {
    if (pin.length >= 6) return;
    const next = pin + d;
    setPin(next);
    setError('');
    if (next.length === 6) {
      if (next === '123456') {
        setError('');
      } else {
        setTimeout(() => {
          setError('PIN 번호가 일치하지 않습니다.');
          setPin('');
        }, 250);
      }
    }
  };

  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-6 border border-[#E5E8EB] text-center">
      <h2 className="text-lg font-bold text-[#191F28]">간편 비밀번호</h2>
      <p className="text-xs text-[#8B95A1] mt-0.5 mb-5">숫자 PIN</p>

      <div className="flex justify-center gap-2.5 mb-5">
        {Array.from({ length: 6 }).map((_, i) => (
          <span
            key={i}
            className={\`h-3 w-3 rounded-full transition \${
              i < pin.length ? 'bg-[#3182F6] scale-110' : 'border border-[#D1D6DB] bg-white'
            }\`}
          />
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2 max-w-[210px] mx-auto">
        {['1','2','3','4','5','6','7','8','9','','0','del'].map((key, idx) =>
          key === '' ? (
            <div key={idx} />
          ) : key === 'del' ? (
            <button
              key={idx}
              onClick={() => setPin((p) => p.slice(0, -1))}
              className="h-10 rounded-lg border border-[#E5E8EB] flex items-center justify-center text-[#4E5968] hover:bg-[#F2F4F6]"
            >
              <Delete className="w-4 h-4" />
            </button>
          ) : (
            <button
              key={idx}
              onClick={() => handleDigit(key)}
              className="h-10 rounded-lg border border-[#E5E8EB] text-sm font-semibold text-[#191F28] hover:bg-[#E8F3FF] hover:border-[#3182F6] hover:text-[#3182F6] transition"
            >
              {key}
            </button>
          )
        )}
      </div>

      <p className="mt-4 text-xs text-[#8B95A1]">{error || '6자리 입력 (데모: 123456)'}</p>
    </div>
  );
}`,
    codeHtml: `<div class="pin-card">
  <h2>간편 비밀번호</h2>
  <p class="subtitle">숫자 PIN</p>
  <div class="dots" id="pinDots"><span></span><span></span><span></span><span></span><span></span><span></span></div>
  <div class="keypad" id="keypad"></div>
  <p class="hint" id="pinHint">6자리 입력</p>
</div>

<style>
  .pin-card { width: 320px; padding: 24px; border-radius: 18px; background: #fff; border: 1px solid #e5e8eb; text-align: center; font-family: Pretendard, sans-serif; }
  .subtitle { font-size: 12px; color: #8b95a1; margin: 4px 0 18px; }
  .dots { display: flex; justify-content: center; gap: 10px; margin-bottom: 18px; }
  .dots span { width: 10px; height: 10px; border-radius: 50%; border: 1.5px solid #d1d6db; }
  .dots span.filled { background: #3182f6; border-color: #3182f6; }
  .keypad { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; max-width: 210px; margin: 0 auto; }
  .keypad button { height: 38px; border-radius: 8px; border: 1px solid #e5e8eb; background: #fff; font-weight: 600; cursor: pointer; }
  .keypad button:active { background: #3182f6; color: #fff; }
  .hint { margin-top: 14px; font-size: 12px; color: #8b95a1; }
</style>

<script>
  let pin = '';
  const pad = document.getElementById('keypad');
  ['1','2','3','4','5','6','7','8','9','','0','⌫'].forEach((k) => {
    if (!k) { pad.appendChild(document.createElement('div')); return; }
    const b = document.createElement('button');
    b.textContent = k;
    b.onclick = () => {
      pin = k === '⌫' ? pin.slice(0, -1) : (pin.length < 6 ? pin + k : pin);
      document.querySelectorAll('#pinDots span').forEach((s, i) => s.classList.toggle('filled', i < pin.length));
      if (pin.length === 6) document.getElementById('pinHint').textContent = pin === '123456' ? '잠금 해제 완료!' : 'PIN 불일치';
    };
    pad.appendChild(b);
  });
</script>`,
  },
  {
    id: 'otp',
    number: '06',
    title: 'OTP',
    subtitle: '일회용 코드',
    engLabel: 'OTP',
    category: '코드 · 본인 확인',
    summary:
      '시간 기반(TOTP) 또는 요청 기반 6자리 일회용 보안 코드를 입력하고 유효시간 타이머와 재전송 횟수를 함께 제어하는 패턴입니다.',
    whenToUse: '2차 인증(Authenticator 앱), 고액 이체 승인, 관리자 콘솔 접근',
    securityLevel: '매우 높음',
    uxPrinciples: [
      '6자리 분리된 입력 박스(Segmented Input)를 제공하고 복사+붙여넣기 시 6자리를 한 번에 분배합니다.',
      '남은 유효시간(`0:28`)과 프로그레스 바를 함께 노출해 긴박감과 만료 시점을 명확히 인지시킵니다.',
      '재전송 버튼에 잔여 횟수(`재전송 1/3`)를 표시해 무분별한 재요청을 예방합니다.',
    ],
    edgeCases: [
      {
        title: '유효 시간(30초) 만료',
        trigger: '타이머가 0:00에 도달한 뒤 코드를 입력하거나 제출 시도',
        handling: '즉시 만료 상태 배지를 띄우고 "인증 시간이 만료되었습니다. 새 코드를 발급받으세요"로 재발급을 유도합니다.',
      },
      {
        title: '재전송 한도 초과 (3/3)',
        trigger: '단시간 내 재전송 버튼을 최대 횟수 이상 연속 클릭',
        handling: '재전송 버튼을 비활성화하고 쿨다운 카운터 및 대체 인증 경로를 안내합니다.',
      },
      {
        title: '서버-클라이언트 시간 오차 (TOTP Drift)',
        trigger: '사용자 기기 시계가 30초 이상 어긋나 유효 코드가 거부되는 경우',
        handling: '서버에서 ±1 타임스텝(30초) 허용 윈도우를 두거나 기기 시간 동기화 안내를 제공합니다.',
      },
    ],
    codeReact: `import { useEffect, useState } from 'react';

export function OtpCodeCard() {
  const [digits, setDigits] = useState(['4', '8', '2', '9', '1', '3']);
  const [seconds, setSeconds] = useState(28);
  const [resendCount, setResendCount] = useState(1);

  useEffect(() => {
    if (seconds <= 0) return;
    const t = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [seconds]);

  const handleResend = () => {
    if (resendCount >= 3) return;
    setResendCount((c) => c + 1);
    setSeconds(30);
  };

  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-6 border border-[#E5E8EB] text-center">
      <h2 className="text-lg font-bold text-[#191F28]">OTP</h2>
      <p className="text-xs text-[#8B95A1] mt-0.5 mb-5">일회용 코드</p>

      <div className="flex justify-center gap-1.5 mb-3">
        {digits.map((d, idx) => (
          <input
            key={idx}
            maxLength={1}
            value={d}
            onChange={(e) => {
              const next = [...digits];
              next[idx] = e.target.value.replace(/\\D/g, '');
              setDigits(next);
            }}
            className="h-11 w-10 rounded-lg border-2 border-[#3182F6] text-center text-base font-bold text-[#191F28] outline-none"
          />
        ))}
      </div>

      <p className="text-xs font-mono text-[#4E5968]">
        0:{String(seconds).padStart(2, '0')}
      </p>
      <div className="mt-2 h-1.5 w-full rounded-full bg-[#E5E8EB] overflow-hidden">
        <div
          className="h-full bg-[#3182F6] transition-all duration-500"
          style={{ width: \`\${(seconds / 30) * 100}%\` }}
        />
      </div>

      <button
        onClick={handleResend}
        disabled={resendCount >= 3}
        className="mt-4 rounded-full bg-[#F2F4F6] px-4 py-1.5 text-xs font-medium text-[#4E5968] disabled:opacity-50"
      >
        재전송 {resendCount}/3
      </button>
    </div>
  );
}`,
    codeHtml: `<div class="otp-card">
  <h2>OTP</h2>
  <p class="subtitle">일회용 코드</p>
  <div class="boxes">
    <input maxlength="1" value="4" /><input maxlength="1" value="8" />
    <input maxlength="1" value="2" /><input maxlength="1" value="9" />
    <input maxlength="1" value="1" /><input maxlength="1" value="3" />
  </div>
  <div id="timer" class="timer">0:28</div>
  <div class="bar"><div id="barFill"></div></div>
  <button id="resendBtn" class="resend">재전송 1/3</button>
</div>

<style>
  .otp-card { width: 320px; padding: 24px; border-radius: 18px; background: #fff; border: 1px solid #e5e8eb; text-align: center; font-family: Pretendard, sans-serif; }
  .subtitle { font-size: 12px; color: #8b95a1; margin: 4px 0 18px; }
  .boxes { display: flex; justify-content: center; gap: 6px; margin-bottom: 12px; }
  .boxes input { width: 36px; height: 42px; border: 1.5px solid #3182f6; border-radius: 8px; text-align: center; font-size: 16px; font-weight: 700; }
  .timer { font-size: 12px; color: #4e5968; margin-bottom: 6px; }
  .bar { height: 5px; background: #e5e8eb; border-radius: 999px; overflow: hidden; }
  #barFill { height: 100%; width: 93%; background: #3182f6; transition: width 0.5s; }
  .resend { margin-top: 14px; border: 0; border-radius: 999px; background: #f2f4f6; padding: 7px 14px; font-size: 12px; color: #4e5968; cursor: pointer; }
</style>

<script>
  let sec = 28, count = 1;
  setInterval(() => {
    if (sec > 0) sec--;
    document.getElementById('timer').textContent = '0:' + String(sec).padStart(2, '0');
    document.getElementById('barFill').style.width = (sec / 30) * 100 + '%';
  }, 1000);
  document.getElementById('resendBtn').onclick = (e) => {
    if (count >= 3) return;
    count++; sec = 30;
    e.target.textContent = '재전송 ' + count + '/3';
  };
</script>`,
  },
  {
    id: 'sms',
    number: '07',
    title: '문자 인증',
    subtitle: '인증번호 발송',
    engLabel: 'SMS',
    category: '코드 · 본인 확인',
    summary:
      '휴대폰 SMS로 6자리 인증번호를 발송하고 OS 자동완성(`autocomplete="one-time-code"`)과 유효시간 안내를 결합한 인증 패턴입니다.',
    whenToUse: '회원가입 휴대폰 점유 인증, 비밀번호 없는 휴대폰 번호 로그인, 배송/연락처 변경',
    securityLevel: '표준',
    uxPrinciples: [
      '입력 필드에 `inputMode="numeric"` 및 `autoComplete="one-time-code"`를 적용해 모바일 자동 채우기를 지원합니다.',
      '문자 발송 완료 시 상단 배너 또는 안내 문구로 발송 번호와 유효시간(예: 3분)을 함께 표시합니다.',
      '통신 지연에 대비해 30초 후 재발송 및 스팸 차단함 확인 안내를 제공합니다.',
    ],
    edgeCases: [
      {
        title: '문자 수신 지연 또는 통신사 스팸 차단',
        trigger: '인증 요청 후 30초 이상 문자가 도착하지 않음',
        handling: '재전송 버튼 활성화와 함께 "발신번호(1588-XXXX) 스팸 차단 여부를 확인해 주세요" 가이드를 노출합니다.',
      },
      {
        title: '잘못된 휴대폰 번호 형식 입력',
        trigger: '010으로 시작하지 않거나 자릿수가 부족한 번호 입력',
        handling: '자동 하이픈 포맷팅을 적용하고 발송 버튼 클릭 전 인라인 에러를 표시합니다.',
      },
      {
        title: '인증번호 유효시간(3분) 만료 후 입력',
        trigger: '만료된 코드를 입력하고 확인 버튼 클릭',
        handling: '새 인증번호 발송 버튼을 즉시 강조하고 기존 코드는 폐기 처리합니다.',
      },
    ],
    codeReact: `import { useState } from 'react';

export function SmsAuthCard() {
  const [phone, setPhone] = useState('010-1234-5678');
  const [sentCode, setSentCode] = useState('482913');
  const [inputCode, setInputCode] = useState('');
  const [verified, setVerified] = useState<boolean | null>(null);

  const sendSms = () => {
    const generated = String(Math.floor(100000 + Math.random() * 900000));
    setSentCode(generated);
    setInputCode('');
    setVerified(null);
  };

  const verify = () => {
    setVerified(inputCode === sentCode);
  };

  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-6 border border-[#E5E8EB]">
      <h2 className="text-lg font-bold text-[#191F28] text-center">문자 인증</h2>
      <p className="text-xs text-[#8B95A1] text-center mt-0.5 mb-4">인증번호 발송</p>

      <div className="rounded-xl border border-[#3182F6] bg-[#E8F3FF] px-3.5 py-2.5 mb-4">
        <p className="text-xs font-bold text-[#191F28]">인증번호 {sentCode}</p>
        <p className="text-[11px] text-[#3182F6] mt-0.5">유효 시간 내에 입력 · 클릭해 자동 입력</p>
      </div>

      <div className="flex gap-2 mb-2.5">
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="flex-1 rounded-xl border border-[#E5E8EB] px-3 py-2 text-xs outline-none focus:border-[#3182F6]"
        />
        <button onClick={sendSms} className="rounded-xl bg-[#F2F4F6] px-3 py-2 text-xs font-semibold text-[#4E5968]">
          재발송
        </button>
      </div>

      <div className="flex gap-2">
        <input
          inputMode="numeric"
          autoComplete="one-time-code"
          value={inputCode}
          onChange={(e) => setInputCode(e.target.value)}
          placeholder="인증번호 입력"
          className="flex-1 rounded-xl border border-[#E5E8EB] px-3 py-2 text-xs outline-none focus:border-[#3182F6]"
        />
        <button onClick={verify} className="rounded-xl bg-[#3182F6] px-4 py-2 text-xs font-semibold text-white">
          확인
        </button>
      </div>

      {verified !== null && (
        <p className={\`mt-3 text-xs text-center font-medium \${verified ? 'text-[#00B386]' : 'text-[#F04452]'}\`}>
          {verified ? '휴대폰 번호 인증이 완료되었습니다.' : '인증번호가 일치하지 않습니다.'}
        </p>
      )}
    </div>
  );
}`,
    codeHtml: `<div class="sms-card">
  <h2>문자 인증</h2>
  <p class="subtitle">인증번호 발송</p>
  <div class="sms-banner" onclick="document.getElementById('smsInput').value='482913'">
    <strong>인증번호 482913</strong>
    <span>유효 시간 내에 입력</span>
  </div>
  <input id="smsInput" type="text" inputmode="numeric" autocomplete="one-time-code" placeholder="인증번호 입력" />
  <button id="smsCheck">확인</button>
</div>

<style>
  .sms-card { width: 320px; padding: 24px; border-radius: 18px; background: #fff; border: 1px solid #e5e8eb; font-family: Pretendard, sans-serif; text-align: center; }
  .subtitle { font-size: 12px; color: #8b95a1; margin: 4px 0 16px; }
  .sms-banner { border: 1.5px solid #3182f6; background: #e8f3ff; border-radius: 12px; padding: 10px 12px; text-align: left; margin-bottom: 14px; cursor: pointer; }
  .sms-banner strong { display: block; font-size: 13px; color: #191f28; }
  .sms-banner span { font-size: 11px; color: #3182f6; }
  input { width: 100%; box-sizing: border-box; padding: 10px; border: 1px solid #e5e8eb; border-radius: 10px; margin-bottom: 10px; }
  button { width: 100%; padding: 10px; border: 0; border-radius: 10px; background: #3182f6; color: #fff; font-weight: 600; cursor: pointer; }
</style>

<script>
  document.getElementById('smsCheck').onclick = () => {
    const val = document.getElementById('smsInput').value;
    alert(val === '482913' ? '문자 인증 완료!' : '인증번호를 다시 확인하세요.');
  };
</script>`,
  },
  {
    id: 'email',
    number: '08',
    title: '이메일 인증',
    subtitle: '링크·코드',
    engLabel: 'Email',
    category: '코드 · 본인 확인',
    summary:
      '이메일로 일회용 매직 링크(Magic Link) 또는 인증 코드를 발송해 계정 소유권과 유효한 메일 수신 여부를 검증하는 패턴입니다.',
    whenToUse: '패스워드리스 매직 링크 로그인, B2B 업무 이메일 소속 인증, 뉴스레터·구독 확인',
    securityLevel: '표준',
    uxPrinciples: [
      '어느 이메일 주소로 발송되었는지 마스킹 없이(또는 명확히) 표시하고 오타 시 수정 버튼을 제공합니다.',
      '사용자가 메일함에서 링크를 누르면 원래 탭이 자동으로 로그인 완료 상태로 전환(폴링/WebSocket)되면 가장 매끄럽습니다.',
      '스팸함 확인 안내 및 60초 쿨다운 재발송 버튼을 함께 배치합니다.',
    ],
    edgeCases: [
      {
        title: '인증 링크 유효시간 만료 (15분 경과)',
        trigger: '오래된 메일 내 링크를 뒤늦게 클릭한 경우',
        handling: '유효하지 않은 에러 코드 대신 "링크가 만료되었어요" 화면에서 원클릭 재발송 버튼을 제공합니다.',
      },
      {
        title: '이미 사용된 매직 링크 재클릭',
        trigger: '사내 보안 메일 스캐너(Preview Bot)가 링크를 선행 호출하거나 사용자가 두 번 클릭',
        handling: 'GET 요청만으로 즉시 소모시키지 않고 중간 확인 버튼("로그인 계속하기")을 두어 봇 소비를 방지합니다.',
      },
      {
        title: '다른 브라우저/기기에서 링크 열기',
        trigger: 'PC에서 요청하고 모바일 메일 앱에서 링크를 연 경우',
        handling: '토큰 검증 완료 시 현재 창 안내 또는 크로스 디바이스 세션 동기화 안내를 제공합니다.',
      },
    ],
    codeReact: `import { useState } from 'react';
import { Mail, CheckCircle2, Clock } from 'lucide-react';

export function EmailMagicLinkCard() {
  const [status, setStatus] = useState<'sent' | 'verified' | 'expired'>('sent');

  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-6 border border-[#E5E8EB] text-center">
      <h2 className="text-lg font-bold text-[#191F28]">이메일 인증</h2>
      <p className="text-xs text-[#8B95A1] mt-0.5 mb-6">링크·코드</p>

      <div className="mx-auto mb-5 flex h-16 w-20 items-center justify-center rounded-xl border border-[#E5E8EB] bg-[#F9FAFB] text-[#3182F6]">
        {status === 'verified' ? (
          <CheckCircle2 className="h-8 w-8 text-[#00B386]" />
        ) : status === 'expired' ? (
          <Clock className="h-8 w-8 text-[#F04452]" />
        ) : (
          <Mail className="h-8 w-8" />
        )}
      </div>

      <button
        onClick={() => setStatus('verified')}
        className="rounded-full bg-[#3182F6] px-6 py-2 text-xs font-semibold text-white hover:bg-[#1B64DA] transition"
      >
        링크 열기
      </button>

      <p className="mt-4 text-xs text-[#4E5968]">
        {status === 'sent' && 'user@company.com으로 인증 메일을 보냈습니다.'}
        {status === 'verified' && '이메일 소유 확인이 완료되었습니다.'}
        {status === 'expired' && '만료된 링크입니다. 새 인증 메일을 요청해 주세요.'}
      </p>
    </div>
  );
}`,
    codeHtml: `<div class="email-card">
  <h2>이메일 인증</h2>
  <p class="subtitle">링크·코드</p>
  <div class="envelope">✉️</div>
  <button id="openLinkBtn" class="pill-btn">링크 열기</button>
  <p id="emailMsg" class="msg">인증 메일을 확인해 주세요.</p>
</div>

<style>
  .email-card { width: 320px; padding: 24px; border-radius: 18px; background: #fff; border: 1px solid #e5e8eb; text-align: center; font-family: Pretendard, sans-serif; }
  .subtitle { font-size: 12px; color: #8b95a1; margin: 4px 0 20px; }
  .envelope { font-size: 40px; margin-bottom: 16px; }
  .pill-btn { border: 0; border-radius: 999px; background: #3182f6; color: #fff; padding: 9px 26px; font-size: 13px; font-weight: 600; cursor: pointer; }
  .msg { margin-top: 14px; font-size: 12px; color: #4e5968; }
</style>

<script>
  document.getElementById('openLinkBtn').onclick = () => {
    const msg = document.getElementById('emailMsg');
    msg.textContent = '이메일 인증이 완료되었습니다!';
    msg.style.color = '#00b386';
  };
</script>`,
  },
  {
    id: 'identity',
    number: '09',
    title: '본인 인증',
    subtitle: '휴대폰 본인 확인',
    engLabel: 'Identity',
    category: '코드 · 본인 확인',
    summary:
      'PASS·통신사 본인확인 또는 신분증/공동인증서를 통해 실명·생년월일·CI/DI 값을 대조하여 법적·실명 기반 본인 여부를 검증하는 패턴입니다.',
    whenToUse: '금융 계좌 개설, 성인/연령 확인, 아이디 찾기, 가입자 명의 대조',
    securityLevel: '매우 높음',
    uxPrinciples: [
      '단순 SMS 점유 인증과 실명 기반 본인확인(CI/DI 발급)의 차이를 명확히 설명합니다.',
      '가입 정보와 인증 정보가 불일치할 때 왜 차단되었는지 비교 카드로 알기 쉽게 안내합니다.',
      '본인확인 완료 후 자동으로 이전 화면으로 복귀하도록 콜백 상태를 관리합니다.',
    ],
    edgeCases: [
      {
        title: '가입 명의와 본인인증 명의 불일치 (김큐에이 ≠ 박큐에이)',
        trigger: '타인 명의 휴대폰이나 가족 명의로 본인인증을 진행한 경우',
        handling: '양쪽 이름/정보 불일치 상태를 명확히 비교 표시하고 본인 명의 수단으로 재시도 또는 고객센터 문의를 안내합니다.',
      },
      {
        title: '중복 가입 계정 발견 (동일 CI 존재)',
        trigger: '신규 가입 중 이미 동일한 CI(연계정보)로 가입된 계정이 발견됨',
        handling: '신규 가입을 중단하고 기존에 가입된 마스킹 아이디를 보여주며 로그인으로 전환합니다.',
      },
      {
        title: '만 14세 미만 미성년자',
        trigger: '본인확인 결과 생년월일이 만 14세 미만으로 판별됨',
        handling: '개인정보보호법 기준에 따라 법정대리인(보호자) 동의 절차를 추가 호출합니다.',
      },
    ],
    codeReact: `import { useState } from 'react';

export function IdentityVerifyCard() {
  const [verifiedName, setVerifiedName] = useState<'김큐에이' | '박큐에이'>('박큐에이');
  const registeredName = '김큐에이';
  const isMatch = registeredName === verifiedName;

  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-6 border border-[#E5E8EB] text-center">
      <h2 className="text-lg font-bold text-[#191F28]">본인 인증</h2>
      <p className="text-xs text-[#8B95A1] mt-0.5 mb-5">휴대폰 본인 확인</p>

      <div className="flex items-center justify-center gap-3 mb-5">
        <div className="flex-1 rounded-xl border border-[#E5E8EB] p-3">
          <span className="block text-[10px] text-[#8B95A1]">가입 정보</span>
          <strong className="mt-1 block text-sm text-[#191F28]">{registeredName}</strong>
        </div>
        <span className={\`text-base font-bold \${isMatch ? 'text-[#00B386]' : 'text-[#F04452]'}\`}>
          {isMatch ? '=' : '?'}
        </span>
        <div className={\`flex-1 rounded-xl border p-3 \${isMatch ? 'border-[#00B386] bg-[#E6F9F3]/40' : 'border-[#F04452] bg-[#FFEBEE]/40'}\`}>
          <span className="block text-[10px] text-[#8B95A1]">인증 정보</span>
          <strong className="mt-1 block text-sm text-[#191F28]">{verifiedName}</strong>
        </div>
      </div>

      <button
        onClick={() => setVerifiedName((n) => (n === '박큐에이' ? '김큐에이' : '박큐에이'))}
        className="w-full rounded-xl bg-[#3182F6] py-2.5 text-xs font-semibold text-white"
      >
        {isMatch ? '명의 불일치 테스트' : '본인 명의로 재인증'}
      </button>

      <p className={\`mt-3 text-xs font-medium \${isMatch ? 'text-[#00B386]' : 'text-[#F04452]'}\`}>
        {isMatch ? '가입 정보와 실명 정보가 일치합니다.' : '가입자와 인증된 명의가 서로 다릅니다.'}
      </p>
    </div>
  );
}`,
    codeHtml: `<div class="id-card">
  <h2>본인 인증</h2>
  <p class="subtitle">휴대폰 본인 확인</p>
  <div class="compare">
    <div class="box"><span>가입 정보</span><strong>김큐에이</strong></div>
    <div class="mark" id="mark">?</div>
    <div class="box"><span >인증 정보</span><strong id="authName">박큐에이</strong></div>
  </div>
  <button id="toggleId" class="btn">명의 일치 시뮬레이션</button>
</div>

<style>
  .id-card { width: 320px; padding: 24px; border-radius: 18px; background: #fff; border: 1px solid #e5e8eb; text-align: center; font-family: Pretendard, sans-serif; }
  .subtitle { font-size: 12px; color: #8b95a1; margin: 4px 0 18px; }
  .compare { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; }
  .box { flex: 1; border: 1px solid #e5e8eb; border-radius: 10px; padding: 10px; }
  .box span { display: block; font-size: 10px; color: #8b95a1; }
  .box strong { font-size: 14px; color: #191f28; }
  .mark { font-weight: 700; color: #4e5968; }
  .btn { width: 100%; border: 0; border-radius: 10px; background: #3182f6; color: #fff; padding: 10px; font-weight: 600; cursor: pointer; }
</style>

<script>
  let matched = false;
  document.getElementById('toggleId').onclick = () => {
    matched = !matched;
    document.getElementById('authName').textContent = matched ? '김큐에이' : '박큐에이';
    document.getElementById('mark').textContent = matched ? '=' : '?';
  };
</script>`,
  },
  {
    id: '2fa',
    number: '10',
    title: '2단계 인증',
    subtitle: '추가 확인 한 번 더',
    engLabel: '2FA',
    category: '세션 · 계정 보안',
    summary:
      '1차 비밀번호 로그인 이후 추가 인증(OTP, 푸시 승인, 보안 키)을 한 번 더 거쳐 계정 탈취를 방어하는 다중 인증(MFA) 패턴입니다.',
    whenToUse: '관리자 대시보드, 새로운 기기/해외 IP 접속 감지 시, 민감 설정 변경',
    securityLevel: '매우 높음',
    uxPrinciples: [
      '현재 전체 인증 과정 중 어느 단계(`비밀번호 → 추가 확인 → 로그인 완료`)에 있는지 스테퍼로 표시합니다.',
      '"추가 인증 건너뛰기?" 여부는 보안 정책(신뢰 기기 30일 유지 vs 필수 적용)에 따라 명확히 안내합니다.',
      '인증 앱 분실 시 사용할 수 있는 일회용 복구 코드(Backup Code) 입력 경로를 제공합니다.',
    ],
    edgeCases: [
      {
        title: '필수 보안 정책 계정에서 건너뛰기 시도',
        trigger: '관리자/결제 권한 계정이 추가 인증 건너뛰기를 시도할 때',
        handling: '정책상 생략 불가를 명확히 차단하고 인증을 완료해야만 세션을 발급합니다.',
      },
      {
        title: '2FA 기기 분실 (복구 코드 사용)',
        trigger: '휴대폰 교체 등으로 Authenticator 앱 코드에 접근할 수 없는 경우',
        handling: '사전 발급한 8자리 백업 복구 코드 입력 폼 또는 관리자 초기화 요청으로 우회 경로를 제공합니다.',
      },
      {
        title: '신뢰할 수 있는 기기 등록(30일 유지)',
        trigger: '개인 PC에서 매번 2차 인증을 거치는 피로도 호소',
        handling: 'HttpOnly 보안 쿠키 기반 신뢰 기기 토큰을 발급하되, 공용 PC에서는 체크하지 않도록 경고합니다.',
      },
    ],
    codeReact: `import { useState } from 'react';
import { Check, Smartphone } from 'lucide-react';

export function TwoFactorStepperCard() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [trustDevice, setTrustDevice] = useState(false);

  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-6 border border-[#E5E8EB] text-center">
      <h2 className="text-lg font-bold text-[#191F28]">2단계 인증</h2>
      <p className="text-xs text-[#8B95A1] mt-0.5 mb-6">추가 확인 한 번 더</p>

      <div className="flex items-center justify-between px-2 mb-5">
        {[
          { idx: 1, label: '비밀번호' },
          { idx: 2, label: '추가 확인' },
          { idx: 3, label: '로그인 완료' },
        ].map((item, i) => {
          const done = step >= item.idx;
          return (
            <div key={item.idx} className="flex flex-col items-center flex-1 relative">
              <div
                className={\`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold border \${
                  done
                    ? 'bg-[#3182F6] border-[#3182F6] text-white'
                    : 'bg-white border-[#E5E8EB] text-[#8B95A1]'
                }\`}
              >
                {i === 1 && !done ? <Smartphone className="w-3.5 h-3.5" /> : <Check className="w-3.5 h-3.5" />}
              </div>
              <span className="mt-1.5 text-[11px] font-medium text-[#4E5968]">{item.label}</span>
            </div>
          );
        })}
      </div>

      <label className="mb-4 flex items-center justify-center gap-2 text-xs text-[#4E5968] cursor-pointer">
        <input
          type="checkbox"
          checked={trustDevice}
          onChange={(e) => setTrustDevice(e.target.checked)}
          className="accent-[#3182F6]"
        />
        신뢰하는 기기에서 30일간 추가 인증 생략
      </label>

      <button
        onClick={() => setStep((s) => (s >= 3 ? 1 : ((s + 1) as 1 | 2 | 3)))}
        className="w-full rounded-xl bg-[#3182F6] py-2.5 text-xs font-semibold text-white"
      >
        {step === 1 ? '2차 인증 진행' : step === 2 ? '인증 승인 완료' : '처음부터 다시 테스트'}
      </button>
    </div>
  );
}`,
    codeHtml: `<div class="tfa-card">
  <h2>2단계 인증</h2>
  <p class="subtitle">추가 확인 한 번 더</p>
  <div class="steps">
    <div class="step active">✓<br/><span>비밀번호</span></div>
    <div class="step" id="step2">📱<br/><span>추가 확인</span></div>
    <div class="step" id="step3">✓<br/><span>로그인 완료</span></div>
  </div>
  <button id="next2fa" class="btn">추가 확인 완료</button>
</div>

<style>
  .tfa-card { width: 320px; padding: 24px; border-radius: 18px; background: #fff; border: 1px solid #e5e8eb; text-align: center; font-family: Pretendard, sans-serif; }
  .subtitle { font-size: 12px; color: #8b95a1; margin: 4px 0 20px; }
  .steps { display: flex; justify-content: space-between; margin-bottom: 18px; }
  .step { font-size: 11px; color: #8b95a1; }
  .step.active { color: #3182f6; font-weight: 700; }
  .btn { width: 100%; border: 0; border-radius: 10px; background: #3182f6; color: #fff; padding: 10px; font-weight: 600; cursor: pointer; }
</style>

<script>
  document.getElementById('next2fa').onclick = () => {
    document.getElementById('step2').classList.add('active');
    document.getElementById('step3').classList.add('active');
  };
</script>`,
  },
  {
    id: 'session',
    number: '11',
    title: '세션·토큰',
    subtitle: '로그인 유지 방식',
    engLabel: 'Session',
    category: '세션 · 계정 보안',
    summary:
      'Access Token(단기)과 Refresh Token(장기), 세션 TTL 만료 및 슬라이딩 갱신, 동시 접속 제어를 시각화한 로그인 유지 관리 패턴입니다.',
    whenToUse: 'SPA JWT 인증 아키텍처, 사내 보안 타임아웃 정책, 다중 기기 세션 관리',
    securityLevel: '높음',
    uxPrinciples: [
      '세션 만료 임박 시(예: 1분 전) 작업 손실을 막기 위해 "로그인 연장하기" 모달/배너를 제공합니다.',
      'Access Token 만료 시 Refresh Token Rotation으로 사용자 모르게 무중단 갱신(Silent Refresh)을 처리합니다.',
      '자동 로그인("로그인 유지") 체크 여부에 따라 브라우저 종료 시 세션 유지 정책을 다르게 적용합니다.',
    ],
    edgeCases: [
      {
        title: 'Access Token 만료 → Silent Refresh 실패',
        trigger: 'Refresh Token까지 만료되었거나 토큰 탈취 의심으로 폐기된 경우',
        handling: '진행 중인 폼 데이터를 임시 저장하거나 현재 URL을 `redirect` 파라미터로 보존한 뒤 재로그인을 유도합니다.',
      },
      {
        title: '다른 기기에서 동시 로그인 (세션 충돌)',
        trigger: '단일 세션 정책 서비스에서 새 기기가 로그인에 성공함',
        handling: '기존 기기 세션이 종료되었음을 명확히 알리는 모달을 띄워 오작동으로 오인하지 않게 합니다.',
      },
      {
        title: '장시간 유휴(Idle Timeout) 상태',
        trigger: '일정 시간 동안 API 호출이나 사용자 입력이 없는 상태',
        handling: '금융/관리자 콘솔에서는 남은 시간을 카운트다운한 뒤 자동 로그아웃하여 화면 노출 위험을 차단합니다.',
      },
    ],
    codeReact: `import { useEffect, useState } from 'react';

export function SessionTokenCard() {
  const [ttl, setTtl] = useState(80);
  const [status, setStatus] = useState<'active' | 'expired'>('active');

  useEffect(() => {
    if (status !== 'active') return;
    const t = setInterval(() => {
      setTtl((prev) => {
        if (prev <= 2) {
          setStatus('expired');
          return 0;
        }
        return prev - 2;
      });
    }, 500);
    return () => clearInterval(t);
  }, [status]);

  const refreshToken = () => {
    setTtl(100);
    setStatus('active');
  };

  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-6 border border-[#E5E8EB]">
      <h2 className="text-lg font-bold text-[#191F28] text-center">세션·토큰</h2>
      <p className="text-xs text-[#8B95A1] text-center mt-0.5 mb-6">로그인 유지 방식</p>

      <div className="flex items-center justify-between text-xs mb-1.5">
        <span className="font-medium text-[#4E5968]">토큰</span>
        <span className="font-mono text-[#3182F6]">{ttl}%</span>
      </div>
      <div className="h-2.5 w-full rounded-full bg-[#E5E8EB] overflow-hidden mb-5">
        <div
          className={\`h-full transition-all duration-300 \${
            ttl < 25 ? 'bg-[#F04452]' : 'bg-[#3182F6]'
          }\`}
          style={{ width: \`\${ttl}%\` }}
        />
      </div>

      <button
        onClick={refreshToken}
        className="w-full rounded-xl bg-[#3182F6] py-2.5 text-xs font-semibold text-white"
      >
        {status === 'expired' ? '세션 만료됨 · Refresh 재발급' : '세션 연장하기 (Silent Refresh)'}
      </button>
    </div>
  );
}`,
    codeHtml: `<div class="session-card">
  <h2>세션·토큰</h2>
  <p class="subtitle">로그인 유지 방식</p>
  <div class="label">토큰</div>
  <div class="track"><div id="tokenBar" class="fill"></div></div>
  <button id="refreshBtn" class="btn">토큰 갱신</button>
</div>

<style>
  .session-card { width: 320px; padding: 24px; border-radius: 18px; background: #fff; border: 1px solid #e5e8eb; font-family: Pretendard, sans-serif; }
  .session-card h2, .subtitle { text-align: center; margin: 0; }
  .subtitle { font-size: 12px; color: #8b95a1; margin: 4px 0 20px; }
  .label { font-size: 12px; color: #4e5968; margin-bottom: 6px; }
  .track { height: 8px; background: #e5e8eb; border-radius: 999px; overflow: hidden; margin-bottom: 16px; }
  .fill { height: 100%; width: 85%; background: #3182f6; transition: width 0.3s; }
  .btn { width: 100%; border: 0; border-radius: 10px; background: #3182f6; color: #fff; padding: 10px; font-weight: 600; cursor: pointer; }
</style>

<script>
  let pct = 85;
  setInterval(() => {
    pct = Math.max(0, pct - 5);
    document.getElementById('tokenBar').style.width = pct + '%';
  }, 600);
  document.getElementById('refreshBtn').onclick = () => { pct = 100; };
</script>`,
  },
  {
    id: 'reset',
    number: '12',
    title: '비밀번호 찾기',
    subtitle: '재설정',
    engLabel: 'Reset',
    category: '세션 · 계정 보안',
    summary:
      '비밀번호 분실 시 재설정 링크 메일 발송 → 새 비밀번호 설정 → 기존 세션 무효화 및 새로 로그인 단계로 이어지는 계정 복구 패턴입니다.',
    whenToUse: '비밀번호 기반 로그인을 제공하는 모든 서비스의 계정 복구 플로우',
    securityLevel: '높음',
    uxPrinciples: [
      '3단계 프로세스(`링크 메일 → 새 비밀번호 → 새로 로그인`)를 상단 탭/배지로 보여주어 완료까지 남은 절차를 안내합니다.',
      '비밀번호 재설정 링크에는 제한된 유효시간을 명시하고 프로그레스 바로 보여줍니다.',
      '새 비밀번호 변경 직후에는 보안상 모든 기기의 기존 세션을 로그아웃하고 새 로그인으로 연결합니다.',
    ],
    edgeCases: [
      {
        title: '직전/기존 비밀번호와 동일한 비밀번호 입력',
        trigger: '새 비밀번호 설정 단계에서 현재 사용 중인 비밀번호를 다시 입력',
        handling: '서버에서 해시 비교 후 "이전과 다른 새로운 비밀번호를 입력해 주세요"로 거부합니다.',
      },
      {
        title: '재설정 링크 유효 시간 만료',
        trigger: '링크 메일 수신 후 유효 시간이 지난 뒤 접속',
        handling: '유효시간 만료를 안내하고 1단계(이메일 입력 및 링크 재요청)로 원클릭 복귀합니다.',
      },
      {
        title: '가입되지 않은 이메일로 재설정 요청',
        trigger: '존재하지 않는 이메일 주소 입력 후 재설정 링크 요청',
        handling: '가입 여부를 노출하지 않기 위해 "입력하신 메일로 안내를 보냈습니다"라는 동일한 중립 메시지를 반환합니다.',
      },
    ],
    codeReact: `import { useState } from 'react';

export function PasswordResetFlowCard() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [newPw, setNewPw] = useState('');

  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-6 border border-[#E5E8EB]">
      <h2 className="text-lg font-bold text-[#191F28] text-center">비밀번호 찾기</h2>
      <p className="text-xs text-[#8B95A1] text-center mt-0.5 mb-5">재설정</p>

      <div className="grid grid-cols-3 gap-1.5 mb-5">
        {[
          { id: 1, label: '링크 메일' },
          { id: 2, label: '새 비밀번호' },
          { id: 3, label: '새로 로그인' },
        ].map((tab) => (
          <div
            key={tab.id}
            className={\`rounded-lg py-2 text-center text-[11px] font-semibold border \${
              step === tab.id
                ? 'bg-[#3182F6] border-[#3182F6] text-white'
                : 'bg-white border-[#E5E8EB] text-[#8B95A1]'
            }\`}
          >
            {tab.label}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="text-center">
          <button
            onClick={() => setStep(2)}
            className="text-xs font-semibold text-[#3182F6] hover:underline mb-3"
          >
            재설정 링크 요청 →
          </button>
          <div className="text-[11px] text-[#8B95A1] mb-1">링크 유효 시간</div>
          <div className="h-1.5 w-36 mx-auto rounded-full bg-[#E5E8EB] overflow-hidden">
            <div className="h-full w-2/3 bg-[#3182F6]" />
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-2.5">
          <input
            type="password"
            value={newPw}
            onChange={(e) => setNewPw(e.target.value)}
            placeholder="새 비밀번호 (8자 이상)"
            className="w-full rounded-xl border border-[#E5E8EB] px-3 py-2 text-xs"
          />
          <button
            onClick={() => setStep(3)}
            className="w-full rounded-xl bg-[#3182F6] py-2 text-xs font-semibold text-white"
          >
            비밀번호 변경 완료
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="text-center space-y-2">
          <p className="text-xs font-medium text-[#00B386]">비밀번호가 재설정되었습니다.</p>
          <button
            onClick={() => {
              setStep(1);
              setNewPw('');
            }}
            className="rounded-xl border border-[#E5E8EB] px-4 py-1.5 text-xs text-[#4E5968]"
          >
            새로 로그인하기
          </button>
        </div>
      )}
    </div>
  );
}`,
    codeHtml: `<div class="reset-card">
  <h2>비밀번호 찾기</h2>
  <p class="subtitle">재설정</p>
  <div class="tabs">
    <span class="active">링크 메일</span>
    <span>새 비밀번호</span>
    <span>새로 로그인</span>
  </div>
  <button id="reqReset" class="link-btn">재설정 링크 요청</button>
  <div class="ttl-label">링크 유효 시간</div>
  <div class="ttl-bar"><div class="ttl-fill"></div></div>
</div>

<style>
  .reset-card { width: 320px; padding: 24px; border-radius: 18px; background: #fff; border: 1px solid #e5e8eb; text-align: center; font-family: Pretendard, sans-serif; }
  .subtitle { font-size: 12px; color: #8b95a1; margin: 4px 0 18px; }
  .tabs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-bottom: 18px; }
  .tabs span { font-size: 11px; padding: 8px 4px; border-radius: 8px; border: 1px solid #e5e8eb; color: #8b95a1; }
  .tabs span.active { background: #3182f6; border-color: #3182f6; color: #fff; font-weight: 600; }
  .link-btn { border: 0; background: none; color: #3182f6; font-size: 12px; font-weight: 600; cursor: pointer; margin-bottom: 12px; }
  .ttl-label { font-size: 11px; color: #8b95a1; margin-bottom: 6px; }
  .ttl-bar { width: 120px; height: 5px; background: #e5e8eb; border-radius: 999px; margin: 0 auto; overflow: hidden; }
  .ttl-fill { width: 65%; height: 100%; background: #3182f6; }
</style>

<script>
  document.getElementById('reqReset').onclick = () => {
    alert('비밀번호 재설정 링크가 발송되었습니다.');
  };
</script>`,
  },
];

export const AUTH_CATEGORIES: Array<'전체' | AuthCategory> = [
  '전체',
  '기본 · 소셜',
  '간편 · 생체',
  '코드 · 본인 확인',
  '세션 · 계정 보안',
];
