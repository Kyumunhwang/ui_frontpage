import { useState } from 'react';
import {
  Award,
  Bell,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Circle,
  Copy,
  Edit3,
  FolderPlus,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Plus,
  Share,
  Share2,
  Sparkles,
  Trash2,
  X,
  Zap,
} from 'lucide-react';

// ---------------- Theme 10: Onboarding UX (8) ----------------

function Demo10Carousel() {
  const [step, setStep] = useState(2);
  const slides = [
    { title: '빠른 일정 정리', desc: '흩어진 메모를 3초 만에 정리합니다.', icon: Zap },
    { title: '스마트 요약', desc: 'AI가 오늘 할 일을 자동 추천합니다.', icon: Sparkles },
    { title: 'Ship It', desc: '실시간 진행 현황을 한눈에 확인하세요.', icon: Check },
  ];
  const Icon = slides[step].icon;
  return (
    <div className="flex w-full max-w-xs flex-col items-center rounded-3xl border border-slate-700 bg-[#0B1017] p-5 text-center text-white">
      <button type="button" onClick={() => setStep(2)} className="ml-auto text-[11px] text-slate-400 hover:text-white">
        건너뛰기
      </button>
      <div className="my-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#60A5FA]/40 to-[#3182F6]/20 text-[#7DD3FC]">
        <Icon className="h-9 w-9" />
      </div>
      <p className="text-sm font-black">{slides[step].title}</p>
      <p className="mt-1 text-xs text-slate-400">{slides[step].desc}</p>
      <div className="my-4 flex gap-1.5">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setStep(i)}
            className={`h-1.5 rounded-full transition-all ${step === i ? 'w-5 bg-[#60A5FA]' : 'w-1.5 bg-slate-700'}`}
          />
        ))}
      </div>
      <button
        type="button"
        onClick={() => setStep((s) => (s >= 2 ? 0 : s + 1))}
        className="w-full rounded-full bg-[#7DD3FC] py-2 text-xs font-black text-[#0B1017]"
      >
        {step === 2 ? 'Get started' : '다음'}
      </button>
    </div>
  );
}

function Demo10CoachMark() {
  const [active, setActive] = useState(true);
  return (
    <div className="relative flex h-60 w-full max-w-xs flex-col justify-between overflow-hidden rounded-3xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="space-y-2">
        <div className="h-11 rounded-xl bg-[#151D2B]" />
        <div className="h-11 rounded-xl bg-[#151D2B]" />
      </div>
      {active && <div onClick={() => setActive(false)} className="absolute inset-0 bg-black/65" />}
      <div className="relative z-10 flex flex-col items-center">
        {active && (
          <div className="mb-2.5 rounded-xl bg-white px-3 py-2 text-center text-[11px] font-bold text-[#191F28] shadow-xl">
            여기를 눌러 첫 프로젝트를 시작하세요!
          </div>
        )}
        <button
          type="button"
          onClick={() => setActive((v) => !v)}
          className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#7DD3FC] text-[#0B1017]"
        >
          {active && <span className="animate-motion-pulse-ring absolute inset-0 rounded-full bg-[#7DD3FC]" />}
          <Plus className="relative h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

function Demo10Checklist() {
  const [tasks, setTasks] = useState([
    { id: 1, label: '계정 생성하기', done: true },
    { id: 2, label: '프로필 사진 등록', done: true },
    { id: 3, label: '팀원 초대하기', done: true },
    { id: 4, label: '캘린더 연동하기', done: false },
  ]);
  const done = tasks.filter((t) => t.done).length;
  const pct = Math.round((done / tasks.length) * 100);
  return (
    <div className="w-full max-w-xs space-y-2 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="rounded-xl bg-[#151D2B] p-3">
        <div className="flex justify-between text-xs font-bold">
          <span>{done} of {tasks.length} done</span>
          <span className="text-[#60A5FA]">{pct}%</span>
        </div>
        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-800">
          <div style={{ width: `${pct}%` }} className="h-full bg-[#60A5FA] transition-all" />
        </div>
      </div>
      {tasks.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => setTasks((p) => p.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))}
          className="flex w-full items-center gap-2 rounded-xl bg-[#151D2B] px-3 py-2 text-left text-xs"
        >
          {t.done ? <CheckCircle2 className="h-4 w-4 text-[#60A5FA]" /> : <Circle className="h-4 w-4 text-slate-500" />}
          <span className={t.done ? 'text-slate-400 line-through' : 'font-semibold'}>{t.label}</span>
        </button>
      ))}
    </div>
  );
}

