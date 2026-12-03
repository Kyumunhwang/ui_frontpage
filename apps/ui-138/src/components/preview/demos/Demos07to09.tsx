import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Bell,
  CheckCircle2,
  Eye,
  EyeOff,
  Mic,
  Minus,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Square,
  UploadCloud,
  X,
} from 'lucide-react';

// ---------------- Theme 07: Input Field Design (8) ----------------

function Demo07FloatLabel() {
  const [name, setName] = useState('김민수');
  return (
    <div className="w-full max-w-xs rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="relative">
        <input
          id="demo-float-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder=" "
          className="peer w-full rounded-xl border border-slate-700 bg-[#151D2B] px-3.5 pb-2 pt-5 text-xs text-white outline-none focus:border-[#60A5FA]"
        />
        <label
          htmlFor="demo-float-name"
          className="pointer-events-none absolute left-3.5 top-2 text-[10px] font-bold text-[#60A5FA] transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-xs peer-placeholder-shown:text-slate-400 peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-[#60A5FA]"
        >
          Full name
        </label>
      </div>
    </div>
  );
}

function Demo07Password() {
  const [pw, setPw] = useState('StrongPass9!');
  const [show, setShow] = useState(false);
  const score = [pw.length >= 8, /[A-Z]/.test(pw), /[0-9]/.test(pw), /[^A-Za-z0-9]/.test(pw)].filter(Boolean).length;
  const labels = ['입력 필요', '취약', '보통', '양호', '강력함'];
  return (
    <div className="w-full max-w-xs space-y-2 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="relative">
        <input
          type={show ? 'text' : 'password'}
          value={pw}
          onChange={(e) => setPw(e.target.value)}
          className="w-full rounded-xl border border-slate-700 bg-[#151D2B] px-3 py-2 pr-9 text-xs outline-none focus:border-[#60A5FA]"
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
        >
          {show ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
        </button>
      </div>
      <div className="grid grid-cols-4 gap-1">
        {[1, 2, 3, 4].map((lv) => (
          <span
            key={lv}
            className={`h-1 rounded-full ${score >= lv ? (score >= 3 ? 'bg-emerald-400' : 'bg-amber-400') : 'bg-slate-800'}`}
          />
        ))}
      </div>
      <p className="text-[11px] font-bold text-emerald-400">강도: {labels[score]}</p>
    </div>
  );
}

function Demo07Search() {
  const [q, setQ] = useState('Des');
  const items = ['Design System', 'Dark Mode Tokens', 'Dashboard Chart', 'Drag & Drop'];
  const matches = items.filter((i) => i.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="w-full max-w-xs rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex items-center gap-2 rounded-xl border border-[#60A5FA] bg-[#151D2B] px-3 py-2">
        <Search className="h-3.5 w-3.5 text-[#60A5FA]" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="검색..."
          className="w-full bg-transparent text-xs outline-none"
        />
        {q && (
          <button type="button" onClick={() => setQ('')} className="text-slate-400 hover:text-white">
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
      {q && (
        <ul className="mt-1.5 rounded-xl border border-slate-800 bg-[#151D2B] p-1 text-xs">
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
            <li className="px-2.5 py-1.5 text-slate-400">결과 없음</li>
          )}
        </ul>
      )}
    </div>
  );
}

function Demo07Validation() {
  const [email, setEmail] = useState('alex@studio.kr');
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  return (
    <div className="w-full max-w-xs space-y-1.5 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <label className="text-[11px] font-bold text-slate-300">이메일</label>
      <div className="relative">
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`w-full rounded-xl border bg-[#151D2B] px-3 py-2 pr-8 text-xs outline-none ${
            ok ? 'border-emerald-500' : 'border-rose-500'
          }`}
        />
        {ok ? (
          <CheckCircle2 className="absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-400" />
        ) : (
          <AlertCircle className="absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-rose-400" />
        )}
      </div>
      <p className={`text-[11px] ${ok ? 'text-emerald-400' : 'text-rose-400'}`}>
        {ok ? '유효한 이메일 형식입니다.' : 'name@domain.com 형식으로 입력하세요.'}
      </p>
    </div>
  );
}

