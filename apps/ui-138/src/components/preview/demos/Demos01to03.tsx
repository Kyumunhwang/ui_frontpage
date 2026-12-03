import { useEffect, useRef, useState } from 'react';
import {
  Archive,
  Bell,
  Bookmark,
  Camera,
  Compass,
  FilePlus,
  FileText,
  Flame,
  FolderHeart,
  FolderPlus,
  Heart,
  Home,
  Image,
  Inbox,
  LayoutGrid,
  Menu,
  Mic,
  Plus,
  PlusCircle,
  Search,
  Send,
  Settings,
  ShoppingBag,
  Star,
  Trash2,
  User,
  Users,
  X,
} from 'lucide-react';

// ---------------- Theme 01: Mobile Navigation (8) ----------------

function Demo01TabBar() {
  const [active, setActive] = useState<'home' | 'search' | 'saved' | 'profile'>('search');
  const tabs = [
    { id: 'home' as const, label: '홈', icon: Home },
    { id: 'search' as const, label: '검색', icon: Search },
    { id: 'saved' as const, label: '저장', icon: Bookmark },
    { id: 'profile' as const, label: '마이', icon: User },
  ];
  return (
    <div className="flex h-64 w-full max-w-xs flex-col justify-between rounded-3xl border border-slate-700 bg-[#0B1017] p-4 text-white shadow-2xl">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#60A5FA]">
          {tabs.find((t) => t.id === active)?.label} 화면
        </p>
        <div className="mt-3 space-y-2">
          <div className="h-16 rounded-2xl bg-[#151D2B]" />
          <div className="grid grid-cols-2 gap-2">
            <div className="h-12 rounded-xl bg-[#151D2B]" />
            <div className="h-12 rounded-xl bg-[#151D2B]" />
          </div>
        </div>
      </div>
      <nav className="flex items-center justify-around rounded-2xl border border-slate-800 bg-[#0F141D] px-1.5 py-1.5">
        {tabs.map(({ id, label, icon: Icon }) => {
          const isOn = active === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActive(id)}
              className={`flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 text-[10px] font-bold transition ${
                isOn ? 'bg-[#3182F6]/25 text-[#60A5FA]' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

function Demo01Drawer() {
  const [open, setOpen] = useState(true);
  const [selected, setSelected] = useState('inbox');
  const items = [
    { id: 'inbox', label: '받은편지함', icon: Inbox },
    { id: 'starred', label: '중요 문서', icon: Star },
    { id: 'sent', label: '보낸 항목', icon: Send },
    { id: 'archive', label: '보관함', icon: Archive },
  ];
  return (
    <div className="relative h-64 w-full max-w-xs overflow-hidden rounded-3xl border border-slate-700 bg-[#0B1017] text-white shadow-2xl">
      <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
        <button type="button" onClick={() => setOpen(true)} className="rounded-lg bg-slate-800 p-1.5">
          <Menu className="h-4 w-4" />
        </button>
        <span className="text-xs font-bold text-slate-300">현재: {selected}</span>
      </div>
      <div className="p-4 text-xs text-slate-400">좌측 드로어에서 메뉴를 선택하거나 바깥을 눌러 닫으세요.</div>
      {open && <div onClick={() => setOpen(false)} className="absolute inset-0 bg-black/55" />}
      <aside
        className={`absolute inset-y-0 left-0 z-10 w-48 border-r border-slate-700 bg-[#111827] p-3 transition-transform duration-300 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-extrabold">Menu</span>
          <button type="button" onClick={() => setOpen(false)} className="rounded p-1 text-slate-400 hover:text-white">
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
        <ul className="space-y-1">
          {items.map(({ id, label, icon: Icon }) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => setSelected(id)}
                className={`flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-semibold transition ${
                  selected === id ? 'bg-[#3182F6]/25 text-[#60A5FA]' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}

function Demo01FloatingPill() {
  const [active, setActive] = useState(0);
  const icons = [Compass, Flame, Bookmark, Settings];
  return (
    <div className="relative flex h-64 w-full max-w-xs flex-col justify-between rounded-3xl border border-slate-700 bg-[#0B1017] p-4 text-white shadow-2xl">
      <div className="space-y-2">
        <div className="h-20 rounded-2xl bg-[#151D2B] p-3 text-xs font-bold text-slate-300">
          선택된 탭 #{active + 1}
        </div>
        <div className="h-14 rounded-2xl bg-[#151D2B]/70" />
      </div>
      <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-white px-2.5 py-1.5 shadow-xl">
        {icons.map((Icon, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActive(i)}
            className={`flex h-9 w-9 items-center justify-center rounded-full transition-all ${
              active === i ? 'scale-105 bg-[#3182F6] text-white' : 'text-slate-500 hover:bg-slate-100'
            }`}
          >
            <Icon className="h-4 w-4" />
          </button>
        ))}
      </div>
    </div>
  );
}

function Demo01TopTabs() {
  const [idx, setIdx] = useState(2);
  const tabs = ['전체', '음악', '비디오'];
  return (
    <div className="h-64 w-full max-w-xs rounded-3xl border border-slate-700 bg-[#0B1017] p-4 text-white shadow-2xl">
      <p className="mb-3 text-sm font-extrabold">Library</p>
      <div className="relative grid grid-cols-3 rounded-xl bg-[#151D2B] p-1">
        <span
          className="absolute inset-y-1 left-1 w-[calc((100%-8px)/3)] rounded-lg bg-[#3182F6] transition-transform duration-300"
          style={{ transform: `translateX(${idx * 100}%)` }}
        />
        {tabs.map((tab, i) => (
          <button
            key={tab}
            type="button"
            onClick={() => setIdx(i)}
            className={`relative z-10 py-1.5 text-xs font-bold ${idx === i ? 'text-white' : 'text-slate-400'}`}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="mt-4 rounded-2xl bg-[#151D2B] p-4 text-xs text-slate-300">
        현재 <strong className="text-[#60A5FA]">{tabs[idx]}</strong> 카테고리를 보고 있습니다.
      </div>
    </div>
  );
}

function Demo01BottomSheet() {
  const [open, setOpen] = useState(true);
  const [picked, setPicked] = useState('최근 사진');
  const opts = [
    { label: '최근 사진 (128)', icon: Image },
    { label: '즐겨찾기 (24)', icon: FolderHeart },
    { label: '휴지통 (6)', icon: Trash2 },
  ];
  return (
    <div className="relative h-64 w-full max-w-xs overflow-hidden rounded-3xl border border-slate-700 bg-[#0B1017] p-4 text-white shadow-2xl">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold">{picked}</span>
        <button type="button" onClick={() => setOpen(true)} className="rounded-xl bg-[#3182F6] px-3 py-1.5 text-[11px] font-bold">
          시트 열기
        </button>
      </div>
      {open && <div onClick={() => setOpen(false)} className="absolute inset-0 bg-black/55" />}
      <div
        className={`absolute inset-x-0 bottom-0 z-10 rounded-t-3xl border-t border-slate-700 bg-[#151D2B] px-4 pb-4 pt-2.5 transition-transform duration-300 ${
          open ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="mx-auto mb-2.5 h-1 w-9 rounded-full bg-slate-600" />
        {opts.map(({ label, icon: Icon }) => (
          <button
            key={label}
            type="button"
            onClick={() => {
              setPicked(label);
              setOpen(false);
            }}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs hover:bg-slate-800"
          >
            <Icon className="h-4 w-4 text-[#60A5FA]" />
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Demo01SpeedDial() {
  const [open, setOpen] = useState(true);
  const actions = [
    { label: '음성 메모', icon: Mic },
    { label: '사진 촬영', icon: Camera },
    { label: '새 노트', icon: FileText },
  ];
  return (
    <div className="relative h-64 w-full max-w-xs rounded-3xl border border-slate-700 bg-[#0B1017] p-4 text-white shadow-2xl">
      <p className="text-xs font-bold text-slate-300">Notes</p>
      <div className="absolute bottom-4 right-4 flex flex-col items-end gap-2">
        {actions.map(({ label, icon: Icon }, i) => (
          <div
            key={label}
            style={{ transitionDelay: `${open ? i * 45 : 0}ms` }}
            className={`flex items-center gap-2 transition-all duration-200 ${
              open ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
            }`}
          >
            <span className="rounded-lg bg-[#151D2B] px-2.5 py-1 text-[11px] font-semibold">{label}</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1E293B] text-[#60A5FA] hover:bg-[#3182F6] hover:text-white"
            >
              <Icon className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#60A5FA] text-[#0B1017] shadow-lg"
        >
          <Plus className={`h-5 w-5 transition-transform duration-200 ${open ? 'rotate-45' : ''}`} />
        </button>
      </div>
    </div>
  );
}

function Demo01FullScreen() {
  const [open, setOpen] = useState(true);
  const [active, setActive] = useState('Work');
  return (
    <div className="relative h-64 w-full max-w-xs overflow-hidden rounded-3xl border border-slate-700 bg-[#0B1017] p-4 text-white shadow-2xl">
      <div className="flex items-center justify-between">
        <span className="text-xs font-black">STUDIO · {active}</span>
        <button type="button" onClick={() => setOpen(true)} className="rounded-lg bg-slate-800 p-1.5">
          <Menu className="h-4 w-4" />
        </button>
      </div>
      <div
        className={`absolute inset-0 z-10 flex flex-col justify-between bg-[#7DD3FC] p-5 text-[#0B1017] transition-all duration-300 ${
          open ? 'scale-100 opacity-100' : 'pointer-events-none scale-95 opacity-0'
        }`}
      >
        <div className="flex justify-end">
          <button type="button" onClick={() => setOpen(false)} className="rounded-full bg-black/10 p-1.5">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="flex flex-col items-start gap-1">
          {['Work', 'About', 'Services', 'Contact'].map((link) => (
            <button
              key={link}
              type="button"
              onClick={() => {
                setActive(link);
                setOpen(false);
              }}
              className={`text-xl font-black transition-transform hover:translate-x-1.5 ${
                active === link ? 'underline decoration-2 underline-offset-4' : 'opacity-80'
              }`}
            >
              {link}
            </button>
          ))}
        </div>
        <span className="text-[11px] font-bold opacity-70">hello@studio.kr</span>
      </div>
    </div>
  );
}

function Demo01CommandSearch() {
  const [q, setQ] = useState('');
  const [selected, setSelected] = useState('set');
  const cmds = [
    { id: 'set', label: '설정 열기', key: 'G S', icon: Settings },
    { id: 'team', label: '팀원 초대하기', key: 'I T', icon: Users },
    { id: 'share', label: '프로젝트 공유', key: 'S P', icon: FolderPlus },
    { id: 'file', label: '새 문서 만들기', key: 'N F', icon: FilePlus },
  ];
  const list = cmds.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="w-full max-w-xs rounded-2xl border border-slate-700 bg-[#111827] p-3 text-white shadow-2xl">
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
        <Search className="h-3.5 w-3.5 text-[#60A5FA]" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="명령 검색..."
          className="w-full bg-transparent text-xs outline-none"
        />
        <kbd className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-400">⌘K</kbd>
      </div>
      <ul className="mt-2 space-y-1">
        {list.map(({ id, label, key, icon: Icon }) => (
          <li key={id}>
            <button
              type="button"
              onClick={() => setSelected(id)}
              className={`flex w-full items-center justify-between rounded-xl px-2.5 py-1.5 text-xs ${
                selected === id ? 'bg-[#3182F6]/25 text-[#60A5FA]' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <span className="flex items-center gap-2">
                <Icon className="h-3.5 w-3.5" />
                {label}
              </span>
              <span className="text-[10px] text-slate-500">{key}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ---------------- Theme 02: Scroll Animations (8) ----------------

function Demo02FadeUp() {
  const [visible, setVisible] = useState<Record<number, boolean>>({ 1: true, 2: true });
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const idx = Number((e.target as HTMLElement).dataset.idx);
          if (e.isIntersecting) setVisible((p) => ({ ...p, [idx]: true }));
        });
      },
      { root, threshold: 0.2 },
    );
    root.querySelectorAll('[data-idx]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="h-60 w-full max-w-xs space-y-2.5 overflow-y-auto rounded-2xl border border-slate-700 bg-[#0B1017] p-3.5 text-white">
      {[1, 2, 3, 4, 5].map((n) => (
        <div
          key={n}
          data-idx={n}
          className={`rounded-xl border border-slate-800 bg-[#151D2B] p-3.5 text-xs transition-all duration-500 ${
            visible[n] ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          카드 #{n} · 스크롤하며 등장 확인
        </div>
      ))}
    </div>
  );
}

function Demo02Parallax() {
  const [y, setY] = useState(0);
  return (
    <div
      onScroll={(e) => setY(e.currentTarget.scrollTop)}
      className="h-60 w-full max-w-xs overflow-y-auto rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white"
    >
      <div className="relative h-[400px]">
        <div
          style={{ transform: `translate3d(0, ${y * 0.35}px, 0)` }}
          className="pointer-events-none absolute right-2 top-3 h-20 w-20 rounded-full bg-[#3182F6]/35 blur-[2px]"
        />
        <div
          style={{ transform: `translate3d(0, ${-y * 0.12}px, 0)` }}
          className="relative z-10 mt-8 rounded-2xl border border-slate-700 bg-[#151D2B]/90 p-4 text-xs"
        >
          <p className="font-bold text-[#60A5FA]">FOREGROUND LAYER</p>
          <p className="mt-1">스크롤 시 원형 배경이 다른 속도로 이동합니다 ({Math.round(y)}px)</p>
        </div>
      </div>
    </div>
  );
}

function Demo02Sticky() {
  const [step, setStep] = useState(0);
  const steps = ['Secure Vault', 'Instant Sync', 'Smart Insights'];
  return (
    <div
      onScroll={(e) => {
        const el = e.currentTarget;
        const r = el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight);
        setStep(Math.min(2, Math.floor(r * 3)));
      }}
      className="h-60 w-full max-w-xs overflow-y-auto rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white"
    >
      <div className="h-[460px]">
        <div className="sticky top-2 rounded-2xl border border-slate-700 bg-[#151D2B] p-4">
          <div className="flex justify-between text-[10px] font-bold text-[#60A5FA]">
            <span>FEATURES</span>
            <span>0{step + 1} / 03</span>
          </div>
          <p className="mt-2 text-sm font-black">{steps[step]}</p>
          <p className="mt-1 text-[11px] text-slate-400">스크롤하면 상단 고정 카드의 내용이 전환됩니다.</p>
        </div>
      </div>
    </div>
  );
}

function Demo02Horizontal() {
  const [pct, setPct] = useState(25);
  return (
    <div className="w-full max-w-xs rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <p className="mb-2.5 text-xs font-bold">Case Studies</p>
      <div
        onScroll={(e) => {
          const el = e.currentTarget;
          const max = el.scrollWidth - el.clientWidth;
          setPct(max > 0 ? Math.max(25, (el.scrollLeft / max) * 100) : 25);
        }}
        className="flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-2.5"
      >
        {['Fintech UX', 'AI Copilot', 'Design System'].map((title) => (
          <div key={title} className="w-48 shrink-0 snap-start rounded-xl border border-slate-700 bg-[#151D2B] p-3">
            <div className="mb-2 h-16 rounded-lg bg-gradient-to-br from-[#38BDF8] to-[#3182F6]" />
            <p className="text-xs font-bold">{title}</p>
          </div>
        ))}
      </div>
      <div className="mt-1.5 h-1 rounded-full bg-slate-800">
        <div className="h-full rounded-full bg-[#60A5FA]" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function Demo02ScaleIn() {
  const [ratio, setRatio] = useState(0);
  const scale = 0.84 + ratio * 0.16;
  return (
    <div
      onScroll={(e) => {
        const el = e.currentTarget;
        setRatio(Math.min(1, el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight)));
      }}
      className="h-60 w-full max-w-xs overflow-y-auto rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white"
    >
      <div className="h-[380px]">
        <p className="mb-2 text-[11px] text-slate-400">아래로 스크롤해 확대 확인</p>
        <div
          style={{ transform: `scale(${scale})` }}
          className="sticky top-6 flex h-36 flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-[#7DD3FC] to-[#3182F6] text-[#0B1017]"
        >
          <span className="text-[10px] font-black">NEW COLLECTION</span>
          <span className="text-lg font-black">{Math.round(scale * 100)}%</span>
        </div>
      </div>
    </div>
  );
}

function Demo02TextReveal() {
  const [r, setR] = useState(0.35);
  const words = '좋은 디자인은 스크롤에 맞춰 문장의 단어들이 하나씩 또렷하게 살아납니다.'.split(' ');
  return (
    <div
      onScroll={(e) => {
        const el = e.currentTarget;
        setR(Math.min(1, 0.25 + el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight)));
      }}
      className="h-60 w-full max-w-xs overflow-y-auto rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white"
    >
      <div className="h-[380px]">
        <p className="sticky top-4 flex flex-wrap gap-1.5 text-sm font-extrabold leading-relaxed">
          {words.map((w, i) => (
            <span key={i} className={`transition-opacity ${i / words.length <= r ? 'opacity-100' : 'opacity-20'}`}>
              {w}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}

function Demo02Stagger() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setOn(true), 50);
    return () => window.clearTimeout(id);
  }, []);
  return (
    <div className="w-full max-w-xs rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="mb-2.5 flex justify-between text-xs">
        <span className="font-bold">Dashboard</span>
        <button
          type="button"
          onClick={() => {
            setOn(false);
            window.setTimeout(() => setOn(true), 60);
          }}
          className="text-[#60A5FA] font-bold"
        >
          다시 재생
        </button>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {['12%', '19%', '28%', '33%', '60%', '67%'].map((v, i) => (
          <div
            key={v}
            style={{ transitionDelay: `${i * 60}ms` }}
            className={`rounded-xl bg-[#151D2B] p-3 text-sm font-black transition-all duration-300 ${
              on ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
            }`}
          >
            {v}
          </div>
        ))}
      </div>
    </div>
  );
}

function Demo02ProgressBar() {
  const [r, setR] = useState(0);
  return (
    <div className="w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1017] text-white">
      <div className="h-1 bg-slate-800">
        <div className="h-full origin-left bg-[#60A5FA]" style={{ transform: `scaleX(${r})` }} />
      </div>
      <div
        onScroll={(e) => {
          const el = e.currentTarget;
          setR(el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight));
        }}
        className="h-52 space-y-2.5 overflow-y-auto p-4 text-xs text-slate-300"
      >
        <p className="font-bold text-white">진행률: {Math.round(r * 100)}%</p>
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <p key={n}>문단 {n}: 스크롤에 따라 상단 읽기 진행 바가 실시간 채워집니다.</p>
        ))}
      </div>
    </div>
  );
}

// ---------------- Theme 03: Bottom Navigation Pt.1 (8) ----------------

function Demo03SlidingBar() {
  const [idx, setIdx] = useState(2);
  const items = [
    { label: 'Home', icon: Home },
    { label: 'Search', icon: Search },
    { label: 'Saved', icon: Bookmark },
    { label: 'Profile', icon: User },
  ];
  return (
    <nav className="relative grid w-full max-w-xs grid-cols-4 rounded-2xl border border-slate-700 bg-[#0F141D] py-2.5 text-white">
      <span
        className="absolute top-0 left-0 h-0.5 w-1/4 transition-transform duration-300"
        style={{ transform: `translateX(${idx * 100}%)` }}
      >
        <span className="mx-auto block h-full w-7 rounded-full bg-[#60A5FA]" />
      </span>
      {items.map(({ label, icon: Icon }, i) => (
        <button
          key={label}
          type="button"
          onClick={() => setIdx(i)}
          className={`flex flex-col items-center gap-1 text-[10px] font-bold ${idx === i ? 'text-[#60A5FA]' : 'text-slate-400'}`}
        >
          <Icon className="h-4 w-4" />
          {label}
        </button>
      ))}
    </nav>
  );
}

function Demo03Expanding() {
  const [active, setActive] = useState('saved');
  const items = [
    { id: 'home', label: '홈', icon: Home },
    { id: 'search', label: '탐색', icon: Search },
    { id: 'saved', label: '저장', icon: Bookmark },
    { id: 'user', label: '마이', icon: User },
  ];
  return (
    <nav className="flex w-full max-w-xs items-center justify-between rounded-2xl border border-slate-700 bg-[#0F141D] px-2.5 py-2">
      {items.map(({ id, label, icon: Icon }) => {
        const isOn = active === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => setActive(id)}
            className={`flex items-center gap-1.5 overflow-hidden rounded-full py-2 transition-all duration-300 ${
              isOn ? 'bg-[#3182F6]/25 px-3.5 text-[#60A5FA]' : 'px-2.5 text-slate-400'
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span className={`whitespace-nowrap text-[11px] font-bold transition-all duration-300 ${isOn ? 'max-w-14 opacity-100' : 'max-w-0 opacity-0'}`}>
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

function Demo03CenterButton() {
  const [open, setOpen] = useState(true);
  return (
    <div className="relative flex h-56 w-full max-w-xs flex-col justify-end rounded-2xl border border-slate-700 bg-[#0B1017] p-3 text-white">
      <div className="relative flex items-center justify-around rounded-2xl bg-[#0F141D] py-2">
        <Home className="h-4 w-4 text-slate-400" />
        <Compass className="h-4 w-4 text-slate-400" />
        <div className="relative flex items-center justify-center">
          {[
            { icon: Camera, cls: '-translate-x-12 -translate-y-12' },
            { icon: FileText, cls: 'translate-x-0 -translate-y-16' },
            { icon: Mic, cls: 'translate-x-12 -translate-y-12' },
          ].map(({ icon: Icon, cls }, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setOpen(false)}
              className={`absolute flex h-8 w-8 items-center justify-center rounded-full bg-[#1E293B] text-[#60A5FA] transition-all duration-300 ${
                open ? `${cls} scale-100 opacity-100` : 'pointer-events-none scale-50 opacity-0'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
            </button>
          ))}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#60A5FA] text-[#0B1017] shadow-lg"
          >
            <Plus className={`h-5 w-5 transition-transform ${open ? 'rotate-45' : ''}`} />
          </button>
        </div>
        <Bell className="h-4 w-4 text-slate-400" />
        <User className="h-4 w-4 text-slate-400" />
      </div>
    </div>
  );
}

function Demo03Floating() {
  const [active, setActive] = useState(3);
  const icons = [Home, Compass, ShoppingBag, User];
  return (
    <div className="relative h-52 w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 bg-gradient-to-b from-[#0B1017] to-[#1E3A5F] p-3">
      <div className="space-y-2">
        <div className="h-14 rounded-xl bg-white/10" />
        <div className="h-14 rounded-xl bg-[#38BDF8]/40" />
      </div>
      <nav className="absolute inset-x-3 bottom-3 flex justify-around rounded-full border border-white/15 bg-[#0F172A]/85 p-1.5 backdrop-blur-md">
        {icons.map((Icon, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActive(i)}
            className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
              active === i ? 'bg-[#7DD3FC] text-[#0B1017]' : 'text-slate-300'
            }`}
          >
            <Icon className="h-4 w-4" />
          </button>
        ))}
      </nav>
    </div>
  );
}

function Demo03HideOnScroll() {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  return (
    <div className="relative h-56 w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1017] text-white">
      <div
        onScroll={(e) => {
          const y = e.currentTarget.scrollTop;
          if (y < 10) setHidden(false);
          else if (y - lastY.current > 5) setHidden(true);
          else if (lastY.current - y > 5) setHidden(false);
          lastY.current = y;
        }}
        className="h-full space-y-2 overflow-y-auto p-3 pb-14"
      >
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="rounded-xl bg-[#151D2B] p-3 text-xs">
            피드 #{n} · 아래로 스크롤 시 바 숨김
          </div>
        ))}
      </div>
      <nav
        className={`absolute inset-x-0 bottom-0 flex justify-around border-t border-slate-800 bg-[#0F141D] py-2.5 transition-transform duration-200 ${
          hidden ? 'translate-y-full' : 'translate-y-0'
        }`}
      >
        <Home className="h-4 w-4 text-[#60A5FA]" />
        <Search className="h-4 w-4 text-slate-400" />
        <User className="h-4 w-4 text-slate-400" />
      </nav>
    </div>
  );
}

function Demo03Badges() {
  const [unread, setUnread] = useState(4);
  return (
    <div className="w-full max-w-xs space-y-2.5">
      <nav className="flex justify-around rounded-2xl border border-slate-700 bg-[#0F141D] py-3 text-slate-400">
        <Home className="h-4 w-4" />
        <Compass className="h-4 w-4" />
        <button type="button" onClick={() => setUnread(0)} className="relative text-[#60A5FA]">
          <Bell className="h-4 w-4" />
          {unread > 0 && (
            <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-black text-white">
              {unread}
            </span>
          )}
        </button>
        <User className="h-4 w-4" />
      </nav>
      <button type="button" onClick={() => setUnread((c) => c + 1)} className="text-xs font-bold text-[#3182F6]">
        + 알림 추가 ({unread}건, 벨 클릭 시 읽음)
      </button>
    </div>
  );
}

function Demo03Notch() {
  const [count, setCount] = useState(0);
  return (
    <div className="relative w-full max-w-xs pt-6">
      <button
        type="button"
        onClick={() => setCount((c) => c + 1)}
        className="absolute left-1/2 top-0 z-10 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full bg-[#60A5FA] text-[#0B1017] shadow-lg active:scale-95"
      >
        <Plus className="h-5 w-5" />
      </button>
      <div className="rounded-2xl border border-slate-700 bg-[#0F141D] px-5 py-3 text-slate-400">
        <div className="flex items-center justify-between text-xs">
          <Home className="h-4 w-4 text-[#60A5FA]" />
          <LayoutGrid className="mr-10 h-4 w-4" />
          <span className="ml-10 font-bold text-white">+{count}</span>
          <User className="h-4 w-4" />
        </div>
      </div>
    </div>
  );
}

function Demo03Dot() {
  const [active, setActive] = useState(3);
  const icons = [Home, Search, PlusCircle, Heart, User];
  return (
    <nav className="grid w-full max-w-xs grid-cols-5 rounded-2xl border border-slate-700 bg-[#0F141D] py-3">
      {icons.map((Icon, i) => (
        <button key={i} type="button" onClick={() => setActive(i)} className="flex flex-col items-center gap-1.5">
          <Icon className={`h-4 w-4 ${active === i ? 'text-[#60A5FA]' : 'text-slate-500'}`} />
          <span className={`h-1.5 rounded-full bg-[#60A5FA] transition-all ${active === i ? 'w-3 opacity-100' : 'w-1 opacity-0'}`} />
        </button>
      ))}
    </nav>
  );
}

export function renderDemos01to03(patternId: string) {
  switch (patternId) {
    case '01-tab-bar':
      return <Demo01TabBar />;
    case '01-drawer':
      return <Demo01Drawer />;
    case '01-floating-pill':
      return <Demo01FloatingPill />;
    case '01-top-tabs':
      return <Demo01TopTabs />;
    case '01-bottom-sheet':
      return <Demo01BottomSheet />;
    case '01-speed-dial':
      return <Demo01SpeedDial />;
    case '01-full-screen':
      return <Demo01FullScreen />;
    case '01-command-search':
      return <Demo01CommandSearch />;
    case '02-fade-up':
      return <Demo02FadeUp />;
    case '02-parallax':
      return <Demo02Parallax />;
    case '02-sticky':
      return <Demo02Sticky />;
    case '02-horizontal':
      return <Demo02Horizontal />;
    case '02-scale-in':
      return <Demo02ScaleIn />;
    case '02-text-reveal':
      return <Demo02TextReveal />;
    case '02-stagger':
      return <Demo02Stagger />;
    case '02-progress-bar':
      return <Demo02ProgressBar />;
    case '03-sliding-bar':
      return <Demo03SlidingBar />;
    case '03-expanding':
      return <Demo03Expanding />;
    case '03-center-button':
      return <Demo03CenterButton />;
    case '03-floating':
      return <Demo03Floating />;
    case '03-hide-on-scroll':
      return <Demo03HideOnScroll />;
    case '03-badges':
      return <Demo03Badges />;
    case '03-notch':
      return <Demo03Notch />;
    case '03-dot':
      return <Demo03Dot />;
    default:
      return null;
  }
}