function Demo10ProductTour() {
  const [step, setStep] = useState(1);
  const tour = [
    { target: 'filter', title: '기간 필터', desc: '주간·월간 단위로 데이터를 전환합니다.' },
    { target: 'chart', title: '주간 성과 차트', desc: '일별 막대 추이를 확인하세요.' },
    { target: 'export', title: '내보내기', desc: 'CSV 또는 PDF로 리포트를 저장합니다.' },
  ];
  const curr = tour[step];
  return (
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex justify-between text-[11px]">
        <span className={`rounded-lg px-2 py-1 ${curr.target === 'filter' ? 'bg-[#151D2B] ring-2 ring-[#7DD3FC]' : 'bg-[#151D2B] text-slate-400'}`}>
          This week ▾
        </span>
        <span className={`rounded-lg px-2 py-1 ${curr.target === 'export' ? 'bg-[#151D2B] ring-2 ring-[#7DD3FC]' : 'bg-[#151D2B] text-slate-400'}`}>
          Export
        </span>
      </div>
      <div className={`flex h-16 items-end gap-1.5 rounded-xl bg-[#151D2B] p-2.5 ${curr.target === 'chart' ? 'ring-2 ring-[#7DD3FC]' : ''}`}>
        {[40, 70, 50, 85, 65, 95].map((h, i) => (
          <div key={i} style={{ height: `${h}%` }} className="flex-1 rounded-t bg-[#60A5FA]" />
        ))}
      </div>
      <div className="rounded-xl bg-white p-3 text-[#191F28]">
        <p className="text-xs font-extrabold">{curr.title}</p>
        <p className="mt-0.5 text-[11px] text-[#4E5968]">{curr.desc}</p>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-[10px] font-bold text-[#8B95A1]">{step + 1} / 3</span>
          <button type="button" onClick={() => setStep((s) => (s + 1) % 3)} className="rounded-lg bg-[#191F28] px-3 py-1 text-[11px] font-bold text-white">
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

function Demo10Permission() {
  const [status, setStatus] = useState<'ask' | 'granted' | 'later'>('ask');
  return (
    <div className="flex w-full max-w-xs flex-col items-center rounded-3xl border border-slate-700 bg-[#0B1017] p-5 text-center text-white">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#3182F6]/20 text-[#60A5FA]">
        {status === 'granted' ? <CheckCircle2 className="h-6 w-6 text-emerald-400" /> : <Bell className="h-6 w-6" />}
      </div>
      <p className="text-sm font-black">중요한 알림만 받아보세요</p>
      <p className="mt-1 text-[11px] text-slate-400">마감 임박과 멘션 소식만 전달합니다.</p>
      <button type="button" onClick={() => setStatus('granted')} className="mt-4 w-full rounded-full bg-[#3182F6] py-2 text-xs font-bold">
        {status === 'granted' ? '알림 허용됨 ✓' : '알림 켜기'}
      </button>
      <button type="button" onClick={() => setStatus('later')} className="mt-2 text-[11px] text-slate-400">
        {status === 'later' ? '나중에 설정에서 변경 가능' : '나중에 하기'}
      </button>
    </div>
  );
}

function Demo10Interests() {
  const topics = ['UI Design', 'Motion', 'iOS', 'AI', 'React', 'Typography'];
  const [picked, setPicked] = useState<string[]>(['UI Design', 'Motion']);
  const ready = picked.length >= 3;
  return (
    <div className="w-full max-w-xs rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <p className="text-sm font-black">관심 주제를 선택하세요</p>
      <p className="mt-0.5 text-[11px] text-slate-400">최소 3개 ({picked.length}/3)</p>
      <div className="my-3 flex flex-wrap gap-1.5">
        {topics.map((t) => {
          const on = picked.includes(t);
          return (
            <button
              key={t}
              type="button"
              onClick={() => setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]))}
              className={`rounded-full border px-2.5 py-1 text-xs font-bold ${
                on ? 'border-[#60A5FA] bg-[#3182F6]/25 text-[#60A5FA]' : 'border-slate-700 bg-[#151D2B] text-slate-300'
              }`}
            >
              {t}
            </button>
          );
        })}
      </div>
      <button type="button" disabled={!ready} className={`w-full rounded-full py-2 text-xs font-black ${ready ? 'bg-[#7DD3FC] text-[#0B1017]' : 'bg-slate-800 text-slate-500'}`}>
        {ready ? '계속하기' : '3개 이상 선택하세요'}
      </button>
    </div>
  );
}

