import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Flame,
  Home,
  LogOut,
  Menu,
  Pause,
  Play,
  Search,
  Settings,
  Sun,
  User,
  Volume2,
  X,
} from 'lucide-react';

// ---------------- Theme 16: Side Navigation Pt.2 (8) ----------------

function Demo16DrillDown() {
  const [sub, setSub] = useState<string | null>('Projects');
  return (
    <div className="relative h-52 w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 bg-[#111827] p-3 text-white">
      <div className={`flex h-full w-[200%] transition-transform duration-300 ${sub ? '-translate-x-1/2' : 'translate-x-0'}`}>
        <div className="w-1/2 space-y-1 pr-2">
          <p className="mb-2 text-[11px] font-bold text-slate-400">Studio Menu</p>
          {['Home', 'Projects', 'Archive'].map((item) => (
            <button key={item} type="button" onClick={() => setSub(item)} className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs hover:bg-slate-800">
              <span>{item}</span>
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            </button>
          ))}
        </div>
        <div className="w-1/2 space-y-1 pl-2">
          <button type="button" onClick={() => setSub(null)} className="mb-2 flex items-center gap-1 text-xs font-bold text-[#60A5FA]">
            <ChevronLeft className="h-3.5 w-3.5" /> {sub}
          </button>
          {['Mobile App', 'Website Redesign', 'Design System'].map((c) => (
            <div key={c} className="rounded-xl bg-[#1E293B] px-3 py-2 text-xs">{c}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Demo16EdgeSwipe() {
  const [open, setOpen] = useState(true);
  const [active, setActive] = useState('Work');
  return (
    <div className="relative h-52 w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <button type="button" onClick={() => setOpen(true)} className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-bold">
        엣지 열기 →
      </button>
      <p className="mt-3 text-xs text-slate-400">선택됨: {active}</p>
      {open && <div onClick={() => setOpen(false)} className="absolute inset-0 bg-black/55" />}
      <aside className={`absolute inset-y-0 left-0 z-10 w-40 border-r border-slate-700 bg-[#111827] p-3 transition-transform duration-300 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <p className="mb-2 text-xs font-extrabold">Studio</p>
        {['Home', 'Dashboard', 'Work', 'Settings'].map((m) => (
          <button key={m} type="button" onClick={() => { setActive(m); setOpen(false); }} className={`block w-full rounded-lg px-2.5 py-1.5 text-left text-xs ${active === m ? 'bg-[#3182F6]/25 font-bold text-[#60A5FA]' : 'text-slate-300'}`}>
            {m}
          </button>
        ))}
      </aside>
    </div>
  );
}

function Demo16FullScreen() {
  const [open, setOpen] = useState(true);
  return (
    <div className="relative h-52 w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <button type="button" onClick={() => setOpen(true)} className="rounded-lg bg-slate-800 p-1.5"><Menu className="h-4 w-4" /></button>
      <div className={`absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-[#0F172A] to-[#020617] p-4 transition-opacity ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
        <button type="button" onClick={() => setOpen(false)} className="self-end text-slate-400"><X className="h-4 w-4" /></button>
        <div className="flex flex-col items-start gap-1">
          {['Home', 'Work', 'Studio', 'Contact'].map((l) => (
            <button key={l} type="button" onClick={() => setOpen(false)} className="text-lg font-black transition hover:translate-x-2 hover:text-[#60A5FA]">{l}</button>
          ))}
        </div>
        <span className="text-[10px] text-slate-400">design@studio.kr</span>
      </div>
    </div>
  );
}

function Demo163dStack() {
  const [open, setOpen] = useState(true);
  return (
    <div className="relative h-52 w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white [perspective:900px]">
      <div className="space-y-1 text-xs">
        <p className="mb-2 font-black text-[#60A5FA]">Studio</p>
        {['Home', 'Projects', 'Inbox', 'Team'].map((m) => (
          <button key={m} type="button" onClick={() => setOpen(false)} className="block py-1 text-slate-300">{m}</button>
        ))}
      </div>
      <div
        onClick={() => setOpen((v) => !v)}
        className={`absolute inset-0 cursor-pointer rounded-2xl border border-slate-700 bg-[#151D2B] p-4 shadow-2xl transition-all duration-400 ${
          open ? 'translate-x-28 scale-85 [transform:rotateY(-14deg)]' : 'translate-x-0 scale-100'
        }`}
      >
        <p className="text-xs font-extrabold">{open ? '← 클릭해 닫기' : '클릭해 3D 스택 열기 →'}</p>
        <div className="mt-3 h-20 rounded-xl bg-gradient-to-br from-[#38BDF8]/40 to-[#3182F6]/30" />
      </div>
    </div>
  );
}

function Demo16EndDrawer() {
  const [open, setOpen] = useState(true);
  const [push, setPush] = useState(true);
  return (
    <div className="relative h-52 w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex justify-end">
        <button type="button" onClick={() => setOpen(true)} className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3182F6]"><User className="h-4 w-4" /></button>
      </div>
      {open && <div onClick={() => setOpen(false)} className="absolute inset-0 bg-black/55" />}
      <aside className={`absolute inset-y-0 right-0 z-10 w-44 border-l border-slate-700 bg-[#111827] p-3.5 transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between text-xs font-extrabold">
          <span>Alex Rivera</span>
          <button type="button" onClick={() => setOpen(false)}><X className="h-3.5 w-3.5 text-slate-400" /></button>
        </div>
        <div className="mt-4 space-y-2 text-xs">
          <div className="flex items-center justify-between rounded-xl bg-[#151D2B] px-2.5 py-2">
            <span>알림</span>
            <button type="button" onClick={() => setPush((v) => !v)} className={`h-5 w-9 rounded-full p-0.5 ${push ? 'bg-[#3182F6]' : 'bg-slate-700'}`}>
              <span className={`block h-4 w-4 rounded-full bg-white transition-transform ${push ? 'translate-x-4' : ''}`} />
            </button>
          </div>
          <button type="button" onClick={() => setOpen(false)} className="flex w-full items-center gap-1.5 rounded-xl px-2.5 py-2 text-rose-400">
            <LogOut className="h-3.5 w-3.5" /> 로그아웃
          </button>
        </div>
      </aside>
    </div>
  );
}

function Demo16Workspaces() {
  const [idx, setIdx] = useState(0);
  const spaces = [
    { id: 'AC', name: 'Acme Studio', bg: 'bg-sky-500', ch: ['#general', '#design-qa', '#releases'] },
    { id: 'UX', name: 'UX Lab', bg: 'bg-amber-500', ch: ['#research', '#prototypes'] },
    { id: 'DEV', name: 'Core Eng', bg: 'bg-emerald-500', ch: ['#frontend', '#infra'] },
  ];
  const curr = spaces[idx];
  return (
    <div className="flex h-48 w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1017] text-white">
      <div className="flex flex-col gap-2 border-r border-slate-800 bg-[#0F141D] p-2.5">
        {spaces.map((s, i) => (
          <button key={s.id} type="button" onClick={() => setIdx(i)} className={`flex h-8 w-8 items-center justify-center rounded-xl text-[10px] font-black ${s.bg} ${idx === i ? 'ring-2 ring-white' : 'opacity-55'}`}>
            {s.id}
          </button>
        ))}
      </div>
      <div className="flex-1 p-3">
        <p className="text-xs font-extrabold">{curr.name}</p>
        <ul className="mt-2 space-y-1 text-xs text-slate-300">
          {curr.ch.map((c) => <li key={c} className="rounded-lg bg-[#151D2B] px-2.5 py-1.5">{c}</li>)}
        </ul>
      </div>
    </div>
  );
}

function Demo16Search() {
  const [q, setQ] = useState('re');
  const menu = ['Projects', 'Reports', 'Releases', 'Team Members', 'Settings'];
  const list = menu.filter((m) => m.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="h-48 w-full max-w-xs rounded-2xl border border-slate-700 bg-[#111827] p-3 text-white">
      <div className="flex items-center gap-2 rounded-xl border border-slate-700 bg-[#0B1017] px-2.5 py-1.5">
        <Search className="h-3.5 w-3.5 text-[#60A5FA]" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="메뉴 필터..." className="w-full bg-transparent text-xs outline-none" />
      </div>
      <ul className="mt-2 space-y-1 text-xs">
        {list.map((it) => <li key={it} className="rounded-lg bg-[#1E293B] px-2.5 py-1.5">{it}</li>)}
      </ul>
    </div>
  );
}

function Demo16LiquidRail() {
  const [idx, setIdx] = useState(3);
  const icons = [Home, Compass, Flame, User, Settings];
  return (
    <div className="flex h-52 w-full max-w-xs items-center gap-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-3 text-white">
      <nav className="relative flex flex-col items-center rounded-full border border-slate-700 bg-[#121926] p-1">
        <span
          className="pointer-events-none absolute left-1 top-1 h-8 w-8 rounded-full bg-[#60A5FA] transition-transform duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
          style={{ transform: `translateY(${idx * 36}px)` }}
        />
        {icons.map((Icon, i) => (
          <button key={i} type="button" onClick={() => setIdx(i)} className={`relative z-10 flex h-9 w-8 items-center justify-center ${idx === i ? 'text-[#0B1017]' : 'text-slate-400'}`}>
            <Icon className="h-4 w-4" />
          </button>
        ))}
      </nav>
      <div className="flex-1 rounded-2xl bg-[#151D2B] p-3.5 text-xs">
        <p className="font-bold text-[#60A5FA]">ACTIVE RAIL #{idx + 1}</p>
        <p className="mt-1 text-slate-400">원형 블롭이 수직으로 이동합니다.</p>
      </div>
    </div>
  );
}

// ---------------- Theme 17: Slider Design (8) ----------------

function Demo17Range() {
  const [minI, setMinI] = useState(2);
  const [maxI, setMaxI] = useState(6);
  const bars = [18, 28, 48, 72, 95, 85, 65, 50, 35, 22];
  return (
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <p className="text-xs font-bold">가격 범위 필터</p>
      <div className="flex h-14 items-end gap-1">
        {bars.map((h, i) => (
          <div key={i} style={{ height: `${h}%` }} className={`flex-1 rounded-t ${i >= minI && i <= maxI ? 'bg-[#60A5FA]' : 'bg-slate-800'}`} />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <input type="range" min={0} max={maxI - 1} value={minI} onChange={(e) => setMinI(Number(e.target.value))} className="accent-[#60A5FA]" />
        <input type="range" min={minI + 1} max={9} value={maxI} onChange={(e) => setMaxI(Number(e.target.value))} className="accent-[#60A5FA]" />
      </div>
      <div className="flex justify-between text-xs font-bold text-[#60A5FA]">
        <span>₩{(minI + 1) * 10},000</span>
        <span>₩{(maxI + 1) * 10},000</span>
      </div>
    </div>
  );
}

function Demo17Steps() {
  const [idx, setIdx] = useState(3);
  const sizes = ['XS', 'S', 'M', 'L', 'XL'];
  return (
    <div className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-center text-white">
      <p className="text-2xl font-black text-[#60A5FA]">{sizes[idx]}</p>
      <div className="relative flex items-center justify-between px-1">
        <div className="absolute inset-x-2 h-1 rounded-full bg-slate-800">
          <div style={{ width: `${(idx / 4) * 100}%` }} className="h-full rounded-full bg-[#60A5FA] transition-all" />
        </div>
        {sizes.map((s, i) => (
          <button key={s} type="button" onClick={() => setIdx(i)} className={`relative z-10 h-4 w-4 rounded-full border-2 transition ${i === idx ? 'scale-125 border-white bg-[#60A5FA]' : i < idx ? 'border-[#60A5FA] bg-[#60A5FA]' : 'border-slate-600 bg-[#0B1017]'}`} />
        ))}
      </div>
      <div className="flex justify-between text-[10px] font-bold text-slate-400">
        {sizes.map((s, i) => <span key={s} className={i === idx ? 'text-[#60A5FA]' : ''}>{s}</span>)}
      </div>
    </div>
  );
}

function Demo17ValueBubble() {
  const [val, setVal] = useState(74);
  return (
    <div className="w-full max-w-xs space-y-4 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div style={{ opacity: 0.25 + (val / 100) * 0.75 }} className="flex h-16 items-center justify-center rounded-xl bg-gradient-to-br from-[#7DD3FC] to-[#3182F6] text-xs font-black text-[#0B1017]">
        밝기 {val}%
      </div>
      <div className="relative pt-6">
        <span style={{ left: `${val}%` }} className="absolute top-0 -translate-x-1/2 rounded-md bg-[#60A5FA] px-2 py-0.5 text-[10px] font-black text-[#0B1017]">
          {val}%
        </span>
        <input type="range" min={0} max={100} value={val} onChange={(e) => setVal(Number(e.target.value))} className="w-full accent-[#60A5FA]" />
      </div>
    </div>
  );
}

function Demo17Vertical() {
  const [b, setB] = useState(55);
  const [v, setV] = useState(80);
  const ctrls = [
    { l: '밝기', val: b, set: setB, icon: Sun },
    { l: '음량', val: v, set: setV, icon: Volume2 },
  ];
  return (
    <div className="flex w-full max-w-xs justify-center gap-6 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      {ctrls.map(({ l, val, set, icon: Icon }) => (
        <div key={l} className="flex flex-col items-center gap-1.5">
          <div
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              set(Math.max(10, Math.min(100, Math.round(((r.bottom - e.clientY) / r.height) * 100))));
            }}
            className="relative flex h-28 w-12 cursor-pointer items-end justify-center overflow-hidden rounded-2xl border border-slate-700 bg-[#151D2B]"
          >
            <div style={{ height: `${val}%` }} className="absolute inset-x-0 bottom-0 bg-white transition-all" />
            <Icon className="relative z-10 mb-2.5 h-4 w-4 text-[#0B1017]" />
          </div>
          <span className="text-[11px] font-bold">{val}%</span>
        </div>
      ))}
    </div>
  );
}

function Demo17Emoji() {
  const [score, setScore] = useState(85);
  const moods = [
    { e: '😞', l: '아쉬워요', c: 'text-rose-400' },
    { e: '😐', l: '보통이에요', c: 'text-amber-400' },
    { e: '🙂', l: '좋았어요', c: 'text-sky-400' },
    { e: '😄', l: '최고예요!', c: 'text-emerald-400' },
  ];
  const m = moods[Math.min(3, Math.floor((score / 100) * 4))];
  return (
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-center text-white">
      <div className="text-4xl">{m.e}</div>
      <p className={`text-xs font-extrabold ${m.c}`}>{m.l}</p>
      <input type="range" min={0} max={99} value={score} onChange={(e) => setScore(Number(e.target.value))} className="w-full accent-emerald-400" />
    </div>
  );
}

function Demo17Color() {
  const [hue, setHue] = useState(330);
  return (
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div style={{ backgroundColor: `hsl(${hue}, 82%, 60%)` }} className="flex h-16 items-end rounded-xl p-2.5 font-mono text-[11px] font-black">
        hsl({hue}, 82%, 60%)
      </div>
      <input
        type="range"
        min={0}
        max={360}
        value={hue}
        onChange={(e) => setHue(Number(e.target.value))}
        style={{ background: 'linear-gradient(90deg,#ef4444,#eab308,#22c55e,#3b82f6,#ec4899,#ef4444)' }}
        className="h-2.5 w-full appearance-none rounded-full"
      />
      <div className="flex gap-2">
        {[210, 270, 330, 160].map((p) => (
          <button key={p} type="button" onClick={() => setHue(p)} style={{ backgroundColor: `hsl(${p}, 82%, 60%)` }} className="h-6 flex-1 rounded-lg" />
        ))}
      </div>
    </div>
  );
}

function Demo17Knob() {
  const [temp, setTemp] = useState(23.7);
  const ratio = (temp - 16) / 14;
  const r = 38;
  const arc = 2 * Math.PI * r * 0.75;
  const full = 2 * Math.PI * r;
  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-2.5 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="relative h-28 w-28">
        <svg viewBox="0 0 100 100" className="rotate-[135deg]">
          <circle cx="50" cy="50" r={r} fill="none" stroke="#1E293B" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${arc} ${full}`} />
          <circle cx="50" cy="50" r={r} fill="none" stroke="#60A5FA" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${arc * ratio} ${full}`} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-lg font-black tabular-nums">{temp.toFixed(1)}°</span>
          <span className="text-[9px] font-bold text-[#60A5FA]">HEATING</span>
        </div>
      </div>
      <input type="range" min={16} max={30} step={0.5} value={temp} onChange={(e) => setTemp(Number(e.target.value))} className="w-full accent-[#60A5FA]" />
    </div>
  );
}

function Demo17Scrubber() {
  const [sec, setSec] = useState(108);
  const [play, setPlay] = useState(true);
  const fmt = (n: number) => `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setSec((s) => (s >= 240 ? 0 : s + 1)), 1000);
    return () => window.clearInterval(id);
  }, [play]);
  return (
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex items-center justify-between rounded-xl bg-[#151D2B] p-3">
        <div>
          <p className="text-xs font-extrabold">Design Talk #12</p>
          <p className="text-[10px] text-slate-400">Motion Systems</p>
        </div>
        <button type="button" onClick={() => setPlay((p) => !p)} className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0B1017]">
          {play ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>
      </div>
      <input type="range" min={0} max={240} value={sec} onChange={(e) => setSec(Number(e.target.value))} className="w-full accent-[#60A5FA]" />
      <div className="flex justify-between text-[10px] text-slate-400 tabular-nums">
        <span>{fmt(sec)}</span>
        <span>04:00</span>
      </div>
    </div>
  );
}

// ---------------- Theme 18: Typing Animations (6) ----------------

function Demo18Typewriter() {
  const text = 'Launch the mobile app by Friday 🚀';
  const [len, setLen] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setLen((l) => (l >= text.length ? l : l + 1)), 55);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex justify-between text-xs">
        <span className="font-bold text-slate-400">Notes</span>
        <button type="button" onClick={() => setLen(0)} className="text-[#60A5FA] font-bold">다시 쓰기</button>
      </div>
      <p className="min-h-8 font-mono text-xs">
        {text.slice(0, len)}
        <span className="ml-0.5 inline-block h-3.5 w-0.5 animate-pulse bg-[#60A5FA] align-middle" />
      </p>
    </div>
  );
}

function Demo18WordStream() {
  const words = '이번 주 디자인 리뷰는 목요일 오후 2시에 진행하며 핵심 모션 프로토타입을 점검합니다.'.split(' ');
  const [cnt, setCnt] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setCnt((c) => (c >= words.length ? c : c + 1)), 110);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="w-full max-w-xs space-y-2 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="ml-auto w-fit rounded-xl bg-[#60A5FA] px-3 py-1 text-xs font-bold text-[#0B1017]">리뷰 일정 알려줘</div>
      <div className="rounded-xl bg-[#151D2B] p-3 text-xs leading-relaxed text-slate-200">{words.slice(0, cnt).join(' ')}</div>
      <button type="button" onClick={() => setCnt(0)} className="text-[11px] font-bold text-[#60A5FA]">다시 재생</button>
    </div>
  );
}

function Demo18Scramble() {
  const target = 'K7W-Q9M-F28-BLL';
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const [disp, setDisp] = useState(target);
  const replay = () => {
    let tick = 0;
    const id = window.setInterval(() => {
      tick += 0.5;
      setDisp(
        target
          .split('')
          .map((ch, i) => (ch === '-' || i < tick ? ch : chars[Math.floor(Math.random() * chars.length)]))
          .join(''),
      );
      if (tick >= target.length) window.clearInterval(id);
    }, 35);
  };
  useEffect(() => { replay(); }, []);
  return (
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="rounded-xl border border-slate-700 bg-[#151D2B] py-3 text-center font-mono text-sm font-black tracking-widest text-[#60A5FA]">
        {disp}
      </div>
      <button type="button" onClick={replay} className="w-full rounded-xl bg-[#3182F6] py-1.5 text-xs font-bold">Regenerate</button>
    </div>
  );
}

function Demo18Retype() {
  const words = ['mobile', 'brands', 'motion'];
  const [wIdx, setWIdx] = useState(0);
  const [len, setLen] = useState(6);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const w = words[wIdx];
    const delay = !del && len === w.length ? 1000 : del ? 55 : 95;
    const id = window.setTimeout(() => {
      if (!del && len < w.length) setLen(len + 1);
      else if (!del && len === w.length) setDel(true);
      else if (del && len > 0) setLen(len - 1);
      else { setDel(false); setWIdx((i) => (i + 1) % words.length); }
    }, delay);
    return () => window.clearTimeout(id);
  }, [len, del, wIdx]);
  return (
    <div className="w-full max-w-xs rounded-2xl border border-slate-700 bg-[#0B1017] p-5 text-white">
      <p className="text-[10px] font-bold text-[#60A5FA]">HERO COPY</p>
      <p className="mt-1 text-lg font-black">
        We design for{' '}
        <span className="rounded bg-[#3182F6]/25 px-1.5 text-[#7DD3FC]">
          {words[wIdx].slice(0, len)}
          <span className="animate-pulse">|</span>
        </span>
      </p>
    </div>
  );
}