function Demo07Code() {
  const [digits, setDigits] = useState(['2', '9', '4', '8', '1', '7']);
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const filled = digits.every((d) => d.length === 1);
  return (
    <div className="w-full max-w-xs rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <p className="mb-2 text-xs font-bold">인증번호 6자리</p>
      <div className="flex gap-1.5">
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            maxLength={1}
            value={d}
            onChange={(e) => {
              const ch = e.target.value.replace(/\D/g, '').slice(-1);
              const next = [...digits];
              next[i] = ch;
              setDigits(next);
              if (ch && i < 5) refs.current[i + 1]?.focus();
            }}
            onKeyDown={(e) => {
              if (e.key === 'Backspace' && !d && i > 0) refs.current[i - 1]?.focus();
            }}
            className={`h-10 w-9 rounded-lg border bg-[#151D2B] text-center text-xs font-black outline-none ${
              filled ? 'border-emerald-500 text-emerald-400' : 'border-slate-700 focus:border-[#60A5FA]'
            }`}
          />
        ))}
      </div>
      <p className={`mt-2 text-[11px] font-bold ${filled ? 'text-emerald-400' : 'text-slate-400'}`}>
        {filled ? '✓ 인증 완료' : '남은 칸을 입력하세요'}
      </p>
    </div>
  );
}

function Demo07Stepper() {
  const [qty, setQty] = useState(4);
  return (
    <div className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold">UI 키트</p>
          <p className="text-[10px] text-slate-400">25,000원</p>
        </div>
        <div className="flex items-center gap-2.5 rounded-full border border-slate-700 bg-[#151D2B] px-2 py-1">
          <button
            type="button"
            disabled={qty <= 1}
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-800 disabled:opacity-35"
          >
            <Minus className="h-3 w-3" />
          </button>
          <span className="w-4 text-center text-xs font-black tabular-nums">{qty}</span>
          <button
            type="button"
            disabled={qty >= 10}
            onClick={() => setQty((q) => Math.min(10, q + 1))}
            className="flex h-6 w-6 items-center justify-center rounded-full bg-[#60A5FA] text-[#0B1017]"
          >
            <Plus className="h-3 w-3" />
          </button>
        </div>
      </div>
      <div className="flex justify-between border-t border-slate-800 pt-2 text-xs">
        <span className="text-slate-400">총액</span>
        <strong className="text-[#60A5FA] tabular-nums">{(qty * 25000).toLocaleString()}원</strong>
      </div>
    </div>
  );
}

function Demo07Tags() {
  const [tags, setTags] = useState(['UI', 'Motion']);
  const [draft, setDraft] = useState('');
  return (
    <div className="w-full max-w-xs rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <p className="mb-1.5 text-[11px] font-bold text-slate-300">스킬 입력 후 Enter</p>
      <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-700 bg-[#151D2B] p-2">
        {tags.map((t) => (
          <span key={t} className="inline-flex items-center gap-1 rounded-md bg-[#3182F6]/20 px-2 py-0.5 text-xs font-bold text-[#60A5FA]">
            {t}
            <button type="button" onClick={() => setTags((p) => p.filter((x) => x !== t))}>×</button>
          </span>
        ))}
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && draft.trim()) {
              e.preventDefault();
              if (!tags.includes(draft.trim())) setTags((p) => [...p, draft.trim()]);
              setDraft('');
            }
          }}
          placeholder="입력..."
          className="min-w-16 flex-1 bg-transparent text-xs outline-none"
        />
      </div>
    </div>
  );
}