function Demo10EmptyState() {
  const [projects, setProjects] = useState<string[]>([]);
  return (
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <p className="text-[11px] font-bold text-slate-400">PROJECTS ({projects.length})</p>
      {projects.length === 0 ? (
        <div className="rounded-2xl bg-[#151D2B] p-4 text-center">
          <FolderPlus className="mx-auto mb-2 h-6 w-6 text-[#60A5FA]" />
          <p className="text-xs font-bold">첫 프로젝트를 만들어보세요</p>
        </div>
      ) : (
        projects.map((p) => <div key={p} className="rounded-xl bg-[#151D2B] p-2.5 text-xs font-bold">{p}</div>)
      )}
      <button
        type="button"
        onClick={() => setProjects((p) => [...p, `새 프로젝트 #${p.length + 1}`])}
        className="w-full rounded-xl border border-dashed border-[#60A5FA]/60 py-2 text-xs font-bold text-[#60A5FA]"
      >
        + 프로젝트 추가
      </button>
    </div>
  );
}

function Demo10SetupWizard() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [role, setRole] = useState('Product Designer');
  return (
    <div className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="grid grid-cols-3 gap-1.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className={`h-1 rounded-full ${i <= step ? 'bg-[#60A5FA]' : 'bg-slate-800'}`} />
        ))}
      </div>
      {step === 0 && (
        <div>
          <p className="text-xs font-black">이름이 무엇인가요?</p>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="이름 입력..." className="mt-2 w-full rounded-xl border border-slate-700 bg-[#151D2B] px-3 py-2 text-xs outline-none" />
        </div>
      )}
      {step === 1 && (
        <div className="space-y-1.5">
          <p className="text-xs font-black">직무를 선택하세요</p>
          {['Product Designer', 'Frontend Engineer'].map((r) => (
            <button key={r} type="button" onClick={() => setRole(r)} className={`w-full rounded-xl border px-3 py-1.5 text-left text-xs ${role === r ? 'border-[#60A5FA] bg-[#3182F6]/20' : 'border-slate-800 bg-[#151D2B]'}`}>
              {r}
            </button>
          ))}
        </div>
      )}
      {step === 2 && (
        <div className="rounded-xl bg-[#151D2B] p-3 text-xs">
          <p className="font-bold text-[#60A5FA]">완료!</p>
          <p className="mt-1 text-slate-300">{name || '게스트'} · {role}</p>
        </div>
      )}
      <button type="button" onClick={() => setStep((s) => (s >= 2 ? 0 : s + 1))} className="w-full rounded-full bg-[#7DD3FC] py-2 text-xs font-black text-[#0B1017]">
        {step >= 2 ? '처음으로' : '계속하기'}
      </button>
    </div>
  );
}

// ---------------- Theme 11: Pop-up Animation (8) ----------------

