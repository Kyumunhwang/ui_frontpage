import type { MotionPattern } from '../types';

export const THEME_07_TO_09_PATTERNS: MotionPattern[] = [
  // ===========================================================================
  // 07. 입력 필드 디자인 8종 (07-input-field, #45~#52)
  // ===========================================================================
  {
    id: '07-float-label',
    themeId: '07-input-field',
    number: '01',
    globalIndex: 45,
    titleKo: '플로팅 라벨',
    titleEn: 'Float label',
    shortDef: '포커스 또는 값 입력 시 라벨이 상단으로 부상',
    descriptionKo:
      '입력이 비어 있을 때는 플레이스홀더처럼 필드 안에 자리하다가, 포커스되거나 글자가 입력되면 작아지며 상단 테두리 위로 올라가는 라벨입니다.',
    uxGuide: [
      'CSS `peer-placeholder-shown`과 `peer-focus`를 조합해 JS 없이도 즉각 반응하게 합니다.',
      '라벨이 올라갈 때 배경색을 입력창과 맞춰 테두리 선이 라벨을 가로지르지 않게 처리합니다.',
      '라벨 글자가 잘리지 않도록 상하 패딩(`pt-5 pb-2`)을 넉넉히 둡니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 CSS peer 선택자를 활용해 포커스/입력 시 라벨이 부드럽게 위로 떠오르는 플로팅 라벨 인풋을 만들어줘.',
    reactCode: `import { useState } from 'react';

export function FloatLabelInput() {
  const [name, setName] = useState('김민수');

  return (
    <div className="w-full max-w-sm rounded-2xl bg-[#0B1017] p-5">
      <div className="relative">
        <input
          id="float-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder=" "
          className="peer w-full rounded-xl border border-slate-700 bg-[#151D2B] px-3.5 pb-2 pt-5 text-sm text-white outline-none transition focus:border-[#60A5FA]"
        />
        <label
          htmlFor="float-name"
          className="pointer-events-none absolute left-3.5 top-2 text-[10px] font-bold text-[#60A5FA] transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-xs peer-placeholder-shown:text-slate-400 peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-[#60A5FA]"
        >
          Full name
        </label>
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="fl-wrap">
  <input id="flIn" placeholder=" " value="김민수" />
  <label for="flIn">Full name</label>
</div>
<style>
  .fl-wrap { position: relative; max-width: 280px; }
  .fl-wrap input { width: 100%; padding: 20px 12px 8px; border-radius: 10px; border: 1px solid #334155; background: #151d2b; color: #fff; outline: none; }
  .fl-wrap label { position: absolute; left: 12px; top: 6px; font-size: 10px; color: #60a5fa; transition: all 0.2s; pointer-events: none; }
  .fl-wrap input:placeholder-shown + label { top: 14px; font-size: 13px; color: #94a3b8; }
  .fl-wrap input:focus + label { top: 6px; font-size: 10px; color: #60a5fa; }
</style>`,
  },
  {
    id: '07-password',
    themeId: '07-input-field',
    number: '02',
    globalIndex: 46,
    titleKo: '비밀번호 강도 & 토글',
    titleEn: 'Password',
    shortDef: '눈 아이콘 보기 전환 + 4단계 보안 강도 미터',
    descriptionKo:
      '비밀번호 입력 시 눈 아이콘으로 마스킹을 토글하고, 길이와 문자 조합에 따라 4칸 강도 막대가 실시간으로 채워지는 입력 컴포넌트입니다.',
    uxGuide: [
      '보기/숨기기 버튼에는 `aria-label="비밀번호 표시 전환"`과 `type="button"`을 지정해 폼 제출을 막습니다.',
      '강도 안내는 색상(빨강/노랑/초록)과 함께 텍스트 라벨("약함/보통/강함")을 병기합니다.',
      '비밀번호 조건 미충족 시 구체적 누락 항목을 알려줍니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 표시 토글 버튼과 4단계 실시간 보안 강도 바가 포함된 비밀번호 입력 필드를 구현해줘.',
    reactCode: `import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export function PasswordStrengthField() {
  const [pw, setPw] = useState('StrongPass9!');
  const [show, setShow] = useState(false);

  const score = [pw.length >= 8, /[A-Z]/.test(pw), /[0-9]/.test(pw), /[^A-Za-z0-9]/.test(pw)].filter(Boolean).length;
  const labels = ['입력 필요', '취약함', '보통', '양호함', '강력함'];

  return (
    <div className="w-full max-w-sm space-y-2.5 rounded-2xl bg-[#0B1017] p-4 text-white">
      <div className="relative">
        <input
          type={show ? 'text' : 'password'}
          value={pw}
          onChange={(e) => setPw(e.target.value)}
          className="w-full rounded-xl border border-slate-700 bg-[#151D2B] px-3.5 py-2.5 pr-10 text-sm outline-none focus:border-[#60A5FA]"
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          aria-label="비밀번호 표시 전환"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
        >
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {[1, 2, 3, 4].map((lv) => (
          <span
            key={lv}
            className={\`h-1.5 rounded-full transition-colors \${
              score >= lv ? (score >= 3 ? 'bg-emerald-400' : 'bg-amber-400') : 'bg-slate-800'
            }\`}
          />
        ))}
      </div>
      <p className="text-[11px] font-semibold text-emerald-400">보안 수준: {labels[score]}</p>
    </div>
  );
}`,
    htmlCode: `<div class="pw-box">
  <div class="pw-row">
    <input id="pwIn" type="password" value="Strong9!" />
    <button type="button" onclick="togglePw()">👁</button>
  </div>
  <div class="pw-bars" id="pwBars"><span></span><span></span><span></span><span></span></div>
</div>
<style>
  .pw-box { max-width: 280px; background: #0b1017; padding: 12px; border-radius: 12px; }
  .pw-row { display: flex; background: #151d2b; border: 1px solid #334155; border-radius: 10px; padding: 6px 10px; }
  .pw-row input { flex: 1; border: 0; background: transparent; color: #fff; outline: none; }
  .pw-row button { border: 0; background: transparent; color: #94a3b8; cursor: pointer; }
  .pw-bars { display: grid; grid-template-columns: repeat(4,1fr); gap: 4px; margin-top: 8px; }
  .pw-bars span { height: 4px; border-radius: 99px; background: #34d399; }
</style>
<script>
  function togglePw() { const el = document.getElementById('pwIn'); el.type = el.type === 'password' ? 'text' : 'password'; }
</script>`,
  },
  {
    id: '07-search',
    themeId: '07-input-field',
    number: '03',
    globalIndex: 47,
    titleKo: '실시간 검색 드롭다운',
    titleEn: 'Search',
    shortDef: '입력 즉시 추천 결과가 드롭다운으로 필터링',
    descriptionKo:
      '검색어 입력과 동시에 일치하는 추천 항목을 드롭다운으로 띄우고, 일치하는 문자열 구간을 하이라이트해 빠른 선택을 돕는 패턴입니다.',
    uxGuide: [
      '검색어가 있을 때는 우측에 원클릭 지우기(×) 버튼을 노출합니다.',
      '결과가 없을 때는 빈 안내 문구와 추천 키워드를 대안으로 제시합니다.',
      'Esc 키나 외부 클릭으로 드롭다운을 자연스럽게 닫습니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 실시간 필터링 및 일치 텍스트 하이라이트가 동작하는 검색 자동완성 드롭다운 인풋을 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Search, X } from 'lucide-react';

const ITEMS = ['Design System', 'Dark Mode Tokens', 'Dashboard Chart', 'Drag & Drop'];

export function SearchAutocompleteField() {
  const [q, setQ] = useState('Des');
  const matches = ITEMS.filter((item) => item.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="w-full max-w-sm rounded-2xl bg-[#0B1017] p-4 text-white">
      <div className="flex items-center gap-2 rounded-xl border border-[#60A5FA] bg-[#151D2B] px-3 py-2">
        <Search className="h-4 w-4 text-[#60A5FA]" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="검색어 입력..."
          className="w-full bg-transparent text-xs text-white outline-none"
        />
        {q && (
          <button type="button" onClick={() => setQ('')} className="text-slate-400 hover:text-white">
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
      {q && (
        <ul className="mt-1.5 rounded-xl border border-slate-800 bg-[#151D2B] p-1.5 text-xs">
          {matches.length > 0 ? (
            matches.map((m) => (
              <li key={m}>
                <button
                  type="button"
                  onClick={() => setQ(m)}
                  className="w-full rounded-lg px-2.5 py-1.5 text-left hover:bg-[#3182F6]/20 hover:text-[#60A5FA]"
                >
                  {m}
                </button>
              </li>
            ))
          ) : (
            <li className="px-2.5 py-2 text-slate-400">일치하는 검색어가 없습니다.</li>
          )}
        </ul>
      )}
    </div>
  );
}`,
    htmlCode: `<div class="sr-box">
  <input id="srIn" placeholder="검색 (예: De)..." value="De" />
  <ul id="srList"></ul>
</div>
<style>
  .sr-box { max-width: 280px; background: #0b1017; padding: 12px; border-radius: 12px; color: #fff; }
  .sr-box input { width: 100%; padding: 8px 10px; border-radius: 8px; border: 1px solid #60a5fa; background: #151d2b; color: #fff; outline: none; }
  .sr-box ul { list-style: none; padding: 6px 0 0; margin: 0; font-size: 12px; }
  .sr-box li { padding: 6px 8px; border-radius: 6px; cursor: pointer; }
  .sr-box li:hover { background: #1e293b; }
</style>
<script>
  const items = ['Design System', 'Dark Mode', 'Dashboard'];
  const render = (q) => {
    document.getElementById('srList').innerHTML = items.filter((x) => x.toLowerCase().includes(q.toLowerCase())).map((x) => \`<li>\${x}</li>\`).join('');
  };
  document.getElementById('srIn').oninput = (e) => render(e.target.value);
  render('De');
</script>`,
  },
  {
    id: '07-validation',
    themeId: '07-input-field',
    number: '04',
    globalIndex: 48,
    titleKo: '실시간 유효성 검증',
    titleEn: 'Validation',
    shortDef: '이메일 형식이 맞으면 즉시 초록 체크 배지 표시',
    descriptionKo:
      '폼 제출 버튼을 누르기 전에 이메일·도메인 형식을 실시간 검증해 통과 시 초록 체크 배지, 오류 시 빨간 보더와 교정 힌트를 즉시 보여주는 패턴입니다.',
    uxGuide: [
      '사용자가 아직 입력을 시작하지 않은 초기 상태(Pristine)에서는 오류 색상을 띄우지 않습니다.',
      '성공 상태는 초록 체크 아이콘 + "사용 가능한 이메일" 메시지로 확신을 줍니다.',
      '오류 상태 시 스크린 리더용 `aria-invalid`와 `aria-describedby`를 연결합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 이메일 정규식 검증 결과에 따라 초록 체크 성공 상태와 빨간 오류 힌트를 실시간 전환하는 Validation 인풋을 만들어줘.',
    reactCode: `import { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export function RealtimeValidationInput() {
  const [email, setEmail] = useState('alex@studio.kr');
  const isValid = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);

  return (
    <div className="w-full max-w-sm space-y-1.5 rounded-2xl bg-[#0B1017] p-4 text-white">
      <label className="text-[11px] font-bold text-slate-300">이메일 주소</label>
      <div className="relative">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={\`w-full rounded-xl border bg-[#151D2B] px-3.5 py-2.5 pr-9 text-xs outline-none transition \${
            isValid ? 'border-emerald-500' : 'border-rose-500'
          }\`}
        />
        {isValid ? (
          <CheckCircle2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-400" />
        ) : (
          <AlertCircle className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-rose-400" />
        )}
      </div>
      <p className={\`text-[11px] font-medium \${isValid ? 'text-emerald-400' : 'text-rose-400'}\`}>
        {isValid ? '올바른 이메일 형식입니다.' : '예: name@domain.com 형식으로 입력해주세요.'}
      </p>
    </div>
  );
}`,
    htmlCode: `<div class="val-wrap">
  <input id="valIn" value="alex@studio.kr" />
  <small id="valMsg">올바른 이메일입니다.</small>
</div>
<style>
  .val-wrap { max-width: 280px; background: #0b1017; padding: 12px; border-radius: 12px; color: #fff; }
  .val-wrap input { width: 100%; padding: 9px 10px; border-radius: 8px; border: 1.5px solid #10b981; background: #151d2b; color: #fff; outline: none; }
  .val-wrap small { display: block; margin-top: 6px; font-size: 11px; color: #34d399; }
</style>
<script>
  const inp = document.getElementById('valIn');
  const msg = document.getElementById('valMsg');
  inp.oninput = () => {
    const ok = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(inp.value);
    inp.style.borderColor = ok ? '#10b981' : '#f43f5e';
    msg.style.color = ok ? '#34d399' : '#fb7185';
    msg.textContent = ok ? '올바른 이메일입니다.' : '이메일 형식을 확인해주세요.';
  };
</script>`,
  },
  {
    id: '07-code',
    themeId: '07-input-field',
    number: '05',
    globalIndex: 49,
    titleKo: '6자리 OTP 코드 입력',
    titleEn: 'Code',
    shortDef: '한 글자씩 자동 이동·붙여넣기 지원 6칸 인증',
    descriptionKo:
      '문자·이메일 인증 시 6개의 독립된 숫자 칸을 제공하며, 숫자 입력 시 다음 칸으로 자동 포커스 이동, Backspace 시 이전 칸 복귀, 전체 붙여넣기를 지원합니다.',
    uxGuide: [
      '`inputMode="numeric"`과 `autoComplete="one-time-code"`로 모바일 SMS 자동 완성을 지원합니다.',
      '6자리 클립보드 붙여넣기(`onPaste`) 시 각 칸에 한 번에 분배되어야 합니다.',
      '6자리가 채워지면 자동으로 검증 완료 상태를 표시합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 자동 다음 칸 포커스 이동, Backspace 되돌아가기, 6자리 붙여넣기를 지원하는 6칸 OTP 인증 코드 입력기를 만들어줘.',
    reactCode: `import { useRef, useState } from 'react';

export function OtpCodeInput() {
  const [digits, setDigits] = useState(['2', '9', '4', '8', '1', '7']);
  const refs = useRef<Array<HTMLInputElement | null>>([]);

  const update = (idx: number, val: string) => {
    const char = val.replace(/\\D/g, '').slice(-1);
    const next = [...digits];
    next[idx] = char;
    setDigits(next);
    if (char && idx < 5) refs.current[idx + 1]?.focus();
  };

  const filled = digits.every((d) => d.length === 1);

  return (
    <div className="w-full max-w-sm rounded-2xl bg-[#0B1017] p-4 text-white">
      <p className="mb-2 text-xs font-bold">인증번호 6자리를 입력하세요</p>
      <div className="flex gap-2">
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => { refs.current[i] = el; }}
            inputMode="numeric"
            maxLength={1}
            value={d}
            onChange={(e) => update(i, e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Backspace' && !d && i > 0) refs.current[i - 1]?.focus();
            }}
            className={\`h-11 w-10 rounded-xl border bg-[#151D2B] text-center text-sm font-black outline-none transition \${
              filled ? 'border-emerald-500 text-emerald-400' : 'border-slate-700 focus:border-[#60A5FA]'
            }\`}
          />
        ))}
      </div>
      {filled && <p className="mt-2 text-[11px] font-bold text-emerald-400">✓ 인증 코드 입력 완료</p>}
    </div>
  );
}`,
    htmlCode: `<div class="otp-row" id="otpRow">
  <input maxlength="1" value="2" /><input maxlength="1" value="9" /><input maxlength="1" value="4" />
  <input maxlength="1" value="8" /><input maxlength="1" value="1" /><input maxlength="1" value="7" />
</div>
<style>
  .otp-row { display: flex; gap: 6px; }
  .otp-row input { width: 34px; height: 42px; text-align: center; border-radius: 10px; border: 1px solid #10b981; background: #151d2b; color: #fff; font-weight: 800; }
</style>
<script>
  const ins = [...document.querySelectorAll('#otpRow input')];
  ins.forEach((el, i) => el.oninput = () => { if (el.value && ins[i + 1]) ins[i + 1].focus(); });
</script>`,
  },
  {
    id: '07-stepper',
    themeId: '07-input-field',
    number: '06',
    globalIndex: 50,
    titleKo: '수량 스테퍼 필드',
    titleEn: 'Stepper',
    shortDef: '− / + 버튼으로 수량과 총액을 즉시 계산',
    descriptionKo:
      '장바구니 수량이나 투숙 인원을 좌우 `−` / `+` 버튼으로 오타 없이 1단위 증감시키고 하단 합계 금액을 실시간 갱신하는 컴포넌트입니다.',
    uxGuide: [
      '최소값(1) 도달 시 `−` 버튼을 비활성화(opacity 0.4)해 음수 입력을 방지합니다.',
      '수량과 금액 숫자에 `tabular-nums`를 적용해 값이 바뀌어도 레이아웃이 흔들리지 않게 합니다.',
      '최대 재고 제한이 있다면 `+` 클릭 시 토스트나 최대 안내를 표시합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 최소·최대 수량 제한과 실시간 총액 계산이 연동되는 장바구니 스테퍼(Stepper) 컨트롤을 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

export function QuantityStepperField() {
  const [qty, setQty] = useState(4);
  const unitPrice = 25000;

  return (
    <div className="w-full max-w-sm space-y-3 rounded-2xl border border-slate-800 bg-[#0B1017] p-4 text-white">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold">디자인 시스템 키트</p>
          <p className="text-[11px] text-slate-400">개당 {unitPrice.toLocaleString()}원</p>
        </div>
        <div className="flex items-center gap-3 rounded-full border border-slate-700 bg-[#151D2B] px-2 py-1">
          <button
            type="button"
            disabled={qty <= 1}
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-800 disabled:opacity-35"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="w-5 text-center text-xs font-black tabular-nums">{qty}</span>
          <button
            type="button"
            disabled={qty >= 10}
            onClick={() => setQty((q) => Math.min(10, q + 1))}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-[#60A5FA] text-[#0B1017] disabled:opacity-35"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
      <div className="flex justify-between border-t border-slate-800 pt-2.5 text-xs">
        <span className="text-slate-400">총 결제 금액</span>
        <strong className="text-sm font-black text-[#60A5FA] tabular-nums">
          {(qty * unitPrice).toLocaleString()}원
        </strong>
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="stp">
  <button onclick="chg(-1)">−</button>
  <strong id="stpVal">4</strong>
  <button onclick="chg(1)">+</button>
</div>
<style>
  .stp { display: inline-flex; align-items: center; gap: 14px; background: #151d2b; color: #fff; padding: 6px 10px; border-radius: 999px; }
  .stp button { width: 28px; height: 28px; border-radius: 999px; border: 0; background: #3182f6; color: #fff; cursor: pointer; }
</style>
<script>
  let q = 4;
  function chg(d) { q = Math.max(1, q + d); document.getElementById('stpVal').textContent = q; }
</script>`,
  },
  {
    id: '07-tags',
    themeId: '07-input-field',
    number: '07',
    globalIndex: 51,
    titleKo: '태그 칩 입력기',
    titleEn: 'Tags',
    shortDef: 'Enter 입력 시 텍스트가 태그 칩으로 변환',
    descriptionKo:
      '스킬·키워드 입력란에 텍스트를 치고 Enter 또는 쉼표(,)를 누르면 입력창 안쪽에 삭제 가능한 칩으로 쌓이고, 빈 상태에서 Backspace로 마지막 칩을 지우는 패턴입니다.',
    uxGuide: [
      '중복 태그 입력 시 무시하거나 살짝 강조해 중복 등록을 방지합니다.',
      '입력창이 칩과 한 컨테이너 안에 어우러지도록 `flex-wrap`으로 감쌉니다.',
      '모바일 사용자를 위해 쉼표(,) 입력도 확정 트리거로 함께 지원합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 Enter 입력 시 태그 칩이 추가되고 Backspace·× 버튼으로 삭제 가능한 태그 입력 필드를 구현해줘.',
    reactCode: `import { useState } from 'react';
import { X } from 'lucide-react';

export function TagChipInput() {
  const [tags, setTags] = useState(['UI', 'Motion']);
  const [draft, setDraft] = useState('');

  const addTag = () => {
    const clean = draft.trim().replace(/,$/, '');
    if (clean && !tags.includes(clean)) setTags((prev) => [...prev, clean]);
    setDraft('');
  };

  return (
    <div className="w-full max-w-sm rounded-2xl bg-[#0B1017] p-4 text-white">
      <p className="mb-1.5 text-[11px] font-bold text-slate-300">보유 스킬 (Enter로 추가)</p>
      <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-700 bg-[#151D2B] p-2 focus-within:border-[#60A5FA]">
        {tags.map((t) => (
          <span key={t} className="inline-flex items-center gap-1 rounded-lg bg-[#3182F6]/20 px-2 py-1 text-xs font-bold text-[#60A5FA]">
            {t}
            <button type="button" onClick={() => setTags((p) => p.filter((x) => x !== t))}>
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ',') {
              e.preventDefault();
              addTag();
            } else if (e.key === 'Backspace' && !draft && tags.length) {
              setTags((p) => p.slice(0, -1));
            }
          }}
          placeholder="스킬 입력..."
          className="min-w-20 flex-1 bg-transparent px-1 text-xs outline-none"
        />
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="tg-box" id="tgBox">
  <span class="tg-chip">UI</span>
  <input id="tgIn" placeholder="태그 입력 후 Enter" />
</div>
<style>
  .tg-box { display: flex; flex-wrap: wrap; gap: 6px; max-width: 280px; background: #151d2b; border: 1px solid #334155; padding: 8px; border-radius: 10px; }
  .tg-chip { background: rgba(49,130,246,0.2); color: #60a5fa; padding: 3px 8px; border-radius: 6px; font-size: 12px; }
  .tg-box input { border: 0; background: transparent; color: #fff; outline: none; font-size: 12px; flex: 1; }
</style>
<script>
  const ti = document.getElementById('tgIn');
  ti.onkeydown = (e) => {
    if (e.key === 'Enter' && ti.value.trim()) {
      const s = document.createElement('span');
      s.className = 'tg-chip'; s.textContent = ti.value.trim();
      document.getElementById('tgBox').insertBefore(s, ti);
      ti.value = '';
    }
  };
</script>`,
  },
  {
    id: '07-date-mask',
    themeId: '07-input-field',
    number: '08',
    globalIndex: 52,
    titleKo: '날짜 자동 포맷 마스크',
    titleEn: 'Date mask',
    shortDef: '숫자만 입력해도 YYYY / MM / DD 슬래시 자동 삽입',
    descriptionKo:
      '생년월일이나 카드 유효기간 입력 시 사용자가 구분자(`/`)를 직접 누르지 않아도 숫자만 치면 자동으로 서식이 완성되는 마스킹 입력 필드입니다.',
    uxGuide: [
      '숫자 외의 문자는 즉시 제거(`replace(/\\D/g, "")`)하고 최대 8자리로 제한합니다.',
      '필드 상단 또는 플레이스홀더에 `YYYY / MM / DD` 형식을 안내합니다.',
      '온스크린 키패드나 숫자 키패드(`inputMode="numeric"`)를 연동하면 오타가 크게 줄어듭니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 숫자만 입력하면 YYYY / MM / DD 구분자가 자동으로 포맷되는 날짜 마스킹 입력기와 미니 숫자 키패드를 구현해줘.',
    reactCode: `import { useState } from 'react';

function formatDateMask(raw: string) {
  const digits = raw.replace(/\\D/g, '').slice(0, 8);
  if (digits.length <= 4) return digits;
  if (digits.length <= 6) return \`\${digits.slice(0, 4)} / \${digits.slice(4)}\`;
  return \`\${digits.slice(0, 4)} / \${digits.slice(4, 6)} / \${digits.slice(6)}\`;
}

export function DateMaskInput() {
  const [value, setValue] = useState('1998 / 11 / 20');

  return (
    <div className="w-full max-w-sm space-y-2 rounded-2xl bg-[#0B1017] p-4 text-white">
      <label className="text-[11px] font-bold text-slate-300">생년월일 (숫자만 입력)</label>
      <input
        inputMode="numeric"
        value={value}
        onChange={(e) => setValue(formatDateMask(e.target.value))}
        placeholder="YYYY / MM / DD"
        className="w-full rounded-xl border border-emerald-500/70 bg-[#151D2B] px-3.5 py-2.5 text-sm font-bold tracking-wider outline-none focus:border-[#60A5FA]"
      />
      <p className="text-[10px] text-slate-400">자동 포맷 적용됨 · 8자리 숫자 기준</p>
    </div>
  );
}`,
    htmlCode: `<input id="dmIn" placeholder="YYYY / MM / DD" value="1998 / 11 / 20" class="dm-in" />
<style>
  .dm-in { max-width: 240px; padding: 10px 12px; border-radius: 10px; border: 1px solid #10b981; background: #151d2b; color: #fff; font-weight: 700; }
</style>
<script>
  document.getElementById('dmIn').oninput = (e) => {
    const d = e.target.value.replace(/\\D/g, '').slice(0, 8);
    e.target.value = d.length <= 4 ? d : d.length <= 6 ? \`\${d.slice(0,4)} / \${d.slice(4)}\` : \`\${d.slice(0,4)} / \${d.slice(4,6)} / \${d.slice(6)}\`;
  };
</script>`,
  },

  // ===========================================================================
  // 08. 로딩 애니메이션 8종 (08-loading-anim, #53~#60)
  // ===========================================================================
  {
    id: '08-spinner',
    themeId: '08-loading-anim',
    number: '01',
    globalIndex: 53,
    titleKo: '아크 스피너',
    titleEn: 'Spinner',
    shortDef: '대기 시간을 알리는 매끈한 원형 회전 링',
    descriptionKo:
      '짧은 비동기 작업(1~3초) 중 화면이나 버튼 내부에 표시하는 270도 원호 회전 인디케이터입니다.',
    uxGuide: [
      '스피너 트랙 배경(15% 투명도)과 회전 아크(100% 컬러)를 겹쳐 회전 중심이 흔들리지 않게 합니다.',
      '`role="status"`와 `aria-label="불러오는 중"`을 지정합니다.',
      '5초 이상 걸리는 작업에는 진행 바나 취소 버튼을 함께 제공합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 부드러운 회전 아크 트랙을 가진 SVG/CSS 스피너(Spinner) 컴포넌트를 구현해줘.',
    reactCode: `export function ArcSpinnerDemo() {
  return (
    <div className="flex h-44 w-full max-w-sm flex-col items-center justify-center gap-3 rounded-2xl bg-[#0B1017] text-white">
      <div
        role="status"
        aria-label="불러오는 중"
        className="h-12 w-12 animate-spin rounded-full border-4 border-slate-700 border-t-[#60A5FA]"
      />
      <span className="text-xs font-semibold text-slate-400">데이터를 동기화하고 있습니다...</span>
    </div>
  );
}`,
    htmlCode: `<div class="arc-spinner" role="status" aria-label="로딩 중"></div>
<style>
  .arc-spinner { width: 44px; height: 44px; border-radius: 999px; border: 4px solid #1e293b; border-top-color: #60a5fa; animation: spin 0.8s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
</style>`,
  },
  {
    id: '08-typing-dots',
    themeId: '08-loading-anim',
    number: '02',
    globalIndex: 54,
    titleKo: '말풍선 타이핑 점',
    titleEn: 'Typing dots',
    shortDef: '상대방 입력 중임을 알리는 3개 점 바운스',
    descriptionKo:
      '메신저나 AI 챗봇에서 답변을 작성 중일 때 말풍선 안쪽의 점 3개가 순차적으로 위아래 파동을 그리는 대기 인디케이터입니다.',
    uxGuide: [
      '각 점에 150ms 간격의 `animationDelay`를 적용해 파도타기 리듬을 만듭니다.',
      '하단에 "상대방이 입력 중입니다..." 보조 텍스트를 작게 병기하면 체감 대기 시간이 줄어듭니다.',
      '과도한 점프(4~5px 이내)는 피합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 채팅 말풍선 안에서 점 3개가 파도처럼 순차 바운스되는 Typing Dots 컴포넌트를 만들어줘.',
    reactCode: `export function ChatTypingDots() {
  return (
    <div className="w-full max-w-sm space-y-2.5 rounded-2xl bg-[#0B1017] p-4 text-white">
      <div className="ml-auto w-fit rounded-2xl rounded-br-sm bg-[#60A5FA] px-3.5 py-2 text-xs font-bold text-[#0B1017]">
        혹시 출발하셨나요?
      </div>
      <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm bg-[#151D2B] px-4 py-3">
        {[0, 150, 300].map((delay) => (
          <span
            key={delay}
            style={{ animation: 'motion-dots 1.2s ease-in-out infinite', animationDelay: \`\${delay}ms\` }}
            className="h-2 w-2 rounded-full bg-slate-300"
          />
        ))}
      </div>
      <p className="text-[10px] text-slate-400">상대방이 입력 중입니다...</p>
    </div>
  );
}`,
    htmlCode: `<div class="td-bubble"><span></span><span></span><span></span></div>
<style>
  .td-bubble { display: inline-flex; gap: 5px; background: #151d2b; padding: 12px 16px; border-radius: 16px; }
  .td-bubble span { width: 7px; height: 7px; border-radius: 999px; background: #cbd5e1; animation: td 1.1s infinite ease-in-out; }
  .td-bubble span:nth-child(2) { animation-delay: 0.15s; }
  .td-bubble span:nth-child(3) { animation-delay: 0.3s; }
  @keyframes td { 0%,80%,100%{transform:translateY(0);opacity:.4} 40%{transform:translateY(-5px);opacity:1} }
</style>`,
  },
  {
    id: '08-progress-bar-load',
    themeId: '08-loading-anim',
    number: '03',
    globalIndex: 55,
    titleKo: '퍼센트 진행 바',
    titleEn: 'Progress bar',
    shortDef: '파일 업로드 진행률과 퍼센트를 선형 바에 표시',
    descriptionKo:
      '영상·문서 업로드처럼 소요 시간을 예측할 수 있는 작업에서 `0% → 100%` 수치와 함께 수평 게이지가 차오르는 정량 진행 바입니다.',
    uxGuide: [
      '퍼센트 숫자는 `tabular-nums`로 지정해 숫자가 증가해도 흔들리지 않게 합니다.',
      '파일명과 현재 상태("업로드 중...", "완료")를 진행 바 위에 함께 배치합니다.',
      '다시 테스트할 수 있도록 재시작/일시정지 컨트롤을 제공하면 QA가 편리합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 파일명과 실시간 퍼센트 카운트가 연동되어 부드럽게 차오르는 업로드 진행 바(Progress Bar)를 만들어줘.',
    reactCode: `import { useEffect, useState } from 'react';

export function LinearUploadProgress() {
  const [pct, setPct] = useState(64);

  useEffect(() => {
    const id = window.setInterval(() => {
      setPct((p) => (p >= 100 ? 12 : p + 4));
    }, 350);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="w-full max-w-sm rounded-2xl border border-slate-800 bg-[#151D2B] p-4 text-white">
      <div className="flex items-center justify-between text-xs">
        <span className="font-bold">design_demo.mp4</span>
        <span className="text-slate-400">{pct === 100 ? '완료' : '업로드 중...'}</span>
      </div>
      <p className="mt-2 text-2xl font-black text-[#60A5FA] tabular-nums">{pct}%</p>
      <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
        <div
          style={{ width: \`\${pct}%\` }}
          className="h-full rounded-full bg-gradient-to-r from-[#3182F6] to-[#7DD3FC] transition-all duration-300"
        />
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="pb-card">
  <strong>video.mp4 <span id="pbPct">68%</span></strong>
  <div class="pb-track"><div id="pbFill" style="width:68%"></div></div>
</div>
<style>
  .pb-card { max-width: 280px; background: #151d2b; color: #fff; padding: 14px; border-radius: 14px; font-size: 13px; }
  .pb-card strong { display: flex; justify-content: space-between; margin-bottom: 10px; }
  .pb-track { height: 8px; border-radius: 99px; background: #0b1017; overflow: hidden; }
  #pbFill { height: 100%; background: #60a5fa; transition: width 0.3s; }
</style>`,
  },
  {
    id: '08-skeleton',
    themeId: '08-loading-anim',
    number: '04',
    globalIndex: 56,
    titleKo: '스켈레톤 쉬머',
    titleEn: 'Skeleton',
    shortDef: '실제 피드 뼈대를 유지한 채 빛이 흐르는 플레이스홀더',
    descriptionKo:
      '콘텐츠 로딩 중 텅 빈 화면 대신 아바타와 텍스트 줄의 자리(뼈대)를 미리 그리고 그 위로 은은한 빛(Shimmer)을 흘려 체감 속도를 높이는 기법입니다.',
    uxGuide: [
      '로딩 완료 후 실데이터가 들어올 때 레이아웃 시프트(CLS)가 발생하지 않도록 높이를 일치시킵니다.',
      '스켈레톤 행마다 막대 길이를 다르게(예: 75%, 50%) 두어 실제 글처럼 보이게 합니다.',
      '쉬머 애니메이션 속도는 1.5~1.8초가 눈의 피로가 가장 적습니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 실데이터 전환 토글을 포함한 리스트형 스켈레톤 쉬머(Skeleton Shimmer) UI를 만들어줘.',
    reactCode: `import { useState } from 'react';

export function SkeletonShimmerFeed() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="w-full max-w-sm space-y-3 rounded-2xl bg-[#0B1017] p-4 text-white">
      <div className="flex items-center justify-between text-xs">
        <span className="font-bold">Feed</span>
        <button type="button" onClick={() => setLoaded((v) => !v)} className="text-[#60A5FA] font-bold">
          {loaded ? '로딩 상태로 보기' : '데이터 로드 완료'}
        </button>
      </div>
      {[1, 2, 3].map((n) =>
        loaded ? (
          <div key={n} className="flex items-center gap-3 rounded-xl bg-[#151D2B] p-3 text-xs">
            <div className="h-9 w-9 shrink-0 rounded-full bg-[#3182F6]/30" />
            <div>
              <p className="font-bold">업데이트 알림 #{n}</p>
              <p className="text-[11px] text-slate-400">정상적으로 데이터를 불러왔습니다.</p>
            </div>
          </div>
        ) : (
          <div key={n} className="flex items-center gap-3 rounded-xl bg-[#151D2B] p-3">
            <div className="h-9 w-9 shrink-0 rounded-full bg-slate-800 animate-pulse" />
            <div className="flex-1 space-y-2">
              <div className="h-2.5 w-3/4 rounded bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 animate-motion-shimmer" />
              <div className="h-2 w-1/2 rounded bg-slate-800 animate-pulse" />
            </div>
          </div>
        ),
      )}
    </div>
  );
}`,
    htmlCode: `<div class="sk-row">
  <div class="sk-ava"></div>
  <div class="sk-lines"><div class="sk-bar"></div><div class="sk-bar short"></div></div>
</div>
<style>
  .sk-row { display: flex; gap: 10px; max-width: 280px; background: #151d2b; padding: 12px; border-radius: 12px; }
  .sk-ava { width: 36px; height: 36px; border-radius: 999px; background: #1e293b; }
  .sk-lines { flex: 1; display: grid; gap: 8px; }
  .sk-bar { height: 10px; border-radius: 6px; background: linear-gradient(90deg,#1e293b 25%,#334155 50%,#1e293b 75%); background-size: 200% 100%; animation: sk 1.5s infinite linear; }
  .sk-bar.short { width: 60%; }
  @keyframes sk { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
</style>`,
  },
  {
    id: '08-ai-shimmer',
    themeId: '08-loading-anim',
    number: '05',
    globalIndex: 57,
    titleKo: 'AI 응답 쉬머 스트림',
    titleEn: 'AI shimmer',
    shortDef: '스파클 아이콘과 함께 답변 줄이 빛나며 생성',
    descriptionKo:
      '생성형 AI 어시스턴트가 주간 일정이나 요약 답변을 생성할 때 별빛 아이콘이 반짝이며 텍스트 라인이 빛을 띠고 순차 출력되는 패턴입니다.',
    uxGuide: [
      '사용자의 질문 버블 바로 아래에서 응답 생성 중임을 보여 맥락을 유지합니다.',
      '스트리밍 중 "생성 중지" 옵션을 함께 두면 긴 답변 제어가 쉬워집니다.',
      '그라데이션 텍스트 쉬머로 AI 처리 중이라는 느낌을 세련되게 전달합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 AI 스파클 아이콘과 함께 일정 항목이 순차 스트리밍되며 쉬머 효과가 흐르는 AI 응답 UI를 만들어줘.',
    reactCode: `import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

const LINES = ['Mon · 딥워크 디자인 시스템 정리', 'Tue · 프로토타입 사용성 테스트', 'Wed · 프로덕션 릴리즈'];

export function AiShimmerStream() {
  const [count, setCount] = useState(1);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCount((c) => (c >= LINES.length ? 1 : c + 1));
    }, 900);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="w-full max-w-sm space-y-3 rounded-2xl bg-[#0B1017] p-4 text-white">
      <div className="ml-auto w-fit rounded-xl bg-[#1E293B] px-3 py-1.5 text-xs">이번 주 계획 세워줘</div>
      <div className="space-y-2 rounded-2xl border border-slate-800 bg-[#151D2B] p-3.5">
        <div className="flex items-center gap-1.5 text-xs font-bold text-[#60A5FA]">
          <Sparkles className="h-3.5 w-3.5 animate-pulse" />
          AI가 계획을 정리 중입니다...
        </div>
        {LINES.slice(0, count).map((line) => (
          <p key={line} className="text-xs text-slate-200 transition-opacity duration-300">
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="ai-card">
  <div class="ai-spark">✦ AI 응답 생성 중...</div>
  <p class="ai-shimmer">Mon · 딥워크 및 UI 정리</p>
</div>
<style>
  .ai-card { max-width: 280px; background: #151d2b; padding: 14px; border-radius: 14px; color: #fff; font-size: 12px; }
  .ai-spark { color: #60a5fa; font-weight: 700; margin-bottom: 6px; }
  .ai-shimmer { background: linear-gradient(90deg,#94a3b8,#fff,#94a3b8); background-size: 200% 100%; -webkit-background-clip: text; color: transparent; animation: ai 1.8s infinite linear; }
  @keyframes ai { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
</style>`,
  },
  {
    id: '08-progress-ring',
    themeId: '08-loading-anim',
    number: '06',
    globalIndex: 58,
    titleKo: '원형 진행 링',
    titleEn: 'Progress ring',
    shortDef: 'SVG 원호 게이지와 중앙 퍼센트 결합',
    descriptionKo:
      '대용량 파일 다운로드나 워치/모바일 컴팩트 카드에서 SVG `stroke-dashoffset`으로 원형 링이 차오르며 중앙에 퍼센트를 표시하는 패턴입니다.',
    uxGuide: [
      '`strokeLinecap="round"`를 적용하면 진행 끝부분이 둥글어져 시각적 완성도가 올라갑니다.',
      '링 하단에 "3개 파일 중 2개 다운로드 중"처럼 세부 상태를 함께 적어줍니다.',
      '`transition-[stroke-dashoffset] duration-300`으로 수치가 부드럽게 이어지게 합니다.',
    ],
    vibePrompt:
      'React + SVG로 stroke-dashoffset이 실시간 업데이트되며 중앙에 퍼센트가 표시되는 원형 Progress Ring을 구현해줘.',
    reactCode: `import { useState } from 'react';

export function CircularProgressRing() {
  const [pct, setPct] = useState(61);
  const r = 40;
  const c = 2 * Math.PI * r;
  const offset = c - (pct / 100) * c;

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-3 rounded-2xl bg-[#0B1017] p-5 text-white">
      <div className="relative h-28 w-28">
        <svg viewBox="0 0 100 100" className="-rotate-90">
          <circle cx="50" cy="50" r={r} fill="none" stroke="#1E293B" strokeWidth="8" />
          <circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke="#60A5FA"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={offset}
            className="transition-all duration-300"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-lg font-black tabular-nums">
          {pct}%
        </span>
      </div>
      <div className="flex gap-2 text-xs">
        {[25, 61, 100].map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setPct(v)}
            className="rounded-lg bg-[#151D2B] px-2.5 py-1 font-bold text-[#60A5FA]"
          >
            {v}%
          </button>
        ))}
      </div>
    </div>
  );
}`,
    htmlCode: `<svg viewBox="0 0 100 100" width="100" height="100" style="transform:rotate(-90deg)">
  <circle cx="50" cy="50" r="38" fill="none" stroke="#1e293b" stroke-width="8" />
  <circle cx="50" cy="50" r="38" fill="none" stroke="#60a5fa" stroke-width="8" stroke-linecap="round" stroke-dasharray="238.7" stroke-dashoffset="93" />
</svg>`,
  },
  {
    id: '08-pull-refresh-load',
    themeId: '08-loading-anim',
    number: '07',
    globalIndex: 59,
    titleKo: '당겨서 새로고침 로딩',
    titleEn: 'Pull refresh',
    shortDef: '상단을 아래로 당기면 스피너가 풀리며 피드 갱신',
    descriptionKo:
      '모바일 인박스나 피드 최상단을 아래로 잡아당기면 새로고침 인디케이터가 내려오며 회전하고, 완료 후 새 항목이 상단에 추가되는 제스처 로딩입니다.',
    uxGuide: [
      '당기는 거리에 비례한 저항감(Damping)을 주어 고무줄처럼 자연스럽게 당겨지게 합니다.',
      '임계점(예: 50px)을 넘기면 "놓아서 새로고침" 상태로 힌트를 바꿉니다.',
      '데스크톱 사용자를 위해 상단 "당겨서 새로고침" 버튼 트리거도 함께 제공합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 당기기 버튼/드래그 시 상단 인디케이터가 내려오며 회전한 뒤 새 메시지를 추가하는 Pull-to-refresh 데모를 만들어줘.',
    reactCode: `import { useState } from 'react';
import { RefreshCw } from 'lucide-react';

export function PullToRefreshLoading() {
  const [refreshing, setRefreshing] = useState(false);
  const [count, setCount] = useState(3);

  const triggerRefresh = () => {
    if (refreshing) return;
    setRefreshing(true);
    window.setTimeout(() => {
      setCount((c) => c + 1);
      setRefreshing(false);
    }, 900);
  };

  return (
    <div className="w-full max-w-sm rounded-2xl border border-slate-800 bg-[#0B1017] p-4 text-white">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-bold">Inbox ({count})</span>
        <button
          type="button"
          onClick={triggerRefresh}
          className="inline-flex items-center gap-1 rounded-lg bg-[#151D2B] px-2.5 py-1 text-[11px] font-bold text-[#60A5FA]"
        >
          <RefreshCw className={\`h-3 w-3 \${refreshing ? 'animate-spin' : ''}\`} />
          당겨서 새로고침
        </button>
      </div>
      <div className={\`transition-transform duration-300 space-y-2 \${refreshing ? 'translate-y-2 opacity-75' : ''}\`}>
        {Array.from({ length: Math.min(4, count) }, (_, i) => (
          <div key={i} className="flex items-center gap-2.5 rounded-xl bg-[#151D2B] p-2.5 text-xs">
            <span className="h-3 w-3 rounded-full bg-[#60A5FA]" />
            <span>메시지 항목 #{count - i}</span>
          </div>
        ))}
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="pr-box">
  <button onclick="doRefresh()">↻ 당겨서 새로고침</button>
  <div id="prStatus">대기 중</div>
</div>
<style>
  .pr-box { max-width: 260px; background: #0b1017; color: #fff; padding: 14px; border-radius: 12px; font-size: 12px; }
  .pr-box button { border: 0; background: #151d2b; color: #60a5fa; padding: 6px 10px; border-radius: 8px; cursor: pointer; margin-bottom: 8px; }
</style>
<script>
  function doRefresh() {
    const s = document.getElementById('prStatus');
    s.textContent = '새로고침 중...';
    setTimeout(() => s.textContent = '방금 갱신 완료!', 800);
  }
</script>`,
  },
  {
    id: '08-shape-morph',
    themeId: '08-loading-anim',
    number: '08',
    globalIndex: 60,
    titleKo: '셰이프 모핑 스플래시',
    titleEn: 'Shape morph',
    shortDef: '유기적인 도형이 둥글게 변형되며 공간 준비',
    descriptionKo:
      '앱 초기 진입 또는 워크스페이스 전환 시 원·사각형·유기적 블롭 형태로 `border-radius`가 부드럽게 변형되며 대기감을 브랜드 경험으로 바꾸는 모션입니다.',
    uxGuide: [
      'CSS `@keyframes`의 `border-radius` 8값 문법을 쓰면 SVG 없이도 부드러운 모핑이 됩니다.',
      '하단에 "작업 공간을 준비하고 있습니다"와 같은 짧은 문구로 현재 진행 상황을 알립니다.',
      '블롭 주변에 은은한 글로우(`shadow`)를 더해 다크 배경에서 깊이감을 살립니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 CSS keyframes border-radius 모핑과 회전이 부드럽게 반복되는 Shape Morph 스플래시 로더를 만들어줘.',
    reactCode: `export function ShapeMorphSplash() {
  return (
    <div className="flex h-52 w-full max-w-sm flex-col items-center justify-center gap-4 rounded-2xl bg-[#0B1017] text-white">
      <div className="h-16 w-16 bg-gradient-to-br from-[#7DD3FC] to-[#3182F6] shadow-[0_0_32px_rgba(96,165,250,0.45)] animate-motion-morph" />
      <p className="text-xs font-semibold text-slate-300">작업 공간을 준비하고 있습니다...</p>
    </div>
  );
}`,
    htmlCode: `<div class="morph-orb"></div>
<style>
  .morph-orb { width: 64px; height: 64px; background: linear-gradient(135deg,#7dd3fc,#3182f6); animation: morph 4s ease-in-out infinite; }
  @keyframes morph {
    0%,100% { border-radius: 28% 72% 66% 34% / 38% 32% 68% 62%; transform: rotate(0deg); }
    50% { border-radius: 64% 36% 32% 68% / 62% 68% 32% 38%; transform: rotate(180deg); }
  }
</style>`,
  },

  // ===========================================================================
  // 09. 알림 UI 디자인 8종 (09-notification-ui, #61~#68)
  // ===========================================================================
  {
    id: '09-toast',
    themeId: '09-notification-ui',
    number: '01',
    globalIndex: 61,
    titleKo: '하단 토스트 알림',
    titleEn: 'Toast',
    shortDef: '화면 하단에 잠깐 떠올랐다 사라지는 확인 피드백',
    descriptionKo:
      '저장·보관·복사 같은 작업 직후 하단 중앙에 밝은 알약형 바를 띄워 결과를 알리고, 필요 시 짧은 단일 액션(Undo)을 제공하는 경량 알림입니다.',
    uxGuide: [
      '한 문장(15~25자) 이내로 간결하게 작성하고 자동 소멸 시간은 3초 내외로 둡니다.',
      '`aria-live="polite"`를 설정해 시각장애인 사용자에게도 방해 없이 읽어줍니다.',
      '하단 탭 바가 있는 화면이라면 탭 바 위로 12px 띄워 가리지 않게 합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 하단에서 부드럽게 올라왔다가 3초 후 자동으로 사라지는 화이트 캡슐 토스트(Toast) 컴포넌트를 만들어줘.',
    reactCode: `import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

export function BottomToastDemo() {
  const [open, setOpen] = useState(true);

  const showToast = () => {
    setOpen(true);
    window.setTimeout(() => setOpen(false), 3000);
  };

  return (
    <div className="relative flex h-52 w-full max-w-sm flex-col items-start justify-between rounded-2xl bg-[#0B1017] p-4 text-white">
      <button type="button" onClick={showToast} className="rounded-xl bg-[#3182F6] px-3.5 py-2 text-xs font-bold">
        토스트 띄우기
      </button>
      <div
        role="status"
        aria-live="polite"
        className={\`flex w-full items-center justify-between rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-[#191F28] shadow-2xl transition-all duration-250 \${
          open ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }\`}
      >
        <span className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-[#3182F6]" />
          메시지가 보관되었습니다.
        </span>
        <button type="button" onClick={() => setOpen(false)} className="text-[#3182F6]">
          확인
        </button>
      </div>
    </div>
  );
}`,
    htmlCode: `<button onclick="showToast()">토스트 알림</button>
<div id="toast" class="toast is-on">메시지가 보관되었습니다.</div>
<style>
  .toast { position: fixed; bottom: 20px; left: 50%; transform: translate(-50%, 16px); opacity: 0; background: #fff; color: #191f28; padding: 10px 16px; border-radius: 12px; font-weight: 700; font-size: 13px; transition: all 0.25s; }
  .toast.is-on { transform: translate(-50%, 0); opacity: 1; }
</style>
<script>
  function showToast() {
    const t = document.getElementById('toast');
    t.classList.add('is-on');
    setTimeout(() => t.classList.remove('is-on'), 2800);
  }
</script>`,
  },
  {
    id: '09-push-banner',
    themeId: '09-notification-ui',
    number: '02',
    globalIndex: 62,
    titleKo: '상단 푸시 배너',
    titleEn: 'Push banner',
    shortDef: '상단에서 내려오는 앱 인앱 푸시 알림 카드',
    descriptionKo:
      '새 주문 도착, 결제 승인, 메시지 수신 등 즉각적인 인지가 필요한 알림을 화면 최상단에서 드롭다운 배너 형태로 띄우는 패턴입니다.',
    uxGuide: [
      '앱 아이콘/발신자 썸네일 + 제목 1줄 + 본문 1줄 구조로 1초 안에 내용을 파악하게 합니다.',
      '닫기 버튼 또는 위로 스와이프 해제를 지원합니다.',
      '시스템 상태 바와 겹치지 않도록 상단 여백을 확보합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 화면 상단에서 슬라이드 다운되는 인앱 푸시 알림 배너(Push Banner)를 구현해줘.',
    reactCode: `import { useState } from 'react';
import { Bell, X } from 'lucide-react';

export function TopPushBanner() {
  const [visible, setVisible] = useState(true);

  return (
    <div className="relative h-52 w-full max-w-sm overflow-hidden rounded-2xl bg-[#0B1017] p-4 text-white">
      <div
        className={\`flex items-start gap-3 rounded-2xl border border-slate-700 bg-[#151D2B] p-3 shadow-2xl transition-all duration-300 \${
          visible ? 'translate-y-0 opacity-100' : '-translate-y-20 opacity-0'
        }\`}
      >
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#60A5FA] text-[#0B1017]">
          <Bell className="h-4 w-4" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-extrabold">주문이 출발했습니다</p>
          <p className="truncate text-[11px] text-slate-400">오늘 오후 4시 전 도착 예정입니다.</p>
        </div>
        <button type="button" onClick={() => setVisible(false)} className="text-slate-400 hover:text-white">
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
      {!visible && (
        <button type="button" onClick={() => setVisible(true)} className="mt-4 rounded-xl bg-[#3182F6] px-3 py-1.5 text-xs font-bold">
          배너 다시 보기
        </button>
      )}
    </div>
  );
}`,
    htmlCode: `<div id="pb" class="pb-banner">
  <strong>주문이 출발했습니다</strong>
  <button onclick="document.getElementById('pb').style.transform='translateY(-120%)'">✕</button>
</div>
<style>
  .pb-banner { display: flex; justify-content: space-between; max-width: 300px; background: #151d2b; color: #fff; padding: 12px 14px; border-radius: 14px; font-size: 13px; transition: transform 0.25s; }
</style>`,
  },
  {
    id: '09-live-pill',
    themeId: '09-notification-ui',
    number: '03',
    globalIndex: 63,
    titleKo: '다이나믹 라이브 필',
    titleEn: 'Live pill',
    shortDef: '상단 알약이 펼쳐지며 실시간 타이머·상태 표시',
    descriptionKo:
      '음성 녹음, 배달 추적, 미팅 타이머처럼 진행 중인 백그라운드 활동을 상단 작은 필(Pill)에 표시하고 탭하면 상세 컨트롤이 확장되는 패턴입니다.',
    uxGuide: [
      '초록·블루 펄싱 점으로 현재 실시간 동작 중임을 직관적으로 나타냅니다.',
      '확장 전(Compact)과 확장 후(Expanded) 모두 동일한 둥근 모서리 비율을 유지합니다.',
      '진행 시간 숫자는 `tabular-nums`로 고정 폭을 유지합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 클릭 시 컴팩트 알약에서 상세 카드 상태로 부드럽게 확장되는 다이나믹 라이브 필(Live Pill)을 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Mic, Square } from 'lucide-react';

export function DynamicLivePill() {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="flex h-44 w-full max-w-sm flex-col items-center justify-center rounded-2xl bg-[#0B1017] p-4">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className={\`flex items-center justify-between bg-white text-[#191F28] shadow-2xl transition-all duration-300 \${
          expanded ? 'w-72 rounded-2xl px-4 py-3' : 'w-40 rounded-full px-3 py-1.5'
        }\`}
      >
        <span className="flex items-center gap-2 text-xs font-extrabold">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose-500" />
          </span>
          <Mic className="h-3.5 w-3.5 text-[#3182F6]" />
          {expanded ? '회의 녹음 중' : 'REC'}
        </span>
        <span className="flex items-center gap-2 text-xs font-black text-[#3182F6] tabular-nums">
          04:12
          {expanded && <Square className="h-3 w-3 fill-rose-500 text-rose-500" />}
        </span>
      </button>
    </div>
  );
}`,
    htmlCode: `<button class="live-pill" onclick="this.classList.toggle('is-wide')">● 녹음 중 04:12</button>
<style>
  .live-pill { border: 0; border-radius: 999px; background: #fff; color: #191f28; padding: 8px 16px; font-weight: 800; transition: all 0.25s; cursor: pointer; }
  .live-pill.is-wide { width: 240px; border-radius: 16px; padding: 14px 18px; }
</style>`,
  },
  {
    id: '09-badge',
    themeId: '09-notification-ui',
    number: '04',
    globalIndex: 64,
    titleKo: '벨 카운트 배지',
    titleEn: 'Badge',
    shortDef: '상단 알림 벨에 펄싱 링과 미확인 숫자 배지 표시',
    descriptionKo:
      '헤더의 알림 벨 아이콘 위에 숫자 배지와 은은한 펄스 파동을 주어 새로운 알림 도착을 알리고 클릭 시 확인 처리하는 패턴입니다.',
    uxGuide: [
      '펄싱 애니메이션은 시선을 끌되 2~3회 반복 후 또는 확인 시 멈추도록 조절할 수 있습니다.',
      '벨 버튼 우측 상단 모서리에 `-top-1 -right-1` 오프셋으로 겹쳐 일체감을 줍니다.',
      '배지가 0이 되면 완전히 숨겨 불필요한 주의를 분산하지 않습니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 알림 벨 아이콘 위에 펄스 링과 숫자 카운트 배지가 결합되고 클릭 시 초기화되는 Badge 알림 버튼을 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Bell } from 'lucide-react';

export function PulsingBellBadge() {
  const [count, setCount] = useState(12);

  return (
    <div className="flex h-44 w-full max-w-sm items-center justify-between rounded-2xl bg-[#0B1017] px-6 text-white">
      <span className="text-sm font-extrabold">Feed</span>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setCount((c) => c + 1)}
          className="rounded-lg bg-[#151D2B] px-2.5 py-1 text-[11px] font-bold text-[#60A5FA]"
        >
          +1 알림
        </button>
        <button
          type="button"
          onClick={() => setCount(0)}
          className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#151D2B]"
        >
          <Bell className="h-4 w-4 text-slate-200" />
          {count > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#3182F6] px-1 text-[10px] font-black">
              <span className="animate-motion-pulse-ring absolute inset-0 rounded-full bg-[#3182F6]" />
              <span className="relative">{count}</span>
            </span>
          )}
        </button>
      </div>
    </div>
  );
}`,
    htmlCode: `<button class="bell-btn" onclick="this.querySelector('span').remove()">🔔 <span>12</span></button>
<style>
  .bell-btn { position: relative; border: 0; border-radius: 12px; background: #151d2b; color: #fff; width: 42px; height: 42px; cursor: pointer; }
  .bell-btn span { position: absolute; top: -4px; right: -4px; background: #3182f6; border-radius: 999px; font-size: 10px; padding: 2px 5px; font-weight: 800; }
</style>`,
  },
  {
    id: '09-inline-alert',
    themeId: '09-notification-ui',
    number: '05',
    globalIndex: 65,
    titleKo: '폼 인라인 알림',
    titleEn: 'Inline alert',
    shortDef: '입력 폼 내부에 맥락 오류·경고 배너를 직접 삽입',
    descriptionKo:
      '토스트나 팝업처럼 사라지지 않고, 오류가 발생한 폼 버튼 바로 위나 입력칸 아래에 고정 노출되어 사용자가 수정하기 전까지 맥락을 유지하는 인라인 알림입니다.',
    uxGuide: [
      '해결 방법(예: "비밀번호가 8자 이상이어야 합니다")을 구체적으로 명시합니다.',
      '배경 틴트(`bg-rose-500/15`), 보더(`border-rose-500/40`), 아이콘을 함께 써 시인성을 높입니다.',
      '사용자가 다시 입력해 조건을 충족하면 즉시 알림을 해제합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 로그인 폼 내부에 상태(경고/성공) 전환이 가능한 인라인 알림 배너(Inline Alert)를 구현해줘.',
    reactCode: `import { useState } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';

export function InlineFormAlert() {
  const [error, setError] = useState(true);

  return (
    <div className="w-full max-w-sm space-y-2.5 rounded-2xl bg-[#0B1017] p-4 text-white">
      <div
        role="alert"
        className={\`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold \${
          error
            ? 'border-rose-500/40 bg-rose-500/15 text-rose-300'
            : 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
        }\`}
      >
        {error ? <AlertTriangle className="h-4 w-4 shrink-0" /> : <CheckCircle2 className="h-4 w-4 shrink-0" />}
        <span>{error ? '이메일 또는 비밀번호가 올바르지 않습니다.' : '계정 정보가 확인되었습니다.'}</span>
      </div>
      <button
        type="button"
        onClick={() => setError((e) => !e)}
        className="w-full rounded-xl bg-[#60A5FA] py-2 text-xs font-extrabold text-[#0B1017]"
      >
        {error ? '성공 상태로 전환' : '오류 상태로 전환'}
      </button>
    </div>
  );
}`,
    htmlCode: `<div class="ia-alert" role="alert">⚠ 입력하신 비밀번호가 일치하지 않습니다.</div>
<style>
  .ia-alert { max-width: 280px; border: 1px solid rgba(244,63,94,0.4); background: rgba(244,63,94,0.14); color: #fda4af; padding: 10px 12px; border-radius: 10px; font-size: 12px; font-weight: 600; }
</style>`,
  },
  {
    id: '09-dialog',
    themeId: '09-notification-ui',
    number: '06',
    globalIndex: 66,
    titleKo: '확인 다이얼로그',
    titleEn: 'Dialog',
    shortDef: '파괴적 작업 전 중앙 모달로 최종 의사 확인',
    descriptionKo:
      '영구 삭제, 결제 승인, 로그아웃처럼 되돌리기 어려운 중요한 결정 앞에서 딤 오버레이와 중앙 모달로 사용자 확인을 받는 차단형 알림입니다.',
    uxGuide: [
      '취소 버튼을 좌측 보조 스타일로, 파괴적 실행 버튼을 우측 강조 스타일로 배치합니다.',
      '단순히 "확인할까요?" 대신 "이 파일은 영구 삭제되며 복구할 수 없습니다"처럼 결과를 설명합니다.',
      '`role="dialog"`와 `aria-modal="true"`를 선언합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 딤 배경과 부드러운 스케일 팝인 애니메이션을 갖춘 확인 다이얼로그(Dialog) 모달을 만들어줘.',
    reactCode: `import { useState } from 'react';
import { AlertCircle } from 'lucide-react';

export function ConfirmationDialogDemo() {
  const [open, setOpen] = useState(true);

  return (
    <div className="relative flex h-60 w-full max-w-sm items-center justify-center overflow-hidden rounded-2xl bg-[#0B1017] p-4 text-white">
      <button type="button" onClick={() => setOpen(true)} className="rounded-xl bg-[#3182F6] px-4 py-2 text-xs font-bold">
        다이얼로그 열기
      </button>
      {open && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/65 p-4 backdrop-blur-[2px]">
          <div role="dialog" aria-modal="true" className="w-full max-w-xs rounded-2xl border border-slate-700 bg-[#151D2B] p-4 text-center shadow-2xl">
            <AlertCircle className="mx-auto mb-2 h-6 w-6 text-rose-400" />
            <h4 className="text-sm font-extrabold">파일을 영구 삭제할까요?</h4>
            <p className="mt-1 text-[11px] text-slate-400">삭제된 파일은 휴지통에서도 복구할 수 없습니다.</p>
            <div className="mt-4 grid grid-cols-2 gap-2 text-xs font-bold">
              <button type="button" onClick={() => setOpen(false)} className="rounded-xl bg-slate-800 py-2 text-slate-200">
                취소
              </button>
              <button type="button" onClick={() => setOpen(false)} className="rounded-xl bg-rose-500 py-2 text-white">
                영구 삭제
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}`,
    htmlCode: `<div class="dlg-dim" id="dlg">
  <div class="dlg-box" role="dialog" aria-modal="true">
    <h4>영구 삭제할까요?</h4>
    <div class="dlg-btns"><button onclick="dlg.style.display='none'">취소</button><button class="danger" onclick="dlg.style.display='none'">삭제</button></div>
  </div>
</div>
<style>
  .dlg-dim { display: grid; place-items: center; padding: 20px; background: rgba(0,0,0,0.65); border-radius: 14px; max-width: 300px; }
  .dlg-box { background: #151d2b; color: #fff; padding: 16px; border-radius: 14px; text-align: center; width: 100%; }
  .dlg-btns { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 12px; }
  .dlg-btns button { border: 0; border-radius: 8px; padding: 8px; background: #1e293b; color: #fff; cursor: pointer; }
  .dlg-btns .danger { background: #ef4444; }
</style>`,
  },
  {
    id: '09-stacked',
    themeId: '09-notification-ui',
    number: '07',
    globalIndex: 67,
    titleKo: '잠금화면 스택 알림',
    titleEn: 'Stacked',
    shortDef: '여러 알림이 겹쳐 있다가 탭하면 부채꼴처럼 펼쳐짐',
    descriptionKo:
      '같은 앱이나 그룹에서 온 다수의 알림을 평소에 뒤로 살짝 겹친(Stacked) 카드 덱으로 묶어 공간을 아끼고, 클릭 시 세로 목록으로 전개하는 패턴입니다.',
    uxGuide: [
      '접힌 상태에서는 뒷면 카드의 `scale(0.95)`·`scale(0.90)`와 `translateY` 오프셋으로 카드가 쌓여 있음을 암시합니다.',
      '전개 상태에서는 "접기" 또는 "모두 지우기" 액션을 제공합니다.',
      '최대 3장까지만 겹침 효과를 그려 화면이 어지럽지 않게 합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 접힘 시 3D 겹침 카드 덱으로 보이고 클릭 시 세로 리스트로 펼쳐지는 Stacked Notifications UI를 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Bell } from 'lucide-react';

const NOTIFS = [
  { id: 1, app: 'Calendar', msg: '10분 뒤 디자인 리뷰 회의가 있습니다.' },
  { id: 2, app: 'Messages', msg: '민수님: 시안 확인 부탁드려요!' },
  { id: 3, app: 'Deploy', msg: 'Production 빌드가 완료되었습니다.' },
];

export function StackedNotificationDeck() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="w-full max-w-sm rounded-2xl bg-[#0B1017] p-4 text-white">
      <div className="mb-3 flex items-center justify-between text-xs">
        <span className="font-bold">9:41 알림 스택</span>
        <button type="button" onClick={() => setExpanded((v) => !v)} className="text-[#60A5FA] font-bold">
          {expanded ? '스택으로 접기' : '모두 펼치기 (3)'}
        </button>
      </div>
      <div className="space-y-2">
        {NOTIFS.map((n, i) => (
          <div
            key={n.id}
            onClick={() => setExpanded(true)}
            style={
              expanded
                ? undefined
                : {
                    transform: \`translateY(\${i * -42}px) scale(\${1 - i * 0.05})\`,
                    zIndex: NOTIFS.length - i,
                    opacity: 1 - i * 0.15,
                  }
            }
            className="relative flex cursor-pointer items-center gap-3 rounded-xl border border-slate-700 bg-[#151D2B] p-3 transition-all duration-300"
          >
            <Bell className="h-4 w-4 shrink-0 text-[#60A5FA]" />
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-[#60A5FA]">{n.app}</p>
              <p className="truncate text-xs">{n.msg}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="stk" onclick="this.classList.toggle('is-open')">
  <div class="stk-card">알림 1 · 회의 10분 전</div>
  <div class="stk-card">알림 2 · 메시지 도착</div>
  <div class="stk-card">알림 3 · 빌드 완료</div>
</div>
<style>
  .stk { max-width: 280px; display: grid; gap: 8px; cursor: pointer; }
  .stk-card { background: #151d2b; color: #fff; padding: 12px; border-radius: 12px; border: 1px solid #334155; font-size: 12px; transition: transform 0.25s; }
  .stk:not(.is-open) .stk-card:nth-child(2) { transform: translateY(-42px) scale(0.95); }
  .stk:not(.is-open) .stk-card:nth-child(3) { transform: translateY(-84px) scale(0.9); }
</style>`,
  },
  {
    id: '09-progress-toast',
    themeId: '09-notification-ui',
    number: '08',
    globalIndex: 68,
    titleKo: '업로드 진행 토스트',
    titleEn: 'Progress toast',
    shortDef: '화면 하단 토스트 안에 실시간 진행률 바를 통합',
    descriptionKo:
      '백그라운드 업로드나 내보내기를 기다리는 동안 사용자가 다른 화면을 탐색할 수 있도록 하단 토스트 내부에 진행률 바를 내장한 알림입니다.',
    uxGuide: [
      '완료되면 아이콘을 체크마크로 바꾸고 2초 뒤 자연스럽게 닫습니다.',
      '진행 중 토스트는 화면 탐색을 막지 않도록 우측 하단 또는 하단 플로팅 영역에 작게 배치합니다.',
      '실패 시 토스트 안에서 바로 "재시도" 버튼을 누를 수 있게 합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 하단 토스트 카드 안에 실시간 업로드 퍼센트와 게이지 바가 포함되고 완료 시 체크 상태로 변하는 Progress Toast를 만들어줘.',
    reactCode: `import { useEffect, useState } from 'react';
import { UploadCloud, CheckCircle2 } from 'lucide-react';

export function ProgressToastDemo() {
  const [pct, setPct] = useState(40);

  useEffect(() => {
    const id = window.setInterval(() => {
      setPct((p) => (p >= 100 ? 15 : p + 15));
    }, 550);
    return () => window.clearInterval(id);
  }, []);

  const done = pct >= 100;

  return (
    <div className="flex h-44 w-full max-w-sm flex-col justify-end rounded-2xl bg-[#0B1017] p-4 text-white">
      <div className="rounded-xl border border-slate-700 bg-[#151D2B] p-3 shadow-2xl">
        <div className="flex items-center justify-between text-xs">
          <span className="flex items-center gap-2 font-bold">
            {done ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            ) : (
              <UploadCloud className="h-4 w-4 text-[#60A5FA]" />
            )}
            {done ? '업로드가 완료되었습니다' : '리포트 내보내는 중...'}
          </span>
          <span className="text-[11px] font-bold text-[#60A5FA] tabular-nums">{pct}%</span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            style={{ width: \`\${pct}%\` }}
            className={\`h-full transition-all duration-300 \${done ? 'bg-emerald-400' : 'bg-[#60A5FA]'}\`}
          />
        </div>
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="pt-toast">
  <div class="pt-head"><span>업로드 중...</span><strong id="ptVal">60%</strong></div>
  <div class="pt-bar"><div id="ptFill" style="width:60%"></div></div>
</div>
<style>
  .pt-toast { max-width: 280px; background: #151d2b; color: #fff; padding: 12px 14px; border-radius: 12px; font-size: 12px; }
  .pt-head { display: flex; justify-content: space-between; margin-bottom: 8px; }
  .pt-bar { height: 5px; background: #0b1017; border-radius: 99px; overflow: hidden; }
  #ptFill { height: 100%; background: #60a5fa; transition: width 0.3s; }
</style>`,
  },
];