function Demo07DateMask() {
  const format = (raw: string) => {
    const d = raw.replace(/\D/g, '').slice(0, 8);
    if (d.length <= 4) return d;
    if (d.length <= 6) return `${d.slice(0, 4)} / ${d.slice(4)}`;
    return `${d.slice(0, 4)} / ${d.slice(4, 6)} / ${d.slice(6)}`;
  };
  const [val, setVal] = useState('1998 / 11 / 20');
  return (
    <div className="w-full max-w-xs space-y-2 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <label className="text-[11px] font-bold text-slate-300">생년월일 (숫자만 입력)</label>
      <input
        value={val}
        onChange={(e) => setVal(format(e.target.value))}
        placeholder="YYYY / MM / DD"
        className="w-full rounded-xl border border-emerald-500/70 bg-[#151D2B] px-3 py-2 text-xs font-bold tracking-wider outline-none"
      />
    </div>
  );
}

// ---------------- Theme 08: Loading Animations (8) ----------------

function Demo08Spinner() {
  return (
    <div className="flex h-44 w-full max-w-xs flex-col items-center justify-center gap-3 rounded-2xl border border-slate-700 bg-[#0B1017] text-white">
      <div className="h-11 w-11 animate-spin rounded-full border-4 border-slate-700 border-t-[#60A5FA]" />
      <span className="text-xs text-slate-400">데이터 불러오는 중...</span>
    </div>
  );
}

function Demo08TypingDots() {
  return (
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="ml-auto w-fit rounded-2xl rounded-br-sm bg-[#60A5FA] px-3 py-1.5 text-xs font-bold text-[#0B1017]">
        지금 출발하셨나요?
      </div>
      <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm bg-[#151D2B] px-3.5 py-2.5">
        {[0, 150, 300].map((delay) => (
          <span
            key={delay}
            style={{ animation: 'motion-dots 1.1s ease-in-out infinite', animationDelay: `${delay}ms` }}
            className="h-2 w-2 rounded-full bg-slate-300"
          />
        ))}
      </div>
    </div>
  );
}

function Demo08ProgressBarLoad() {
  const [pct, setPct] = useState(64);
  useEffect(() => {
    const id = window.setInterval(() => setPct((p) => (p >= 100 ? 12 : p + 8)), 450);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="w-full max-w-xs rounded-2xl border border-slate-700 bg-[#151D2B] p-4 text-white">
      <div className="flex justify-between text-xs">
        <span className="font-bold">video_demo.mp4</span>
        <span className="text-slate-400">{pct >= 100 ? '완료' : '업로드 중'}</span>
      </div>
      <p className="mt-2 text-2xl font-black text-[#60A5FA] tabular-nums">{pct}%</p>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-800">
        <div style={{ width: `${pct}%` }} className="h-full bg-gradient-to-r from-[#3182F6] to-[#7DD3FC] transition-all duration-300" />
      </div>
    </div>
  );
}

function Demo08Skeleton() {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex justify-between text-xs">
        <span className="font-bold">Feed</span>
        <button type="button" onClick={() => setLoaded((v) => !v)} className="text-[#60A5FA] font-bold">
          {loaded ? '로딩 보기' : '완료 전환'}
        </button>
      </div>
      {[1, 2, 3].map((n) =>
        loaded ? (
          <div key={n} className="flex items-center gap-2.5 rounded-xl bg-[#151D2B] p-2.5 text-xs">
            <div className="h-8 w-8 rounded-full bg-[#3182F6]/30" />
            <span>업데이트 #{n} 로드됨</span>
          </div>
        ) : (
          <div key={n} className="flex items-center gap-2.5 rounded-xl bg-[#151D2B] p-2.5">
            <div className="h-8 w-8 shrink-0 rounded-full bg-slate-800 animate-pulse" />
            <div className="flex-1 space-y-1.5">
              <div className="h-2.5 w-3/4 rounded bg-gradient-to-r from-slate-800 via-slate-600 to-slate-800 animate-motion-shimmer" />
              <div className="h-2 w-1/2 rounded bg-slate-800 animate-pulse" />
            </div>
          </div>
        ),
      )}
    </div>
  );
}

function Demo08AiShimmer() {
  const lines = ['Mon · 딥워크 디자인 정리', 'Tue · 사용성 테스트', 'Wed · 배포 완료'];
  const [cnt, setCnt] = useState(1);
  useEffect(() => {
    const id = window.setInterval(() => setCnt((c) => (c >= 3 ? 1 : c + 1)), 850);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="ml-auto w-fit rounded-xl bg-[#1E293B] px-3 py-1.5 text-xs">주간 계획 세워줘</div>
      <div className="space-y-1.5 rounded-xl bg-[#151D2B] p-3">
        <div className="flex items-center gap-1.5 text-xs font-bold text-[#60A5FA]">
          <Sparkles className="h-3.5 w-3.5 animate-pulse" /> AI 요약 생성 중...
        </div>
        {lines.slice(0, cnt).map((l) => (
          <p key={l} className="text-xs text-slate-200">{l}</p>
        ))}
      </div>
    </div>
  );
}

function Demo08ProgressRing() {
  const [pct, setPct] = useState(61);
  const r = 36;
  const c = 2 * Math.PI * r;
  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="relative h-24 w-24">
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
            strokeDashoffset={c - (pct / 100) * c}
            className="transition-all duration-300"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-sm font-black tabular-nums">{pct}%</span>
      </div>
      <div className="flex gap-2 text-xs">
        {[25, 61, 100].map((v) => (
          <button key={v} type="button" onClick={() => setPct(v)} className="rounded-lg bg-[#151D2B] px-2.5 py-1 font-bold text-[#60A5FA]">
            {v}%
          </button>
        ))}
      </div>
    </div>
  );
}

function Demo08PullRefreshLoad() {
  const [loading, setLoading] = useState(false);
  const [cnt, setCnt] = useState(3);
  const pull = () => {
    if (loading) return;
    setLoading(true);
    window.setTimeout(() => {
      setCnt((c) => c + 1);
      setLoading(false);
    }, 800);
  };
  return (
    <div className="w-full max-w-xs rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="mb-2.5 flex justify-between text-xs">
        <span className="font-bold">Inbox ({cnt})</span>
        <button type="button" onClick={pull} className="inline-flex items-center gap-1 text-[#60A5FA] font-bold">
          <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} /> 새로고침
        </button>
      </div>
      <div className={`space-y-1.5 transition-transform ${loading ? 'translate-y-2 opacity-75' : ''}`}>
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-xl bg-[#151D2B] px-3 py-2 text-xs">메시지 #{cnt - i}</div>
        ))}
      </div>
    </div>
  );
}