function Demo11ScaleFade() {
  const [open, setOpen] = useState(true);
  return (
    <div className="relative flex h-52 w-full max-w-xs items-center justify-center overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <button type="button" onClick={() => setOpen(true)} className="rounded-xl bg-[#3182F6] px-3 py-1.5 text-xs font-bold">팝업 열기</button>
      <div className={`absolute inset-0 flex items-center justify-center bg-black/60 p-4 transition-opacity duration-200 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
        <div className={`w-full rounded-2xl border border-slate-700 bg-[#151D2B] p-4 transition-all duration-200 ${open ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`}>
          <p className="text-xs font-extrabold">변경사항을 버릴까요?</p>
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs font-bold">
            <button type="button" onClick={() => setOpen(false)} className="rounded-lg bg-slate-800 py-1.5">편집 계속</button>
            <button type="button" onClick={() => setOpen(false)} className="rounded-lg bg-rose-500 py-1.5">버리기</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Demo11BottomSheet() {
  const [open, setOpen] = useState(true);
  return (
    <div className="relative h-52 w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <button type="button" onClick={() => setOpen(true)} className="rounded-xl bg-[#3182F6] px-3 py-1.5 text-xs font-bold">시트 열기</button>
      {open && <div onClick={() => setOpen(false)} className="absolute inset-0 bg-black/55" />}
      <div className={`absolute inset-x-0 bottom-0 rounded-t-3xl border-t border-slate-700 bg-[#151D2B] p-4 transition-transform duration-300 ${open ? 'translate-y-0' : 'translate-y-full'}`}>
        <div className="mx-auto mb-2.5 h-1 w-9 rounded-full bg-slate-600" />
        <p className="text-xs font-bold">플레이리스트 옵션</p>
        <button type="button" onClick={() => setOpen(false)} className="mt-2.5 w-full rounded-xl bg-[#1E293B] py-2 text-xs">닫기</button>
      </div>
    </div>
  );
}

function Demo11SpringPop() {
  const [open, setOpen] = useState(true);
  return (
    <div className="relative flex h-52 w-full max-w-xs items-center justify-center overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <button type="button" onClick={() => setOpen(true)} className="rounded-xl bg-[#3182F6] px-3 py-1.5 text-xs font-bold">스프링 팝 열기</button>
      <div className={`absolute inset-0 flex items-center justify-center bg-black/60 p-4 transition-opacity ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
        <div className={`w-full rounded-2xl border border-slate-700 bg-[#151D2B] p-4 text-center transition-all duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${open ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}>
          <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-emerald-400 text-[#0B1017]">
            <Check className="h-5 w-5" />
          </div>
          <p className="text-xs font-black">티켓 예약 완료!</p>
          <button type="button" onClick={() => setOpen(false)} className="mt-3 w-full rounded-xl bg-[#7DD3FC] py-1.5 text-xs font-black text-[#0B1017]">확인</button>
        </div>
      </div>
    </div>
  );
}

function Demo11ZoomFromTap() {
  const [open, setOpen] = useState(true);
  return (
    <div className="relative h-52 w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <p className="text-xs font-bold text-slate-400">Projects</p>
      <div className={`absolute inset-3 origin-bottom-right rounded-2xl border border-slate-700 bg-[#151D2B] p-3.5 transition-all duration-300 ${open ? 'scale-100 opacity-100' : 'pointer-events-none scale-0 opacity-0'}`}>
        <div className="flex justify-between text-xs font-black">
          <span>새 프로젝트</span>
          <button type="button" onClick={() => setOpen(false)}><X className="h-4 w-4" /></button>
        </div>
        <button type="button" onClick={() => setOpen(false)} className="mt-10 w-full rounded-xl bg-[#60A5FA] py-2 text-xs font-black text-[#0B1017]">만들기</button>
      </div>
      <button type="button" onClick={() => setOpen(true)} className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#7DD3FC] text-[#0B1017]">
        <Plus className="h-5 w-5" />
      </button>
    </div>
  );
}

function Demo11BlurIn() {
  const [open, setOpen] = useState(true);
  return (
    <div className="relative h-52 w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 bg-gradient-to-br from-sky-900 via-[#0B1017] to-emerald-900 p-4 text-white">
      <button type="button" onClick={() => setOpen(true)} className="rounded-lg bg-[#3182F6] px-3 py-1.5 text-xs font-bold">블러 팝업</button>
      <div className={`absolute inset-0 flex items-center justify-center bg-black/45 p-4 backdrop-blur-md transition-all duration-300 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
        <div className="w-full rounded-2xl border border-white/15 bg-[#151D2B]/90 p-4 text-center">
          <MapPin className="mx-auto mb-1.5 h-5 w-5 text-[#60A5FA]" />
          <p className="text-xs font-bold">위치 접근을 허용할까요?</p>
          <button type="button" onClick={() => setOpen(false)} className="mt-3 w-full rounded-lg bg-[#7DD3FC] py-1.5 text-xs font-black text-[#0B1017]">허용하기</button>
        </div>
      </div>
    </div>
  );
}

function Demo11TopBanner() {
  const [show, setShow] = useState(true);
  return (
    <div className="relative h-52 w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className={`flex items-center justify-between rounded-xl border border-slate-700 bg-[#151D2B] px-3 py-2 text-xs transition-transform duration-300 ${show ? 'translate-y-0' : '-translate-y-16'}`}>
        <span>💬 새 메시지 2건</span>
        <button type="button" onClick={() => setShow(false)} className="font-bold text-[#60A5FA]">닫기</button>
      </div>
      <div className="mt-4 rounded-xl bg-[#1E293B] px-3 py-2 text-xs">시안 확인 부탁드려요!</div>
      {!show && <button type="button" onClick={() => setShow(true)} className="mt-4 text-xs font-bold text-[#60A5FA]">배너 다시 보기</button>}
    </div>
  );
}

function Demo113dFlip() {
  const [flipped, setFlipped] = useState(true);
  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white [perspective:900px]">
      <div className={`w-full rounded-2xl border border-amber-400/40 bg-[#151D2B] p-4 text-center transition-transform duration-500 ${flipped ? '[transform:rotateY(0deg)]' : '[transform:rotateY(180deg)]'}`}>
        <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-400 text-[#0B1017]">
          <Award className="h-5 w-5" />
        </div>
        <p className="text-xs font-black">배지 해금 완료!</p>
      </div>
      <button type="button" onClick={() => setFlipped((v) => !v)} className="text-xs font-bold text-[#60A5FA]">3D 플립 전환</button>
    </div>
  );
}

function Demo11Morph() {
  const [exp, setExp] = useState(true);
  return (
    <div className="flex h-52 w-full max-w-xs items-end justify-end rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className={`overflow-hidden border border-slate-700 bg-[#151D2B] transition-all duration-300 ${exp ? 'h-44 w-full rounded-2xl p-3.5' : 'h-9 w-24 rounded-full p-0'}`}>
        {exp ? (
          <div className="flex h-full flex-col justify-between">
            <div className="flex justify-between text-xs font-black">
              <span>Pro 요금제</span>
              <button type="button" onClick={() => setExp(false)}><X className="h-4 w-4" /></button>
            </div>
            <div className="rounded-lg bg-[#0B1017] p-2 text-[11px] text-slate-300">무제한 프로젝트 &amp; 팀 공유</div>
            <button type="button" onClick={() => setExp(false)} className="w-full rounded-xl bg-[#7DD3FC] py-1.5 text-xs font-black text-[#0B1017]">업그레이드</button>
          </div>
        ) : (
          <button type="button" onClick={() => setExp(true)} className="h-full w-full bg-[#7DD3FC] text-xs font-black text-[#0B1017]">Upgrade</button>
        )}
      </div>
    </div>
  );
}

// ---------------- Theme 12: Popover UI (8) ----------------

function Demo12Tooltip() {
  const [open, setOpen] = useState(true);
  return (
    <div className="flex h-44 w-full max-w-xs items-center justify-center rounded-2xl border border-slate-700 bg-[#0B1017] text-white">
      <div className="relative">
        <div className={`absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-[#191F28] transition ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
          CSV 내보내기 ⌘E
        </div>
        <button type="button" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} onClick={() => setOpen((v) => !v)} className="rounded-xl border border-slate-700 bg-[#151D2B] px-4 py-2 text-xs font-bold">
          Export
        </button>
      </div>
    </div>
  );
}

function Demo12Dropdown() {
  const [open, setOpen] = useState(true);
  const [sel, setSel] = useState('인기순');
  return (
    <div className="h-52 w-full max-w-xs rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <button type="button" onClick={() => setOpen((v) => !v)} className="flex w-full items-center justify-between rounded-xl border border-slate-700 bg-[#151D2B] px-3 py-2 text-xs font-bold">
        <span>정렬: {sel}</span>
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <ul className="mt-1.5 rounded-xl border border-slate-700 bg-[#151D2B] p-1 text-xs">
          {['인기순', '최신 등록순', '낮은 가격순'].map((opt) => (
            <li key={opt}>
              <button type="button" onClick={() => { setSel(opt); setOpen(false); }} className="flex w-full justify-between rounded-lg px-2.5 py-1.5 hover:bg-[#3182F6]/20">
                <span>{opt}</span>
                {sel === opt && <Check className="h-3.5 w-3.5 text-[#60A5FA]" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Demo12Context() {
  const [open, setOpen] = useState(true);
  const [act, setAct] = useState('클릭/우클릭해보세요');
  return (
    <div className="relative h-52 w-full max-w-xs rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div onContextMenu={(e) => { e.preventDefault(); setOpen(true); }} onClick={() => setOpen((v) => !v)} className="cursor-pointer rounded-xl border border-[#60A5FA]/50 bg-[#151D2B] px-3 py-2 text-xs font-bold">
        design_tokens.fig
      </div>
      <p className="mt-2 text-[11px] text-slate-400">{act}</p>
      {open && (
        <div className="absolute right-4 top-14 w-36 rounded-xl border border-slate-700 bg-[#151D2B] p-1 text-xs shadow-2xl">
          {[
            { l: '이름 바꾸기', icon: Edit3, d: false },
            { l: '복제하기', icon: Copy, d: false },
            { l: '공유', icon: Share2, d: false },
            { l: '삭제', icon: Trash2, d: true },
          ].map(({ l, icon: Icon, d }) => (
            <button key={l} type="button" onClick={() => { setAct(`실행: ${l}`); setOpen(false); }} className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 ${d ? 'text-rose-400' : 'text-slate-200 hover:bg-slate-800'}`}>
              <Icon className="h-3 w-3" /> {l}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Demo12InfoCard() {
  const [open, setOpen] = useState(true);
  return (
    <div className="flex h-48 w-full max-w-xs flex-col justify-end rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      {open && (
        <div className="mb-2 rounded-xl border border-slate-700 bg-[#151D2B] p-3">
          <p className="text-xs font-extrabold">저장 공간 기준</p>
          <p className="mt-1 text-[11px] text-slate-400">동기화된 파일만 합산되며 휴지통 파일은 30일 후 삭제됩니다.</p>
          <button type="button" onClick={() => setOpen(false)} className="mt-2 rounded bg-[#3182F6]/20 px-2 py-0.5 text-[10px] font-bold text-[#60A5FA]">확인</button>
        </div>
      )}
      <div className="flex items-center justify-between rounded-xl bg-[#151D2B] px-3 py-2 text-xs">
        <span className="flex items-center gap-1.5 font-bold">
          저장 공간 <button type="button" onClick={() => setOpen((v) => !v)} className="text-[#60A5FA]"><Info className="h-3.5 w-3.5" /></button>
        </span>
        <span>14 GB</span>
      </div>
    </div>
  );
}

function Demo12DatePicker() {
  const [open, setOpen] = useState(true);
  const [day, setDay] = useState(14);
  return (
    <div className="w-full max-w-xs rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <button type="button" onClick={() => setOpen((v) => !v)} className="flex w-full items-center justify-between rounded-xl border border-slate-700 bg-[#151D2B] px-3 py-2 text-xs font-bold">
        <span>체크인</span>
        <span className="flex items-center gap-1 text-[#60A5FA]"><Calendar className="h-3.5 w-3.5" /> 11월 {day}일</span>
      </button>
      {open && (
        <div className="mt-2 grid grid-cols-7 gap-1 rounded-xl border border-slate-700 bg-[#151D2B] p-2.5 text-center text-[11px]">
          {Array.from({ length: 14 }, (_, i) => i + 1).map((d) => (
            <button key={d} type="button" onClick={() => { setDay(d); setOpen(false); }} className={`rounded-md py-1 font-bold ${day === d ? 'bg-[#60A5FA] text-[#0B1017]' : 'hover:bg-slate-800'}`}>
              {d}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Demo12Reactions() {
  const [open, setOpen] = useState(true);
  const [rx, setRx] = useState<string | null>('❤️');
  return (
    <div className="flex h-44 w-full max-w-xs flex-col justify-center rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      {open && (
        <div className="mb-2 flex w-fit gap-1.5 rounded-full border border-slate-700 bg-[#151D2B] px-3 py-1">
          {['👍', '❤️', '😂', '😮', '🎉'].map((em) => (
            <button key={em} type="button" onClick={() => { setRx(em); setOpen(false); }} className="text-sm transition-transform hover:scale-125">{em}</button>
          ))}
        </div>
      )}
      <div className="relative w-fit">
        <button type="button" onClick={() => setOpen((v) => !v)} className="rounded-2xl bg-[#1E293B] px-3.5 py-2 text-xs">
          런칭 준비 완료됐어요! (클릭)
        </button>
        {rx && <span className="absolute -bottom-3 right-2 rounded-full border border-slate-700 bg-[#151D2B] px-2 py-0.5 text-xs">{rx}</span>}
      </div>
    </div>
  );
}

function Demo12HoverCard() {
  const [open, setOpen] = useState(true);
  const [follow, setFollow] = useState(false);
  return (
    <div className="flex h-52 w-full max-w-xs flex-col justify-end rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      {open && (
        <div onMouseLeave={() => setOpen(false)} className="mb-2 rounded-2xl border border-slate-700 bg-[#151D2B] p-3 shadow-2xl">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#7DD3FC] to-[#3182F6]" />
            <div>
              <p className="text-xs font-extrabold">Lena Park</p>
              <p className="text-[10px] text-slate-400">Motion Designer · 3.8k</p>
            </div>
          </div>
          <button type="button" onClick={() => setFollow((f) => !f)} className={`mt-2.5 w-full rounded-lg py-1.5 text-xs font-bold ${follow ? 'bg-slate-800' : 'bg-[#3182F6]'}`}>
            {follow ? '팔로잉 ✓' : '팔로우'}
          </button>
        </div>
      )}
      <p className="text-xs text-slate-300">
        작성자: <button type="button" onMouseEnter={() => setOpen(true)} onClick={() => setOpen((v) => !v)} className="font-bold text-[#60A5FA] underline">@lena</button>
      </p>
    </div>
  );
}

function Demo12ShareSheet() {
  const [open, setOpen] = useState(true);
  const [copied, setCopied] = useState(false);
  return (
    <div className="h-48 w-full max-w-xs rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex justify-between">
        <span className="text-xs font-bold text-slate-400">ARTICLE</span>
        <button type="button" onClick={() => setOpen((v) => !v)} className="rounded-lg bg-[#151D2B] p-1.5 text-[#60A5FA]"><Share className="h-3.5 w-3.5" /></button>
      </div>
      {open && (
        <div className="mt-2.5 rounded-xl border border-slate-700 bg-[#151D2B] p-2.5">
          <div className="grid grid-cols-2 gap-1.5 text-xs">
            <span className="flex items-center justify-center gap-1 rounded-lg bg-[#1E293B] py-1.5"><MessageCircle className="h-3 w-3 text-[#60A5FA]" /> 메시지</span>
            <span className="flex items-center justify-center gap-1 rounded-lg bg-[#1E293B] py-1.5"><Mail className="h-3 w-3 text-[#60A5FA]" /> 메일</span>
          </div>
          <button type="button" onClick={() => setCopied(true)} className="mt-2 flex w-full items-center justify-center gap-1 rounded-lg bg-[#3182F6] py-1.5 text-xs font-bold">
            <Copy className="h-3 w-3" /> {copied ? '링크 복사됨!' : 'URL 복사'}
          </button>
        </div>
      )}
    </div>
  );
}

export function renderDemos10to12(patternId: string) {
  switch (patternId) {
    case '10-carousel':
      return <Demo10Carousel />;
    case '10-coach-mark':
      return <Demo10CoachMark />;
    case '10-checklist':
      return <Demo10Checklist />;
    case '10-product-tour':
      return <Demo10ProductTour />;
    case '10-permission':
      return <Demo10Permission />;
    case '10-interests':
      return <Demo10Interests />;
    case '10-empty-state':
      return <Demo10EmptyState />;
    case '10-setup-wizard':
      return <Demo10SetupWizard />;
    case '11-scale-fade':
      return <Demo11ScaleFade />;
    case '11-bottom-sheet':
      return <Demo11BottomSheet />;
    case '11-spring-pop':
      return <Demo11SpringPop />;
    case '11-zoom-from-tap':
      return <Demo11ZoomFromTap />;
    case '11-blur-in':
      return <Demo11BlurIn />;
    case '11-top-banner':
      return <Demo11TopBanner />;
    case '11-3d-flip':
      return <Demo113dFlip />;
    case '11-morph':
      return <Demo11Morph />;
    case '12-tooltip':
      return <Demo12Tooltip />;
    case '12-dropdown':
      return <Demo12Dropdown />;
    case '12-context':
      return <Demo12Context />;
    case '12-info-card':
      return <Demo12InfoCard />;
    case '12-date-picker':
      return <Demo12DatePicker />;
    case '12-reactions':
      return <Demo12Reactions />;
    case '12-hover-card':
      return <Demo12HoverCard />;
    case '12-share-sheet':
      return <Demo12ShareSheet />;
    default:
      return null;
  }
}
