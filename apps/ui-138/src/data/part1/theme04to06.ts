import type { MotionPattern } from '../types';

export const THEME_04_TO_06_PATTERNS: MotionPattern[] = [
  // ===========================================================================
  // 04. 하단 내비게이션 디자인 Pt.2 (04-bottom-nav-2, #25~#32)
  // ===========================================================================
  {
    id: '04-icon-fill',
    themeId: '04-bottom-nav-2',
    number: '01',
    globalIndex: 25,
    titleKo: '아이콘 채움 전환',
    titleEn: 'Icon fill',
    shortDef: '외곽선 아이콘이 선택 시 채워진 아이콘으로 전환',
    descriptionKo:
      '비활성 탭은 얇은 선(Outline) 아이콘으로 가볍게 두고, 활성화된 탭은 내부가 채워진(Filled) 형태와 미세한 바운스로 강조하는 패턴입니다.',
    uxGuide: [
      '선 두께와 채움 전환 시 `scale(1.1)` 120ms 스프링 효과를 더하면 터치 손맛이 살아납니다.',
      '채움 상태에서도 아이콘 실루엣이 뭉개지지 않도록 20~24px 크기를 유지합니다.',
      '색상과 채움 두 가지 단서를 함께 제공해 색약 사용자도 쉽게 구분하게 합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 비활성 시 outline 아이콘, 활성 시 filled 아이콘 + 팝 바운스 전환이 일어나는 하단 탭 바를 구현해줘.',
    reactCode: `import { useState } from 'react';
import { Home, Search, Bookmark, User } from 'lucide-react';

const TABS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'search', label: 'Search', icon: Search },
  { id: 'saved', label: 'Saved', icon: Bookmark },
  { id: 'profile', label: 'Profile', icon: User },
];

export function IconFillBottomNav() {
  const [active, setActive] = useState('saved');

  return (
    <nav className="mx-auto grid w-full max-w-sm grid-cols-4 rounded-2xl border border-slate-800 bg-[#0F141D] py-2.5">
      {TABS.map(({ id, label, icon: Icon }) => {
        const isOn = active === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => setActive(id)}
            className="flex flex-col items-center gap-1 text-[11px] font-semibold"
          >
            <Icon
              className={\`h-4 w-4 transition-transform duration-200 \${
                isOn ? 'scale-110 fill-[#60A5FA] text-[#60A5FA]' : 'text-slate-400'
              }\`}
            />
            <span className={isOn ? 'text-[#60A5FA]' : 'text-slate-400'}>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}`,
    htmlCode: `<nav class="if-nav">
  <button class="if-btn"><span>♡</span>Home</button>
  <button class="if-btn is-on"><span>♥</span>Saved</button>
  <button class="if-btn"><span>☆</span>Star</button>
</nav>
<style>
  .if-nav { display: grid; grid-template-columns: repeat(3,1fr); max-width: 300px; background: #0f141d; border-radius: 14px; padding: 10px 0; }
  .if-btn { border: 0; background: transparent; color: #94a3b8; display: flex; flex-direction: column; align-items: center; gap: 3px; font-size: 11px; cursor: pointer; }
  .if-btn.is-on { color: #60a5fa; transform: scale(1.06); }
</style>`,
  },
  {
    id: '04-mini-player',
    themeId: '04-bottom-nav-2',
    number: '02',
    globalIndex: 26,
    titleKo: '미니 플레이어 결합 독',
    titleEn: 'Mini player',
    shortDef: '탭 바 바로 위에 재생 바가 도킹된 구조',
    descriptionKo:
      '음악·팟캐스트 앱에서 다른 탭을 탐색하는 중에도 현재 재생 중인 트랙과 재생/일시정지 컨트롤을 하단 탭 바 바로 위에 고정해 둡니다.',
    uxGuide: [
      '미니 플레이어 하단에 2px 진행 바를 배치해 현재 재생 위치를 보여줍니다.',
      '재생/일시정지 버튼은 바 전체 탭(전체 플레이어 열기)과 이벤트가 전파되지 않게 분리합니다.',
      '하단 바와의 간격을 8px 이내로 밀착시켜 하나의 복합 독처럼 인지되게 합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 하단 탭 바 위에 도킹된 재생/일시정지 및 진행 바 포함 미니 플레이어 독을 구현해줘.',
    reactCode: `import { useState } from 'react';
import { Play, Pause, Home, Library, Search } from 'lucide-react';

export function MiniPlayerDock() {
  const [playing, setPlaying] = useState(true);

  return (
    <div className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-slate-800 bg-[#0F141D] text-white">
      <div className="mx-2 mt-2 flex items-center justify-between rounded-xl bg-[#182233] px-3 py-2">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#60A5FA] to-indigo-500" />
          <div>
            <p className="text-xs font-bold leading-tight">Midnight Drive</p>
            <p className="text-[10px] text-slate-400">Lofi Synth · 02:14</p>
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
        <div className="h-full w-2/3 bg-[#60A5FA]" />
      </div>
      <nav className="flex justify-around py-2.5 text-slate-400">
        <Home className="h-4 w-4 text-[#60A5FA]" />
        <Search className="h-4 w-4" />
        <Library className="h-4 w-4" />
      </nav>
    </div>
  );
}`,
    htmlCode: `<div class="mp-dock">
  <div class="mp-bar">
    <div><strong>Midnight Drive</strong><small>Lofi Synth</small></div>
    <button id="mpBtn">❚❚</button>
  </div>
  <nav class="mp-tabs"><span>홈</span><span>검색</span><span>라이브러리</span></nav>
</div>
<style>
  .mp-dock { max-width: 320px; background: #0f141d; border-radius: 16px; padding: 8px; color: #fff; }
  .mp-bar { display: flex; justify-content: space-between; align-items: center; background: #182233; padding: 8px 12px; border-radius: 12px; }
  .mp-bar small { display: block; color: #94a3b8; font-size: 10px; }
  .mp-bar button { border: 0; border-radius: 999px; width: 28px; height: 28px; cursor: pointer; }
  .mp-tabs { display: flex; justify-content: space-around; padding: 10px 0 4px; font-size: 12px; color: #94a3b8; }
</style>
<script>
  const b = document.getElementById('mpBtn');
  b.onclick = () => { b.textContent = b.textContent === '❚❚' ? '▶' : '❚❚'; };
</script>`,
  },
  {
    id: '04-split-dock',
    themeId: '04-bottom-nav-2',
    number: '03',
    globalIndex: 27,
    titleKo: '분리형 액션 독',
    titleEn: 'Split dock',
    shortDef: '주요 탐색 캡슐과 독립 검색 버튼을 분리 배치',
    descriptionKo:
      '좌측에는 3개 핵심 탐색 탭을 묶은 캡슐 바를 두고, 우측에는 자주 쓰는 검색/필터/작성 버튼을 별도 원형 캡슐로 분리한 최신 모바일 패턴입니다.',
    uxGuide: [
      '분리된 우측 원형 버튼은 전역 검색이나 AI 어시스턴트처럼 맥락이 다른 기능에 할당합니다.',
      '두 캡슐의 높이를 44px로 동일하게 맞춰 시각적 정렬감을 유지합니다.',
      '좌측 캡슐과 우측 버튼 사이 간격은 10~12px이 가장 안정적입니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 좌측 탐색 필 캡슐과 우측 독립 검색 원형 버튼으로 나뉜 Split Dock 하단 바를 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Home, LayoutGrid, Bookmark, Search } from 'lucide-react';

export function SplitDockBottomNav() {
  const [active, setActive] = useState(1);

  return (
    <div className="mx-auto flex w-full max-w-sm items-center justify-center gap-2.5">
      <nav className="flex flex-1 items-center justify-around rounded-full border border-slate-700 bg-[#121926] p-1.5">
        {[Home, LayoutGrid, Bookmark].map((Icon, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActive(i)}
            className={\`flex h-9 w-14 items-center justify-center rounded-full transition \${
              active === i ? 'bg-[#60A5FA]/20 text-[#60A5FA]' : 'text-slate-400 hover:text-white'
            }\`}
          >
            <Icon className="h-4 w-4" />
          </button>
        ))}
      </nav>
      <button
        type="button"
        aria-label="검색"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-slate-700 bg-[#121926] text-slate-200 hover:border-[#60A5FA] hover:text-[#60A5FA]"
      >
        <Search className="h-4 w-4" />
      </button>
    </div>
  );
}`,
    htmlCode: `<div class="split-dock">
  <nav class="sd-main"><button class="is-on">⌂</button><button>⊞</button><button>🔖</button></nav>
  <button class="sd-action">🔍</button>
</div>
<style>
  .split-dock { display: flex; gap: 10px; max-width: 320px; align-items: center; }
  .sd-main { flex: 1; display: flex; justify-content: space-around; padding: 5px; border-radius: 999px; background: #121926; border: 1px solid #334155; }
  .sd-main button { border: 0; background: transparent; color: #94a3b8; width: 46px; height: 34px; border-radius: 999px; cursor: pointer; }
  .sd-main button.is-on { background: rgba(96,165,250,0.2); color: #60a5fa; }
  .sd-action { width: 46px; height: 46px; border-radius: 999px; border: 1px solid #334155; background: #121926; color: #fff; cursor: pointer; }
</style>`,
  },
  {
    id: '04-search-morph',
    themeId: '04-bottom-nav-2',
    number: '04',
    globalIndex: 28,
    titleKo: '검색창 모핑 독',
    titleEn: 'Search morph',
    shortDef: '돋보기 버튼을 누르면 탭 바가 입력창으로 변형',
    descriptionKo:
      '평소엔 탐색 탭 바 역할을 하다가 검색 아이콘을 누르면 전체 바가 즉시 검색 입력 필드로 매끄럽게 모핑(Morph)되는 공간 절약형 패턴입니다.',
    uxGuide: [
      '검색 모드로 전환되자마자 `<input>`에 자동 포커스(`autoFocus`)를 주어 1탭으로 입력을 시작하게 합니다.',
      '우측 닫기/취소 버튼으로 언제든 원래 탭 바 상태로 복귀할 수 있어야 합니다.',
      '전환 시간은 250ms 이내로 설정해 답답함이 없도록 합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 검색 버튼 클릭 시 하단 내비게이션 바가 즉시 검색 입력창으로 모핑되고 취소 버튼으로 복원되는 Search Morph 독을 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Home, Compass, Search, X } from 'lucide-react';

export function SearchMorphDock() {
  const [searching, setSearching] = useState(false);
  const [query, setQuery] = useState('');

  return (
    <div className="mx-auto flex w-full max-w-sm items-center gap-2">
      <div className="flex flex-1 items-center rounded-full border border-slate-700 bg-[#121926] px-3 py-1.5 transition-all duration-300">
        {searching ? (
          <div className="flex w-full items-center gap-2 py-1">
            <Search className="h-4 w-4 text-[#60A5FA]" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="검색어 입력..."
              className="w-full bg-transparent text-xs text-white placeholder-slate-400 focus:outline-none"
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
            setQuery('');
          }}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-[#121926] text-slate-300"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}`,
    htmlCode: `<div class="sm-wrap">
  <div class="sm-bar" id="smBar">
    <span class="sm-tabs">홈 · 탐색</span>
    <input class="sm-input" id="smInput" placeholder="검색어 입력..." />
  </div>
  <button id="smToggle" class="sm-btn">🔍</button>
</div>
<style>
  .sm-wrap { display: flex; gap: 8px; max-width: 320px; }
  .sm-bar { flex: 1; background: #121926; border: 1px solid #334155; border-radius: 999px; padding: 8px 14px; color: #fff; }
  .sm-input { display: none; width: 100%; border: 0; background: transparent; color: #fff; outline: none; font-size: 12px; }
  .sm-bar.is-search .sm-tabs { display: none; }
  .sm-bar.is-search .sm-input { display: block; }
  .sm-btn { width: 38px; height: 38px; border-radius: 999px; border: 1px solid #334155; background: #121926; color: #fff; cursor: pointer; }
</style>
<script>
  document.getElementById('smToggle').onclick = () => {
    const bar = document.getElementById('smBar');
    bar.classList.toggle('is-search');
    if (bar.classList.contains('is-search')) document.getElementById('smInput').focus();
  };
</script>`,
  },
  {
    id: '04-long-press',
    themeId: '04-bottom-nav-2',
    number: '05',
    globalIndex: 29,
    titleKo: '롱프레스 퀵 메뉴',
    titleEn: 'Long press',
    shortDef: '탭을 길게 눌러 계정/모드 빠른 전환 팝오버 호출',
    descriptionKo:
      '프로필 탭이나 폴더 탭을 짧게 누르면 이동하고, 길게(400ms) 누르거나 우클릭하면 그 자리 위로 미니 컨텍스트 팝오버가 뜨는 패턴입니다.',
    uxGuide: [
      '모바일 길게 누르기뿐 아니라 데스크톱에서도 테스트할 수 있게 클릭/롱프레스 안내를 병기합니다.',
      '롱프레스 진입 시 햅틱 피드백이나 미세한 scale(0.94) 축소로 인식을 돕습니다.',
      '선택 완료 시 팝오버를 즉시 닫고 활성 프로필 상태를 갱신합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 하단 프로필 탭을 길게 누르면(onPointerDown 400ms) 계정 전환 팝오버가 떠오르는 Long Press 메뉴를 만들어줘.',
    reactCode: `import { useRef, useState } from 'react';
import { Home, Search, User, Check } from 'lucide-react';

const ACCOUNTS = ['작업용 워크스페이스', '개인 계정', '게스트 모드'];

export function LongPressAccountNav() {
  const [open, setOpen] = useState(true);
  const [account, setAccount] = useState(ACCOUNTS[0]);
  const timer = useRef<number | null>(null);

  const startPress = () => {
    timer.current = window.setTimeout(() => setOpen(true), 350);
  };
  const cancelPress = () => {
    if (timer.current) window.clearTimeout(timer.current);
  };

  return (
    <div className="relative flex h-56 w-full max-w-sm flex-col justify-end rounded-2xl bg-[#0B1017] p-3 text-white">
      {open && (
        <div className="mb-2 ml-auto w-48 rounded-2xl border border-slate-700 bg-[#151D2B] p-1.5 shadow-2xl">
          {ACCOUNTS.map((acc) => (
            <button
              key={acc}
              type="button"
              onClick={() => {
                setAccount(acc);
                setOpen(false);
              }}
              className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs hover:bg-slate-800"
            >
              <span>{acc}</span>
              {account === acc && <Check className="h-3.5 w-3.5 text-[#60A5FA]" />}
            </button>
          ))}
        </div>
      )}
      <nav className="flex items-center justify-around rounded-2xl border border-slate-800 bg-[#0F141D] py-2.5 text-slate-400">
        <Home className="h-4 w-4" />
        <Search className="h-4 w-4" />
        <button
          type="button"
          onPointerDown={startPress}
          onPointerUp={cancelPress}
          onPointerLeave={cancelPress}
          onClick={() => setOpen((v) => !v)}
          className="flex items-center gap-1 rounded-full bg-[#60A5FA]/20 px-3 py-1 text-[11px] font-bold text-[#60A5FA]"
        >
          <User className="h-3.5 w-3.5" />
          {account.slice(0, 3)}
        </button>
      </nav>
    </div>
  );
}`,
    htmlCode: `<div class="lp-wrap">
  <div id="lpPop" class="lp-pop is-open"><button>작업용</button><button>개인</button></div>
  <button id="lpBtn" class="lp-btn">👤 길게 누르기 / 클릭</button>
</div>
<style>
  .lp-wrap { max-width: 280px; background: #0b1017; padding: 14px; border-radius: 14px; display: flex; flex-direction: column; align-items: flex-end; gap: 8px; }
  .lp-pop { display: none; background: #151d2b; border: 1px solid #334155; border-radius: 12px; padding: 6px; width: 140px; }
  .lp-pop.is-open { display: grid; gap: 4px; }
  .lp-pop button { border: 0; background: transparent; color: #e2e8f0; text-align: left; padding: 6px 8px; border-radius: 8px; cursor: pointer; }
  .lp-btn { border: 0; border-radius: 999px; padding: 8px 14px; background: #3182f6; color: #fff; font-size: 12px; cursor: pointer; }
</style>
<script>
  document.getElementById('lpBtn').onclick = () => document.getElementById('lpPop').classList.toggle('is-open');
</script>`,
  },
  {
    id: '04-swipe-tabs',
    themeId: '04-bottom-nav-2',
    number: '06',
    globalIndex: 30,
    titleKo: '스와이프 전환 탭',
    titleEn: 'Swipe tabs',
    shortDef: '상단 뷰포트 좌우 스와이프와 하단 탭이 양방향 동기화',
    descriptionKo:
      '콘텐츠 패널을 좌우로 넘기거나 탭을 클릭하면 뷰와 하단 인디케이터가 동시에 미끄러지며 연결되는 제스처 동기화 패턴입니다.',
    uxGuide: [
      '인접 화면으로 넘어갈 때 상단 테마 컬러나 헤더 타이틀도 함께 전환해 위치 변화를 명확히 합니다.',
      '스와이프 제스처 외에 탭 직접 클릭으로도 즉시 이동 가능해야 합니다.',
      '컨테이너 `overflow-hidden`과 `translateX(-${idx * 100}%)` 조합으로 60fps 슬라이드를 구현합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 좌우 슬라이드 페이지와 하단 탭 인디케이터가 양방향 동기화되는 Swipe Tabs 컴포넌트를 만들어줘.',
    reactCode: `import { useState } from 'react';

const PAGES = [
  { name: 'Home', color: 'from-sky-500/30 to-blue-600/20' },
  { name: 'Chat', color: 'from-emerald-500/30 to-teal-600/20' },
  { name: 'Feed', color: 'from-violet-500/30 to-indigo-600/20' },
];

export function SwipeSyncTabs() {
  const [idx, setIdx] = useState(1);

  return (
    <div className="w-full max-w-sm overflow-hidden rounded-2xl border border-slate-800 bg-[#0F141D] text-white">
      <div
        className="flex transition-transform duration-300 ease-out"
        style={{ transform: \`translateX(-\${idx * 100}%)\` }}
      >
        {PAGES.map((p) => (
          <div key={p.name} className={\`w-full shrink-0 bg-gradient-to-br \${p.color} p-6\`}>
            <p className="text-xs font-bold text-[#60A5FA]">VIEW</p>
            <h4 className="text-lg font-black">{p.name} Screen</h4>
          </div>
        ))}
      </div>
      <div className="relative grid grid-cols-3 border-t border-slate-800 py-2">
        <span
          className="absolute top-0 left-0 h-0.5 w-1/3 bg-[#60A5FA] transition-transform duration-300"
          style={{ transform: \`translateX(\${idx * 100}%)\` }}
        />
        {PAGES.map((p, i) => (
          <button
            key={p.name}
            type="button"
            onClick={() => setIdx(i)}
            className={\`py-1 text-xs font-bold \${idx === i ? 'text-[#60A5FA]' : 'text-slate-400'}\`}
          >
            {p.name}
          </button>
        ))}
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="sw-shell">
  <div class="sw-track" id="swTrack"><section>Home</section><section>Chat</section><section>Feed</section></div>
  <div class="sw-tabs">
    <button data-i="0">Home</button><button data-i="1">Chat</button><button data-i="2">Feed</button>
  </div>
</div>
<style>
  .sw-shell { max-width: 300px; overflow: hidden; border-radius: 14px; background: #0f141d; color: #fff; }
  .sw-track { display: flex; transition: transform 0.3s ease; }
  .sw-track section { min-width: 100%; padding: 36px 16px; text-align: center; font-weight: 800; }
  .sw-tabs { display: grid; grid-template-columns: repeat(3,1fr); border-top: 1px solid #1e293b; }
  .sw-tabs button { border: 0; background: transparent; color: #94a3b8; padding: 10px; cursor: pointer; }
</style>
<script>
  document.querySelectorAll('.sw-tabs button').forEach((b) => {
    b.onclick = () => { document.getElementById('swTrack').style.transform = \`translateX(-\${Number(b.dataset.i) * 100}%)\`; };
  });
</script>`,
  },
  {
    id: '04-liquid',
    themeId: '04-bottom-nav-2',
    number: '07',
    globalIndex: 31,
    titleKo: '리퀴드 블롭 이동',
    titleEn: 'Liquid',
    shortDef: '빛나는 물방울이 탄성 있게 미끄러지는 독',
    descriptionKo:
      '활성 아이콘을 감싸는 원형 블롭(Blob)이 스프링 곡선(`cubic-bezier(0.34, 1.56, 0.64, 1)`)으로 탄력 있게 이동하며 글로우 효과를 내는 독입니다.',
    uxGuide: [
      '오버슈트(1.56) 값을 과하지 않게 조절해 아이콘을 가리지 않고 착지하게 합니다.',
      '블롭 이동 중 아이콘이 항상 앞면(`z-10`)에 놓이도록 레이어를 분리합니다.',
      '블롭 색상은 주변 다크 배경과 대비가 뚜렷한 스카이블루(#60A5FA)를 사용합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 오버슈트 스프링 이징으로 원형 블롭이 탭 사이를 탄성 있게 이동하는 Liquid Bottom Dock을 구현해줘.',
    reactCode: `import { useState } from 'react';
import { Home, Search, Bell, User } from 'lucide-react';

const ICONS = [Home, Search, Bell, User];

export function LiquidBlobNav() {
  const [idx, setIdx] = useState(3);

  return (
    <nav className="relative mx-auto grid w-full max-w-sm grid-cols-4 rounded-full border border-slate-700 bg-[#121926] p-1.5">
      <div
        className="pointer-events-none absolute inset-y-1.5 left-1.5 w-[calc((100%-12px)/4)] transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
        style={{ transform: \`translateX(\${idx * 100}%)\` }}
      >
        <div className="mx-auto h-10 w-10 rounded-full bg-[#60A5FA] shadow-[0_0_18px_rgba(96,165,250,0.55)]" />
      </div>
      {ICONS.map((Icon, i) => (
        <button
          key={i}
          type="button"
          onClick={() => setIdx(i)}
          className={\`relative z-10 flex h-10 items-center justify-center transition-colors \${
            idx === i ? 'text-[#0B1017]' : 'text-slate-400 hover:text-white'
          }\`}
        >
          <Icon className="h-4 w-4" />
        </button>
      ))}
    </nav>
  );
}`,
    htmlCode: `<nav class="liq-nav">
  <span class="liq-blob" id="liqBlob"></span>
  <button data-i="0">⌂</button><button data-i="1">🔍</button><button data-i="2">🔔</button><button class="is-on" data-i="3">👤</button>
</nav>
<style>
  .liq-nav { position: relative; display: grid; grid-template-columns: repeat(4,1fr); max-width: 300px; padding: 6px; border-radius: 999px; background: #121926; }
  .liq-blob { position: absolute; top: 6px; bottom: 6px; left: 6px; width: calc((100% - 12px)/4); transform: translateX(300%); transition: transform 0.48s cubic-bezier(0.34,1.56,0.64,1); }
  .liq-blob::after { content: ""; display: block; width: 38px; height: 38px; margin: 0 auto; border-radius: 999px; background: #60a5fa; }
  .liq-nav button { position: relative; z-index: 1; height: 38px; border: 0; background: transparent; color: #94a3b8; cursor: pointer; }
  .liq-nav button.is-on { color: #0b1017; font-weight: 900; }
</style>
<script>
  document.querySelectorAll('.liq-nav button').forEach((b) => {
    b.onclick = () => {
      document.querySelectorAll('.liq-nav button').forEach((x) => x.classList.remove('is-on'));
      b.classList.add('is-on');
      document.getElementById('liqBlob').style.transform = \`translateX(\${Number(b.dataset.i) * 100}%)\`;
    };
  });
</script>`,
  },
  {
    id: '04-more-sheet',
    themeId: '04-bottom-nav-2',
    number: '08',
    globalIndex: 32,
    titleKo: '더보기 확장 시트',
    titleEn: 'More sheet',
    shortDef: '… 더보기 탭에서 6~9칸 보조 메뉴 그리드 전개',
    descriptionKo:
      '4개의 하단 탭으로 다 담기 힘든 부가 메뉴(캘린더, 리포트, 설정, 도움말 등)를 우측 `더보기` 버튼으로 묶어 격자 시트로 여는 패턴입니다.',
    uxGuide: [
      '더보기 시트 내부 아이콘들은 3열 정방형 타일로 구성해 터치 정확도를 높입니다.',
      '자주 쓰는 기능 순으로 상단 좌측에 배치합니다.',
      '하단 탭 바를 가리지 않고 바로 위에서 펼쳐지게 해 닫기 동선을 짧게 유지합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 하단 내비게이션의 더보기(More) 버튼을 누르면 6칸 보조 메뉴 그리드 시트가 올라오는 More Sheet 패턴을 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Home, Search, Bookmark, MoreHorizontal, Calendar, FileText, Settings, HelpCircle, Shield, CreditCard } from 'lucide-react';

const MORE_ITEMS = [
  { label: '캘린더', icon: Calendar },
  { label: '리포트', icon: FileText },
  { label: '결제관리', icon: CreditCard },
  { label: '보안', icon: Shield },
  { label: '설정', icon: Settings },
  { label: '도움말', icon: HelpCircle },
];

export function MoreSheetBottomNav() {
  const [open, setOpen] = useState(true);

  return (
    <div className="relative flex h-64 w-full max-w-sm flex-col justify-end overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1017] text-white">
      <div
        className={\`mx-2 mb-2 rounded-2xl border border-slate-700 bg-[#151D2B] p-3 transition-all duration-300 \${
          open ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
        }\`}
      >
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[11px] font-bold text-slate-300">전체 메뉴</span>
          <button type="button" onClick={() => setOpen(false)} className="text-[11px] text-[#60A5FA]">
            닫기
          </button>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {MORE_ITEMS.map(({ label, icon: Icon }) => (
            <button
              key={label}
              type="button"
              className="flex flex-col items-center gap-1 rounded-xl bg-[#1E293B] py-2.5 text-[11px] text-slate-200 hover:bg-[#3182F6]/20 hover:text-[#60A5FA]"
            >
              <Icon className="h-4 w-4" />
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
}`,
    htmlCode: `<div class="ms-wrap">
  <div id="msGrid" class="ms-grid is-open">
    <button>캘린더</button><button>리포트</button><button>설정</button>
    <button>결제</button><button>보안</button><button>도움말</button>
  </div>
  <nav class="ms-bar"><span>홈</span><span>검색</span><button id="msMore">더보기 ⋯</button></nav>
</div>
<style>
  .ms-wrap { max-width: 300px; background: #0b1017; border-radius: 16px; padding: 10px; color: #fff; }
  .ms-grid { display: none; grid-template-columns: repeat(3,1fr); gap: 6px; background: #151d2b; padding: 10px; border-radius: 12px; margin-bottom: 8px; }
  .ms-grid.is-open { display: grid; }
  .ms-grid button { border: 0; background: #1e293b; color: #e2e8f0; border-radius: 8px; padding: 10px 4px; font-size: 11px; }
  .ms-bar { display: flex; justify-content: space-around; font-size: 12px; color: #94a3b8; }
  .ms-bar button { border: 0; background: transparent; color: #60a5fa; cursor: pointer; }
</style>
<script>
  document.getElementById('msMore').onclick = () => document.getElementById('msGrid').classList.toggle('is-open');
</script>`,
  },

  // ===========================================================================
  // 05. 차트 UI 디자인 6종 (05-chart-ui, #33~#38)
  // ===========================================================================
  {
    id: '05-line-chart',
    themeId: '05-chart-ui',
    number: '01',
    globalIndex: 33,
    titleKo: '인터랙티브 라인 차트',
    titleEn: 'Line chart',
    shortDef: '호버·선택 포인트에 툴팁이 따라오는 추세선',
    descriptionKo:
      '매출·트래픽 등 시계열 추세를 순수 SVG Polyline과 그라데이션 영역으로 그리고, 포인트 선택 시 수직 점선과 툴팁 값을 표시하는 차트입니다.',
    uxGuide: [
      '차트 라이브러리 없이 SVG `viewBox`와 정규화 좌표 계산으로 번들 크기를 0KB 늘립니다.',
      '선택된 데이터 포인트에 수직 가이드선과 원형 링 마커를 표시해 정확한 값을 읽게 합니다.',
      '이전 기간 대비 점선 비교 라인을 함께 두면 성장 폭을 즉시 파악할 수 있습니다.',
    ],
    vibePrompt:
      '외부 차트 라이브러리 없이 순수 React + SVG로 호버/클릭 시 수직 점선과 툴팁이 표시되는 다크/토스 스타일 인터랙티브 라인 차트를 만들어줘.',
    reactCode: `import { useState } from 'react';

const DATA = [
  { label: '1월', value: 42 },
  { label: '2월', value: 58 },
  { label: '3월', value: 51 },
  { label: '4월', value: 76 },
  { label: '5월', value: 84 },
  { label: '6월', value: 96 },
];

export function SvgLineChart() {
  const [active, setActive] = useState(3);
  const points = DATA.map((d, i) => [20 + i * 52, 110 - d.value]);
  const poly = points.map((p) => p.join(',')).join(' ');

  return (
    <div className="w-full max-w-sm rounded-2xl border border-slate-800 bg-[#0F141D] p-4 text-white">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-bold text-slate-300">월별 매출 추이</span>
        <span className="rounded-lg bg-[#3182F6]/20 px-2 py-0.5 text-xs font-extrabold text-[#60A5FA]">
          {DATA[active].label} · {DATA[active].value}M
        </span>
      </div>
      <svg viewBox="0 0 300 120" className="w-full overflow-visible">
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#60A5FA" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points={\`20,110 \${poly} 280,110\`} fill="url(#areaGrad)" />
        <polyline fill="none" stroke="#60A5FA" strokeWidth="2.5" points={poly} />
        <line x1={points[active][0]} y1="10" x2={points[active][0]} y2="110" stroke="#475569" strokeDasharray="3 3" />
        {points.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={active === i ? 5 : 3.5}
            fill={active === i ? '#FFFFFF' : '#60A5FA'}
            stroke="#3182F6"
            strokeWidth="2"
            className="cursor-pointer"
            onMouseEnter={() => setActive(i)}
            onClick={() => setActive(i)}
          />
        ))}
      </svg>
    </div>
  );
}`,
    htmlCode: `<svg viewBox="0 0 280 110" class="lc-svg">
  <polyline fill="none" stroke="#60a5fa" stroke-width="2.5" points="16,78 68,54 120,64 172,36 224,28 264,16" />
  <circle cx="172" cy="36" r="5" fill="#fff" stroke="#3182f6" stroke-width="2" />
</svg>
<style>
  .lc-svg { max-width: 300px; background: #0f141d; border-radius: 14px; padding: 10px; }
</style>`,
  },
  {
    id: '05-bar-chart',
    themeId: '05-chart-ui',
    number: '02',
    globalIndex: 34,
    titleKo: '비교 막대 차트',
    titleEn: 'Bar chart',
    shortDef: '이번 달 vs 지난 달 그룹 막대 비교',
    descriptionKo:
      '카테고리나 월별 실적을 이전 기준값(회색 막대)과 현재 값(블루 막대)으로 나란히 세워 증가와 감소를 한눈에 비교하는 차트입니다.',
    uxGuide: [
      '막대 상단 모서리에만 라운딩(`rounded-t-md`)을 적용해 바닥 기준선과의 밀착감을 높입니다.',
      '전환 애니메이션 시 `transition-all duration-500`으로 높이가 부드럽게 자라나게 합니다.',
      '막대에 마우스를 올리면 정확한 수치 라벨이 상단에 뜨도록 구현합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 지난 분기 대비 이번 분기 수치를 나란히 비교하고 기간 전환이 가능한 그룹형 막대 차트를 만들어줘.',
    reactCode: `import { useState } from 'react';

const MONTHS = [
  { name: '1월', prev: 40, curr: 56 },
  { name: '2월', prev: 52, curr: 70 },
  { name: '3월', prev: 48, curr: 64 },
  { name: '4월', prev: 62, curr: 88 },
  { name: '5월', prev: 70, curr: 96 },
];

export function ComparisonBarChart() {
  const [hovered, setHovered] = useState<number | null>(3);

  return (
    <div className="w-full max-w-sm rounded-2xl border border-slate-800 bg-[#0F141D] p-4 text-white">
      <div className="mb-3 flex items-center justify-between text-xs">
        <span className="font-bold">Sales Comparison</span>
        <span className="text-[11px] text-slate-400">회색: 이전 · 파랑: 현재</span>
      </div>
      <div className="flex h-32 items-end justify-between gap-3 border-b border-slate-800 pb-1">
        {MONTHS.map((m, i) => (
          <div
            key={m.name}
            onMouseEnter={() => setHovered(i)}
            className="flex flex-1 flex-col items-center gap-1"
          >
            {hovered === i && <span className="text-[10px] font-bold text-[#60A5FA]">{m.curr}</span>}
            <div className="flex h-24 w-full items-end justify-center gap-1">
              <div style={{ height: \`\${m.prev}%\` }} className="w-2.5 rounded-t bg-slate-600 transition-all" />
              <div style={{ height: \`\${m.curr}%\` }} className="w-2.5 rounded-t bg-[#60A5FA] transition-all" />
            </div>
            <span className="text-[10px] text-slate-400">{m.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="bc-wrap">
  <div class="bc-col"><span style="height:45%"></span><span class="is-curr" style="height:68%"></span></div>
  <div class="bc-col"><span style="height:55%"></span><span class="is-curr" style="height:82%"></span></div>
  <div class="bc-col"><span style="height:62%"></span><span class="is-curr" style="height:94%"></span></div>
</div>
<style>
  .bc-wrap { display: flex; gap: 18px; height: 120px; align-items: flex-end; max-width: 260px; background: #0f141d; padding: 16px; border-radius: 14px; }
  .bc-col { flex: 1; height: 100%; display: flex; align-items: flex-end; gap: 4px; }
  .bc-col span { flex: 1; background: #475569; border-radius: 4px 4px 0 0; }
  .bc-col span.is-curr { background: #60a5fa; }
</style>`,
  },
  {
    id: '05-donut',
    themeId: '05-chart-ui',
    number: '03',
    globalIndex: 35,
    titleKo: '도넛 차트',
    titleEn: 'Donut',
    shortDef: 'SVG stroke-dasharray로 구현한 비율 도넛',
    descriptionKo:
      '전체 합계 중 각 항목이 차지하는 비중을 원형 고리(`stroke-dasharray` / `stroke-dashoffset`)로 시각화하고 중앙 홀에 총합과 선택 항목을 표시합니다.',
    uxGuide: [
      '세그먼트는 4~5개 이내로 제한해 작은 조각이 식별 불가능해지지 않게 합니다.',
      '도넛 중앙에 전체 합계와 현재 선택된 세그먼트 이름을 배치해 여백을 활용합니다.',
      '범례 클릭과 차트 조각 호버를 양방향으로 연결합니다.',
    ],
    vibePrompt:
      '외부 라이브러리 없이 순수 SVG circle stroke-dasharray로 호버/클릭 강조가 동작하는 도넛 차트와 우측 범례를 만들어줘.',
    reactCode: `import { useState } from 'react';

const SEGMENTS = [
  { label: '모바일', pct: 46, color: '#60A5FA' },
  { label: '데스크톱', pct: 32, color: '#3B82F6' },
  { label: '태블릿', pct: 22, color: '#6366F1' },
];

export function SvgDonutChart() {
  const [selected, setSelected] = useState(0);
  const C = 2 * Math.PI * 38;
  let acc = 0;

  return (
    <div className="flex w-full max-w-sm items-center gap-5 rounded-2xl border border-slate-800 bg-[#0F141D] p-4 text-white">
      <div className="relative h-28 w-28 shrink-0">
        <svg viewBox="0 0 100 100" className="-rotate-90">
          {SEGMENTS.map((seg, i) => {
            const len = (seg.pct / 100) * C;
            const offset = -acc;
            acc += len;
            return (
              <circle
                key={seg.label}
                cx="50"
                cy="50"
                r="38"
                fill="none"
                stroke={seg.color}
                strokeWidth={selected === i ? 14 : 11}
                strokeDasharray={\`\${len} \${C}\`}
                strokeDashoffset={offset}
                className="cursor-pointer transition-all duration-200"
                onClick={() => setSelected(i)}
              />
            );
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-sm font-black">{SEGMENTS[selected].pct}%</span>
          <span className="text-[10px] text-slate-400">{SEGMENTS[selected].label}</span>
        </div>
      </div>
      <div className="flex-1 space-y-2 text-xs">
        {SEGMENTS.map((seg, i) => (
          <button
            key={seg.label}
            type="button"
            onClick={() => setSelected(i)}
            className={\`flex w-full items-center justify-between rounded-lg px-2 py-1 \${
              selected === i ? 'bg-slate-800 font-bold' : 'text-slate-400'
            }\`}
          >
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ background: seg.color }} />
              {seg.label}
            </span>
            <span>{seg.pct}%</span>
          </button>
        ))}
      </div>
    </div>
  );
}`,
    htmlCode: `<svg viewBox="0 0 100 100" width="120" height="120" style="transform:rotate(-90deg)">
  <circle cx="50" cy="50" r="36" fill="none" stroke="#60a5fa" stroke-width="12" stroke-dasharray="104 226" />
  <circle cx="50" cy="50" r="36" fill="none" stroke="#6366f1" stroke-width="12" stroke-dasharray="72 226" stroke-dashoffset="-104" />
  <circle cx="50" cy="50" r="36" fill="none" stroke="#1e293b" stroke-width="12" stroke-dasharray="50 226" stroke-dashoffset="-176" />
</svg>`,
  },
  {
    id: '05-stacked-area',
    themeId: '05-chart-ui',
    number: '04',
    globalIndex: 36,
    titleKo: '누적 영역 차트',
    titleEn: 'Stacked area',
    shortDef: '다중 채널 기여도가 층층이 쌓이는 영역 그래프',
    descriptionKo:
      '여러 채널이나 요금제별 매출 합계가 시간에 따라 어떻게 누적 성장하는지 반투명 색상 레이어(SVG Polygon)로 겹쳐 보여주는 차트입니다.',
    uxGuide: [
      '하단 레이어는 진한 톤, 상단으로 갈수록 밝은 톤을 사용해 시각적 무게 중심을 잡습니다.',
      '상단 범례 토글로 특정 채널을 켜고 끌 수 있게 하면 분석 편의성이 올라갑니다.',
      '경계선 stroke를 얇게 추가해 겹치는 지점을 또렷하게 구분합니다.',
    ],
    vibePrompt:
      'React + SVG로 3개 레이어 토글이 가능한 누적 영역 차트(Stacked Area Chart)를 만들어줘.',
    reactCode: `import { useState } from 'react';

export function StackedAreaSvgChart() {
  const [showTop, setShowTop] = useState(true);

  return (
    <div className="w-full max-w-sm rounded-2xl border border-slate-800 bg-[#0F141D] p-4 text-white">
      <div className="mb-2 flex items-center justify-between text-xs">
        <span className="font-bold">채널별 누적 매출</span>
        <button
          type="button"
          onClick={() => setShowTop((v) => !v)}
          className="rounded-md bg-slate-800 px-2 py-0.5 text-[10px] text-[#60A5FA]"
        >
          {showTop ? '전체 보기' : '기본 채널만'}
        </button>
      </div>
      <svg viewBox="0 0 280 110" className="w-full">
        {showTop && (
          <polygon points="0,110 0,60 70,48 140,36 210,22 280,12 280,110" fill="#7DD3FC" fillOpacity="0.32" />
        )}
        <polygon points="0,110 0,74 70,66 140,56 210,44 280,34 280,110" fill="#3B82F6" fillOpacity="0.45" />
        <polygon points="0,110 0,90 70,84 140,78 210,70 280,62 280,110" fill="#1D4ED8" fillOpacity="0.7" />
      </svg>
    </div>
  );
}`,
    htmlCode: `<svg viewBox="0 0 260 100" style="background:#0f141d;border-radius:12px;max-width:280px">
  <polygon points="0,100 0,52 80,40 170,26 260,12 260,100" fill="#7dd3fc" fill-opacity="0.35" />
  <polygon points="0,100 0,72 80,64 170,54 260,42 260,100" fill="#3182f6" fill-opacity="0.6" />
</svg>`,
  },
  {
    id: '05-sparklines',
    themeId: '05-chart-ui',
    number: '05',
    globalIndex: 37,
    titleKo: 'KPI 스파크라인 카드',
    titleEn: 'Sparklines',
    shortDef: '핵심 숫자와 미니 추세선을 결합한 2×2 타일',
    descriptionKo:
      '축 눈금과 라벨을 과감히 생략하고 굵은 KPI 숫자, 증감 배지, 초소형 SVG 스파크라인만 담아 대시보드 상단 요약에 최적화된 패턴입니다.',
    uxGuide: [
      '상승은 에메랄드(#10B981), 하락은 로즈(#F43F5E)로 증감 배지를 일관되게 색칠합니다.',
      '스파크라인은 선 두께 2px로 간결하게 그려 숫자 가독성을 해치지 않습니다.',
      '숫자 폰트는 `tabular-nums`를 적용해 자리수가 어긋나지 않게 합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS + SVG로 4개의 KPI 지표와 미니 스파크라인이 결합된 2x2 요약 카드 그리드를 만들어줘.',
    reactCode: `const KPIS = [
  { title: '매출', value: '₩48.2M', diff: '+12.4%', pts: '0,22 25,18 50,15 75,8 100,4' },
  { title: '활성 사용자', value: '18,204', diff: '+8.1%', pts: '0,20 25,19 50,14 75,12 100,6' },
  { title: '전환율', value: '5.8%', diff: '+1.2%', pts: '0,24 25,20 50,18 75,11 100,9' },
  { title: '이탈률', value: '1.2%', diff: '-0.4%', pts: '0,8 25,12 50,15 75,19 100,22' },
];

export function KpiSparklineGrid() {
  return (
    <div className="grid w-full max-w-sm grid-cols-2 gap-2.5 text-white">
      {KPIS.map((k) => (
        <div key={k.title} className="rounded-2xl border border-slate-800 bg-[#0F141D] p-3">
          <div className="flex items-center justify-between text-[10px] text-slate-400">
            <span>{k.title}</span>
            <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-bold text-emerald-400">{k.diff}</span>
          </div>
          <p className="mt-1 text-base font-black tabular-nums">{k.value}</p>
          <svg viewBox="0 0 100 26" className="mt-2 h-6 w-full">
            <polyline fill="none" stroke="#60A5FA" strokeWidth="2" points={k.pts} />
          </svg>
        </div>
      ))}
    </div>
  );
}`,
    htmlCode: `<div class="sp-card">
  <div class="sp-top"><span>매출</span><em>+12.4%</em></div>
  <strong>₩48.2M</strong>
  <svg viewBox="0 0 100 24"><polyline fill="none" stroke="#60a5fa" stroke-width="2" points="0,20 30,15 65,12 100,3" /></svg>
</div>
<style>
  .sp-card { max-width: 170px; background: #0f141d; color: #fff; padding: 12px; border-radius: 14px; }
  .sp-top { display: flex; justify-content: space-between; font-size: 11px; color: #94a3b8; }
  .sp-top em { font-style: normal; color: #34d399; }
  .sp-card strong { display: block; margin: 4px 0 8px; font-size: 18px; }
</style>`,
  },
  {
    id: '05-heatmap',
    themeId: '05-chart-ui',
    number: '06',
    globalIndex: 38,
    titleKo: '활동 밀도 히트맵',
    titleEn: 'Heatmap',
    shortDef: '요일·시간대별 밀도를 5단계 명도로 표현',
    descriptionKo:
      '서비스 피크 시간대나 일일 기여도 분포를 격자 셀의 색상 농도(5단계)로 표현하고 셀 호버 시 정확한 수치와 시간대를 띄우는 패턴입니다.',
    uxGuide: [
      '단일 색상 계열의 5단계 명도로만 강도를 구분해야 직관적입니다.',
      '우측 하단에 낮음→높음 색상 범례(Scale)를 반드시 표시합니다.',
      '셀 크기와 간격(3~4px)을 균일하게 유지합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 요일×시간대 활동량을 5단계 블루 농도로 표현하고 셀 클릭/호버 시 상세 수치를 보여주는 히트맵을 만들어줘.',
    reactCode: `import { useState } from 'react';

const MATRIX = [
  [1, 2, 4, 3, 2, 1, 0],
  [2, 3, 4, 4, 3, 2, 1],
  [1, 4, 3, 2, 4, 3, 2],
  [0, 2, 3, 4, 3, 1, 1],
];
const SHADES = ['bg-slate-800', 'bg-sky-900/70', 'bg-sky-700', 'bg-sky-500', 'bg-[#7DD3FC]'];

export function ActivityHeatmap() {
  const [picked, setPicked] = useState<{ r: number; c: number; level: number }>({ r: 1, c: 2, level: 4 });

  return (
    <div className="w-full max-w-sm rounded-2xl border border-slate-800 bg-[#0F141D] p-4 text-white">
      <div className="mb-3 flex items-center justify-between text-xs">
        <span className="font-bold">Peak Hours Heatmap</span>
        <span className="text-[11px] text-[#60A5FA]">
          {picked.r + 1}주차 · 요일 {picked.c + 1} (밀도 {picked.level})
        </span>
      </div>
      <div className="grid gap-1.5">
        {MATRIX.map((row, r) => (
          <div key={r} className="grid grid-cols-7 gap-1.5">
            {row.map((level, c) => (
              <button
                key={c}
                type="button"
                onMouseEnter={() => setPicked({ r, c, level })}
                onClick={() => setPicked({ r, c, level })}
                className={\`h-6 rounded-md transition-transform hover:scale-105 \${SHADES[level]}\`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="hm-grid" id="hmGrid"></div>
<style>
  .hm-grid { display: grid; grid-template-columns: repeat(7, 24px); gap: 5px; background: #0f141d; padding: 12px; border-radius: 14px; width: fit-content; }
  .hm-cell { width: 24px; height: 24px; border-radius: 5px; }
</style>
<script>
  const colors = ['#1e293b', '#0c4a6e', '#0284c7', '#38bdf8', '#7dd3fc'];
  const vals = [1,2,4,3,2,1,0, 2,3,4,4,3,2,1, 1,4,3,2,4,3,2];
  document.getElementById('hmGrid').innerHTML = vals.map((v) => \`<div class="hm-cell" style="background:\${colors[v]}"></div>\`).join('');
</script>`,
  },

  // ===========================================================================
  // 06. 삭제 애니메이션 UI 6종 (06-delete-anim, #39~#44)
  // ===========================================================================
  {
    id: '06-swipe-to-delete',
    themeId: '06-delete-anim',
    number: '01',
    globalIndex: 39,
    titleKo: '스와이프 삭제',
    titleEn: 'Swipe to delete',
    shortDef: '항목을 왼쪽으로 밀어 빨간 삭제 버튼 노출',
    descriptionKo:
      '메일함이나 할 일 목록에서 행을 왼쪽으로 스와이프(또는 토글)하면 숨겨져 있던 빨간 삭제 액션이 나타나며 행 높이가 접혀 사라지는 패턴입니다.',
    uxGuide: [
      '삭제 액션 영역을 붉은색(#EF4444)과 휴지통 아이콘으로 명확히 경고합니다.',
      '실제 DOM 제거 전 높이와 투명도를 220ms 동안 축소해 아래 행이 부드럽게 올라오게 합니다.',
      '실수로 민 경우 우측으로 다시 당기거나 다른 행을 터치하면 복원되게 합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 리스트 행을 왼쪽으로 밀거나 버튼으로 삭제 영역을 드러내고 클릭 시 행이 접히며 제거되는 Swipe-to-delete를 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Trash2, RotateCcw } from 'lucide-react';

const INIT = ['디자인 QA 피드백 정리', '주간 스프린트 회의록', '결제 API 연동 확인'];

export function SwipeToDeleteList() {
  const [items, setItems] = useState(INIT);
  const [swiped, setSwiped] = useState<string | null>(INIT[0]);

  return (
    <div className="w-full max-w-sm space-y-2 rounded-2xl bg-[#0B1017] p-4 text-white">
      <div className="flex items-center justify-between text-xs">
        <span className="font-bold">Inbox (행을 클릭해 밀기)</span>
        <button type="button" onClick={() => setItems(INIT)} className="inline-flex items-center gap-1 text-[#60A5FA]">
          <RotateCcw className="h-3 w-3" /> 복원
        </button>
      </div>
      {items.map((item) => {
        const isOpen = swiped === item;
        return (
          <div key={item} className="relative overflow-hidden rounded-xl bg-rose-500">
            <button
              type="button"
              onClick={() => setItems((prev) => prev.filter((x) => x !== item))}
              className="absolute inset-y-0 right-0 flex w-16 items-center justify-center text-white"
            >
              <Trash2 className="h-4 w-4" />
            </button>
            <div
              onClick={() => setSwiped(isOpen ? null : item)}
              className={\`relative cursor-pointer rounded-xl bg-[#151D2B] px-3.5 py-3 text-xs font-medium transition-transform duration-200 \${
                isOpen ? '-translate-x-16' : 'translate-x-0'
              }\`}
            >
              {item}
            </div>
          </div>
        );
      })}
    </div>
  );
}`,
    htmlCode: `<div class="sd-row" id="sdRow">
  <button class="sd-del" onclick="this.parentElement.remove()">삭제</button>
  <div class="sd-fg" onclick="this.parentElement.classList.toggle('is-open')">메일 항목 (클릭해 밀기)</div>
</div>
<style>
  .sd-row { position: relative; max-width: 300px; overflow: hidden; border-radius: 12px; background: #ef4444; }
  .sd-del { position: absolute; right: 0; top: 0; bottom: 0; width: 64px; border: 0; background: transparent; color: #fff; font-weight: 700; cursor: pointer; }
  .sd-fg { position: relative; padding: 12px 14px; background: #151d2b; color: #fff; transition: transform 0.2s; cursor: pointer; }
  .sd-row.is-open .sd-fg { transform: translateX(-64px); }
</style>`,
  },
  {
    id: '06-dismiss',
    themeId: '06-delete-anim',
    number: '02',
    globalIndex: 40,
    titleKo: '알림 스와이프 해제',
    titleEn: 'Dismiss',
    shortDef: '카드를 옆으로 날려 보내며 목록에서 정리',
    descriptionKo:
      '잠금화면 알림이나 피드 카드를 우측으로 밀어 투명도와 함께 화면 밖으로 날려 보내며(Fly-out) 남은 카드들이 자연스럽게 위로 당겨지는 모션입니다.',
    uxGuide: [
      '해제 시 살짝 회전(2~3deg)과 `translateX(120%)`를 함께 주면 물리적인 탄성이 살아납니다.',
      '모두 해제된 경우 빈 상태 안내와 전체 복원 버튼을 제공합니다.',
      '영구 삭제가 아닌 단순 알림 숨김용으로 사용합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 알림 카드를 클릭/스와이프하면 우측으로 날아가며 사라지는 Notification Dismiss 애니메이션을 만들어줘.',
    reactCode: `import { useState } from 'react';
import { X } from 'lucide-react';

const CARDS = [
  { id: 1, title: '새 댓글이 달렸습니다', time: '방금 전' },
  { id: 2, title: '빌드 배포가 완료되었습니다', time: '5분 전' },
  { id: 3, title: '주간 리포트가 도착했습니다', time: '1시간 전' },
];

export function DismissCardStack() {
  const [list, setList] = useState(CARDS);
  const [leavingId, setLeavingId] = useState<number | null>(null);

  const dismiss = (id: number) => {
    setLeavingId(id);
    window.setTimeout(() => {
      setList((prev) => prev.filter((c) => c.id !== id));
      setLeavingId(null);
    }, 220);
  };

  return (
    <div className="w-full max-w-sm space-y-2 rounded-2xl bg-[#0B1017] p-4 text-white">
      <div className="flex justify-between text-xs">
        <span className="font-bold">9:41 알림 센터</span>
        <button type="button" onClick={() => setList(CARDS)} className="text-[#60A5FA]">초기화</button>
      </div>
      {list.map((c) => (
        <div
          key={c.id}
          className={\`flex items-center justify-between rounded-xl border border-slate-800 bg-[#151D2B] px-3.5 py-2.5 transition-all duration-200 \${
            leavingId === c.id ? 'translate-x-24 rotate-2 opacity-0' : 'translate-x-0 opacity-100'
          }\`}
        >
          <div>
            <p className="text-xs font-bold">{c.title}</p>
            <p className="text-[10px] text-slate-400">{c.time}</p>
          </div>
          <button type="button" onClick={() => dismiss(c.id)} className="rounded-lg p-1 text-slate-400 hover:text-white">
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}`,
    htmlCode: `<div class="dm-card" id="dmCard">
  <span>새 알림이 도착했습니다</span>
  <button onclick="dismissCard()">✕</button>
</div>
<style>
  .dm-card { display: flex; justify-content: space-between; max-width: 280px; background: #151d2b; color: #fff; padding: 12px 14px; border-radius: 12px; transition: all 0.22s ease; }
  .dm-card.is-out { transform: translateX(90px) rotate(2deg); opacity: 0; }
  .dm-card button { border: 0; background: transparent; color: #94a3b8; cursor: pointer; }
</style>
<script>
  function dismissCard() {
    const el = document.getElementById('dmCard');
    el.classList.add('is-out');
    setTimeout(() => el.remove(), 220);
  }
</script>`,
  },
  {
    id: '06-undo-snackbar',
    themeId: '06-delete-anim',
    number: '03',
    globalIndex: 41,
    titleKo: '실행 취소 스낵바',
    titleEn: 'Undo snackbar',
    shortDef: '확인 팝업 대신 즉시 삭제 후 실행 취소(Undo) 제공',
    descriptionKo:
      '매번 "정말 삭제할까요?" 모달을 띄우는 대신 즉시 항목을 목록에서 감추고, 하단 스낵바에 타임아웃 바 + `실행 취소` 버튼을 띄워 UX 속도를 높입니다.',
    uxGuide: [
      '스낵바 유효 시간은 4~5초가 적절하며 남은 시간 게이지를 함께 보여줍니다.',
      '실행 취소를 누르면 원래 인덱스 위치에 항목을 즉시 복구합니다.',
      '복구 불가능한 영구 삭제(계정 탈퇴 등)에는 스낵바 대신 확인 모달을 사용합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 항목 삭제 시 즉시 목록에서 빼고 하단에 4초 타이머 실행 취소(Undo) 스낵바를 띄우는 패턴을 구현해줘.',
    reactCode: `import { useState } from 'react';
import { Trash2 } from 'lucide-react';

export function UndoSnackbarDelete() {
  const [tasks, setTasks] = useState(['요구사항 리뷰', '컴포넌트 배포', '릴리즈 노트 작성']);
  const [deleted, setDeleted] = useState<{ item: string; index: number } | null>(null);

  const removeTask = (index: number) => {
    const item = tasks[index];
    setTasks((prev) => prev.filter((_, i) => i !== index));
    setDeleted({ item, index });
  };

  const undo = () => {
    if (!deleted) return;
    setTasks((prev) => {
      const next = [...prev];
      next.splice(deleted.index, 0, deleted.item);
      return next;
    });
    setDeleted(null);
  };

  return (
    <div className="relative h-56 w-full max-w-sm rounded-2xl bg-[#0B1017] p-4 text-white">
      <div className="space-y-2">
        {tasks.map((t, i) => (
          <div key={t} className="flex items-center justify-between rounded-xl bg-[#151D2B] px-3 py-2.5 text-xs">
            <span>{t}</span>
            <button type="button" onClick={() => removeTask(i)} className="text-slate-400 hover:text-rose-400">
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
      {deleted && (
        <div className="absolute inset-x-4 bottom-3 flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 text-xs font-bold text-[#191F28] shadow-xl">
          <span>'{deleted.item}' 삭제됨</span>
          <button type="button" onClick={undo} className="text-[#3182F6]">
            실행 취소
          </button>
        </div>
      )}
    </div>
  );
}`,
    htmlCode: `<div class="us-wrap">
  <div id="usItem" class="us-row">할 일 항목 <button onclick="delItem()">삭제</button></div>
  <div id="usBar" class="us-bar">삭제되었습니다 <button onclick="undoItem()">실행 취소</button></div>
</div>
<style>
  .us-wrap { max-width: 300px; background: #0b1017; padding: 14px; border-radius: 14px; color: #fff; }
  .us-row { display: flex; justify-content: space-between; background: #151d2b; padding: 10px 12px; border-radius: 10px; font-size: 12px; }
  .us-bar { display: none; justify-content: space-between; margin-top: 12px; background: #fff; color: #191f28; padding: 10px 12px; border-radius: 10px; font-size: 12px; font-weight: 700; }
  .us-bar.is-on { display: flex; }
  .us-bar button { border: 0; background: transparent; color: #3182f6; font-weight: 800; cursor: pointer; }
</style>
<script>
  function delItem() { document.getElementById('usItem').style.display = 'none'; document.getElementById('usBar').classList.add('is-on'); }
  function undoItem() { document.getElementById('usItem').style.display = 'flex'; document.getElementById('usBar').classList.remove('is-on'); }
</script>`,
  },
  {
    id: '06-into-the-trash',
    themeId: '06-delete-anim',
    number: '04',
    globalIndex: 42,
    titleKo: '휴지통 빨려들기',
    titleEn: 'Into the trash',
    shortDef: '파일 카드가 축소되며 하단 휴지통으로 이동',
    descriptionKo:
      '파일 그리드에서 항목을 삭제할 때 카드가 제자리에서 사라지지 않고, 하단 휴지통 아이콘 방향으로 작아지며 빨려 들어가는 메타포 모션입니다.',
    uxGuide: [
      '삭제 대상 파일이 휴지통 배지 카운트를 +1 증가시키며 목적지를 명확히 보여줍니다.',
      '애니메이션은 300ms 이내로 완료해 연속 삭제 작업을 방해하지 않게 합니다.',
      '휴지통 탭에서 언제든 복구 가능함을 암시합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 파일 카드를 삭제하면 하단 우측 휴지통 아이콘 방향으로 축소·이동하며 휴지통 카운트가 올라가는 Into-the-trash 모션을 만들어줘.',
    reactCode: `import { useState } from 'react';
import { FileText, Trash2 } from 'lucide-react';

const FILES = ['기획서.pdf', '시안_v2.fig', '예산표.xlsx', '로고.svg'];

export function IntoTheTrashGrid() {
  const [files, setFiles] = useState(FILES);
  const [flying, setFlying] = useState<string | null>(null);
  const [trashCount, setTrashCount] = useState(0);

  const moveToTrash = (file: string) => {
    setFlying(file);
    window.setTimeout(() => {
      setFiles((prev) => prev.filter((f) => f !== file));
      setTrashCount((c) => c + 1);
      setFlying(null);
    }, 280);
  };

  return (
    <div className="w-full max-w-sm rounded-2xl border border-slate-800 bg-[#0B1017] p-4 text-white">
      <div className="mb-3 grid grid-cols-2 gap-2">
        {files.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => moveToTrash(f)}
            className={\`flex items-center gap-2 rounded-xl bg-[#151D2B] p-3 text-left text-xs transition-all duration-300 \${
              flying === f ? 'translate-x-10 translate-y-12 scale-25 opacity-0' : 'hover:border-[#60A5FA]'
            }\`}
          >
            <FileText className="h-4 w-4 text-[#60A5FA]" />
            <span className="truncate">{f}</span>
          </button>
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-slate-800 pt-2.5 text-xs">
        <button type="button" onClick={() => { setFiles(FILES); setTrashCount(0); }} className="text-[#60A5FA]">
          전체 복원
        </button>
        <span className="inline-flex items-center gap-1.5 text-rose-400 font-bold">
          <Trash2 className="h-4 w-4" /> 휴지통 ({trashCount})
        </span>
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="tr-grid">
  <button class="tr-file" onclick="toss(this)">기획서.pdf</button>
  <button class="tr-file" onclick="toss(this)">시안.fig</button>
</div>
<div class="tr-bin">🗑 휴지통 <span id="binNum">0</span></div>
<style>
  .tr-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; max-width: 260px; }
  .tr-file { border: 0; background: #151d2b; color: #fff; padding: 14px; border-radius: 10px; cursor: pointer; transition: all 0.28s; }
  .tr-file.is-fly { transform: translate(40px, 40px) scale(0.2); opacity: 0; }
  .tr-bin { margin-top: 10px; font-size: 12px; color: #fb7185; font-weight: 700; }
</style>
<script>
  let n = 0;
  function toss(el) {
    el.classList.add('is-fly');
    setTimeout(() => { el.remove(); document.getElementById('binNum').textContent = ++n; }, 280);
  }
</script>`,
  },
  {
    id: '06-chip-remove',
    themeId: '06-delete-anim',
    number: '05',
    globalIndex: 43,
    titleKo: '필터 칩 제거',
    titleEn: 'Chip remove',
    shortDef: '× 버튼 탭 시 칩이 수축하며 인접 칩들이 재정렬',
    descriptionKo:
      '검색 필터나 다중 선택 태그 칩의 `×` 버튼을 누르면 해당 칩이 작아지며 사라지고, 뒤따르던 칩들이 빈 자리를 부드럽게 메우는 패턴입니다.',
    uxGuide: [
      '칩의 `×` 터치 영역은 최소 24×24px 이상 확보해 오작동을 방지합니다.',
      '모든 필터가 제거되면 "전체 초기화" 대신 빈 안내 상태나 기본 추천 칩을 보여줍니다.',
      '`flex-wrap` 레이아웃에서 칩 크기를 균일하게 유지해 줄바꿈 튐을 줄입니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 × 버튼을 누르면 부드럽게 축소되며 제거되고 복원 버튼도 갖춘 필터 칩 제거 UI를 만들어줘.',
    reactCode: `import { useState } from 'react';
import { X } from 'lucide-react';

const INIT_TAGS = ['React', 'TypeScript', 'Toss Blue', 'Mobile UX', 'Micro-interaction'];

export function ChipRemoveDemo() {
  const [tags, setTags] = useState(INIT_TAGS);
  const [removing, setRemoving] = useState<string | null>(null);

  const removeTag = (tag: string) => {
    setRemoving(tag);
    window.setTimeout(() => {
      setTags((prev) => prev.filter((t) => t !== tag));
      setRemoving(null);
    }, 180);
  };

  return (
    <div className="w-full max-w-sm rounded-2xl border border-slate-800 bg-[#0B1017] p-4 text-white">
      <div className="mb-3 flex items-center justify-between text-xs">
        <span className="font-bold">활성 필터</span>
        <button type="button" onClick={() => setTags(INIT_TAGS)} className="text-[#60A5FA]">
          다시 채우기
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className={\`inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-[#151D2B] px-3 py-1 text-xs font-semibold transition-all duration-180 \${
              removing === tag ? 'scale-75 opacity-0' : 'scale-100 opacity-100'
            }\`}
          >
            {tag}
            <button type="button" onClick={() => removeTag(tag)} className="text-slate-400 hover:text-white">
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="chip-box">
  <span class="chip">React <button onclick="rmChip(this)">×</button></span>
  <span class="chip">Motion <button onclick="rmChip(this)">×</button></span>
  <span class="chip">SVG <button onclick="rmChip(this)">×</button></span>
</div>
<style>
  .chip-box { display: flex; flex-wrap: wrap; gap: 8px; }
  .chip { display: inline-flex; align-items: center; gap: 6px; padding: 5px 10px; border-radius: 999px; background: #151d2b; color: #fff; font-size: 12px; transition: all 0.18s; }
  .chip.is-gone { transform: scale(0.7); opacity: 0; }
  .chip button { border: 0; background: transparent; color: #94a3b8; cursor: pointer; }
</style>
<script>
  function rmChip(btn) {
    const c = btn.parentElement;
    c.classList.add('is-gone');
    setTimeout(() => c.remove(), 180);
  }
</script>`,
  },
  {
    id: '06-grid-collapse',
    themeId: '06-delete-anim',
    number: '06',
    globalIndex: 44,
    titleKo: '그리드 재정렬 축소',
    titleEn: 'Grid collapse',
    shortDef: '사진 그리드에서 타일 삭제 시 빈틈없이 당겨짐',
    descriptionKo:
      '앨범·갤러리 3열 그리드에서 특정 썸네일을 삭제하면 타일이 축소·페이드아웃되며 나머지 썸네일들이 빈 칸을 채워 재정렬되는 패턴입니다.',
    uxGuide: [
      '삭제 대상 타일 우측 상단에 선택/삭제 뱃지를 표시해 실수 클릭을 줄입니다.',
      '타일 삭제 후 남은 아이템 개수를 헤더에 실시간 반영합니다.',
      '정사각형 비율(`aspect-square`)을 고정해 그리드 균형이 깨지지 않게 합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 3열 포토 그리드에서 타일을 클릭하면 축소 삭제되고 나머지 타일이 당겨지는 Grid Collapse 패턴을 만들어줘.',
    reactCode: `import { useState } from 'react';
import { X } from 'lucide-react';

const PHOTOS = [
  'from-rose-400 to-orange-400',
  'from-sky-400 to-blue-500',
  'from-emerald-400 to-teal-500',
  'from-violet-400 to-purple-500',
  'from-amber-400 to-orange-500',
  'from-cyan-400 to-indigo-500',
];

export function GridCollapseGallery() {
  const [tiles, setTiles] = useState(PHOTOS.map((bg, i) => ({ id: i + 1, bg })));
  const [removingId, setRemovingId] = useState<number | null>(null);

  const removeTile = (id: number) => {
    setRemovingId(id);
    window.setTimeout(() => {
      setTiles((prev) => prev.filter((t) => t.id !== id));
      setRemovingId(null);
    }, 200);
  };

  return (
    <div className="w-full max-w-sm rounded-2xl bg-[#0B1017] p-4 text-white">
      <div className="mb-3 flex justify-between text-xs">
        <span className="font-bold">Photos ({tiles.length})</span>
        <button
          type="button"
          onClick={() => setTiles(PHOTOS.map((bg, i) => ({ id: i + 1, bg })))}
          className="text-[#60A5FA]"
        >
          복원
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {tiles.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => removeTile(t.id)}
            className={\`group relative aspect-square rounded-xl bg-gradient-to-br \${t.bg} transition-all duration-200 \${
              removingId === t.id ? 'scale-0 opacity-0' : 'hover:scale-[0.97]'
            }\`}
          >
            <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-black/50 text-white">
              <X className="h-3 w-3" />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="gc-grid">
  <button class="gc-tile" onclick="dropTile(this)">01</button>
  <button class="gc-tile" onclick="dropTile(this)">02</button>
  <button class="gc-tile" onclick="dropTile(this)">03</button>
  <button class="gc-tile" onclick="dropTile(this)">04</button>
  <button class="gc-tile" onclick="dropTile(this)">05</button>
  <button class="gc-tile" onclick="dropTile(this)">06</button>
</div>
<style>
  .gc-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; max-width: 240px; }
  .gc-tile { aspect-ratio: 1; border: 0; border-radius: 10px; background: linear-gradient(135deg,#38bdf8,#3182f6); color: #fff; font-weight: 800; cursor: pointer; transition: all 0.2s; }
  .gc-tile.is-out { transform: scale(0); opacity: 0; }
</style>
<script>
  function dropTile(el) { el.classList.add('is-out'); setTimeout(() => el.remove(), 200); }
</script>`,
  },
];