function Demo08ShapeMorph() {
  return (
    <div className="flex h-44 w-full max-w-xs flex-col items-center justify-center gap-3 rounded-2xl border border-slate-700 bg-[#0B1017] text-white">
      <div className="h-14 w-14 bg-gradient-to-br from-[#7DD3FC] to-[#3182F6] shadow-[0_0_24px_rgba(96,165,250,0.45)] animate-motion-morph" />
      <span className="text-xs text-slate-300">작업 공간을 준비하고 있습니다...</span>
    </div>
  );
}

// ---------------- Theme 09: Notification UI (8) ----------------

function Demo09Toast() {
  const [open, setOpen] = useState(true);
  return (
    <div className="relative flex h-48 w-full max-w-xs flex-col justify-between rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          window.setTimeout(() => setOpen(false), 2600);
        }}
        className="w-fit rounded-xl bg-[#3182F6] px-3 py-1.5 text-xs font-bold"
      >
        토스트 띄우기
      </button>
      <div
        className={`flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 text-xs font-bold text-[#191F28] shadow-xl transition-all duration-250 ${
          open ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <span>메시지가 보관되었습니다.</span>
        <button type="button" onClick={() => setOpen(false)} className="text-[#3182F6]">확인</button>
      </div>
    </div>
  );
}

function Demo09PushBanner() {
  const [show, setShow] = useState(true);
  return (
    <div className="h-48 w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div
        className={`flex items-start gap-2.5 rounded-2xl border border-slate-700 bg-[#151D2B] p-3 transition-all duration-300 ${
          show ? 'translate-y-0 opacity-100' : '-translate-y-20 opacity-0'
        }`}
      >
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#60A5FA] text-[#0B1017]">
          <Bell className="h-3.5 w-3.5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold">주문이 출발했습니다</p>
          <p className="truncate text-[10px] text-slate-400">오늘 오후 도착 예정</p>
        </div>
        <button type="button" onClick={() => setShow(false)} className="text-slate-400">
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
      {!show && (
        <button type="button" onClick={() => setShow(true)} className="mt-3 rounded-lg bg-[#3182F6] px-3 py-1.5 text-xs font-bold">
          배너 다시 보기
        </button>
      )}
    </div>
  );
}

function Demo09LivePill() {
  const [wide, setWide] = useState(true);
  return (
    <div className="flex h-40 w-full max-w-xs items-center justify-center rounded-2xl border border-slate-700 bg-[#0B1017] p-4">
      <button
        type="button"
        onClick={() => setWide((v) => !v)}
        className={`flex items-center justify-between bg-white text-[#191F28] shadow-xl transition-all duration-300 ${
          wide ? 'w-64 rounded-2xl px-4 py-2.5' : 'w-36 rounded-full px-3 py-1.5'
        }`}
      >
        <span className="flex items-center gap-1.5 text-xs font-extrabold">
          <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
          <Mic className="h-3.5 w-3.5 text-[#3182F6]" />
          {wide ? '회의 녹음 중' : 'REC'}
        </span>
        <span className="flex items-center gap-1.5 text-xs font-black text-[#3182F6]">
          04:12 {wide && <Square className="h-3 w-3 fill-rose-500 text-rose-500" />}
        </span>
      </button>
    </div>
  );
}

function Demo09Badge() {
  const [cnt, setCnt] = useState(12);
  return (
    <div className="flex h-40 w-full max-w-xs items-center justify-between rounded-2xl border border-slate-700 bg-[#0B1017] px-5 text-white">
      <button type="button" onClick={() => setCnt((c) => c + 1)} className="rounded-lg bg-[#151D2B] px-3 py-1.5 text-xs font-bold text-[#60A5FA]">
        +1 알림
      </button>
      <button type="button" onClick={() => setCnt(0)} className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#151D2B]">
        <Bell className="h-4 w-4" />
        {cnt > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#3182F6] px-1 text-[10px] font-black">
            <span className="animate-motion-pulse-ring absolute inset-0 rounded-full bg-[#3182F6]" />
            <span className="relative">{cnt}</span>
          </span>
        )}
      </button>
    </div>
  );
}

function Demo09InlineAlert() {
  const [err, setErr] = useState(true);
  return (
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div
        className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold ${
          err ? 'border-rose-500/40 bg-rose-500/15 text-rose-300' : 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
        }`}
      >
        {err ? <AlertTriangle className="h-4 w-4 shrink-0" /> : <CheckCircle2 className="h-4 w-4 shrink-0" />}
        <span>{err ? '비밀번호가 일치하지 않습니다.' : '정상 확인되었습니다.'}</span>
      </div>
      <button type="button" onClick={() => setErr((v) => !v)} className="w-full rounded-xl bg-[#60A5FA] py-2 text-xs font-extrabold text-[#0B1017]">
        상태 전환
      </button>
    </div>
  );
}

