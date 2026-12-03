import { useEffect, useState } from 'react';
import { ArrowDown, Check, CheckCircle2, Circle, RefreshCw } from 'lucide-react';

// ---------------- Theme 13: Progress Steps (8) ----------------

function Demo13Stepper() {
  const [curr, setCurr] = useState(2);
  const steps = ['장바구니', '배송지', '결제', '완료'];
  return (
    <div className="w-full max-w-xs space-y-4 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex items-center justify-between">
        {steps.map((label, i) => (
          <div key={label} className="flex flex-1 items-center last:flex-none">
            <button type="button" onClick={() => setCurr(i)} className="flex flex-col items-center gap-1">
              <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-black ${i <= curr ? 'bg-[#60A5FA] text-[#0B1017]' : 'bg-slate-800 text-slate-400'}`}>
                {i < curr ? <Check className="h-3.5 w-3.5" /> : i + 1}
              </span>
              <span className="text-[10px] text-slate-300">{label}</span>
            </button>
            {i < steps.length - 1 && <div className={`mx-1 h-0.5 flex-1 ${i < curr ? 'bg-[#60A5FA]' : 'bg-slate-800'}`} />}
          </div>
        ))}
      </div>
      <button type="button" onClick={() => setCurr((c) => (c >= 3 ? 0 : c + 1))} className="w-full rounded-xl bg-[#3182F6] py-2 text-xs font-bold">
        {curr >= 3 ? '처음으로' : '다음 단계'}
      </button>
    </div>
  );
}

function Demo13Timeline() {
  const [doneIdx, setDoneIdx] = useState(2);
  const events = [
    { title: '주문 접수', time: '09:12' },
    { title: '상품 발송', time: '15:40' },
    { title: '배송 중', time: '오늘 08:30' },
    { title: '배송 완료', time: '예정' },
  ];
  return (
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      {events.map((ev, i) => (
        <button key={ev.title} type="button" onClick={() => setDoneIdx(i)} className="flex w-full items-start gap-3 text-left">
          <div className="flex flex-col items-center">
            <span className={`flex h-5 w-5 items-center justify-center rounded-full ${i <= doneIdx ? 'bg-[#60A5FA] text-[#0B1017]' : 'bg-slate-800 text-slate-500'}`}>
              <Check className="h-3 w-3" />
            </span>
            {i < events.length - 1 && <span className={`mt-1 h-4 w-0.5 ${i < doneIdx ? 'bg-[#60A5FA]' : 'bg-slate-800'}`} />}
          </div>
          <div>
            <p className="text-xs font-bold">{ev.title}</p>
            <p className="text-[10px] text-slate-400">{ev.time}</p>
          </div>
        </button>
      ))}
    </div>
  );
}

function Demo13Segments() {
  const [step, setStep] = useState(0);
  const cards = ['요금제 선택', '팀원 초대', '도메인 연결', '완료'];
  return (
    <div className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="grid grid-cols-4 gap-1.5">
        {cards.map((_, i) => (
          <button key={i} type="button" onClick={() => setStep(i)} className={`h-1.5 rounded-full ${i <= step ? 'bg-[#60A5FA]' : 'bg-slate-800'}`} />
        ))}
      </div>
      <div className="rounded-xl bg-[#151D2B] p-4">
        <span className="text-lg font-black text-[#60A5FA]">0{step + 1}</span>
        <p className="text-xs font-bold">{cards[step]}</p>
        <button type="button" onClick={() => setStep((s) => (s + 1) % 4)} className="mt-2.5 rounded-lg bg-[#3182F6] px-3 py-1 text-[11px] font-bold">
          다음
        </button>
      </div>
    </div>
  );
}

function Demo13PagerDots() {
  const [page, setPage] = useState(2);
  const slides = ['Relax', 'Focus', 'Create', 'Ship'];
  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex h-20 w-full items-center justify-center rounded-xl bg-gradient-to-br from-[#3182F6]/40 to-[#151D2B] text-sm font-black">
        {slides[page]}
      </div>
      <div className="flex gap-1.5">
        {slides.map((_, i) => (
          <button key={i} type="button" onClick={() => setPage(i)} className={`h-2 rounded-full transition-all ${page === i ? 'w-6 bg-[#60A5FA]' : 'w-2 bg-slate-700'}`} />
        ))}
      </div>
      <button type="button" onClick={() => setPage((p) => (p + 1) % 4)} className="w-full rounded-full bg-[#7DD3FC] py-1.5 text-xs font-black text-[#0B1017]">
        다음 슬라이드
      </button>
    </div>
  );
}

function Demo13Ring() {
  const [step, setStep] = useState(2);
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="relative h-24 w-24">
        <svg viewBox="0 0 100 100" className="-rotate-90">
          <circle cx="50" cy="50" r={r} fill="none" stroke="#1E293B" strokeWidth="8" />
          <circle cx="50" cy="50" r={r} fill="none" stroke="#60A5FA" strokeWidth="8" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c - (step / 5) * c} className="transition-all" />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-base font-black">{step}/5</span>
      </div>
      <button type="button" onClick={() => setStep((s) => (s >= 5 ? 1 : s + 1))} className="rounded-xl bg-[#3182F6] px-4 py-1.5 text-xs font-bold">
        다음 단계
      </button>
    </div>
  );
}

function Demo13Checkout() {
  const [stage, setStage] = useState(2);
  const stages = ['Cart', 'Ship', 'Pay'];
  return (
    <div className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="grid grid-cols-3 gap-1">
        {stages.map((s, i) => (
          <button key={s} type="button" onClick={() => setStage(i)} className={`rounded-lg py-1.5 text-xs font-extrabold ${i <= stage ? 'bg-[#3182F6] text-white' : 'bg-[#151D2B] text-slate-400'}`}>
            {i < stage ? `✓ ${s}` : s}
          </button>
        ))}
      </div>
      <div className="rounded-xl bg-[#151D2B] p-3 text-xs font-bold">{stages[stage]} 단계 확인</div>
    </div>
  );
}

function Demo13Counter() {
  const [step, setStep] = useState(4);
  return (
    <div className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <p className="text-2xl font-black tabular-nums">{step} <span className="text-sm text-slate-400">/ 4</span></p>
      <div className="h-1 rounded-full bg-slate-800">
        <div style={{ width: `${(step / 4) * 100}%` }} className="h-full rounded-full bg-[#60A5FA] transition-all" />
      </div>
      <button type="button" onClick={() => setStep((s) => (s >= 4 ? 1 : s + 1))} className="w-full rounded-full bg-[#7DD3FC] py-2 text-xs font-black text-[#0B1017]">
        {step >= 4 ? 'Finish (다시)' : 'Next'}
      </button>
    </div>
  );
}

function Demo13Checklist() {
  const [checked, setChecked] = useState([true, true, true, true]);
  const items = ['계정 만들기', '사진 추가', '친구 초대', '알림 켜기'];
  const done = checked.filter(Boolean).length;
  return (
    <div className="w-full max-w-xs space-y-2 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <p className="text-xs font-extrabold">{done === 4 ? 'All done!' : `${done}/4 완료`}</p>
      <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
        <div style={{ width: `${(done / 4) * 100}%` }} className="h-full bg-emerald-400 transition-all" />
      </div>
      {items.map((l, i) => (
        <button key={l} type="button" onClick={() => setChecked((p) => p.map((v, idx) => (idx === i ? !v : v)))} className="flex w-full items-center gap-2 rounded-xl bg-[#151D2B] px-3 py-2 text-xs">
          {checked[i] ? <CheckCircle2 className="h-4 w-4 text-[#60A5FA]" /> : <Circle className="h-4 w-4 text-slate-500" />}
          {l}
        </button>
      ))}
    </div>
  );
}

// ---------------- Theme 14: Pull to Refresh Pt.2 (8) ----------------

function Demo14IosSpokes() {
  const [pull, setPull] = useState(75);
  const [spin, setSpin] = useState(false);
  const lit = Math.round((pull / 100) * 12);
  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <svg viewBox="0 0 40 40" className={`h-8 w-8 ${spin ? 'animate-spin' : ''}`}>
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1="20" y1="5" x2="20" y2="11" stroke={i < lit || spin ? '#60A5FA' : '#334155'} strokeWidth="2.4" strokeLinecap="round" transform={`rotate(${i * 30} 20 20)`} />
        ))}
      </svg>
      <input type="range" min={0} max={100} value={pull} onChange={(e) => setPull(Number(e.target.value))} className="w-full accent-[#60A5FA]" />
      <button type="button" onClick={() => { setSpin(true); window.setTimeout(() => setSpin(false), 800); }} className="text-xs font-bold text-[#60A5FA]">
        새로고침 실행 ({lit}/12)
      </button>
    </div>
  );
}

function Demo14ProgressRing() {
  const [pull, setPull] = useState(80);
  const [loading, setLoading] = useState(false);
  const r = 14;
  const c = 2 * Math.PI * r;
  return (
    <div className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold">링 당기기</span>
        <svg viewBox="0 0 36 36" className={`h-8 w-8 ${loading ? 'animate-spin' : '-rotate-90'}`}>
          <circle cx="18" cy="18" r={r} fill="none" stroke="#1E293B" strokeWidth="3.5" />
          <circle cx="18" cy="18" r={r} fill="none" stroke="#60A5FA" strokeWidth="3.5" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c - ((loading ? 75 : pull) / 100) * c} />
        </svg>
      </div>
      <input type="range" min={0} max={100} value={pull} onChange={(e) => setPull(Number(e.target.value))} className="w-full accent-[#60A5FA]" />
      <button type="button" onClick={() => { setLoading(true); window.setTimeout(() => setLoading(false), 800); }} className="w-full rounded-xl bg-[#151D2B] py-1.5 text-xs font-bold text-[#60A5FA]">
        새로고침
      </button>
    </div>
  );
}

function Demo14ArrowFlip() {
  const [pull, setPull] = useState(40);
  const ready = pull >= 60;
  return (
    <div className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex items-center justify-center gap-2 rounded-xl bg-[#151D2B] py-3 text-xs font-bold">
        <ArrowDown className={`h-4 w-4 text-[#60A5FA] transition-transform duration-200 ${ready ? 'rotate-180' : ''}`} />
        <span>{ready ? '놓아서 새로고침' : '더 아래로 당기세요'}</span>
      </div>
      <input type="range" min={0} max={100} value={pull} onChange={(e) => setPull(Number(e.target.value))} className="w-full accent-[#60A5FA]" />
    </div>
  );
}

function Demo14LogoFill() {
  const [pct, setPct] = useState(65);
  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border-2 border-[#60A5FA]/50 bg-[#151D2B]">
        <div style={{ height: `${pct}%` }} className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3182F6] to-[#7DD3FC]" />
        <span className="relative z-10 text-base font-black">U</span>
      </div>
      <input type="range" min={0} max={100} value={pct} onChange={(e) => setPct(Number(e.target.value))} className="w-full accent-[#60A5FA]" />
      <span className="text-[11px] text-slate-400">로고 채움 {pct}%</span>
    </div>
  );
}

function Demo14ThreeDots() {
  const [loading, setLoading] = useState(true);
  return (
    <div className="w-full max-w-xs space-y-2 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex justify-between text-xs">
        <span className="font-bold">Inbox</span>
        <button type="button" onClick={() => setLoading((v) => !v)} className="text-[#60A5FA] font-bold">{loading ? '중지' : '새로고침'}</button>
      </div>
      {loading && (
        <div className="flex justify-center gap-1.5 py-2">
          {[0, 150, 300].map((d) => (
            <span key={d} style={{ animation: 'motion-dots 1s ease-in-out infinite', animationDelay: `${d}ms` }} className="h-2 w-2 rounded-full bg-[#60A5FA]" />
          ))}
        </div>
      )}
      <div className="rounded-xl bg-[#151D2B] p-3 text-xs">디자인 리뷰 도착</div>
    </div>
  );
}

function Demo14Skeleton() {
  const [ref, setRef] = useState(false);
  const [items, setItems] = useState(['오전 디자인 싱크', 'QA 점검 목록']);
  const run = () => {
    if (ref) return;
    setRef(true);
    window.setTimeout(() => {
      setItems((p) => [`새 항목 #${p.length + 1}`, ...p.slice(0, 2)]);
      setRef(false);
    }, 800);
  };
  return (
    <div className="w-full max-w-xs space-y-2 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex justify-between text-xs">
        <span className="font-bold">Feed</span>
        <button type="button" onClick={run} className="text-[#60A5FA] font-bold">↻ 새로고침</button>
      </div>
      {ref && <div className="h-8 rounded-xl bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 animate-motion-shimmer" />}
      {items.map((it) => <div key={it} className="rounded-xl bg-[#151D2B] px-3 py-2 text-xs">{it}</div>)}
    </div>
  );
}

function Demo14Stretchy() {
  const [pull, setPull] = useState(35);
  return (
    <div className="w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1017] text-white">
      <div style={{ height: `${76 + pull * 0.55}px` }} className="flex items-end bg-gradient-to-br from-[#38BDF8] to-indigo-900 p-3 transition-all">
        <div className="h-8 w-8 rounded-full border-2 border-[#0B1017] bg-white" />
      </div>
      <div className="space-y-2 p-4">
        <p className="text-xs font-extrabold">Design Club</p>
        <input type="range" min={0} max={100} value={pull} onChange={(e) => setPull(Number(e.target.value))} className="w-full accent-[#60A5FA]" />
      </div>
    </div>
  );
}

function Demo14Toast() {
  const [toast, setToast] = useState(true);
  const [loading, setLoading] = useState(false);
  return (
    <div className="flex h-44 w-full max-w-xs flex-col justify-between rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex justify-between text-xs">
        <span className="font-bold">Inbox</span>
        <button
          type="button"
          onClick={() => {
            setLoading(true);
            setToast(false);
            window.setTimeout(() => { setLoading(false); setToast(true); }, 600);
          }}
          className="inline-flex items-center gap-1 text-[#60A5FA] font-bold"
        >
          <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} /> 새로고침
        </button>
      </div>
      {toast && (
        <div className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-extrabold text-[#191F28]">
          <CheckCircle2 className="h-3.5 w-3.5 text-[#3182F6]" /> 최신 상태로 업데이트됨
        </div>
      )}
      <div className="rounded-xl bg-[#151D2B] p-2.5 text-xs text-slate-300">콘텐츠 영역</div>
    </div>
  );
}

// ---------------- Theme 15: Scroll Animations Pt.2 (8) ----------------

function Demo15ZoomOut() {
  const [ratio, setRatio] = useState(0);
  const scale = 1 - ratio * 0.14;
  return (
    <div
      onScroll={(e) => {
        const el = e.currentTarget;
        setRatio(Math.min(1, el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight)));
      }}
      className="h-52 w-full max-w-xs overflow-y-auto rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white"
    >
      <div className="h-[340px]">
        <div style={{ transform: `scale(${scale})` }} className="sticky top-2 flex h-28 flex-col justify-end rounded-2xl bg-gradient-to-br from-[#7DD3FC] to-[#3182F6] p-4 text-[#0B1017]">
          <p className="text-sm font-black">Explore</p>
          <p className="text-[11px] font-bold">Scale {Math.round(scale * 100)}%</p>
        </div>
      </div>
    </div>
  );
}

function Demo15BlurIn() {
  const [idx, setIdx] = useState(1);
  return (
    <div className="w-full max-w-xs space-y-2 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      {['디자인 토큰 가이드', '인터랙션 타이밍', '마이크로 카피'].map((t, i) => (
        <button
          key={t}
          type="button"
          onClick={() => setIdx(i)}
          className={`w-full rounded-xl border p-3 text-left text-xs font-bold transition-all ${
            idx === i ? 'border-[#60A5FA] bg-[#151D2B] blur-0 opacity-100' : 'border-slate-800 bg-[#151D2B]/50 blur-[1.5px] opacity-50'
          }`}
        >
          {t}
        </button>
      ))}
    </div>
  );
}