function Demo18TypingDots() {
  const [typing, setTyping] = useState(true);
  return (
    <div className="w-full max-w-xs space-y-2 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex justify-between text-xs">
        <span className="font-bold">Maya Chen</span>
        <span className="text-[10px] text-[#60A5FA]">{typing ? '입력 중...' : '온라인'}</span>
      </div>
      {typing ? (
        <div className="inline-flex gap-1.5 rounded-2xl bg-[#151D2B] px-3.5 py-2.5">
          {[0, 150, 300].map((d) => (
            <span key={d} style={{ animation: 'motion-dots 1s ease-in-out infinite', animationDelay: `${d}ms` }} className="h-1.5 w-1.5 rounded-full bg-slate-300" />
          ))}
        </div>
      ) : (
        <div className="w-fit rounded-xl bg-[#151D2B] px-3 py-1.5 text-xs">네, 7시에 뵐게요!</div>
      )}
      <button type="button" onClick={() => setTyping((t) => !t)} className="block text-[11px] font-bold text-[#60A5FA]">
        {typing ? '답장 도착 보기' : '입력 중 보기'}
      </button>
    </div>
  );
}

function Demo18LetterRise() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setOn(true), 60);
    return () => window.clearTimeout(id);
  }, []);
  return (
    <div className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-5 text-center text-white">
      <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-amber-400 text-xs font-black text-[#0B1017]">N</div>
      <div>
        <p className="text-xs font-bold text-slate-300">Welcome back,</p>
        <p className="mt-0.5 flex justify-center overflow-hidden text-2xl font-black italic text-[#7DD3FC]">
          {'Nora'.split('').map((ch, i) => (
            <span key={i} style={{ transitionDelay: `${i * 75}ms` }} className={`inline-block transition-all duration-400 ${on ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
              {ch}
            </span>
          ))}
        </p>
      </div>
      <button type="button" onClick={() => { setOn(false); window.setTimeout(() => setOn(true), 60); }} className="text-xs font-bold text-[#60A5FA]">
        다시 재생
      </button>
    </div>
  );
}

export function renderDemos16to18(patternId: string) {
  switch (patternId) {
    case '16-drill-down':
      return <Demo16DrillDown />;
    case '16-edge-swipe':
      return <Demo16EdgeSwipe />;
    case '16-full-screen':
      return <Demo16FullScreen />;
    case '16-3d-stack':
      return <Demo163dStack />;
    case '16-end-drawer':
      return <Demo16EndDrawer />;
    case '16-workspaces':
      return <Demo16Workspaces />;
    case '16-search':
      return <Demo16Search />;
    case '16-liquid-rail':
      return <Demo16LiquidRail />;
    case '17-range':
      return <Demo17Range />;
    case '17-steps':
      return <Demo17Steps />;
    case '17-value-bubble':
      return <Demo17ValueBubble />;
    case '17-vertical':
      return <Demo17Vertical />;
    case '17-emoji':
      return <Demo17Emoji />;
    case '17-color':
      return <Demo17Color />;
    case '17-knob':
      return <Demo17Knob />;
    case '17-scrubber':
      return <Demo17Scrubber />;
    case '18-typewriter':
      return <Demo18Typewriter />;
    case '18-word-stream':
      return <Demo18WordStream />;
    case '18-scramble':
      return <Demo18Scramble />;
    case '18-retype':
      return <Demo18Retype />;
    case '18-typing-dots':
      return <Demo18TypingDots />;
    case '18-letter-rise':
      return <Demo18LetterRise />;
    default:
      return null;
  }
}
