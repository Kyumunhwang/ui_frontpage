import { useRef, useState } from 'react';
import {
  Bell,
  Bookmark,
  Calendar,
  Check,
  Compass,
  CreditCard,
  FileText,
  HelpCircle,
  Home,
  LayoutGrid,
  Library,
  MoreHorizontal,
  Pause,
  Play,
  RotateCcw,
  Search,
  Settings,
  Shield,
  Trash2,
  User,
  X,
} from 'lucide-react';

// ---------------- Theme 04: Bottom Navigation Pt.2 (8) ----------------

function Demo04IconFill() {
  const [active, setActive] = useState('saved');
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'search', label: 'Search', icon: Search },
    { id: 'saved', label: 'Saved', icon: Bookmark },
    { id: 'profile', label: 'Profile', icon: User },
  ];
  return (
    <nav className="grid w-full max-w-xs grid-cols-4 rounded-2xl border border-slate-700 bg-[#0F141D] py-2.5">
      {tabs.map(({ id, label, icon: Icon }) => {
        const isOn = active === id;
        return (
          <button key={id} type="button" onClick={() => setActive(id)} className="flex flex-col items-center gap-1 text-[10px] font-bold">
            <Icon className={`h-4 w-4 transition-transform ${isOn ? 'scale-110 fill-[#60A5FA] text-[#60A5FA]' : 'text-slate-400'}`} />
            <span className={isOn ? 'text-[#60A5FA]' : 'text-slate-400'}>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}

function Demo04MiniPlayer() {
  const [playing, setPlaying] = useState(true);
  return (
    <div className="w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 bg-[#0F141D] text-white">
      <div className="mx-2 mt-2 flex items-center justify-between rounded-xl bg-[#182233] px-3 py-2">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#60A5FA] to-indigo-500" />
          <div>
            <p className="text-xs font-bold">Midnight Drive</p>
            <p className="text-[10px] text-slate-400">Lofi Synth · {playing ? '재생 중' : '일시정지'}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0B1017]"
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>
      </div>
      <div className="mx-2 h-0.5 bg-slate-800">
        <div className={`h-full bg-[#60A5FA] transition-all ${playing ? 'w-3/4' : 'w-1/2'}`} />
      </div>
      <nav className="flex justify-around py-2.5 text-slate-400">
        <Home className="h-4 w-4 text-[#60A5FA]" />
        <Search className="h-4 w-4" />
        <Library className="h-4 w-4" />
      </nav>
    </div>
  );
}

function Demo04SplitDock() {
  const [active, setActive] = useState(1);
  return (
    <div className="flex w-full max-w-xs items-center gap-2.5">
      <nav className="flex flex-1 justify-around rounded-full border border-slate-700 bg-[#121926] p-1.5">
        {[Home, LayoutGrid, Bookmark].map((Icon, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActive(i)}
            className={`flex h-9 w-12 items-center justify-center rounded-full transition ${
              active === i ? 'bg-[#60A5FA]/20 text-[#60A5FA]' : 'text-slate-400'
            }`}
          >
            <Icon className="h-4 w-4" />
          </button>
        ))}
      </nav>
      <button
        type="button"
        onClick={() => setActive(0)}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-700 bg-[#121926] text-white hover:border-[#60A5FA]"
      >
        <Search className="h-4 w-4" />
      </button>
    </div>
  );
}

function Demo04SearchMorph() {
  const [searching, setSearching] = useState(false);
  const [q, setQ] = useState('');
  return (
    <div className="flex w-full max-w-xs items-center gap-2">
      <div className="flex flex-1 items-center rounded-full border border-slate-700 bg-[#121926] px-3 py-1.5">
        {searching ? (
          <div className="flex w-full items-center gap-2 py-1">
            <Search className="h-4 w-4 text-[#60A5FA]" />
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="검색어 입력..."
              className="w-full bg-transparent text-xs text-white outline-none"
            />
          </div>
        ) : (
          <div className="flex w-full items-center justify-around py-1 text-slate-400">
            <Home className="h-4 w-4 text-[#60A5FA]" />
            <Compass className="h-4 w-4" />
            <button type="button" onClick={() => setSearching(true)} className="hover:text-white">
              <Search className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
      {searching && (
        <button
          type="button"
          onClick={() => {
            setSearching(false);
            setQ('');
          }}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-[#121926] text-white"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

function Demo04LongPress() {
  const [open, setOpen] = useState(true);
  const [acc, setAcc] = useState('작업용');
  const timer = useRef<number | null>(null);
  return (
    <div className="relative flex h-56 w-full max-w-xs flex-col justify-end rounded-2xl border border-slate-700 bg-[#0B1017] p-3 text-white">
      {open && (
        <div className="mb-2 ml-auto w-40 rounded-2xl border border-slate-700 bg-[#151D2B] p-1.5 shadow-xl">
          {['작업용', '개인 계정', '게스트'].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setAcc(item);
                setOpen(false);
              }}
              className="flex w-full items-center justify-between rounded-xl px-2.5 py-1.5 text-xs hover:bg-slate-800"
            >
              <span>{item}</span>
              {acc === item && <Check className="h-3 w-3 text-[#60A5FA]" />}
            </button>
          ))}
        </div>
      )}
      <nav className="flex items-center justify-around rounded-2xl bg-[#0F141D] py-2 text-slate-400">
        <Home className="h-4 w-4" />
        <Search className="h-4 w-4" />
        <button
          type="button"
          onPointerDown={() => {
            timer.current = window.setTimeout(() => setOpen(true), 350);
          }}
          onPointerUp={() => {
            if (timer.current) window.clearTimeout(timer.current);
          }}
          onClick={() => setOpen((v) => !v)}
          className="flex items-center gap-1 rounded-full bg-[#60A5FA]/20 px-2.5 py-1 text-[11px] font-bold text-[#60A5FA]"
        >
          <User className="h-3.5 w-3.5" />
          {acc}
        </button>
      </nav>
    </div>
  );
}

function Demo04SwipeTabs() {
  const [idx, setIdx] = useState(1);
  const pages = [
    { name: 'Home', bg: 'from-sky-500/30 to-blue-600/20' },
    { name: 'Chat', bg: 'from-emerald-500/30 to-teal-600/20' },
    { name: 'Feed', bg: 'from-violet-500/30 to-indigo-600/20' },
  ];
  return (
    <div className="w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 bg-[#0F141D] text-white">
      <div className="flex transition-transform duration-300" style={{ transform: `translateX(-${idx * 100}%)` }}>
        {pages.map((p) => (
          <div key={p.name} className={`w-full shrink-0 bg-gradient-to-br ${p.bg} p-6`}>
            <p className="text-[10px] font-bold text-[#60A5FA]">SWIPE VIEW</p>
            <p className="text-base font-black">{p.name}</p>
          </div>
        ))}
      </div>
      <div className="relative grid grid-cols-3 border-t border-slate-800 py-2">
        <span
          className="absolute top-0 left-0 h-0.5 w-1/3 bg-[#60A5FA] transition-transform duration-300"
          style={{ transform: `translateX(${idx * 100}%)` }}
        />
        {pages.map((p, i) => (
          <button key={p.name} type="button" onClick={() => setIdx(i)} className={`text-xs font-bold ${idx === i ? 'text-[#60A5FA]' : 'text-slate-400'}`}>
            {p.name}
          </button>
        ))}
      </div>
    </div>
  );
}

function Demo04Liquid() {
  const [idx, setIdx] = useState(3);
  const icons = [Home, Search, Bell, User];
  return (
    <nav className="relative grid w-full max-w-xs grid-cols-4 rounded-full border border-slate-700 bg-[#121926] p-1.5">
      <div
        className="pointer-events-none absolute inset-y-1.5 left-1.5 w-[calc((100%-12px)/4)] transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
        style={{ transform: `translateX(${idx * 100}%)` }}
      >
        <div className="mx-auto h-9 w-9 rounded-full bg-[#60A5FA] shadow-[0_0_16px_rgba(96,165,250,0.5)]" />
      </div>
      {icons.map((Icon, i) => (
        <button
          key={i}
          type="button"
          onClick={() => setIdx(i)}
          className={`relative z-10 flex h-9 items-center justify-center ${idx === i ? 'text-[#0B1017]' : 'text-slate-400'}`}
        >
          <Icon className="h-4 w-4" />
        </button>
      ))}
    </nav>
  );
}

function Demo04MoreSheet() {
  const [open, setOpen] = useState(true);
  const items = [
    { label: '캘린더', icon: Calendar },
    { label: '리포트', icon: FileText },
    { label: '결제', icon: CreditCard },
    { label: '보안', icon: Shield },
    { label: '설정', icon: Settings },
    { label: '도움말', icon: HelpCircle },
  ];
  return (
    <div className="relative flex h-60 w-full max-w-xs flex-col justify-end overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1017] text-white">
      <div
        className={`mx-2 mb-2 rounded-2xl border border-slate-700 bg-[#151D2B] p-2.5 transition-all duration-300 ${
          open ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
        }`}
      >
        <div className="grid grid-cols-3 gap-1.5">
          {items.map(({ label, icon: Icon }) => (
            <button key={label} type="button" className="flex flex-col items-center gap-1 rounded-xl bg-[#1E293B] py-2 text-[10px]">
              <Icon className="h-3.5 w-3.5 text-[#60A5FA]" />
              {label}
            </button>
          ))}
        </div>
      </div>
      <nav className="flex justify-around border-t border-slate-800 bg-[#0F141D] py-2.5 text-slate-400">
        <Home className="h-4 w-4" />
        <Search className="h-4 w-4" />
        <Bookmark className="h-4 w-4" />
        <button type="button" onClick={() => setOpen((v) => !v)} className={open ? 'text-[#60A5FA]' : ''}>
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </nav>
    </div>
  );
}

// ---------------- Theme 05: Chart UI (6) ----------------

function Demo05LineChart() {
  const [active, setActive] = useState(3);
  const data = [
    { label: '1월', value: 42 },
    { label: '2월', value: 58 },
    { label: '3월', value: 51 },
    { label: '4월', value: 76 },
    { label: '5월', value: 84 },
    { label: '6월', value: 96 },
  ];
  const pts = data.map((d, i) => [18 + i * 50, 108 - d.value]);
  const poly = pts.map((p) => p.join(',')).join(' ');
  return (
    <div className="w-full max-w-xs rounded-2xl border border-slate-700 bg-[#0F141D] p-4 text-white">
      <div className="mb-2 flex items-center justify-between text-xs">
        <span className="font-bold">Revenue</span>
        <span className="rounded bg-[#3182F6]/20 px-2 py-0.5 font-bold text-[#60A5FA]">
          {data[active].label} · {data[active].value}M
        </span>
      </div>
      <svg viewBox="0 0 290 115" className="w-full">
        <polygon points={`18,108 ${poly} 268,108`} fill="#60A5FA" fillOpacity="0.18" />
        <polyline fill="none" stroke="#60A5FA" strokeWidth="2.5" points={poly} />
        <line x1={pts[active][0]} y1="8" x2={pts[active][0]} y2="108" stroke="#475569" strokeDasharray="3 3" />
        {pts.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={active === i ? 5 : 3.5}
            fill={active === i ? '#FFF' : '#60A5FA'}
            stroke="#3182F6"
            strokeWidth="2"
            className="cursor-pointer"
            onClick={() => setActive(i)}
          />
        ))}
      </svg>
    </div>
  );
}

function Demo05BarChart() {
  const [hov, setHov] = useState(3);
  const months = [
    { name: '1월', prev: 40, curr: 58 },
    { name: '2월', prev: 52, curr: 72 },
    { name: '3월', prev: 48, curr: 64 },
    { name: '4월', prev: 60, curr: 90 },
  ];
  return (
    <div className="w-full max-w-xs rounded-2xl border border-slate-700 bg-[#0F141D] p-4 text-white">
      <div className="mb-2 flex justify-between text-xs">
        <span className="font-bold">Sales</span>
        <span className="text-[#60A5FA]">{months[hov].name} {months[hov].curr}M</span>
      </div>
      <div className="flex h-32 items-end gap-4 border-b border-slate-800 pb-1">
        {months.map((m, i) => (
          <button
            key={m.name}
            type="button"
            onClick={() => setHov(i)}
            className="flex flex-1 flex-col items-center gap-1"
          >
            <div className="flex h-24 w-full items-end justify-center gap-1">
              <div style={{ height: `${m.prev}%` }} className="w-2.5 rounded-t bg-slate-600" />
              <div style={{ height: `${m.curr}%` }} className={`w-2.5 rounded-t ${hov === i ? 'bg-[#7DD3FC]' : 'bg-[#3182F6]'}`} />
            </div>
            <span className="text-[10px] text-slate-400">{m.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Demo05Donut() {
  const [sel, setSel] = useState(0);
  const segs = [
    { label: '모바일', pct: 46, color: '#60A5FA' },
    { label: '웹', pct: 32, color: '#3B82F6' },
    { label: '태블릿', pct: 22, color: '#6366F1' },
  ];
  const C = 2 * Math.PI * 36;
  let acc = 0;
  return (
    <div className="flex w-full max-w-xs items-center gap-4 rounded-2xl border border-slate-700 bg-[#0F141D] p-4 text-white">
      <div className="relative h-24 w-24 shrink-0">
        <svg viewBox="0 0 100 100" className="-rotate-90">
          {segs.map((s, i) => {
            const len = (s.pct / 100) * C;
            const offset = -acc;
            acc += len;
            return (
              <circle
                key={s.label}
                cx="50"
                cy="50"
                r="36"
                fill="none"
                stroke={s.color}
                strokeWidth={sel === i ? 14 : 11}
                strokeDasharray={`${len} ${C}`}
                strokeDashoffset={offset}
                className="cursor-pointer"
                onClick={() => setSel(i)}
              />
            );
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xs font-black">{segs[sel].pct}%</span>
        </div>
      </div>
      <div className="flex-1 space-y-1.5 text-xs">
        {segs.map((s, i) => (
          <button
            key={s.label}
            type="button"
            onClick={() => setSel(i)}
            className={`flex w-full justify-between rounded px-2 py-1 ${sel === i ? 'bg-slate-800 font-bold' : 'text-slate-400'}`}
          >
            <span>{s.label}</span>
            <span>{s.pct}%</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Demo05StackedArea() {
  const [top, setTop] = useState(true);
  return (
    <div className="w-full max-w-xs rounded-2xl border border-slate-700 bg-[#0F141D] p-4 text-white">
      <div className="mb-2 flex justify-between text-xs">
        <span className="font-bold">Stacked Area</span>
        <button type="button" onClick={() => setTop((v) => !v)} className="text-[#60A5FA] font-bold">
          {top ? '3개 레이어' : '2개 레이어'}
        </button>
      </div>
      <svg viewBox="0 0 260 100" className="w-full">
        {top && <polygon points="0,100 0,55 70,45 150,30 260,10 260,100" fill="#7DD3FC" fillOpacity="0.35" />}
        <polygon points="0,100 0,72 70,64 150,52 260,36 260,100" fill="#3B82F6" fillOpacity="0.55" />
        <polygon points="0,100 0,88 70,82 150,74 260,62 260,100" fill="#1D4ED8" fillOpacity="0.8" />
      </svg>
    </div>
  );
}

function Demo05Sparklines() {
  const kpis = [
    { t: '매출', v: '₩48M', d: '+12%', pts: '0,22 30,18 65,12 100,4' },
    { t: '유저', v: '18.2K', d: '+8%', pts: '0,20 30,15 65,14 100,6' },
    { t: '전환', v: '5.8%', d: '+1.2%', pts: '0,22 30,20 65,12 100,8' },
    { t: '이탈', v: '1.2%', d: '-0.4%', pts: '0,8 30,14 65,16 100,22' },
  ];
  return (
    <div className="grid w-full max-w-xs grid-cols-2 gap-2 text-white">
      {kpis.map((k) => (
        <div key={k.t} className="rounded-xl border border-slate-700 bg-[#0F141D] p-3">
          <div className="flex justify-between text-[10px] text-slate-400">
            <span>{k.t}</span>
            <span className="font-bold text-emerald-400">{k.d}</span>
          </div>
          <p className="mt-1 text-sm font-black">{k.v}</p>
          <svg viewBox="0 0 100 26" className="mt-1.5 h-5 w-full">
            <polyline fill="none" stroke="#60A5FA" strokeWidth="2" points={k.pts} />
          </svg>
        </div>
      ))}
    </div>
  );
}

function Demo05Heatmap() {
  const [cell, setCell] = useState({ r: 1, c: 3, v: 4 });
  const shades = ['bg-slate-800', 'bg-sky-900', 'bg-sky-700', 'bg-sky-500', 'bg-[#7DD3FC]'];
  const grid = [
    [1, 2, 4, 3, 2, 1, 0],
    [2, 3, 4, 4, 3, 2, 1],
    [1, 4, 3, 2, 4, 3, 2],
    [0, 2, 3, 4, 3, 1, 1],
  ];
  return (
    <div className="w-full max-w-xs rounded-2xl border border-slate-700 bg-[#0F141D] p-4 text-white">
      <div className="mb-2.5 flex justify-between text-xs">
        <span className="font-bold">Peak Hours</span>
        <span className="text-[#60A5FA]">행 {cell.r + 1} · 열 {cell.c + 1} (Lv.{cell.v})</span>
      </div>
      <div className="grid gap-1.5">
        {grid.map((row, r) => (
          <div key={r} className="grid grid-cols-7 gap-1.5">
            {row.map((v, c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCell({ r, c, v })}
                className={`h-5 rounded ${shades[v]}`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------- Theme 06: Delete Animation (6) ----------------

function Demo06SwipeToDelete() {
  const init = ['디자인 QA 정리', '주간 스프린트', '결제 API 점검'];
  const [items, setItems] = useState(init);
  const [swiped, setSwiped] = useState<string | null>(init[0]);
  return (
    <div className="w-full max-w-xs space-y-2 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex justify-between text-xs">
        <span className="font-bold">행을 클릭해 밀기</span>
        <button type="button" onClick={() => setItems(init)} className="inline-flex items-center gap-1 text-[#60A5FA]">
          <RotateCcw className="h-3 w-3" /> 복원
        </button>
      </div>
      {items.map((item) => {
        const isOpen = swiped === item;
        return (
          <div key={item} className="relative overflow-hidden rounded-xl bg-rose-500">
            <button
              type="button"
              onClick={() => setItems((p) => p.filter((x) => x !== item))}
              className="absolute inset-y-0 right-0 flex w-14 items-center justify-center"
            >
              <Trash2 className="h-4 w-4 text-white" />
            </button>
            <div
              onClick={() => setSwiped(isOpen ? null : item)}
              className={`relative cursor-pointer rounded-xl bg-[#151D2B] px-3 py-2.5 text-xs transition-transform duration-200 ${
                isOpen ? '-translate-x-14' : ''
              }`}
            >
              {item}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Demo06Dismiss() {
  const init = ['새 댓글 도착', '배포 완료', '주간 리포트'];
  const [list, setList] = useState(init);
  const [out, setOut] = useState<string | null>(null);
  return (
    <div className="w-full max-w-xs space-y-2 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex justify-between text-xs">
        <span className="font-bold">알림 해제</span>
        <button type="button" onClick={() => setList(init)} className="text-[#60A5FA]">복원</button>
      </div>
      {list.map((t) => (
        <div
          key={t}
          className={`flex items-center justify-between rounded-xl bg-[#151D2B] px-3 py-2.5 text-xs transition-all duration-200 ${
            out === t ? 'translate-x-20 rotate-2 opacity-0' : ''
          }`}
        >
          <span>{t}</span>
          <button
            type="button"
            onClick={() => {
              setOut(t);
              window.setTimeout(() => {
                setList((p) => p.filter((x) => x !== t));
                setOut(null);
              }, 200);
            }}
            className="text-slate-400 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}

function Demo06UndoSnackbar() {
  const [tasks, setTasks] = useState(['시안 리뷰', '코드 배포', '문서 정리']);
  const [deleted, setDeleted] = useState<{ item: string; idx: number } | null>(null);
  return (
    <div className="relative h-56 w-full max-w-xs rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="space-y-2">
        {tasks.map((t, i) => (
          <div key={t} className="flex items-center justify-between rounded-xl bg-[#151D2B] px-3 py-2 text-xs">
            <span>{t}</span>
            <button
              type="button"
              onClick={() => {
                setTasks((p) => p.filter((_, idx) => idx !== i));
                setDeleted({ item: t, idx: i });
              }}
              className="text-slate-400 hover:text-rose-400"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
      {deleted && (
        <div className="absolute inset-x-4 bottom-3 flex items-center justify-between rounded-xl bg-white px-3 py-2 text-xs font-bold text-[#191F28] shadow-xl">
          <span>'{deleted.item}' 삭제됨</span>
          <button
            type="button"
            onClick={() => {
              setTasks((p) => {
                const n = [...p];
                n.splice(deleted.idx, 0, deleted.item);
                return n;
              });
              setDeleted(null);
            }}
            className="text-[#3182F6]"
          >
            실행 취소
          </button>
        </div>
      )}
    </div>
  );
}

function Demo06IntoTheTrash() {
  const init = ['기획서.pdf', '시안.fig', '예산.xlsx', '로고.svg'];
  const [files, setFiles] = useState(init);
  const [flying, setFlying] = useState<string | null>(null);
  const [count, setCount] = useState(0);
  return (
    <div className="w-full max-w-xs rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="grid grid-cols-2 gap-2">
        {files.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => {
              setFlying(f);
              window.setTimeout(() => {
                setFiles((p) => p.filter((x) => x !== f));
                setCount((c) => c + 1);
                setFlying(null);
              }, 260);
            }}
            className={`flex items-center gap-2 rounded-xl bg-[#151D2B] p-2.5 text-xs transition-all duration-250 ${
              flying === f ? 'translate-x-10 translate-y-10 scale-25 opacity-0' : ''
            }`}
          >
            <FileText className="h-3.5 w-3.5 text-[#60A5FA]" />
            <span className="truncate">{f}</span>
          </button>
        ))}
      </div>
      <div className="mt-3 flex justify-between border-t border-slate-800 pt-2.5 text-xs">
        <button type="button" onClick={() => { setFiles(init); setCount(0); }} className="text-[#60A5FA]">
          복원
        </button>
        <span className="font-bold text-rose-400">🗑 휴지통 ({count})</span>
      </div>
    </div>
  );
}

function Demo06ChipRemove() {
  const init = ['React', 'TypeScript', 'Toss Blue', 'Motion'];
  const [tags, setTags] = useState(init);
  const [gone, setGone] = useState<string | null>(null);
  return (
    <div className="w-full max-w-xs rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="mb-3 flex justify-between text-xs">
        <span className="font-bold">필터 칩</span>
        <button type="button" onClick={() => setTags(init)} className="text-[#60A5FA]">복원</button>
      </div>
      <div className="flex flex-wrap gap-2">
        {tags.map((t) => (
          <span
            key={t}
            className={`inline-flex items-center gap-1 rounded-full bg-[#151D2B] px-3 py-1 text-xs transition-all duration-180 ${
              gone === t ? 'scale-75 opacity-0' : ''
            }`}
          >
            {t}
            <button
              type="button"
              onClick={() => {
                setGone(t);
                window.setTimeout(() => {
                  setTags((p) => p.filter((x) => x !== t));
                  setGone(null);
                }, 180);
              }}
              className="text-slate-400 hover:text-white"
            >
              ×
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}

function Demo06GridCollapse() {
  const grads = [
    'from-rose-400 to-orange-400',
    'from-sky-400 to-blue-500',
    'from-emerald-400 to-teal-500',
    'from-violet-400 to-purple-500',
    'from-amber-400 to-orange-500',
    'from-cyan-400 to-indigo-500',
  ];
  const [tiles, setTiles] = useState(grads.map((bg, i) => ({ id: i, bg })));
  const [rm, setRm] = useState<number | null>(null);
  return (
    <div className="w-full max-w-xs rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="mb-2.5 flex justify-between text-xs">
        <span className="font-bold">Photos ({tiles.length})</span>
        <button type="button" onClick={() => setTiles(grads.map((bg, i) => ({ id: i, bg })))} className="text-[#60A5FA]">
          복원
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {tiles.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setRm(t.id);
              window.setTimeout(() => {
                setTiles((p) => p.filter((x) => x.id !== t.id));
                setRm(null);
              }, 180);
            }}
            className={`relative aspect-square rounded-xl bg-gradient-to-br ${t.bg} transition-all duration-180 ${
              rm === t.id ? 'scale-0 opacity-0' : ''
            }`}
          >
            <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-black/50 text-[10px]">
              ×
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function renderDemos04to06(patternId: string) {
  switch (patternId) {
    case '04-icon-fill':
      return <Demo04IconFill />;
    case '04-mini-player':
      return <Demo04MiniPlayer />;
    case '04-split-dock':
      return <Demo04SplitDock />;
    case '04-search-morph':
      return <Demo04SearchMorph />;
    case '04-long-press':
      return <Demo04LongPress />;
    case '04-swipe-tabs':
      return <Demo04SwipeTabs />;
    case '04-liquid':
      return <Demo04Liquid />;
    case '04-more-sheet':
      return <Demo04MoreSheet />;
    case '05-line-chart':
      return <Demo05LineChart />;
    case '05-bar-chart':
      return <Demo05BarChart />;
    case '05-donut':
      return <Demo05Donut />;
    case '05-stacked-area':
      return <Demo05StackedArea />;
    case '05-sparklines':
      return <Demo05Sparklines />;
    case '05-heatmap':
      return <Demo05Heatmap />;
    case '06-swipe-to-delete':
      return <Demo06SwipeToDelete />;
    case '06-dismiss':
      return <Demo06Dismiss />;
    case '06-undo-snackbar':
      return <Demo06UndoSnackbar />;
    case '06-into-the-trash':
      return <Demo06IntoTheTrash />;
    case '06-chip-remove':
      return <Demo06ChipRemove />;
    case '06-grid-collapse':
      return <Demo06GridCollapse />;
    default:
      return null;
  }
}