function Demo09Dialog() {
  const [open, setOpen] = useState(true);
  return (
    <div className="relative flex h-52 w-full max-w-xs items-center justify-center overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <button type="button" onClick={() => setOpen(true)} className="rounded-xl bg-[#3182F6] px-3.5 py-2 text-xs font-bold">
        다이얼로그 열기
      </button>
      {open && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/65 p-4">
          <div className="w-full rounded-2xl border border-slate-700 bg-[#151D2B] p-4 text-center shadow-2xl">
            <AlertCircle className="mx-auto mb-1.5 h-5 w-5 text-rose-400" />
            <p className="text-xs font-extrabold">파일을 영구 삭제할까요?</p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs font-bold">
              <button type="button" onClick={() => setOpen(false)} className="rounded-lg bg-slate-800 py-1.5">취소</button>
              <button type="button" onClick={() => setOpen(false)} className="rounded-lg bg-rose-500 py-1.5">삭제</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Demo09Stacked() {
  const [expanded, setExpanded] = useState(false);
  const notifs = ['회의 10분 전', '민수님 새 메시지', 'Production 배포 완료'];
  return (
    <div className="w-full max-w-xs rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="mb-3 flex justify-between text-xs">
        <span className="font-bold">9:41 알림 스택</span>
        <button type="button" onClick={() => setExpanded((v) => !v)} className="text-[#60A5FA] font-bold">
          {expanded ? '접기' : '펼치기'}
        </button>
      </div>
      <div className="space-y-2">
        {notifs.map((msg, i) => (
          <div
            key={msg}
            onClick={() => setExpanded(true)}
            style={
              expanded
                ? undefined
                : { transform: `translateY(${i * -36}px) scale(${1 - i * 0.05})`, zIndex: 3 - i, opacity: 1 - i * 0.15 }
            }
            className="relative cursor-pointer rounded-xl border border-slate-700 bg-[#151D2B] px-3 py-2.5 text-xs transition-all duration-300"
          >
            {msg}
          </div>
        ))}
      </div>
    </div>
  );
}

function Demo09ProgressToast() {
  const [pct, setPct] = useState(40);
  useEffect(() => {
    const id = window.setInterval(() => setPct((p) => (p >= 100 ? 15 : p + 15)), 550);
    return () => window.clearInterval(id);
  }, []);
  const done = pct >= 100;
  return (
    <div className="flex h-40 w-full max-w-xs flex-col justify-end rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="rounded-xl border border-slate-700 bg-[#151D2B] p-3">
        <div className="flex items-center justify-between text-xs">
          <span className="flex items-center gap-1.5 font-bold">
            {done ? <CheckCircle2 className="h-4 w-4 text-emerald-400" /> : <UploadCloud className="h-4 w-4 text-[#60A5FA]" />}
            {done ? '업로드 완료' : '내보내는 중...'}
          </span>
          <span className="font-bold text-[#60A5FA] tabular-nums">{pct}%</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-800">
          <div style={{ width: `${pct}%` }} className={`h-full transition-all duration-300 ${done ? 'bg-emerald-400' : 'bg-[#60A5FA]'}`} />
        </div>
      </div>
    </div>
  );
}

export function renderDemos07to09(patternId: string) {
  switch (patternId) {
    case '07-float-label':
      return <Demo07FloatLabel />;
    case '07-password':
      return <Demo07Password />;
    case '07-search':
      return <Demo07Search />;
    case '07-validation':
      return <Demo07Validation />;
    case '07-code':
      return <Demo07Code />;
    case '07-stepper':
      return <Demo07Stepper />;
    case '07-tags':
      return <Demo07Tags />;
    case '07-date-mask':
      return <Demo07DateMask />;
    case '08-spinner':
      return <Demo08Spinner />;
    case '08-typing-dots':
      return <Demo08TypingDots />;
    case '08-progress-bar-load':
      return <Demo08ProgressBarLoad />;
    case '08-skeleton':
      return <Demo08Skeleton />;
    case '08-ai-shimmer':
      return <Demo08AiShimmer />;
    case '08-progress-ring':
      return <Demo08ProgressRing />;
    case '08-pull-refresh-load':
      return <Demo08PullRefreshLoad />;
    case '08-shape-morph':
      return <Demo08ShapeMorph />;
    case '09-toast':
      return <Demo09Toast />;
    case '09-push-banner':
      return <Demo09PushBanner />;
    case '09-live-pill':
      return <Demo09LivePill />;
    case '09-badge':
      return <Demo09Badge />;
    case '09-inline-alert':
      return <Demo09InlineAlert />;
    case '09-dialog':
      return <Demo09Dialog />;
    case '09-stacked':
      return <Demo09Stacked />;
    case '09-progress-toast':
      return <Demo09ProgressToast />;
    default:
      return null;
  }
}
