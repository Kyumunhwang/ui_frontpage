import type { MotionPattern } from '../types';

export const THEME_16_TO_18_PATTERNS: MotionPattern[] = [
  // ===========================================================================
  // 16. 사이드 내비게이션 Pt.2 8종 (16-side-nav-2, #117~#124)
  // ===========================================================================
  {
    id: '16-drill-down',
    themeId: '16-side-nav-2',
    number: '01',
    globalIndex: 117,
    titleKo: '계층 드릴다운 메뉴',
    titleEn: 'Drill-down',
    shortDef: '상위 폴더 선택 시 하위 메뉴가 좌우로 슬라이드 전환',
    descriptionKo:
      '메뉴 계층이 깊은 문서·쇼핑 앱의 사이드바에서 상위 항목을 누르면 화면 전체가 왼쪽으로 밀리며 하위 메뉴가 등장하고, 뒤로 버튼으로 상위 목록에 복귀합니다.',
    uxGuide: [
      '하위 패널 최상단에 `< 뒤로 (상위 카테고리명)` 버튼을 고정해 탈출 경로를 명시합니다.',
      '슬라이드 이동 시 가로 `translateX`만 사용해 레이아웃 흔들림을 방지합니다.',
      '하위 항목 개수를 함께 표시해 depth 깊이를 예측할 수 있게 합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 상위 메뉴 클릭 시 하위 메뉴로 좌우 슬라이드 전환되고 뒤로 가기를 지원하는 Drill-down 사이드 메뉴를 만들어줘.',
    reactCode: `import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function DrillDownSideNav() {
  const [sub, setSub] = useState<string | null>('Projects');
  const rootItems = ['Home', 'Projects', 'Archive'];
  const children = ['Mobile App', 'Website Redesign', 'Design System'];

  return (
    <div className="relative h-56 w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 bg-[#111827] p-3 text-white">
      <div
        className={\`flex h-full w-[200%] transition-transform duration-300 \${
          sub ? '-translate-x-1/2' : 'translate-x-0'
        }\`}
      >
        <div className="w-1/2 space-y-1 pr-2">
          <p className="mb-2 text-[11px] font-bold text-slate-400">Studio Menu</p>
          {rootItems.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setSub(item)}
              className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold hover:bg-slate-800"
            >
              <span>{item}</span>
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            </button>
          ))}
        </div>
        <div className="w-1/2 space-y-1 pl-2">
          <button
            type="button"
            onClick={() => setSub(null)}
            className="mb-2 flex items-center gap-1 text-xs font-bold text-[#60A5FA]"
          >
            <ChevronLeft className="h-3.5 w-3.5" /> {sub}
          </button>
          {children.map((c) => (
            <div key={c} className="rounded-xl bg-[#1E293B] px-3 py-2 text-xs">{c}</div>
          ))}
        </div>
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="dd-shell"><div id="ddTrack" class="dd-track"><div><button onclick="ddTrack.style.transform='translateX(-50%)'">Projects ›</button></div><div><button onclick="ddTrack.style.transform='translateX(0)'">‹ 뒤로</button></div></div></div>
<style>
  .dd-shell { width: 220px; overflow: hidden; background: #111827; border-radius: 12px; padding: 12px; color: #fff; }
  .dd-track { display: flex; width: 200%; transition: transform 0.28s; }
  .dd-track > div { width: 50%; }
  .dd-track button { width: 100%; border: 0; background: #1e293b; color: #fff; padding: 8px; border-radius: 8px; text-align: left; cursor: pointer; }
</style>`,
  },
  {
    id: '16-edge-swipe',
    themeId: '16-side-nav-2',
    number: '02',
    globalIndex: 118,
    titleKo: '엣지 스와이프 드로어',
    titleEn: 'Edge swipe',
    shortDef: '화면 좌측 끝을 쓸어 당겨 부드럽게 열리는 사이드바',
    descriptionKo:
      '상단 햄버거 버튼까지 손을 뻗지 않아도 화면 왼쪽 가장자리를 오른쪽으로 당기면 손가락을 따라 사이드 내비게이션이 열리는 제스처 드로어입니다.',
    uxGuide: [
      '좌측 가장자리 16px 영역에 드래그 핸들 힌트를 두어 조작 가능함을 알립니다.',
      '닫힐 때는 배경 딤도 함께 투명해지며 자연스럽게 닫힙니다.',
      '모바일·데스크톱 모두에서 버튼 토글과 병행 지원합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 좌측 엣지 핸들 또는 버튼으로 부드럽게 당겨 열리는 Edge Swipe 드로어 내비게이션을 만들어줘.',
    reactCode: `import { useState } from 'react';

export function EdgeSwipeDrawer() {
  const [open, setOpen] = useState(true);
  const [active, setActive] = useState('Work');

  return (
    <div className="relative h-56 w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <button type="button" onClick={() => setOpen(true)} className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-bold">
        가장자리 열기 →
      </button>
      <p className="mt-3 text-xs text-slate-400">선택된 메뉴: {active}</p>
      {open && <div onClick={() => setOpen(false)} className="absolute inset-0 bg-black/55" />}
      <aside
        className={\`absolute inset-y-0 left-0 z-10 w-44 border-r border-slate-700 bg-[#111827] p-3 transition-transform duration-300 \${
          open ? 'translate-x-0' : '-translate-x-full'
        }\`}
      >
        <p className="mb-2 text-xs font-extrabold">Studio</p>
        {['Home', 'Dashboard', 'Work', 'Settings'].map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => { setActive(m); setOpen(false); }}
            className={\`block w-full rounded-lg px-2.5 py-2 text-left text-xs \${
              active === m ? 'bg-[#3182F6]/25 font-bold text-[#60A5FA]' : 'text-slate-300 hover:bg-slate-800'
            }\`}
          >
            {m}
          </button>
        ))}
      </aside>
    </div>
  );
}`,
    htmlCode: `<div class="es-s"><button onclick="esD.classList.add('on')">열기 →</button><aside id="esD" class="es-d on" onclick="this.classList.remove('on')">Studio Menu (클릭해 닫기)</aside></div>
<style>
  .es-s { position: relative; height: 170px; max-width: 240px; overflow: hidden; background: #0b1017; color: #fff; padding: 12px; border-radius: 12px; }
  .es-d { position: absolute; inset: 0 auto 0 0; width: 150px; background: #111827; padding: 14px; transform: translateX(-100%); transition: transform 0.25s; font-size: 12px; }
  .es-d.on { transform: translateX(0); }
</style>`,
  },
  {
    id: '16-full-screen',
    themeId: '16-side-nav-2',
    number: '03',
    globalIndex: 119,
    titleKo: '풀스크린 타이포 메뉴',
    titleEn: 'Full screen',
    shortDef: '어두운 그라데이션 화면 전체를 채우는 굵은 메뉴',
    descriptionKo:
      '스튜디오·에디토리얼 웹사이트에서 메뉴 버튼 클릭 시 화면 전체가 짙은 그라데이션 배경으로 바뀌며 대담한 타이포그래피 링크가 나타나는 내비게이션입니다.',
    uxGuide: [
      '호버 시 우측으로 살짝 이동(`translate-x-2`)하며 밝은 블루로 강조합니다.',
      '하단에 연락처나 소셜 링크를 작게 배치해 여백을 균형 있게 채웁니다.',
      '닫기(×) 버튼은 상단 모서리에 크게 배치합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 다크 그라데이션 전체 화면 위에 굵은 타이포 링크가 뜨는 풀스크린 사이드 메뉴를 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export function FullscreenTypoSideNav() {
  const [open, setOpen] = useState(true);
  const links = ['Home', 'Work', 'Studio', 'Journal', 'Contact'];

  return (
    <div className="relative h-56 w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <button type="button" onClick={() => setOpen(true)} className="rounded-lg bg-slate-800 p-1.5">
        <Menu className="h-4 w-4" />
      </button>
      <div
        className={\`absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-[#0F172A] to-[#020617] p-5 transition-opacity duration-300 \${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }\`}
      >
        <button type="button" onClick={() => setOpen(false)} className="self-end text-slate-400 hover:text-white">
          <X className="h-4 w-4" />
        </button>
        <div className="flex flex-col items-start gap-1">
          {links.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setOpen(false)}
              className="text-lg font-black transition hover:translate-x-2 hover:text-[#60A5FA]"
            >
              {l}
            </button>
          ))}
        </div>
        <span className="text-[10px] text-slate-400">design@studio.kr</span>
      </div>
    </div>
  );
}`,
    htmlCode: `<nav class="ft-nav"><a href="#">Home</a><a href="#">Work</a><a href="#">Studio</a><a href="#">Contact</a></nav>
<style>
  .ft-nav { max-width: 240px; background: linear-gradient(135deg,#0f172a,#020617); padding: 20px; border-radius: 14px; display: grid; gap: 6px; }
  .ft-nav a { color: #fff; font-size: 18px; font-weight: 900; text-decoration: none; transition: transform .2s; }
  .ft-nav a:hover { transform: translateX(6px); color: #60a5fa; }
</style>`,
  },
  {
    id: '16-3d-stack',
    themeId: '16-side-nav-2',
    number: '04',
    globalIndex: 120,
    titleKo: '3D 퍼스펙티브 스택',
    titleEn: '3D stack',
    shortDef: '메뉴가 열릴 때 본문 화면이 3D로 비스듬히 밀려남',
    descriptionKo:
      '사이드 메뉴를 열면 본문 화면이 단순히 가려지지 않고 `scale(0.84) + rotateY(-12deg) + translateX(52%)`로 입체감 있게 비껴 서는 공간감 있는 드로어입니다.',
    uxGuide: [
      '본문 뷰포트에 둥근 모서리(`rounded-2xl`)를 적용하면 앱 화면이 축소된 카드처럼 보입니다.',
      '축소된 본문 영역을 클릭하면 다시 정면(`scale(1)`)으로 복귀합니다.',
      '부모 컨테이너에 `perspective: 900px`을 지정합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 사이드바가 열릴 때 우측 본문 화면이 3D 원근 회전하며 옆으로 비켜서는 3D Stack Drawer를 만들어줘.',
    reactCode: `import { useState } from 'react';

export function Stack3dDrawer() {
  const [open, setOpen] = useState(true);

  return (
    <div className="relative h-56 w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white [perspective:900px]">
      <div className="space-y-1.5 text-xs">
        <p className="mb-2 font-black text-[#60A5FA]">Studio</p>
        {['Home', 'Projects', 'Inbox', 'Team', 'Settings'].map((m) => (
          <button key={m} type="button" onClick={() => setOpen(false)} className="block py-1 text-slate-300 hover:text-white">
            {m}
          </button>
        ))}
      </div>
      <div
        onClick={() => setOpen((v) => !v)}
        className={\`absolute inset-0 cursor-pointer rounded-2xl border border-slate-700 bg-[#151D2B] p-4 shadow-2xl transition-all duration-400 \${
          open ? 'translate-x-28 scale-85 [transform:rotateY(-14deg)]' : 'translate-x-0 scale-100'
        }\`}
      >
        <p className="text-xs font-extrabold">{open ? '← 클릭해 닫기' : '클릭해 3D 메뉴 열기 →'}</p>
        <div className="mt-3 h-24 rounded-xl bg-gradient-to-br from-[#38BDF8]/40 to-[#3182F6]/30" />
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="s3d"><div class="s3d-menu">Menu</div><div class="s3d-page is-open" onclick="this.classList.toggle('is-open')">본문 화면 (클릭)</div></div>
<style>
  .s3d { position: relative; height: 170px; max-width: 250px; background: #0b1017; color: #fff; border-radius: 14px; overflow: hidden; perspective: 800px; padding: 14px; }
  .s3d-page { position: absolute; inset: 0; background: #151d2b; padding: 14px; border-radius: 14px; transition: transform 0.35s; cursor: pointer; }
  .s3d-page.is-open { transform: translateX(95px) scale(0.84) rotateY(-14deg); }
</style>`,
  },
  {
    id: '16-end-drawer',
    themeId: '16-side-nav-2',
    number: '05',
    globalIndex: 121,
    titleKo: '우측 계정 엔드 드로어',
    titleEn: 'End drawer',
    shortDef: '우측 프로필 아이콘에서 열리는 계정·설정 패널',
    descriptionKo:
      '좌측 탐색 메뉴와 역할을 분리해, 우측 상단 프로필 아바타를 눌렀을 때 오른쪽에서 슬라이드되어 나와 알림 토글·결제·로그아웃을 관리하는 엔드 드로어입니다.',
    uxGuide: [
      '우측 드로어는 내 정보·알림 설정·로그아웃 등 개인화 액션에 집중합니다.',
      '로그아웃 버튼은 하단에 붉은색 텍스트로 구분합니다.',
      '바탕 딤 클릭 시 즉시 우측으로 접힙니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 오른쪽에서 슬라이드되어 나오는 프로필·알림 토글·로그아웃 포함 End Drawer를 만들어줘.',
    reactCode: `import { useState } from 'react';
import { LogOut, User, X } from 'lucide-react';

export function EndAccountDrawer() {
  const [open, setOpen] = useState(true);
  const [pushOn, setPushOn] = useState(true);

  return (
    <div className="relative h-56 w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex justify-end">
        <button type="button" onClick={() => setOpen(true)} className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3182F6]">
          <User className="h-4 w-4" />
        </button>
      </div>
      {open && <div onClick={() => setOpen(false)} className="absolute inset-0 bg-black/55" />}
      <aside
        className={\`absolute inset-y-0 right-0 z-10 w-48 border-l border-slate-700 bg-[#111827] p-3.5 transition-transform duration-300 \${
          open ? 'translate-x-0' : 'translate-x-full'
        }\`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold">Alex Rivera</span>
          <button type="button" onClick={() => setOpen(false)}><X className="h-3.5 w-3.5 text-slate-400" /></button>
        </div>
        <div className="mt-4 space-y-2 text-xs">
          <div className="flex items-center justify-between rounded-xl bg-[#151D2B] px-2.5 py-2">
            <span>알림 수신</span>
            <button
              type="button"
              onClick={() => setPushOn((v) => !v)}
              className={\`h-5 w-9 rounded-full p-0.5 transition \${pushOn ? 'bg-[#3182F6]' : 'bg-slate-700'}\`}
            >
              <span className={\`block h-4 w-4 rounded-full bg-white transition-transform \${pushOn ? 'translate-x-4' : ''}\`} />
            </button>
          </div>
          <button type="button" onClick={() => setOpen(false)} className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-rose-400 hover:bg-rose-500/10">
            <LogOut className="h-3.5 w-3.5" /> 로그아웃
          </button>
        </div>
      </aside>
    </div>
  );
}`,
    htmlCode: `<div class="ed-s"><button onclick="edD.classList.add('on')">프로필</button><aside id="edD" class="ed-d on" onclick="this.classList.remove('on')">계정 설정 (닫기)</aside></div>
<style>
  .ed-s{position:relative;height:160px;max-width:240px;overflow:hidden;background:#0b1017;color:#fff;padding:12px;border-radius:12px}
  .ed-d{position:absolute;inset:0 0 0 auto;width:150px;background:#111827;padding:14px;transform:translateX(100%);transition:transform .25s;font-size:12px}
  .ed-d.on{transform:translateX(0)}
</style>`,
  },
  {
    id: '16-workspaces',
    themeId: '16-side-nav-2',
    number: '06',
    globalIndex: 122,
    titleKo: '멀티 워크스페이스 레일',
    titleEn: 'Workspaces',
    shortDef: 'Slack·Discord처럼 좌측 공간 전환 레일 + 세부 채널',
    descriptionKo:
      '가장 왼쪽에 워크스페이스 이니셜 아이콘 레일을 두고, 바로 옆 패널에 선택된 공간의 채널 목록이 즉시 바뀌는 2단 사이드 내비게이션입니다.',
    uxGuide: [
      '선택된 워크스페이스 왼쪽에 흰색/블루 세로 알약 인디케이터를 붙여 현재 공간을 표시합니다.',
      '하단에 `+` 버튼으로 새 워크스페이스를 추가할 수 있게 합니다.',
      '채널 전환 시 상단 워크스페이스 이름도 함께 갱신합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 좌측 워크스페이스 아이콘 레일과 우측 채널 목록이 연동되는 2단 Workspaces 사이드바를 만들어줘.',
    reactCode: `import { useState } from 'react';

const SPACES = [
  { id: 'AC', name: 'Acme Studio', color: 'bg-sky-500', channels: ['#general', '#design-qa', '#releases'] },
  { id: 'UX', name: 'UX Lab', color: 'bg-amber-500', channels: ['#research', '#prototypes'] },
  { id: 'DEV', name: 'Core Eng', color: 'bg-emerald-500', channels: ['#frontend', '#infra', '#ci-cd'] },
];

export function MultiWorkspaceRail() {
  const [spaceIdx, setSpaceIdx] = useState(0);
  const current = SPACES[spaceIdx];

  return (
    <div className="flex h-52 w-full max-w-xs overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1017] text-white">
      <div className="flex flex-col items-center gap-2.5 border-r border-slate-800 bg-[#0F141D] p-2.5">
        {SPACES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSpaceIdx(i)}
            className={\`flex h-9 w-9 items-center justify-center rounded-xl text-[11px] font-black transition \${s.color} \${
              spaceIdx === i ? 'ring-2 ring-white' : 'opacity-55 hover:opacity-100'
            }\`}
          >
            {s.id}
          </button>
        ))}
      </div>
      <div className="flex-1 p-3">
        <p className="text-xs font-extrabold">{current.name}</p>
        <ul className="mt-2.5 space-y-1 text-xs text-slate-300">
          {current.channels.map((ch) => (
            <li key={ch} className="rounded-lg bg-[#151D2B] px-2.5 py-1.5">{ch}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="ws"><div class="ws-rail"><button class="on">AC</button><button>UX</button></div><div class="ws-list"><strong>Acme</strong><p>#general</p></div></div>
<style>
  .ws{display:flex;max-width:240px;height:140px;background:#0b1017;color:#fff;border-radius:12px;overflow:hidden;font-size:12px}
  .ws-rail{display:grid;gap:8px;padding:10px;background:#0f141d;align-content:start}
  .ws-rail button{width:32px;height:32px;border:0;border-radius:8px;background:#3182f6;color:#fff;font-weight:800}
  .ws-list{padding:12px}
</style>`,
  },
  {
    id: '16-search',
    themeId: '16-side-nav-2',
    number: '07',
    globalIndex: 123,
    titleKo: '사이드바 즉시 검색',
    titleEn: 'Search',
    shortDef: '메뉴 상단 입력창으로 긴 탐색 트리 실시간 필터링',
    descriptionKo:
      '항목이 많은 사이드바 최상단에 필터 입력창을 고정해, 사용자가 키워드를 입력하는 즉시 일치하는 메뉴만 추려 보여주는 탐색 패턴입니다.',
    uxGuide: [
      '검색어가 비어 있을 때는 전체 메뉴 목록을 표시합니다.',
      '일치하는 항목이 0개일 때는 빈 상태 안내를 띄웁니다.',
      '입력창에 작은 돋보기 아이콘과 지우기 버튼을 배치합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 최상단 검색 입력창으로 메뉴 목록을 실시간 필터링하는 Sidebar Search 컴포넌트를 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Search } from 'lucide-react';

const MENU = ['Projects', 'Reports', 'Invoices', 'Team Members', 'Billing Settings', 'API Keys'];

export function SidebarInstantSearch() {
  const [q, setQ] = useState('re');
  const list = MENU.filter((m) => m.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="h-52 w-full max-w-xs rounded-2xl border border-slate-700 bg-[#111827] p-3 text-white">
      <div className="flex items-center gap-2 rounded-xl border border-slate-700 bg-[#0B1017] px-2.5 py-1.5">
        <Search className="h-3.5 w-3.5 text-[#60A5FA]" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="메뉴 필터..."
          className="w-full bg-transparent text-xs outline-none"
        />
      </div>
      <ul className="mt-2.5 space-y-1 text-xs">
        {list.map((item) => (
          <li key={item} className="rounded-lg bg-[#1E293B] px-2.5 py-1.5">{item}</li>
        ))}
      </ul>
    </div>
  );
}`,
    htmlCode: `<div class="ss-b"><input id="ssIn" placeholder="검색..." value="re"><ul id="ssL"></ul></div>
<style>.ss-b{max-width:220px;background:#111827;color:#fff;padding:12px;border-radius:12px;font-size:12px}.ss-b input{width:100%;padding:6px;border-radius:8px;border:1px solid #334155;background:#0b1017;color:#fff}.ss-b ul{list-style:none;padding:6px 0 0;margin:0}</style>
<script>
  const m=['Projects','Reports','Releases','Settings'];
  const f=()=>{ssL.innerHTML=m.filter(x=>x.toLowerCase().includes(ssIn.value.toLowerCase())).map(x=>\`<li>\${x}</li>\`).join('')};
  ssIn.oninput=f;f();
</script>`,
  },
  {
    id: '16-liquid-rail',
    themeId: '16-side-nav-2',
    number: '08',
    globalIndex: 124,
    titleKo: '리퀴드 플로팅 레일',
    titleEn: 'Liquid rail',
    shortDef: '세로 알약 레일 안을 원형 블롭이 탄성 있게 이동',
    descriptionKo:
      '가로 화면이나 태블릿에서 좌측에 얇은 세로 캡슐 레일을 띄우고, 아이콘을 누를 때마다 활성 원형 블롭이 수직으로 탄력 있게 이동하는 세로 내비게이션입니다.',
    uxGuide: [
      '세로 레일 폭을 48px 내외로 얇게 유지해 우측 메인 콘텐츠 면적을 넓게 씁니다.',
      '활성 블롭 이동에 스프링 곡선을 적용합니다.',
      '각 아이콘에 호버 툴팁을 붙이면 라벨 없이도 명확합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 좌측 세로 플로팅 캡슐 레일 위에서 원형 블롭이 수직 이동하는 Liquid Rail 내비게이션을 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Home, Compass, Flame, User, Settings } from 'lucide-react';

const ICONS = [Home, Compass, Flame, User, Settings];

export function LiquidVerticalRail() {
  const [idx, setIdx] = useState(3);

  return (
    <div className="flex h-56 w-full max-w-xs items-center gap-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-3 text-white">
      <nav className="relative flex flex-col items-center rounded-full border border-slate-700 bg-[#121926] p-1">
        <span
          className="pointer-events-none absolute left-1 top-1 h-8 w-8 rounded-full bg-[#60A5FA] transition-transform duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
          style={{ transform: \`translateY(\${idx * 36}px)\` }}
        />
        {ICONS.map((Icon, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIdx(i)}
            className={\`relative z-10 flex h-9 w-8 items-center justify-center \${
              idx === i ? 'text-[#0B1017]' : 'text-slate-400'
            }\`}
          >
            <Icon className="h-4 w-4" />
          </button>
        ))}
      </nav>
      <div className="flex-1 rounded-2xl bg-[#151D2B] p-4 text-xs">
        <p className="font-bold text-[#60A5FA]">ACTIVE RAIL #{idx + 1}</p>
        <p className="mt-1 text-slate-400">세로 블롭이 탄성 있게 이동합니다.</p>
      </div>
    </div>
  );
}`,
    htmlCode: `<nav class="lr"><span id="lrB"></span><button onclick="mv(0)">⌂</button><button onclick="mv(1)">★</button><button onclick="mv(2)">👤</button></nav>
<style>
  .lr{position:relative;display:flex;flex-direction:column;width:42px;padding:4px;border-radius:999px;background:#121926}
  #lrB{position:absolute;top:4px;left:4px;width:34px;height:34px;border-radius:999px;background:#60a5fa;transition:transform .35s cubic-bezier(.34,1.56,.64,1)}
  .lr button{position:relative;z-index:1;height:34px;border:0;background:transparent;color:#fff;cursor:pointer}
</style>
<script>function mv(i){lrB.style.transform=\`translateY(\${i*34}px)\`;}</script>`,
  },

  // ===========================================================================
  // 17. 슬라이더 디자인 8종 (17-slider-design, #125~#132)
  // ===========================================================================
  {
    id: '17-range',
    themeId: '17-slider-design',
    number: '01',
    globalIndex: 125,
    titleKo: '히스토그램 범위 슬라이더',
    titleEn: 'Range',
    shortDef: '가격 분포 막대와 함께 최소~최대 구간을 동시 조절',
    descriptionKo:
      '커머스·숙소 필터에서 하단에 가격 분포 히스토그램 막대를 보여주고, 선택된 최소~최대 범위 안에 속한 막대만 블루로 점등시키는 이중 범위 슬라이더입니다.',
    uxGuide: [
      '최소값이 최대값을 교차하지 않도록 `Math.min(v, max - step)`으로 클램핑합니다.',
      '하단에 현재 선택된 최소/최대 금액 박스를 숫자로 병기합니다.',
      '범위 안팎의 히스토그램 색상을 대비시켜 매물 밀도를 가늠하게 합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 가격 분포 히스토그램 막대와 최소·최대 이중 범위 조절이 연동된 Range Slider를 만들어줘.',
    reactCode: `import { useState } from 'react';

const BARS = [15, 25, 45, 70, 95, 85, 65, 50, 35, 20];

export function HistogramRangeSlider() {
  const [minIdx, setMinIdx] = useState(2);
  const [maxIdx, setMaxIdx] = useState(6);

  return (
    <div className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <p className="text-xs font-bold">가격 범위 필터</p>
      <div className="flex h-16 items-end gap-1">
        {BARS.map((h, i) => {
          const inRange = i >= minIdx && i <= maxIdx;
          return (
            <div
              key={i}
              style={{ height: \`\${h}%\` }}
              className={\`flex-1 rounded-t transition-colors \${inRange ? 'bg-[#60A5FA]' : 'bg-slate-800'}\`}
            />
          );
        })}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <input type="range" min={0} max={maxIdx - 1} value={minIdx} onChange={(e) => setMinIdx(Number(e.target.value))} className="accent-[#60A5FA]" />
        <input type="range" min={minIdx + 1} max={9} value={maxIdx} onChange={(e) => setMaxIdx(Number(e.target.value))} className="accent-[#60A5FA]" />
      </div>
      <div className="flex justify-between text-xs font-bold text-[#60A5FA]">
        <span>₩{(minIdx + 1) * 10},000</span>
        <span>₩{(maxIdx + 1) * 10},000</span>
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="rg-bars"><span></span><span class="on"></span><span class="on"></span><span class="on"></span><span></span></div>
<style>
  .rg-bars { display: flex; align-items: flex-end; gap: 4px; height: 50px; max-width: 200px; }
  .rg-bars span { flex: 1; height: 60%; background: #1e293b; border-radius: 3px 3px 0 0; }
  .rg-bars span.on { height: 90%; background: #60a5fa; }
</style>`,
  },
  {
    id: '17-steps',
    themeId: '17-slider-design',
    number: '02',
    globalIndex: 126,
    titleKo: '이산 스텝 슬라이더',
    titleEn: 'Steps',
    shortDef: 'XS·S·M·L·XL 정해진 눈금에 딱 붙어 이동하는 슬라이더',
    descriptionKo:
      '의류 사이즈, 글자 크기, 재생 배속처럼 연속 수치 대신 정해진 구간(Discrete Steps)에만 썸(Thumb)이 착지하도록 설계한 스텝 슬라이더입니다.',
    uxGuide: [
      '각 스텝 지점에 작은 눈금 점을 찍어 클릭으로도 해당 단계로 즉시 점프하게 합니다.',
      '선택된 스텝 라벨을 상단에 크게 표시해 현재 값을 강조합니다.',
      '키보드 좌우 화살표로 1단계씩 이동 가능하게 합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 XS~XL 5단계 스텝 눈금에 딱 맞춰 이동하고 상단에 현재 사이즈를 크게 띄우는 Steps Slider를 만들어줘.',
    reactCode: `import { useState } from 'react';

const SIZES = ['XS', 'S', 'M', 'L', 'XL'];

export function DiscreteStepsSlider() {
  const [idx, setIdx] = useState(3);

  return (
    <div className="w-full max-w-xs space-y-4 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-center text-white">
      <p className="text-3xl font-black text-[#60A5FA]">{SIZES[idx]}</p>
      <div className="relative flex items-center justify-between px-1">
        <div className="absolute inset-x-2 h-1 rounded-full bg-slate-800">
          <div style={{ width: \`\${(idx / (SIZES.length - 1)) * 100}%\` }} className="h-full rounded-full bg-[#60A5FA] transition-all" />
        </div>
        {SIZES.map((s, i) => (
          <button
            key={s}
            type="button"
            onClick={() => setIdx(i)}
            className={\`relative z-10 flex h-5 w-5 items-center justify-center rounded-full border-2 transition \${
              i === idx ? 'scale-125 border-white bg-[#60A5FA]' : i < idx ? 'border-[#60A5FA] bg-[#60A5FA]' : 'border-slate-600 bg-[#0B1017]'
            }\`}
          />
        ))}
      </div>
      <div className="flex justify-between text-[11px] font-bold text-slate-400">
        {SIZES.map((s, i) => (
          <span key={s} className={i === idx ? 'text-[#60A5FA]' : ''}>{s}</span>
        ))}
      </div>
    </div>
  );
}`,
    htmlCode: `<input type="range" min="0" max="4" step="1" value="3" oninput="szOut.textContent=['XS','S','M','L','XL'][this.value]">
<strong id="szOut">L</strong>`,
  },
  {
    id: '17-value-bubble',
    themeId: '17-slider-design',
    number: '03',
    globalIndex: 127,
    titleKo: '플로팅 값 말풍선',
    titleEn: 'Value bubble',
    shortDef: '핸들(Thumb) 위치를 따라다니는 실시간 수치 말풍선',
    descriptionKo:
      '밝기·투명도·확대 비율을 조절할 때 엄지손가락에 가려 숫자가 안 보이지 않도록 슬라이더 핸들 바로 위에 실시간 수치 말풍선을 띄워 따라다니게 합니다.',
    uxGuide: [
      '말풍선 위치를 `left: ${value}%`와 `-translate-x-1/2`로 동기화합니다.',
      '드래그/조절 중인 화면 요소(예: 카드 밝기)에 수치를 즉시 반영합니다.',
      '단위(`%`, `px`, `원`)를 말풍선 안에 함께 표기합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 슬라이더 손잡이 위를 따라다니는 실시간 퍼센트 말풍선과 밝기 미리보기 카드를 결합한 Value Bubble 슬라이더를 만들어줘.',
    reactCode: `import { useState } from 'react';

export function ValueBubbleSlider() {
  const [val, setVal] = useState(74);

  return (
    <div className="w-full max-w-xs space-y-5 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div
        style={{ opacity: 0.25 + (val / 100) * 0.75 }}
        className="flex h-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7DD3FC] to-[#3182F6] text-xs font-black text-[#0B1017]"
      >
        화면 밝기 {val}%
      </div>
      <div className="relative pt-6">
        <div
          style={{ left: \`\${val}%\` }}
          className="absolute top-0 -translate-x-1/2 rounded-lg bg-[#60A5FA] px-2 py-0.5 text-[11px] font-black text-[#0B1017]"
        >
          {val}%
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={val}
          onChange={(e) => setVal(Number(e.target.value))}
          className="w-full accent-[#60A5FA]"
        />
      </div>
    </div>
  );
}`,
    htmlCode: `<div style="position:relative;padding-top:26px;max-width:220px">
  <span id="vb" style="position:absolute;top:0;left:70%;transform:translateX(-50%);background:#60a5fa;color:#0b1017;padding:2px 6px;border-radius:6px;font-size:11px;font-weight:800">70%</span>
  <input type="range" value="70" style="width:100%" oninput="vb.style.left=this.value+'%';vb.textContent=this.value+'%'">
</div>`,
  },
  {
    id: '17-vertical',
    themeId: '17-slider-design',
    number: '04',
    globalIndex: 128,
    titleKo: '세로 필 컨트롤',
    titleEn: 'Vertical',
    shortDef: 'iOS 제어센터 스타일의 두툼한 세로 밝기·볼륨 바',
    descriptionKo:
      '모바일 제어센터처럼 굵은 둥근 사각형 기둥 내부가 아래에서 위로 하얗게 차오르며 밝기와 음량을 조절하는 세로형 슬라이더입니다.',
    uxGuide: [
      '클릭이나 수직 드래그만으로 직관적으로 높이가 바뀌도록 구현합니다.',
      '트랙 하단에 아이콘(☀️, 🔊)을 고정해 조절 대상을 즉시 구분합니다.',
      '하단에 현재 퍼센트 수치를 병기합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 iOS 제어센터 스타일의 두툼한 세로 밝기·볼륨 필 슬라이더(Vertical Pill Control)를 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Sun, Volume2 } from 'lucide-react';

export function VerticalPillControls() {
  const [bright, setBright] = useState(55);
  const [vol, setVol] = useState(80);

  const controls = [
    { label: '밝기', val: bright, set: setBright, icon: Sun },
    { label: '음량', val: vol, set: setVol, icon: Volume2 },
  ];

  return (
    <div className="flex w-full max-w-xs justify-center gap-6 rounded-2xl border border-slate-700 bg-[#0B1017] p-5 text-white">
      {controls.map(({ label, val, set, icon: Icon }) => (
        <div key={label} className="flex flex-col items-center gap-2">
          <div
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const ratio = Math.round(((rect.bottom - e.clientY) / rect.height) * 100);
              set(Math.max(10, Math.min(100, ratio)));
            }}
            className="relative flex h-32 w-14 cursor-pointer items-end justify-center overflow-hidden rounded-2xl border border-slate-700 bg-[#151D2B]"
          >
            <div style={{ height: \`\${val}%\` }} className="absolute inset-x-0 bottom-0 bg-white transition-all duration-150" />
            <Icon className="relative z-10 mb-3 h-5 w-5 text-[#0B1017]" />
          </div>
          <span className="text-[11px] font-bold text-slate-300">{val}%</span>
        </div>
      ))}
    </div>
  );
}`,
    htmlCode: `<div class="vp" onclick="const r=this.getBoundingClientRect();vpFill.style.height=Math.round((r.bottom-event.clientY)/r.height*100)+'%'"><div id="vpFill" style="height:65%"></div></div>
<style>.vp{position:relative;width:54px;height:120px;border-radius:16px;background:#151d2b;overflow:hidden;cursor:pointer}#vpFill{position:absolute;inset:auto 0 0 0;background:#fff}</style>`,
  },
  {
    id: '17-emoji',
    themeId: '17-slider-design',
    number: '05',
    globalIndex: 129,
    titleKo: '이모지 감정 피드백',
    titleEn: 'Emoji',
    shortDef: '슬라이더를 밀면 얼굴 표정과 색상이 실시간 변화',
    descriptionKo:
      '만족도 설문에서 딱딱한 1~5점 숫자 대신 슬라이더 이동에 따라 😞→😐→🙂→😄 표정과 배경 컬러(빨강→노랑→초록)가 바뀌는 감성 피드백 UI입니다.',
    uxGuide: [
      '이모지와 함께 "별로예요 / 보통이에요 / 최고예요" 텍스트 라벨을 함께 보여줍니다.',
      '표정 변화 시 살짝 탄성 스케일(`scale-110`)을 주면 생동감이 살아납니다.',
      '설문 제출 CTA 버튼을 하단에 둡니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 슬라이더 값(0~100)에 따라 이모지 표정, 문구, 컬러가 바뀌는 만족도 피드백 슬라이더를 만들어줘.',
    reactCode: `import { useState } from 'react';

const MOODS = [
  { emoji: '😞', label: '아쉬워요', color: 'text-rose-400' },
  { emoji: '😐', label: '보통이에요', color: 'text-amber-400' },
  { emoji: '🙂', label: '좋았어요', color: 'text-sky-400' },
  { emoji: '😄', label: '최고예요!', color: 'text-emerald-400' },
];

export function EmojiFeedbackSlider() {
  const [score, setScore] = useState(85);
  const idx = Math.min(3, Math.floor((score / 100) * 4));
  const mood = MOODS[idx];

  return (
    <div className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-center text-white">
      <p className="text-xs font-bold text-slate-300">주문 경험은 어떠셨나요?</p>
      <div className="text-4xl transition-transform">{mood.emoji}</div>
      <p className={\`text-xs font-extrabold \${mood.color}\`}>{mood.label}</p>
      <input type="range" min={0} max={99} value={score} onChange={(e) => setScore(Number(e.target.value))} className="w-full accent-emerald-400" />
    </div>
  );
}`,
    htmlCode: `<div id="emFace" style="font-size:32px">😄</div>
<input type="range" min="0" max="3" value="3" oninput="emFace.textContent=['😞','😐','🙂','😄'][this.value]">`,
  },
  {
    id: '17-color',
    themeId: '17-slider-design',
    number: '06',
    globalIndex: 130,
    titleKo: '컬러 스펙트럼 피커',
    titleEn: 'Color',
    shortDef: '무지개 색상 트랙으로 테마 컬러와 팔레트를 실시간 선택',
    descriptionKo:
      '테마 설정이나 디자인 툴에서 Hue 스펙트럼(0~360도) 슬라이더를 움직여 상단 프리뷰 카드 색상과 HSL/HEX 칩을 즉시 미리보는 컬러 슬라이더입니다.',
    uxGuide: [
      '하단에 자주 쓰는 추천 스와치(4~5개)를 두어 원클릭 선택도 지원합니다.',
      '선택된 색상의 HSL/코드 값을 프리뷰 카드 안에 표기합니다.',
      '슬라이더 트랙 배경에 `linear-gradient(90deg, ...)` 무지개 스펙트럼을 입힙니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 무지개 Hue 스펙트럼 슬라이더와 추천 스와치 칩이 연동되는 Color Picker를 만들어줘.',
    reactCode: `import { useState } from 'react';

export function ColorSpectrumSlider() {
  const [hue, setHue] = useState(330);
  const presets = [210, 270, 330, 160];

  return (
    <div className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div
        style={{ backgroundColor: \`hsl(\${hue}, 82%, 60%)\` }}
        className="flex h-20 items-end rounded-xl p-3 font-mono text-xs font-black text-white shadow-inner"
      >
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
        {presets.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setHue(p)}
            style={{ backgroundColor: \`hsl(\${p}, 82%, 60%)\` }}
            className="h-7 flex-1 rounded-lg"
          />
        ))}
      </div>
    </div>
  );
}`,
    htmlCode: `<div id="cpBox" style="height:56px;border-radius:10px;background:hsl(330,82%,60%)"></div>
<input type="range" min="0" max="360" value="330" oninput="cpBox.style.background=\`hsl(\${this.value},82%,60%)\`">`,
  },
  {
    id: '17-knob',
    themeId: '17-slider-design',
    number: '07',
    globalIndex: 131,
    titleKo: '원형 서모스탯 노브',
    titleEn: 'Knob',
    shortDef: '원형 다이얼 아크와 중앙 온도(23.7°)를 회전 조절',
    descriptionKo:
      '스마트홈 온도 조절기나 오디오 게인 컨트롤처럼 SVG 원호 게이지와 원형 궤도를 따라 목표 수치(예: 16°~30°)를 조절하는 다이얼 노브입니다.',
    uxGuide: [
      '세밀한 조절을 위해 좌우 − / + 미세 버튼이나 슬라이더를 보조로 둡니다.',
      '하단 개방형 270도 아크를 사용하면 시작과 끝 지점이 한눈에 들어옵니다.',
      '중앙 숫자는 소수점 한 자리까지 고정 폭으로 표시합니다.',
    ],
    vibePrompt:
      'React + SVG로 270도 원호 게이지와 노브 핸들이 온도 값에 따라 움직이는 원형 서모스탯 다이얼(Knob)을 만들어줘.',
    reactCode: `import { useState } from 'react';

export function CircularThermostatKnob() {
  const [temp, setTemp] = useState(23.7);
  const ratio = (temp - 16) / 14;
  const r = 40;
  const arcLen = 2 * Math.PI * r * 0.75;
  const fullC = 2 * Math.PI * r;

  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="relative h-32 w-32">
        <svg viewBox="0 0 100 100" className="rotate-[135deg]">
          <circle cx="50" cy="50" r={r} fill="none" stroke="#1E293B" strokeWidth="8" strokeLinecap="round" strokeDasharray={\`\${arcLen} \${fullC}\`} />
          <circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke="#60A5FA"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={\`\${arcLen * ratio} \${fullC}\`}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-black tabular-nums">{temp.toFixed(1)}°</span>
          <span className="text-[10px] font-bold text-[#60A5FA]">HEATING</span>
        </div>
      </div>
      <input
        type="range"
        min={16}
        max={30}
        step={0.5}
        value={temp}
        onChange={(e) => setTemp(Number(e.target.value))}
        className="w-full accent-[#60A5FA]"
      />
    </div>
  );
}`,
    htmlCode: `<svg viewBox="0 0 100 100" width="110" height="110" style="transform:rotate(135deg)">
  <circle cx="50" cy="50" r="38" fill="none" stroke="#1e293b" stroke-width="8" stroke-dasharray="179 239" />
  <circle cx="50" cy="50" r="38" fill="none" stroke="#60a5fa" stroke-width="8" stroke-dasharray="105 239" />
</svg>`,
  },
  {
    id: '17-scrubber',
    themeId: '17-slider-design',
    number: '08',
    globalIndex: 132,
    titleKo: '미디어 타임 스크러버',
    titleEn: 'Scrubber',
    shortDef: '영상·오디오 재생 시간과 버퍼링을 탐색하는 타임라인 바',
    descriptionKo:
      '팟캐스트나 영상 플레이어 하단에서 현재 재생 시각과 전체 길이를 보여주며 원하는 지점으로 즉시 점프할 수 있는 미디어 스크러버입니다.',
    uxGuide: [
      '재생 중일 때는 부드럽게 1초 단위로 전진하고, 일시정지 시 정지합니다.',
      '좌측 경과 시간(`01:48`)과 우측 총 길이(`04:00`)를 `tabular-nums`로 표기합니다.',
      '호버 시 바 두께가 살짝 두꺼워져 드래그 타겟을 넓힙니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 재생/일시정지 버튼과 MM:SS 경과 시간 표시가 연동된 미디어 타임라인 스크러버를 만들어줘.',
    reactCode: `import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';

function fmt(sec: number) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return \`\${m}:\${s}\`;
}

export function MediaTimeScrubber() {
  const [sec, setSec] = useState(108);
  const [playing, setPlaying] = useState(true);
  const total = 240;

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setSec((s) => (s >= total ? 0 : s + 1)), 1000);
    return () => window.clearInterval(id);
  }, [playing]);

  return (
    <div className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex items-center justify-between rounded-xl bg-gradient-to-br from-sky-900/50 to-[#151D2B] p-3">
        <div>
          <p className="text-xs font-extrabold">Design Talk #12</p>
          <p className="text-[10px] text-slate-400">Motion Systems</p>
        </div>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0B1017]"
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>
      </div>
      <div>
        <input
          type="range"
          min={0}
          max={total}
          value={sec}
          onChange={(e) => setSec(Number(e.target.value))}
          className="w-full accent-[#60A5FA]"
        />
        <div className="flex justify-between text-[10px] font-bold text-slate-400 tabular-nums">
          <span>{fmt(sec)}</span>
          <span>{fmt(total)}</span>
        </div>
      </div>
    </div>
  );
}`,
    htmlCode: `<input type="range" min="0" max="240" value="108" oninput="tm.textContent=this.value+'s / 240s'">
<span id="tm">108s / 240s</span>`,
  },

  // ===========================================================================
  // 18. 타이핑 애니메이션 6종 (18-typing-anim, #133~#138)
  // ===========================================================================
  {
    id: '18-typewriter',
    themeId: '18-typing-anim',
    number: '01',
    globalIndex: 133,
    titleKo: '타자기 커서 타이핑',
    titleEn: 'Typewriter',
    shortDef: '한 글자씩 찍히고 끝에서 커서가 깜빡이는 타이포',
    descriptionKo:
      '노트나 터미널 입력창에서 문장이 한 글자씩 순차적으로 타이핑되며 마지막 글자 뒤에 깜빡이는 세로 커서(|)가 따라붙는 클래식 타이핑 효과입니다.',
    uxGuide: [
      '타이핑 속도는 글자당 45~70ms가 읽기 리듬과 속도감의 균형이 좋습니다.',
      '문장이 완성된 뒤에도 커서를 2~3회 깜빡이게 두어 입력 맥락을 유지합니다.',
      '다시 재생 버튼으로 처음부터 테스트할 수 있게 합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 한 글자씩 타이핑되며 깜빡이는 커서가 따라오는 타자기 애니메이션(Typewriter)을 만들어줘.',
    reactCode: `import { useEffect, useState } from 'react';

const TEXT = 'Launch the mobile app by Friday 🚀';

export function TypewriterEffect() {
  const [len, setLen] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setLen((l) => (l >= TEXT.length ? l : l + 1));
    }, 55);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex justify-between text-xs">
        <span className="font-bold text-slate-400">Notes</span>
        <button type="button" onClick={() => setLen(0)} className="text-[#60A5FA] font-bold">다시 쓰기</button>
      </div>
      <p className="min-h-10 font-mono text-xs leading-relaxed">
        {TEXT.slice(0, len)}
        <span className="ml-0.5 inline-block h-3.5 w-0.5 animate-pulse bg-[#60A5FA] align-middle" />
      </p>
    </div>
  );
}`,
    htmlCode: `<p id="twOut" style="font-family:monospace"></p>
<script>
  const s='Launch the app by Friday!'; let i=0;
  const t=setInterval(()=>{ twOut.textContent=s.slice(0,++i); if(i>=s.length)clearInterval(t); },55);
</script>`,
  },
  {
    id: '18-word-stream',
    themeId: '18-typing-anim',
    number: '02',
    globalIndex: 134,
    titleKo: 'AI 단어 스트림',
    titleEn: 'Word stream',
    shortDef: 'LLM 응답처럼 글자 대신 단어 단위로 부드럽게 출력',
    descriptionKo:
      '생성형 AI 채팅에서 한 글자씩 찍기보다 토큰·단어 단위로 80ms마다 페이드인되며 자연스럽게 말풍선이 채워지는 스트리밍 텍스트 패턴입니다.',
    uxGuide: [
      '새로 출력된 단어에 짧은 `opacity` 페이드를 주면 눈이 편안합니다.',
      '스트리밍 중 재전송/다시 재생 버튼을 제공합니다.',
      '질문 말풍선과 답변 말풍선의 정렬·색상을 명확히 대비시킵니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 AI 어시스턴트 답변이 단어 단위로 스트리밍 출력되는 Word Stream 채팅 UI를 만들어줘.',
    reactCode: `import { useEffect, useState } from 'react';

const WORDS = '이번 주 디자인 리뷰는 목요일 오후 2시에 진행하며, 핵심 모션 12종 프로토타입을 함께 점검합니다.'.split(' ');

export function AiWordStream() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCount((c) => (c >= WORDS.length ? c : c + 1));
    }, 110);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="ml-auto w-fit rounded-xl bg-[#60A5FA] px-3 py-1.5 text-xs font-bold text-[#0B1017]">
        이번 주 리뷰 일정 알려줘
      </div>
      <div className="rounded-xl bg-[#151D2B] p-3 text-xs leading-relaxed text-slate-200">
        {WORDS.slice(0, count).join(' ')}
      </div>
      <button type="button" onClick={() => setCount(0)} className="text-[11px] font-bold text-[#60A5FA]">
        스트림 다시 재생
      </button>
    </div>
  );
}`,
    htmlCode: `<p id="wsOut"></p>
<script>
  const w='AI 답변이 단어 단위로 자연스럽게 스트리밍 됩니다.'.split(' '); let k=0;
  setInterval(()=>{ if(k<w.length) wsOut.textContent += (k?' ':'')+w[k++]; },120);
</script>`,
  },
  {
    id: '18-scramble',
    themeId: '18-typing-anim',
    number: '03',
    globalIndex: 135,
    titleKo: '시크릿 코드 스크램블',
    titleEn: 'Scramble',
    shortDef: '무작위 문자가 회전하며 최종 API 키로 해독되는 효과',
    descriptionKo:
      '보안 키 발급, 암호 해독, 하이테크 히어로 제목에서 무작위 영숫자가 빠르게 뒤섞이다가 왼쪽부터 순서대로 원래 문자로 고정되는 디코딩 모션입니다.',
    uxGuide: [
      '고정 폭 폰트(`font-mono`)를 써야 글자가 뒤바뀌는 동안 텍스트 너비가 흔들리지 않습니다.',
      '해독 시간은 700ms 내외로 끝내 사용자가 값을 바로 복사할 수 있게 합니다.',
      '"재생성" 버튼으로 즉시 효과를 다시 실행할 수 있습니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 무작위 알파벳/숫자가 왼쪽부터 차례로 목표 시크릿 키 문자열로 해독되는 Scramble 애니메이션을 만들어줘.',
    reactCode: `import { useEffect, useState } from 'react';

const TARGET = 'K7W-Q9M-F28-BLL';
const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function TextScrambleDecode() {
  const [display, setDisplay] = useState(TARGET);

  const replay = () => {
    let tick = 0;
    const id = window.setInterval(() => {
      tick += 0.5;
      setDisplay(
        TARGET.split('')
          .map((ch, idx) => (ch === '-' || idx < tick ? ch : CHARS[Math.floor(Math.random() * CHARS.length)]))
          .join(''),
      );
      if (tick >= TARGET.length) window.clearInterval(id);
    }, 35);
  };

  useEffect(() => {
    replay();
  }, []);

  return (
    <div className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <p className="text-[11px] font-bold text-slate-400">VAULT SECRET KEY</p>
      <div className="rounded-xl border border-slate-700 bg-[#151D2B] px-3.5 py-3 text-center font-mono text-sm font-black tracking-widest text-[#60A5FA]">
        {display}
      </div>
      <button type="button" onClick={replay} className="w-full rounded-xl bg-[#3182F6] py-2 text-xs font-bold">
        Regenerate (디코딩 재생)
      </button>
    </div>
  );
}`,
    htmlCode: `<div id="scKey" style="font-family:monospace;font-weight:900">K7W-Q9M-F28</div>`,
  },
  {
    id: '18-retype',
    themeId: '18-typing-anim',
    number: '04',
    globalIndex: 136,
    titleKo: '헤드라인 순환 리타입',
    titleEn: 'Retype',
    shortDef: '키워드 부분을 지웠다가 다음 단어로 다시 타이핑 순환',
    descriptionKo:
      '"We design for [mobile / brands / motion]"처럼 문장의 앞부분은 고정하고 핵심 키워드만 백스페이스로 지운 뒤 다음 단어를 타이핑해 순환시키는 히어로 카피입니다.',
    uxGuide: [
      '단어가 완성된 상태로 1.2초 이상 멈춰 사용자가 충분히 읽고 넘어가게 합니다.',
      '지우는 속도를 쓰는 속도보다 1.5배 빠르게 하면 경쾌합니다.',
      '강조 키워드에만 컬러 하이라이트 박스를 입힙니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 "We design for" 뒤의 핵심 단어가 지워지고 다음 단어로 다시 타이핑 순환되는 Retype 히어로 타이틀을 만들어줘.',
    reactCode: `import { useEffect, useState } from 'react';

const WORDS = ['mobile', 'brands', 'motion'];

export function HeadlineRetypeCycle() {
  const [wordIdx, setWordIdx] = useState(0);
  const [len, setLen] = useState(WORDS[0].length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = WORDS[wordIdx];
    const delay = !deleting && len === word.length ? 1100 : deleting ? 55 : 95;
    const id = window.setTimeout(() => {
      if (!deleting && len < word.length) setLen(len + 1);
      else if (!deleting && len === word.length) setDeleting(true);
      else if (deleting && len > 0) setLen(len - 1);
      else {
        setDeleting(false);
        setWordIdx((i) => (i + 1) % WORDS.length);
      }
    }, delay);
    return () => window.clearTimeout(id);
  }, [len, deleting, wordIdx]);

  return (
    <div className="w-full max-w-xs rounded-2xl border border-slate-700 bg-[#0B1017] p-5 text-white">
      <p className="text-[10px] font-bold text-[#60A5FA]">HERO COPY</p>
      <h4 className="mt-1 text-xl font-black leading-snug">
        We design for{' '}
        <span className="rounded bg-[#3182F6]/25 px-1.5 text-[#7DD3FC]">
          {WORDS[wordIdx].slice(0, len)}
          <span className="animate-pulse">|</span>
        </span>
      </h4>
    </div>
  );
}`,
    htmlCode: `<h3>We design for <span id="rtW" style="color:#7dd3fc">mobile</span></h3>`,
  },
  {
    id: '18-typing-dots',
    themeId: '18-typing-anim',
    number: '05',
    globalIndex: 137,
    titleKo: '실시간 채팅 타이핑 점',
    titleEn: 'Typing dots',
    shortDef: '대화창 하단에 상대방 입력 상태를 점 3개로 표시',
    descriptionKo:
      '실시간 메신저 스레드에서 상대방이 답장을 쓰고 있는 동안 말풍선 아래에 3개 점 애니메이션 버블을 띄워 대화가 이어지고 있음을 알리는 패턴입니다.',
    uxGuide: [
      '메시지가 실제로 도착하면 타이핑 버블을 즉시 제거하고 새 말풍선으로 교체합니다.',
      '상단 헤더에도 "입력 중..." 상태를 얇게 보조 표기할 수 있습니다.',
      '메시지 간격과 버블 모서리 반경을 기존 채팅과 통일합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 채팅 스레드 안에서 상대방의 입력 중 점 3개 버블과 새 답장 전송 시뮬레이션이 되는 Typing Dots UI를 만들어줘.',
    reactCode: `import { useState } from 'react';

export function LiveChatTypingThread() {
  const [typing, setTyping] = useState(true);

  return (
    <div className="w-full max-w-xs space-y-2 rounded-2xl border border-slate-700 bg-[#0B1017] p-4 text-white">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-xs">
        <span className="font-bold">Maya Chen</span>
        <span className="text-[10px] text-[#60A5FA]">{typing ? '입력 중...' : '온라인'}</span>
      </div>
      <div className="ml-auto w-fit rounded-2xl rounded-br-sm bg-[#60A5FA] px-3 py-1.5 text-xs font-bold text-[#0B1017]">
        오늘 저녁 회의 괜찮으세요?
      </div>
      {typing ? (
        <div className="inline-flex gap-1.5 rounded-2xl rounded-bl-sm bg-[#151D2B] px-3.5 py-2.5">
          {[0, 150, 300].map((d) => (
            <span
              key={d}
              style={{ animation: 'motion-dots 1s ease-in-out infinite', animationDelay: \`\${d}ms\` }}
              className="h-1.5 w-1.5 rounded-full bg-slate-300"
            />
          ))}
        </div>
      ) : (
        <div className="w-fit rounded-2xl rounded-bl-sm bg-[#151D2B] px-3 py-1.5 text-xs">네, 7시에 뵐게요!</div>
      )}
      <button type="button" onClick={() => setTyping((t) => !t)} className="block text-[11px] font-bold text-[#60A5FA]">
        {typing ? '답장 도착 보기' : '다시 입력 중 보기'}
      </button>
    </div>
  );
}`,
    htmlCode: `<div class="ct-b"><span></span><span></span><span></span></div>`,
  },
  {
    id: '18-letter-rise',
    themeId: '18-typing-anim',
    number: '06',
    globalIndex: 138,
    titleKo: '세리프 글자 상승',
    titleEn: 'Letter rise',
    shortDef: '사용자 이름의 알파벳이 아래에서 한 글자씩 솟아오름',
    descriptionKo:
      '"Welcome back, Nora"처럼 개인화된 인사말에서 이름 글자들을 `overflow-hidden` 마스크 안에 두고 한 글자씩 순차 지연으로 아래에서 위로 들어올리는 감성 모션입니다.',
    uxGuide: [
      '각 글자에 45ms 스태거 지연을 주어 물 흐르듯 글자가 올라오게 합니다.',
      '이름 부분만 이탤릭/하이라이트 컬러를 주면 개인화 환영 인사가 돋보입니다.',
      '다시 재생 버튼으로 진입 효과를 언제든 재확인합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 환영 이름의 각 글자가 overflow-hidden 마스크 아래에서 순차 스태거로 떠오르는 Letter Rise 타이포를 만들어줘.',
    reactCode: `import { useEffect, useState } from 'react';

const NAME = 'Nora';

export function LetterRiseGreeting() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setOn(true), 60);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-700 bg-[#0B1017] p-5 text-center text-white">
      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-amber-400 text-sm font-black text-[#0B1017]">
        N
      </div>
      <div>
        <p className="text-xs font-bold text-slate-300">Welcome back,</p>
        <p className="mt-0.5 flex justify-center overflow-hidden text-2xl font-black italic text-[#7DD3FC]">
          {NAME.split('').map((ch, i) => (
            <span
              key={i}
              style={{ transitionDelay: \`\${i * 75}ms\` }}
              className={\`inline-block transition-all duration-400 \${
                on ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }\`}
            >
              {ch}
            </span>
          ))}
        </p>
      </div>
      <button
        type="button"
        onClick={() => {
          setOn(false);
          window.setTimeout(() => setOn(true), 60);
        }}
        className="text-xs font-bold text-[#60A5FA]"
      >
        인사 다시 재생
      </button>
    </div>
  );
}`,
    htmlCode: `<div class="lr-g"><span>N</span><span>o</span><span>r</span><span>a</span></div>
<style>.lr-g{display:flex;gap:2px;font-size:24px;font-weight:900;color:#7dd3fc}</style>`,
  },
];