function Demo15Snap() {
  const [active, setActive] = useState(0);
  const slides = ['1 · Think', '2 · Build', '3 · Ship'];
  return (
    <div className="relative h-52 w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 text-white">
      <div
        onScroll={(e) => setActive(Math.round(e.currentTarget.scrollTop / e.currentTarget.clientHeight))}
        className="h-full snap-y snap-mandatory overflow-y-auto"
      >
        {slides.map((s) => (
          <section key={s} className="flex h-full snap-start items-center justify-center bg-gradient-to-br from-[#151D2B] to-[#0B1017] text-lg font-black">
            {s}
          </section>
        ))}
      </div>
      <div className="absolute right-3 top-1/2 flex -translate-y-1/2 flex-col gap-1">
        {slides.map((_, i) => (
          <span key={i} className={`w-1.5 rounded-full ${active === i ? 'h-4 bg-[#60A5FA]' : 'h-1.5 bg-slate-600'}`} />
        ))}
      </div>
    </div>
  );
}

function Demo15Stacking() {
  const cards = ['01 · Fast', '02 · Clean', '03 · Simple'];
  return (
    <div className="h-52 w-full max-w-xs space-y-6 overflow-y-auto rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      {cards.map((c, i) => (
        <div key={c} style={{ top: `${6 + i * 12}px` }} className="sticky h-32 rounded-2xl border border-slate-600 bg-[#151D2B] p-4 text-sm font-black shadow-xl">
          {c}
        </div>
      ))}
      <div className="h-20" />
    </div>
  );
}

function Demo15ShrinkHeader() {
  const [compact, setCompact] = useState(false);
  return (
    <div className="flex h-52 w-full max-w-xs flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1017] text-white">
      <header className={`flex items-center justify-between border-b border-slate-800 px-4 transition-all ${compact ? 'py-2 bg-[#0F141D]' : 'py-3.5'}`}>
        <span className={`font-black transition-all ${compact ? 'text-xs' : 'text-base'}`}>Messages</span>
        <span className={`rounded-full bg-[#60A5FA] transition-all ${compact ? 'h-4 w-4' : 'h-6 w-6'}`} />
      </header>
      <div onScroll={(e) => setCompact(e.currentTarget.scrollTop > 18)} className="flex-1 space-y-2 overflow-y-auto p-3">
        {[1, 2, 3, 4, 5].map((n) => <div key={n} className="rounded-xl bg-[#151D2B] p-2.5 text-xs">대화방 #{n}</div>)}
      </div>
    </div>
  );
}

function Demo15TiltIn() {
  const [active, setActive] = useState(1);
  return (
    <div className="w-full max-w-xs space-y-2 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white [perspective:800px]">
      {[0, 1, 2].map((i) => (
        <button
          key={i}
          type="button"
          onClick={() => setActive(i)}
          className={`w-full rounded-xl p-3 text-left text-xs font-bold transition-all duration-300 ${
            active === i ? 'bg-[#60A5FA] text-[#0B1017] [transform:rotateX(0deg)]' : 'bg-[#151D2B] text-slate-400 [transform:rotateX(16deg)] opacity-70'
          }`}
        >
          카드 #{i + 1} · 클릭해 수평 정렬
        </button>
      ))}
    </div>
  );
}

function Demo15CountUp() {
  const [p, setP] = useState(0);
  const run = () => {
    setP(0);
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 800);
      setP(1 - Math.pow(1 - t, 3));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  useEffect(() => { run(); }, []);
  return (
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex justify-between text-xs">
        <span className="font-bold">성과 카운트</span>
        <button type="button" onClick={run} className="text-[#60A5FA] font-bold">다시 재생</button>
      </div>
      <div className="rounded-xl bg-[#151D2B] p-3 text-xs">
        <div className="flex justify-between"><span>사용자</span><strong className="text-[#60A5FA] tabular-nums">{(12.4 * p).toFixed(1)}K</strong></div>
        <div className="mt-1.5 h-1 rounded-full bg-slate-800"><div style={{ width: `${85 * p}%` }} className="h-full rounded-full bg-[#60A5FA]" /></div>
      </div>
      <div className="rounded-xl bg-[#151D2B] p-3 text-xs">
        <div className="flex justify-between"><span>만족도</span><strong className="text-emerald-400 tabular-nums">{Math.round(98 * p)}%</strong></div>
        <div className="mt-1.5 h-1 rounded-full bg-slate-800"><div style={{ width: `${98 * p}%` }} className="h-full rounded-full bg-emerald-400" /></div>
      </div>
    </div>
  );
}

function Demo15MaskReveal() {
  const [on, setOn] = useState(true);
  return (
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex justify-between text-xs">
        <span className="font-bold">Work</span>
        <button type="button" onClick={() => { setOn(false); window.setTimeout(() => setOn(true), 80); }} className="text-[#60A5FA] font-bold">다시 리빌</button>
      </div>
      <div style={{ clipPath: on ? 'inset(0 0 0% 0)' : 'inset(0 0 100% 0)' }} className="flex h-28 items-end rounded-2xl bg-gradient-to-br from-[#7DD3FC] to-[#3182F6] p-4 text-[#0B1017] transition-[clip-path] duration-500">
        <p className="text-sm font-black">Brand Identity</p>
      </div>
    </div>
  );
}

export function renderDemos13to15(patternId: string) {
  switch (patternId) {
    case '13-stepper':
      return <Demo13Stepper />;
    case '13-timeline':
      return <Demo13Timeline />;
    case '13-segments':
      return <Demo13Segments />;
    case '13-pager-dots':
      return <Demo13PagerDots />;
    case '13-ring':
      return <Demo13Ring />;
    case '13-checkout':
      return <Demo13Checkout />;
    case '13-counter':
      return <Demo13Counter />;
    case '13-checklist':
      return <Demo13Checklist />;
    case '14-ios-spokes':
      return <Demo14IosSpokes />;
    case '14-progress-ring':
      return <Demo14ProgressRing />;
    case '14-arrow-flip':
      return <Demo14ArrowFlip />;
    case '14-logo-fill':
      return <Demo14LogoFill />;
    case '14-three-dots':
      return <Demo14ThreeDots />;
    case '14-skeleton':
      return <Demo14Skeleton />;
    case '14-stretchy':
      return <Demo14Stretchy />;
    case '14-toast':
      return <Demo14Toast />;
    case '15-zoom-out':
      return <Demo15ZoomOut />;
    case '15-blur-in':
      return <Demo15BlurIn />;
    case '15-snap':
      return <Demo15Snap />;
    case '15-stacking':
      return <Demo15Stacking />;
    case '15-shrink-header':
      return <Demo15ShrinkHeader />;
    case '15-tilt-in':
      return <Demo15TiltIn />;
    case '15-count-up':
      return <Demo15CountUp />;
    case '15-mask-reveal':
      return <Demo15MaskReveal />;
    default:
      return null;
  }
}
