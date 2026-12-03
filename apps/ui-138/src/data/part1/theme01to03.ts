import type { MotionPattern } from '../types';

export const THEME_01_TO_03_PATTERNS: MotionPattern[] = [
  // ===========================================================================
  // 01. 모바일 내비게이션 8종 (01-mobile-nav, #1~#8)
  // ===========================================================================
  {
    id: '01-tab-bar',
    themeId: '01-mobile-nav',
    number: '01',
    globalIndex: 1,
    titleKo: '하단 탭 바',
    titleEn: 'Tab bar',
    shortDef: '최상위 4탭 즉시 전환',
    descriptionKo:
      '앱의 핵심 1차 목적지 3~5개를 엄지손가락 반경 하단에 고정하고, 활성 탭에만 필(Pill) 하이라이트와 컬러 강조를 적용하는 기본 모바일 내비게이션입니다.',
    uxGuide: [
      '아이콘과 텍스트 라벨을 함께 배치해 첫 방문자도 기능을 0.5초 내에 인지하게 합니다.',
      '탭 전환 시 스크롤 위치를 탭별로 보존하거나 최상단으로 부드럽게 리셋합니다.',
      '하단 Safe Area(`pb-safe`) 여백을 확보해 홈 인디케이터와 터치 영역이 겹치지 않게 합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 하단 고정 4열 모바일 탭 바를 만들어줘. 활성 탭은 #3182F6 블루 필 하이라이트가 부드럽게 전환되고 aria-current="page" 접근성을 지켜줘.',
    reactCode: `import { useState } from 'react';
import { Home, Search, Bookmark, User } from 'lucide-react';

const TABS = [
  { id: 'home', label: '홈', icon: Home },
  { id: 'search', label: '검색', icon: Search },
  { id: 'saved', label: '저장', icon: Bookmark },
  { id: 'profile', label: '마이', icon: User },
] as const;

export function MobileTabBar() {
  const [active, setActive] = useState<(typeof TABS)[number]['id']>('search');

  return (
    <nav
      aria-label="하단 주요 메뉴"
      className="mx-auto flex max-w-sm items-center justify-around rounded-2xl border border-slate-800 bg-[#0F141D] px-2 py-2"
    >
      {TABS.map(({ id, label, icon: Icon }) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => setActive(id)}
            aria-current={isActive ? 'page' : undefined}
            className={\`flex flex-col items-center gap-1 rounded-xl px-4 py-1.5 text-[11px] font-semibold transition-all duration-200 \${
              isActive ? 'bg-[#3182F6]/20 text-[#60A5FA]' : 'text-slate-400 hover:text-slate-200'
            }\`}
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}`,
    htmlCode: `<nav class="tab-bar" aria-label="하단 주요 메뉴">
  <button class="tab-btn" data-tab="home">홈</button>
  <button class="tab-btn is-active" data-tab="search">검색</button>
  <button class="tab-btn" data-tab="saved">저장</button>
  <button class="tab-btn" data-tab="profile">마이</button>
</nav>
<style>
  .tab-bar { display: flex; justify-content: space-around; padding: 8px; background: #0f141d; border-radius: 16px; border: 1px solid #1e293b; max-width: 360px; }
  .tab-btn { border: 0; background: transparent; color: #94a3b8; font-size: 12px; font-weight: 600; padding: 8px 16px; border-radius: 12px; cursor: pointer; transition: all 0.2s ease; }
  .tab-btn.is-active { background: rgba(49, 130, 246, 0.2); color: #60a5fa; }
</style>
<script>
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
    });
  });
</script>`,
  },
  {
    id: '01-drawer',
    themeId: '01-mobile-nav',
    number: '02',
    globalIndex: 2,
    titleKo: '사이드 드로어',
    titleEn: 'Drawer',
    shortDef: '측면 슬라이드 메뉴 서랍',
    descriptionKo:
      '평소에는 화면 좌측 바깥에 숨겨 두었다가 햄버거 버튼 탭이나 엣지 스와이프로 슬라이드되어 나오는 계층형 메뉴 패널입니다.',
    uxGuide: [
      '배경 딤(Dim) 클릭 및 Esc 키 입력 시 즉시 닫히도록 키보드·터치 탈출 경로를 제공합니다.',
      '메뉴 항목이 6개 이상일 때는 그룹 디바이더로 시선을 분리합니다.',
      '열리는 순간 첫 번째 포커스 가능 요소로 초점을 이동시켜 스크린 리더 접근성을 보장합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 좌측에서 부드럽게 슬라이드되는 사이드 드로어 내비게이션을 구현해줘. 배경 딤 오버레이와 활성 메뉴 강조(#3182F6)를 포함해줘.',
    reactCode: `import { useState } from 'react';
import { Menu, X, Inbox, Star, Send, Archive } from 'lucide-react';

const ITEMS = [
  { id: 'inbox', label: '받은편지함', icon: Inbox },
  { id: 'starred', label: '중요 문서', icon: Star },
  { id: 'sent', label: '보낸 항목', icon: Send },
  { id: 'archive', label: '보관함', icon: Archive },
];

export function SideDrawerNav() {
  const [open, setOpen] = useState(true);
  const [selected, setSelected] = useState('inbox');

  return (
    <div className="relative h-72 w-full max-w-sm overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1017] text-white">
      <header className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
        <button type="button" onClick={() => setOpen(true)} className="rounded-lg p-1.5 hover:bg-slate-800">
          <Menu className="h-4 w-4" />
        </button>
        <span className="text-xs font-bold text-slate-300">Workspace</span>
      </header>
      <div className="p-4 text-xs text-slate-400">선택된 메뉴: {selected}</div>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="absolute inset-0 bg-black/55 backdrop-blur-[1px] transition-opacity"
        />
      )}
      <aside
        className={\`absolute inset-y-0 left-0 z-10 w-56 border-r border-slate-800 bg-[#111827] p-3 transition-transform duration-300 ease-out \${
          open ? 'translate-x-0' : '-translate-x-full'
        }\`}
      >
        <div className="mb-3 flex items-center justify-between px-2">
          <span className="text-xs font-extrabold text-white">Menu</span>
          <button type="button" onClick={() => setOpen(false)} className="rounded-md p-1 text-slate-400 hover:text-white">
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
        <ul className="space-y-1">
          {ITEMS.map(({ id, label, icon: Icon }) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => setSelected(id)}
                className={\`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold transition \${
                  selected === id ? 'bg-[#3182F6]/20 text-[#60A5FA]' : 'text-slate-300 hover:bg-slate-800'
                }\`}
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
}`,
    htmlCode: `<div class="drawer-shell">
  <button id="openBtn" class="icon-btn">☰ 메뉴</button>
  <div id="backdrop" class="backdrop is-open"></div>
  <aside id="drawer" class="drawer is-open">
    <div class="drawer-head"><strong>Menu</strong><button id="closeBtn">✕</button></div>
    <button class="nav-item is-active">받은편지함</button>
    <button class="nav-item">중요 문서</button>
    <button class="nav-item">보관함</button>
  </aside>
</div>
<style>
  .drawer-shell { position: relative; height: 260px; max-width: 340px; overflow: hidden; border-radius: 16px; background: #0b1017; color: #fff; padding: 12px; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,0.55); opacity: 0; pointer-events: none; transition: opacity 0.25s; }
  .backdrop.is-open { opacity: 1; pointer-events: auto; }
  .drawer { position: absolute; inset: 0 auto 0 0; width: 200px; background: #111827; padding: 14px; transform: translateX(-100%); transition: transform 0.28s cubic-bezier(0.22,1,0.36,1); }
  .drawer.is-open { transform: translateX(0); }
  .drawer-head { display: flex; justify-content: space-between; margin-bottom: 12px; }
  .nav-item { display: block; width: 100%; text-align: left; padding: 8px 10px; border: 0; border-radius: 10px; background: transparent; color: #cbd5e1; cursor: pointer; }
  .nav-item.is-active { background: rgba(49,130,246,0.2); color: #60a5fa; }
</style>
<script>
  const toggle = (open) => {
    document.getElementById('drawer').classList.toggle('is-open', open);
    document.getElementById('backdrop').classList.toggle('is-open', open);
  };
  document.getElementById('openBtn').onclick = () => toggle(true);
  document.getElementById('closeBtn').onclick = () => toggle(false);
  document.getElementById('backdrop').onclick = () => toggle(false);
</script>`,
  },
  {
    id: '01-floating-pill',
    themeId: '01-mobile-nav',
    number: '03',
    globalIndex: 3,
    titleKo: '플로팅 필 바',
    titleEn: 'Floating pill',
    shortDef: '공중에 뜬 캡슐형 탭 바',
    descriptionKo:
      '화면 하단에서 일정 간격 띄워진 캡슐(Pill) 형태의 독으로, 배경 콘텐츠의 개방감을 살리면서 활성 탭을 밝은 원형으로 강조합니다.',
    uxGuide: [
      '캡슐 하단과 좌우에 최소 16px 여백을 주어 화면 모서리와 시각적 충돌을 피합니다.',
      '콘텐츠 스크롤 영역 하단에 넉넉한 padding-bottom을 확보해 마지막 카드가 가려지지 않게 합니다.',
      '높은 대비의 원형 활성 인디케이터로 한 손 조작 시 시인성을 높입니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 화면 하단에 둥실 떠 있는 화이트 캡슐형 플로팅 필(Floating Pill) 내비게이션 바를 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Compass, Flame, Bookmark, Settings } from 'lucide-react';

const ITEMS = [
  { id: 'explore', icon: Compass, label: '탐색' },
  { id: 'trend', icon: Flame, label: '인기' },
  { id: 'saved', icon: Bookmark, label: '저장' },
  { id: 'settings', icon: Settings, label: '설정' },
];

export function FloatingPillNav() {
  const [active, setActive] = useState('explore');

  return (
    <div className="relative flex h-56 w-full max-w-sm flex-col justify-end rounded-2xl bg-[#0B1017] p-4">
      <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-white px-2.5 py-2 shadow-[0_12px_32px_rgba(0,0,0,0.45)]">
        {ITEMS.map(({ id, icon: Icon, label }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              type="button"
              aria-label={label}
              onClick={() => setActive(id)}
              className={\`flex h-9 w-9 items-center justify-center rounded-full transition-all duration-200 \${
                isActive ? 'bg-[#3182F6] text-white scale-105' : 'text-slate-600 hover:bg-slate-100'
              }\`}
            >
              <Icon className="h-4 w-4" />
            </button>
          );
        })}
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="floating-pill" role="navigation" aria-label="플로팅 내비">
  <button class="pill-item is-active" aria-label="탐색">●</button>
  <button class="pill-item" aria-label="인기">▲</button>
  <button class="pill-item" aria-label="저장">★</button>
  <button class="pill-item" aria-label="설정">⚙</button>
</div>
<style>
  .floating-pill { display: inline-flex; gap: 8px; padding: 8px 10px; border-radius: 9999px; background: #fff; box-shadow: 0 12px 30px rgba(0,0,0,0.35); }
  .pill-item { width: 36px; height: 36px; border: 0; border-radius: 9999px; background: transparent; color: #475569; cursor: pointer; transition: all 0.2s ease; }
  .pill-item.is-active { background: #3182f6; color: #fff; transform: scale(1.06); }
</style>
<script>
  document.querySelectorAll('.pill-item').forEach((el) => {
    el.onclick = () => {
      document.querySelectorAll('.pill-item').forEach((x) => x.classList.remove('is-active'));
      el.classList.add('is-active');
    };
  });
</script>`,
  },
  {
    id: '01-top-tabs',
    themeId: '01-mobile-nav',
    number: '04',
    globalIndex: 4,
    titleKo: '상단 세그먼트 탭',
    titleEn: 'Top tabs',
    shortDef: '상단 필터형 세그먼트 전환',
    descriptionKo:
      '동일한 콘텐츠 맥락 안에서 카테고리(전체·음악·영상 등)를 빠르게 필터링하거나 하위 뷰를 전환할 때 사용하는 상단 세그먼트 탭입니다.',
    uxGuide: [
      '탭 개수는 2~4개로 제한해 라벨이 줄바꿈되거나 잘리지 않도록 합니다.',
      '활성 인디케이터(Pill)가 좌우로 슬라이드되며 현재 선택 상태를 직관적으로 전달합니다.',
      '하단 탭 바와 동시에 사용할 때는 역할 충돌이 없도록 하위 뷰 필터로만 활용합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 슬라이딩 활성 배경이 포함된 상단 세그먼트 컨트롤 탭(Top tabs)을 구현해줘.',
    reactCode: `import { useState } from 'react';

const TABS = ['전체', '음악', '비디오'] as const;

export function TopSegmentTabs() {
  const [index, setIndex] = useState(2);

  return (
    <div className="w-full max-w-sm rounded-2xl bg-[#0F141D] p-4 text-white">
      <h3 className="mb-3 text-sm font-bold">Library</h3>
      <div className="relative grid grid-cols-3 rounded-xl bg-[#1A2230] p-1">
        <span
          className="absolute inset-y-1 left-1 w-[calc((100%-8px)/3)] rounded-lg bg-[#3182F6] transition-transform duration-300 ease-out"
          style={{ transform: \`translateX(\${index * 100}%)\` }}
        />
        {TABS.map((tab, i) => (
          <button
            key={tab}
            type="button"
            onClick={() => setIndex(i)}
            className={\`relative z-10 py-1.5 text-xs font-bold transition-colors \${
              index === i ? 'text-white' : 'text-slate-400'
            }\`}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="seg-tabs">
  <span class="seg-thumb" id="segThumb"></span>
  <button class="seg-btn is-active" data-idx="0">전체</button>
  <button class="seg-btn" data-idx="1">음악</button>
  <button class="seg-btn" data-idx="2">비디오</button>
</div>
<style>
  .seg-tabs { position: relative; display: grid; grid-template-columns: repeat(3, 1fr); padding: 4px; background: #1a2230; border-radius: 12px; max-width: 300px; }
  .seg-thumb { position: absolute; top: 4px; bottom: 4px; left: 4px; width: calc((100% - 8px)/3); background: #3182f6; border-radius: 8px; transition: transform 0.25s ease; }
  .seg-btn { position: relative; z-index: 1; border: 0; background: transparent; color: #94a3b8; padding: 7px 0; font-size: 12px; font-weight: 700; cursor: pointer; }
  .seg-btn.is-active { color: #fff; }
</style>
<script>
  const thumb = document.getElementById('segThumb');
  document.querySelectorAll('.seg-btn').forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll('.seg-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      thumb.style.transform = \`translateX(\${Number(btn.dataset.idx) * 100}%)\`;
    };
  });
</script>`,
  },
  {
    id: '01-bottom-sheet',
    themeId: '01-mobile-nav',
    number: '05',
    globalIndex: 5,
    titleKo: '바텀 시트 내비',
    titleEn: 'Bottom sheet',
    shortDef: '하단에서 올라오는 액션 시트',
    descriptionKo:
      '화면 아래쪽에서 부드럽게 올라와 사진 앨범 선택, 정렬 옵션, 보조 메뉴 등을 엄지손가락 영역에 펼쳐 주는 모달형 내비게이션입니다.',
    uxGuide: [
      '상단 중앙에 드래그 핸들 바(Grabber)를 배치해 아래로 쓸어내려 닫을 수 있음을 암시합니다.',
      '시트 높이가 전체 화면의 75%를 넘기지 않도록 해 현재 맥락이 유지되게 합니다.',
      '닫기 버튼과 배경 딤 클릭을 모두 지원해 빠른 복귀가 가능하게 합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 상단 드래그 핸들과 부드러운 슬라이드 업 애니메이션을 가진 모바일 바텀 시트 내비게이션을 구현해줘.',
    reactCode: `import { useState } from 'react';
import { Image, FolderHeart, Trash2 } from 'lucide-react';

export function BottomSheetNav() {
  const [open, setOpen] = useState(true);

  return (
    <div className="relative h-72 w-full max-w-sm overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1017] p-4 text-white">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-xl bg-[#3182F6] px-3.5 py-2 text-xs font-bold"
      >
        앨범 시트 열기
      </button>
      {open && <div onClick={() => setOpen(false)} className="absolute inset-0 bg-black/55" />}
      <div
        className={\`absolute inset-x-0 bottom-0 z-10 rounded-t-3xl border-t border-slate-700 bg-[#151D2B] px-5 pb-5 pt-3 transition-transform duration-300 ease-out \${
          open ? 'translate-y-0' : 'translate-y-full'
        }\`}
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-600" />
        <p className="mb-3 text-xs font-extrabold text-slate-200">앨범 이동</p>
        <div className="space-y-1.5 text-xs">
          {[
            { icon: Image, label: '최근 사진 (128)' },
            { icon: FolderHeart, label: '즐겨찾기 (24)' },
            { icon: Trash2, label: '휴지통 (6)' },
          ].map(({ icon: Icon, label }) => (
            <button
              key={label}
              type="button"
              onClick={() => setOpen(false)}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-slate-200 hover:bg-slate-800"
            >
              <Icon className="h-4 w-4 text-[#60A5FA]" />
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="sheet-wrap">
  <button id="sheetOpen">시트 열기</button>
  <div id="sheetDim" class="sheet-dim is-open"></div>
  <div id="sheetPanel" class="sheet-panel is-open">
    <div class="grabber"></div>
    <button class="sheet-opt">최근 사진 (128)</button>
    <button class="sheet-opt">즐겨찾기 (24)</button>
  </div>
</div>
<style>
  .sheet-wrap { position: relative; height: 240px; max-width: 340px; overflow: hidden; border-radius: 16px; background: #0b1017; padding: 14px; }
  .sheet-dim { position: absolute; inset: 0; background: rgba(0,0,0,0.55); opacity: 0; pointer-events: none; transition: opacity 0.25s; }
  .sheet-dim.is-open { opacity: 1; pointer-events: auto; }
  .sheet-panel { position: absolute; inset: auto 0 0 0; background: #151d2b; border-radius: 20px 20px 0 0; padding: 12px 16px 18px; transform: translateY(100%); transition: transform 0.3s cubic-bezier(0.22,1,0.36,1); }
  .sheet-panel.is-open { transform: translateY(0); }
  .grabber { width: 38px; height: 4px; margin: 0 auto 12px; border-radius: 99px; background: #475569; }
  .sheet-opt { display: block; width: 100%; text-align: left; border: 0; background: transparent; color: #e2e8f0; padding: 9px 8px; border-radius: 10px; cursor: pointer; }
</style>
<script>
  const setSheet = (v) => {
    document.getElementById('sheetPanel').classList.toggle('is-open', v);
    document.getElementById('sheetDim').classList.toggle('is-open', v);
  };
  document.getElementById('sheetOpen').onclick = () => setSheet(true);
  document.getElementById('sheetDim').onclick = () => setSheet(false);
</script>`,
  },
  {
    id: '01-speed-dial',
    themeId: '01-mobile-nav',
    number: '06',
    globalIndex: 6,
    titleKo: '스피드 다이얼 FAB',
    titleEn: 'Speed dial',
    shortDef: '플로팅 버튼에서 펼쳐지는 빠른 생성 메뉴',
    descriptionKo:
      '우측 하단 플로팅 액션 버튼(FAB)을 누르면 `+` 아이콘이 `×`로 회전하며 새 메모·사진·파일 등 주요 생성 액션이 순차적으로 펼쳐지는 패턴입니다.',
    uxGuide: [
      '스피드 다이얼 항목은 2~4개로 제한하고, 각 버튼 옆에 짧은 텍스트 라벨을 붙여 오작동을 방지합니다.',
      '하위 버튼에 40ms씩 순차 지연(Stagger)을 적용해 경쾌한 탄성감을 줍니다.',
      '바탕 영역 클릭 시 메뉴가 자연스럽게 접히도록 합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 우측 하단 + 버튼을 누르면 3개의 액션 버튼이 순차 스태거로 펼쳐지는 스피드 다이얼(Speed Dial) FAB를 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Plus, FileText, Camera, Mic } from 'lucide-react';

const ACTIONS = [
  { label: '음성 메모', icon: Mic },
  { label: '사진 촬영', icon: Camera },
  { label: '새 노트', icon: FileText },
];

export function SpeedDialFab() {
  const [open, setOpen] = useState(true);

  return (
    <div className="relative h-64 w-full max-w-sm rounded-2xl border border-slate-800 bg-[#0B1017] p-4 text-white">
      <div className="absolute bottom-4 right-4 flex flex-col items-end gap-2.5">
        {ACTIONS.map(({ label, icon: Icon }, i) => (
          <div
            key={label}
            style={{ transitionDelay: \`\${open ? i * 45 : 0}ms\` }}
            className={\`flex items-center gap-2 transition-all duration-200 \${
              open ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
            }\`}
          >
            <span className="rounded-lg bg-[#1E293B] px-2.5 py-1 text-[11px] font-semibold text-slate-200">
              {label}
            </span>
            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1E293B] text-[#60A5FA] shadow-md hover:bg-[#3182F6] hover:text-white"
            >
              <Icon className="h-4 w-4" />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#3182F6] text-white shadow-lg transition-transform duration-200"
        >
          <Plus className={\`h-5 w-5 transition-transform duration-200 \${open ? 'rotate-45' : 'rotate-0'}\`} />
        </button>
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="dial-wrap">
  <div class="dial-list is-open" id="dialList">
    <button class="dial-sub">새 노트</button>
    <button class="dial-sub">사진 촬영</button>
  </div>
  <button class="dial-fab" id="dialFab">+</button>
</div>
<style>
  .dial-wrap { position: relative; height: 220px; max-width: 320px; background: #0b1017; border-radius: 16px; }
  .dial-fab { position: absolute; right: 16px; bottom: 16px; width: 44px; height: 44px; border: 0; border-radius: 999px; background: #3182f6; color: #fff; font-size: 22px; cursor: pointer; transition: transform 0.2s; }
  .dial-fab.is-open { transform: rotate(45deg); }
  .dial-list { position: absolute; right: 16px; bottom: 70px; display: flex; flex-direction: column; gap: 8px; opacity: 0; transform: translateY(10px); transition: all 0.2s; pointer-events: none; }
  .dial-list.is-open { opacity: 1; transform: translateY(0); pointer-events: auto; }
  .dial-sub { border: 0; border-radius: 999px; background: #1e293b; color: #e2e8f0; padding: 6px 12px; font-size: 12px; cursor: pointer; }
</style>
<script>
  const fab = document.getElementById('dialFab');
  const list = document.getElementById('dialList');
  fab.onclick = () => { fab.classList.toggle('is-open'); list.classList.toggle('is-open'); };
</script>`,
  },
  {
    id: '01-full-screen',
    themeId: '01-mobile-nav',
    number: '07',
    globalIndex: 7,
    titleKo: '풀스크린 메뉴',
    titleEn: 'Full-screen',
    shortDef: '화면 전체를 덮는 대담한 타이포 메뉴',
    descriptionKo:
      '브랜드 스토리나 포트폴리오 사이트에서 화면 전체를 컬러 캔버스로 전환하고, 굵은 타이포그래피 링크를 순차적으로 등장시키는 몰입형 메뉴입니다.',
    uxGuide: [
      '우측 상단 닫기 버튼의 위치를 열기 버튼과 일치시켜 반복 조작을 쉽게 만듭니다.',
      '메뉴 항목마다 순차 등장 지연을 주어 시각적 리듬감을 만듭니다.',
      '대비가 충분한 텍스트 색상(WCAG AA 이상)을 사용해 가독성을 확보합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 화면 전체를 덮으며 큰 타이포그래피 메뉴 항목이 순차 페이드인되는 풀스크린 내비게이션을 구현해줘.',
    reactCode: `import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const LINKS = ['Work', 'About', 'Services', 'Contact'];

export function FullscreenMenu() {
  const [open, setOpen] = useState(true);
  const [active, setActive] = useState('Work');

  return (
    <div className="relative h-72 w-full max-w-sm overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1017] text-white">
      <div className="flex items-center justify-between p-4">
        <span className="text-xs font-extrabold">STUDIO</span>
        <button type="button" onClick={() => setOpen(true)} className="rounded-lg bg-slate-800 p-1.5">
          <Menu className="h-4 w-4" />
        </button>
      </div>
      <div
        className={\`absolute inset-0 z-10 flex flex-col justify-between bg-[#7DD3FC] p-6 text-[#0B1017] transition-all duration-300 \${
          open ? 'opacity-100 scale-100' : 'pointer-events-none opacity-0 scale-95'
        }\`}
      >
        <div className="flex justify-end">
          <button type="button" onClick={() => setOpen(false)} className="rounded-full bg-[#0B1017]/10 p-1.5">
            <X className="h-4 w-4" />
          </button>
        </div>
        <ul className="space-y-2">
          {LINKS.map((item) => (
            <li key={item}>
              <button
                type="button"
                onClick={() => {
                  setActive(item);
                  setOpen(false);
                }}
                className={\`text-2xl font-black tracking-tight transition-transform hover:translate-x-2 \${
                  active === item ? 'underline decoration-2 underline-offset-4' : 'opacity-80'
                }\`}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
        <p className="text-[11px] font-bold opacity-70">hello@studio.kr</p>
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="fs-wrap">
  <button id="fsOpen">메뉴 열기</button>
  <nav id="fsMenu" class="fs-menu is-open">
    <button id="fsClose" class="fs-close">✕</button>
    <a href="#work">Work</a>
    <a href="#about">About</a>
    <a href="#services">Services</a>
    <a href="#contact">Contact</a>
  </nav>
</div>
<style>
  .fs-wrap { position: relative; height: 240px; max-width: 320px; border-radius: 16px; overflow: hidden; background: #0b1017; padding: 14px; }
  .fs-menu { position: absolute; inset: 0; background: #7dd3fc; color: #0b1017; display: flex; flex-direction: column; justify-content: center; gap: 10px; padding: 24px; opacity: 0; pointer-events: none; transition: opacity 0.25s; }
  .fs-menu.is-open { opacity: 1; pointer-events: auto; }
  .fs-menu a { font-size: 24px; font-weight: 900; color: inherit; text-decoration: none; }
  .fs-close { position: absolute; top: 14px; right: 14px; border: 0; background: transparent; font-size: 18px; cursor: pointer; }
</style>
<script>
  document.getElementById('fsOpen').onclick = () => document.getElementById('fsMenu').classList.add('is-open');
  document.getElementById('fsClose').onclick = () => document.getElementById('fsMenu').classList.remove('is-open');
</script>`,
  },
  {
    id: '01-command-search',
    themeId: '01-mobile-nav',
    number: '08',
    globalIndex: 8,
    titleKo: '커맨드 팔레트 검색',
    titleEn: 'Command search',
    shortDef: '키보드·터치 겸용 빠른 명령 검색기',
    descriptionKo:
      '메뉴가 방대한 SaaS·생산성 앱에서 Cmd/Ctrl+K 단축키 또는 검색 바를 눌러 화면 이동과 실행 명령을 즉시 필터링해 점프하는 패턴입니다.',
    uxGuide: [
      '상하 방향키와 Enter 키로 마우스 없이도 항목을 선택·실행할 수 있어야 합니다.',
      '검색어가 비어 있을 때는 최근 방문 페이지나 추천 액션을 먼저 노출합니다.',
      '단축키 힌트 배지(⌘K)를 함께 표시해 파워 유저의 학습 비용을 줄입니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 실시간 검색 필터링과 키보드 탐색을 지원하는 커맨드 팔레트 내비게이션(Command Search)을 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Search, Settings, Users, FolderPlus, FilePlus } from 'lucide-react';

const COMMANDS = [
  { id: 'set', label: '설정 열기', shortcut: 'G S', icon: Settings },
  { id: 'team', label: '팀원 초대하기', shortcut: 'I T', icon: Users },
  { id: 'proj', label: '프로젝트 공유', shortcut: 'S P', icon: FolderPlus },
  { id: 'file', label: '새 문서 만들기', shortcut: 'N F', icon: FilePlus },
];

export function CommandSearchPalette() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState('set');
  const filtered = COMMANDS.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="w-full max-w-sm rounded-2xl border border-slate-700 bg-[#111827] p-3 text-white shadow-2xl">
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2.5">
        <Search className="h-4 w-4 text-[#60A5FA]" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="명령 또는 페이지 검색..."
          className="w-full bg-transparent text-xs text-white placeholder-slate-400 focus:outline-none"
        />
        <kbd className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-400">⌘K</kbd>
      </div>
      <ul className="mt-2 space-y-1">
        {filtered.map(({ id, label, shortcut, icon: Icon }) => (
          <li key={id}>
            <button
              type="button"
              onClick={() => setSelected(id)}
              className={\`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs transition \${
                selected === id ? 'bg-[#3182F6]/25 text-[#60A5FA]' : 'text-slate-300 hover:bg-slate-800'
              }\`}
            >
              <span className="flex items-center gap-2">
                <Icon className="h-3.5 w-3.5" />
                {label}
              </span>
              <span className="text-[10px] text-slate-500">{shortcut}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}`,
    htmlCode: `<div class="cmd-box">
  <input id="cmdInput" class="cmd-input" placeholder="명령 검색 (예: 설정, 팀원)..." />
  <ul id="cmdList" class="cmd-list">
    <li data-label="설정 열기">설정 열기</li>
    <li data-label="팀원 초대하기">팀원 초대하기</li>
    <li data-label="새 문서 만들기">새 문서 만들기</li>
  </ul>
</div>
<style>
  .cmd-box { max-width: 320px; background: #111827; border: 1px solid #334155; border-radius: 14px; padding: 10px; color: #fff; }
  .cmd-input { width: 100%; border: 0; border-bottom: 1px solid #1e293b; background: transparent; color: #fff; padding: 6px 4px 10px; outline: none; font-size: 13px; }
  .cmd-list { list-style: none; padding: 6px 0 0; margin: 0; }
  .cmd-list li { padding: 7px 10px; border-radius: 8px; font-size: 12px; cursor: pointer; }
  .cmd-list li:hover { background: rgba(49,130,246,0.2); color: #60a5fa; }
</style>
<script>
  document.getElementById('cmdInput').oninput = (e) => {
    const q = e.target.value.toLowerCase();
    document.querySelectorAll('#cmdList li').forEach((li) => {
      li.style.display = li.dataset.label.toLowerCase().includes(q) ? 'block' : 'none';
    });
  };
</script>`,
  },

  // ===========================================================================
  // 02. 스크롤 애니메이션 8종 (02-scroll-anim, #9~#16)
  // ===========================================================================
  {
    id: '02-fade-up',
    themeId: '02-scroll-anim',
    number: '01',
    globalIndex: 9,
    titleKo: '페이드 업 등장',
    titleEn: 'Fade up',
    shortDef: '아래에서 위로 부드럽게 떠오르는 등장',
    descriptionKo:
      '카드가 스크롤 뷰포트에 진입할 때 16~24px 아래에서 제자리로 올라오며 투명도가 0에서 1로 전환되는 가장 보편적인 스크롤 리빌 패턴입니다.',
    uxGuide: [
      '이동 거리는 24px 이하, 시간은 450~600ms로 유지해 스크롤 속도를 방해하지 않게 합니다.',
      'IntersectionObserver `once: true`로 한 번 등장한 요소는 재숨김하지 않습니다.',
      '`prefers-reduced-motion` 환경에서는 즉시 opacity: 1 상태로 렌더링합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS + IntersectionObserver로 뷰포트 진입 시 카드가 아래에서 위로 부드럽게 떠오르는 Fade-up 스크롤 애니메이션을 만들어줘.',
    reactCode: `import { useEffect, useRef, useState } from 'react';

export function FadeUpScrollDemo() {
  const [visible, setVisible] = useState<Record<number, boolean>>({});
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number((entry.target as HTMLElement).dataset.idx);
          if (entry.isIntersecting) setVisible((prev) => ({ ...prev, [idx]: true }));
        });
      },
      { root, threshold: 0.25 },
    );
    root.querySelectorAll('[data-idx]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className="h-64 space-y-3 overflow-y-auto rounded-2xl bg-[#0B1017] p-4">
      {[1, 2, 3, 4, 5].map((item) => (
        <div
          key={item}
          data-idx={item}
          className={\`rounded-xl border border-slate-800 bg-[#151D2B] p-4 text-xs text-white transition-all duration-500 ease-out \${
            visible[item] ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
          }\`}
        >
          카드 섹션 #{item} — 스크롤로 아래 카드도 확인해보세요
        </div>
      ))}
    </div>
  );
}`,
    htmlCode: `<div class="scroll-box" id="fadeRoot">
  <div class="fade-card">섹션 01</div>
  <div class="fade-card">섹션 02</div>
  <div class="fade-card">섹션 03</div>
  <div class="fade-card">섹션 04</div>
</div>
<style>
  .scroll-box { height: 220px; overflow-y: auto; background: #0b1017; padding: 14px; border-radius: 16px; display: grid; gap: 12px; }
  .fade-card { padding: 18px; border-radius: 12px; background: #151d2b; color: #fff; opacity: 0; transform: translateY(18px); transition: all 0.5s ease-out; }
  .fade-card.is-in { opacity: 1; transform: translateY(0); }
</style>
<script>
  const root = document.getElementById('fadeRoot');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('is-in'); });
  }, { root, threshold: 0.2 });
  root.querySelectorAll('.fade-card').forEach((el) => io.observe(el));
</script>`,
  },
  {
    id: '02-parallax',
    themeId: '02-scroll-anim',
    number: '02',
    globalIndex: 10,
    titleKo: '패럴랙스 깊이감',
    titleEn: 'Parallax',
    shortDef: '레이어별 스크롤 속도 차이로 입체감 부여',
    descriptionKo:
      '배경 도형과 전경 카드의 스크롤 이동 속도를 다르게(예: 0.25x vs 0.6x) 설정해 2D 화면 안에 공간적 깊이감을 만드는 모션입니다.',
    uxGuide: [
      'top/left 속성 대신 GPU 가속되는 `transform: translate3d()`만 사용합니다.',
      '전경 텍스트 가독성이 흔들리지 않도록 속도 차이를 과도하게 주지 않습니다.',
      '모바일 저사양 기기에서는 감쇄 비율을 줄여 프레임 드랍을 막습니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 스크롤 위치에 따라 배경 오브젝트와 전경 카드가 다른 속도로 움직이는 패럴랙스(Parallax) 효과를 구현해줘.',
    reactCode: `import { useState } from 'react';

export function ParallaxScrollDemo() {
  const [scrollTop, setScrollTop] = useState(0);

  return (
    <div
      onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
      className="relative h-64 overflow-y-auto rounded-2xl bg-[#0B1017] p-4 text-white"
    >
      <div className="relative h-[440px]">
        <div
          style={{ transform: \`translate3d(0, \${scrollTop * 0.35}px, 0)\` }}
          className="pointer-events-none absolute right-4 top-4 h-24 w-24 rounded-full bg-[#3182F6]/30 blur-sm"
        />
        <div
          style={{ transform: \`translate3d(0, \${-scrollTop * 0.12}px, 0)\` }}
          className="relative z-10 mt-10 rounded-2xl border border-slate-700 bg-[#151D2B]/90 p-5"
        >
          <p className="text-xs font-bold text-[#60A5FA]">LAYER 01 · FOREGROUND</p>
          <p className="mt-1 text-sm font-extrabold">스크롤하면 배경 원이 천천히 따라옵니다</p>
        </div>
        <div className="mt-20 rounded-2xl border border-slate-800 bg-[#151D2B] p-5 text-xs text-slate-300">
          하단 콘텐츠 영역 (scrollTop: {Math.round(scrollTop)}px)
        </div>
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="px-box" id="pxBox">
  <div class="px-inner">
    <div class="px-orb" id="pxOrb"></div>
    <div class="px-card">패럴랙스 전경 카드</div>
  </div>
</div>
<style>
  .px-box { height: 220px; overflow-y: auto; background: #0b1017; border-radius: 16px; padding: 16px; color: #fff; }
  .px-inner { position: relative; height: 420px; }
  .px-orb { position: absolute; right: 20px; top: 16px; width: 84px; height: 84px; border-radius: 999px; background: rgba(49,130,246,0.35); }
  .px-card { position: relative; z-index: 1; margin-top: 40px; padding: 20px; border-radius: 14px; background: #151d2b; }
</style>
<script>
  const box = document.getElementById('pxBox');
  const orb = document.getElementById('pxOrb');
  box.onscroll = () => { orb.style.transform = \`translate3d(0, \${box.scrollTop * 0.35}px, 0)\`; };
</script>`,
  },
  {
    id: '02-sticky',
    themeId: '02-scroll-anim',
    number: '03',
    globalIndex: 11,
    titleKo: '스티키 고정 섹션',
    titleEn: 'Sticky',
    shortDef: '스크롤 중 핵심 카드가 상단에 고정',
    descriptionKo:
      '긴 스토리텔링이나 기능 소개 섹션에서 핵심 비주얼 카드를 `position: sticky`로 고정하고, 옆이나 아래의 설명 단계만 스크롤에 맞춰 교체하는 패턴입니다.',
    uxGuide: [
      '부모 컨테이너에 `overflow: hidden`이 있으면 `position: sticky`가 작동하지 않으므로 `overflow-clip`을 사용합니다.',
      '스티키 영역에 현재 단계(1/3, 2/3) 인디케이터를 함께 노출하면 진행 맥락이 명확해집니다.',
      '고정 높이가 뷰포트를 초과하지 않게 설계합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 position: sticky를 활용해 스크롤 진행도에 따라 카드 내부 피처가 1→2→3단계로 전환되는 섹션을 만들어줘.',
    reactCode: `import { useState } from 'react';

const STEPS = [
  { title: 'Secure Vault', desc: '엔드투엔드 암호화로 데이터를 보호합니다.' },
  { title: 'Instant Sync', desc: '모든 기기에서 0.1초 내로 동기화됩니다.' },
  { title: 'Smart Insights', desc: '사용 패턴을 자동으로 요약해줍니다.' },
];

export function StickyFeatureScroll() {
  const [step, setStep] = useState(0);

  return (
    <div
      onScroll={(e) => {
        const ratio = e.currentTarget.scrollTop / Math.max(1, e.currentTarget.scrollHeight - e.currentTarget.clientHeight);
        setStep(Math.min(2, Math.floor(ratio * 3)));
      }}
      className="h-64 overflow-y-auto rounded-2xl bg-[#0B1017] p-4 text-white"
    >
      <div className="h-[520px]">
        <div className="sticky top-2 rounded-2xl border border-slate-700 bg-[#151D2B] p-4">
          <div className="mb-2 flex items-center justify-between text-[11px] text-[#60A5FA]">
            <span>FEATURES</span>
            <span>0{step + 1} / 03</span>
          </div>
          <h4 className="text-base font-extrabold">{STEPS[step].title}</h4>
          <p className="mt-1 text-xs text-slate-300">{STEPS[step].desc}</p>
        </div>
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="sticky-scroll" id="stickyBox">
  <div class="sticky-track">
    <div class="sticky-card">
      <div id="stickyStep">01 / 03</div>
      <h4 id="stickyTitle">Secure Vault</h4>
    </div>
  </div>
</div>
<style>
  .sticky-scroll { height: 220px; overflow-y: auto; background: #0b1017; border-radius: 16px; padding: 14px; color: #fff; }
  .sticky-track { height: 480px; }
  .sticky-card { position: sticky; top: 8px; padding: 18px; border-radius: 14px; background: #151d2b; border: 1px solid #334155; }
</style>
<script>
  const sBox = document.getElementById('stickyBox');
  const titles = ['Secure Vault', 'Instant Sync', 'Smart Insights'];
  sBox.onscroll = () => {
    const r = sBox.scrollTop / (sBox.scrollHeight - sBox.clientHeight);
    const idx = Math.min(2, Math.floor(r * 3));
    document.getElementById('stickyStep').textContent = \`0\${idx + 1} / 03\`;
    document.getElementById('stickyTitle').textContent = titles[idx];
  };
</script>`,
  },
  {
    id: '02-horizontal',
    themeId: '02-scroll-anim',
    number: '04',
    globalIndex: 12,
    titleKo: '가로 스크롤 트랙',
    titleEn: 'Horizontal',
    shortDef: '스냅과 진행 바를 갖춘 가로 카드 트랙',
    descriptionKo:
      '케이스 스터디나 추천 상품 카드를 좌우 스냅(`scroll-snap-type: x mandatory`)으로 넘기고 하단 미니 진행 바에 스크롤 비율을 반영합니다.',
    uxGuide: [
      '다음 카드가 오른쪽 끝에 살짝 걸치도록(Peek) 너비를 75~82%로 설정해 가로 스크롤 가능성을 암시합니다.',
      '하단에 작은 트랙 바나 화살표 버튼을 함께 제공해 데스크톱 마우스 사용자도 쉽게 넘기게 합니다.',
      '`snap-start`로 카드가 화면 좌측 여백과 깔끔하게 정렬되게 합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 scroll-snap-x와 실시간 스크롤 진행률 바가 연동된 가로 스크롤 카드 트랙을 만들어줘.',
    reactCode: `import { useState } from 'react';

const CASES = [
  { title: 'Fintech Redesign', metric: '+42% 전환율' },
  { title: 'AI Copilot App', metric: '1.8s 응답' },
  { title: 'Commerce Design', metric: '99.4% 만족' },
];

export function HorizontalScrollTrack() {
  const [progress, setProgress] = useState(0);

  return (
    <div className="w-full max-w-sm rounded-2xl bg-[#0B1017] p-4 text-white">
      <p className="mb-3 text-xs font-bold text-slate-300">Case Studies</p>
      <div
        onScroll={(e) => {
          const max = e.currentTarget.scrollWidth - e.currentTarget.clientWidth;
          setProgress(max > 0 ? (e.currentTarget.scrollLeft / max) * 100 : 0);
        }}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3"
      >
        {CASES.map((item) => (
          <div
            key={item.title}
            className="w-56 shrink-0 snap-start rounded-2xl border border-slate-700 bg-[#151D2B] p-4"
          >
            <div className="mb-3 h-20 rounded-xl bg-gradient-to-br from-[#3182F6] to-[#7DD3FC]" />
            <p className="text-xs font-extrabold">{item.title}</p>
            <p className="text-[11px] text-[#60A5FA]">{item.metric}</p>
          </div>
        ))}
      </div>
      <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-slate-800">
        <div className="h-full bg-[#3182F6] transition-all" style={{ width: \`\${Math.max(20, progress)}%\` }} />
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="h-track" id="hTrack">
  <div class="h-card">Case 01</div>
  <div class="h-card">Case 02</div>
  <div class="h-card">Case 03</div>
</div>
<div class="h-bar"><span id="hFill"></span></div>
<style>
  .h-track { display: flex; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; max-width: 320px; padding-bottom: 10px; }
  .h-card { min-width: 210px; height: 120px; scroll-snap-align: start; border-radius: 14px; background: #151d2b; color: #fff; padding: 16px; }
  .h-bar { height: 4px; max-width: 320px; background: #1e293b; border-radius: 99px; overflow: hidden; }
  .h-bar span { display: block; height: 100%; width: 25%; background: #3182f6; }
</style>
<script>
  const t = document.getElementById('hTrack');
  t.onscroll = () => {
    const pct = (t.scrollLeft / (t.scrollWidth - t.clientWidth)) * 100;
    document.getElementById('hFill').style.width = Math.max(25, pct) + '%';
  };
</script>`,
  },
  {
    id: '02-scale-in',
    themeId: '02-scroll-anim',
    number: '05',
    globalIndex: 13,
    titleKo: '스케일 인 확대',
    titleEn: 'Scale in',
    shortDef: '스크롤에 따라 0.85 → 1.0으로 커지는 히어로',
    descriptionKo:
      '새 컬렉션이나 제품 쇼케이스 이미지가 스크롤 비율에 맞춰 축소 상태에서 꽉 찬 풀 스케일로 확장되는 시네마틱 모션입니다.',
    uxGuide: [
      '초기 축소 비율은 0.84~0.9 사이로 제한해 요소가 너무 작아 보이지 않게 합니다.',
      '모서리 라운딩(`border-radius`)을 스케일과 반비례하게 줄이면 화면을 채우는 쾌감이 극대화됩니다.',
      'CSS `transform: scale()`만 애니메이션해 레이아웃 리플로우를 유발하지 않습니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 스크롤 진행률에 따라 쇼케이스 카드가 0.85배에서 1배로 부드럽게 확대되는 Scale-in 모션을 만들어줘.',
    reactCode: `import { useState } from 'react';

export function ScaleInScrollDemo() {
  const [ratio, setRatio] = useState(0);
  const scale = 0.84 + ratio * 0.16;

  return (
    <div
      onScroll={(e) => {
        const el = e.currentTarget;
        setRatio(Math.min(1, el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight)));
      }}
      className="h-64 overflow-y-auto rounded-2xl bg-[#0B1017] p-4 text-white"
    >
      <div className="h-[420px]">
        <p className="mb-3 text-xs font-bold text-slate-400">아래로 스크롤해보세요</p>
        <div
          style={{ transform: \`scale(\${scale})\` }}
          className="sticky top-6 flex h-44 origin-center flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-[#38BDF8] to-[#3182F6] p-6 text-center text-[#0B1017] shadow-xl transition-transform duration-75"
        >
          <span className="text-[11px] font-black uppercase tracking-wider">New Collection</span>
          <span className="mt-1 text-xl font-black">Scale {(scale * 100).toFixed(0)}%</span>
        </div>
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="sc-box" id="scBox">
  <div class="sc-track">
    <div class="sc-hero" id="scHero">New Collection</div>
  </div>
</div>
<style>
  .sc-box { height: 220px; overflow-y: auto; background: #0b1017; border-radius: 16px; padding: 14px; }
  .sc-track { height: 420px; }
  .sc-hero { position: sticky; top: 20px; height: 150px; border-radius: 20px; background: #7dd3fc; display: grid; place-items: center; font-weight: 900; transform: scale(0.84); }
</style>
<script>
  const scBox = document.getElementById('scBox');
  scBox.onscroll = () => {
    const r = Math.min(1, scBox.scrollTop / (scBox.scrollHeight - scBox.clientHeight));
    document.getElementById('scHero').style.transform = \`scale(\${0.84 + r * 0.16})\`;
  };
</script>`,
  },
  {
    id: '02-text-reveal',
    themeId: '02-scroll-anim',
    number: '06',
    globalIndex: 14,
    titleKo: '스크롤 텍스트 리빌',
    titleEn: 'Text reveal',
    shortDef: '문장의 단어가 스크롤에 맞춰 하나씩 점등',
    descriptionKo:
      '긴 선언문이나 브랜드 메시지가 흐릿한 회색(opacity 0.2) 상태로 대기하다가 스크롤 진행도에 따라 단어 단위로 선명하게 점등되는 패턴입니다.',
    uxGuide: [
      '초기 흐린 상태의 대비도 최소 25% 이상 유지해 전체 글의 길이를 예측할 수 있게 합니다.',
      '단어별 전환에 짧은 opacity transition(150ms)을 주면 스크롤 틱이 부드럽게 연결됩니다.',
      '핵심 문단 1~2개에만 사용해 피로감을 방지합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 스크롤 비율에 따라 문장의 각 단어가 흐릿한 상태에서 선명한 화이트로 차례로 점등되는 텍스트 리빌을 구현해줘.',
    reactCode: `import { useState } from 'react';

const WORDS =
  '좋은 디자인은 보이기보다 느껴질 때 완성됩니다. 스크롤에 맞춰 문장이 또렷하게 살아납니다.'.split(' ');

export function ScrollTextReveal() {
  const [progress, setProgress] = useState(0.25);

  return (
    <div
      onScroll={(e) => {
        const el = e.currentTarget;
        setProgress(Math.min(1, 0.15 + el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight)));
      }}
      className="h-64 overflow-y-auto rounded-2xl bg-[#0B1017] p-5 text-white"
    >
      <div className="h-[420px]">
        <p className="sticky top-6 flex flex-wrap gap-x-1.5 gap-y-1 text-base font-extrabold leading-relaxed">
          {WORDS.map((word, idx) => {
            const active = idx / WORDS.length <= progress;
            return (
              <span
                key={idx}
                className={\`transition-opacity duration-200 \${active ? 'opacity-100 text-white' : 'opacity-20 text-slate-400'}\`}
              >
                {word}
              </span>
            );
          })}
        </p>
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="tr-box" id="trBox">
  <div class="tr-track">
    <p class="tr-text" id="trText"></p>
  </div>
</div>
<style>
  .tr-box { height: 210px; overflow-y: auto; background: #0b1017; border-radius: 16px; padding: 16px; color: #fff; }
  .tr-track { height: 380px; }
  .tr-text { position: sticky; top: 16px; font-weight: 800; line-height: 1.7; }
  .tr-word { opacity: 0.2; transition: opacity 0.2s; margin-right: 5px; display: inline-block; }
  .tr-word.is-lit { opacity: 1; }
</style>
<script>
  const words = '좋은 디자인은 스크롤에 맞춰 한 단어씩 선명해집니다.'.split(' ');
  const p = document.getElementById('trText');
  p.innerHTML = words.map((w) => \`<span class="tr-word">\${w}</span>\`).join('');
  const spans = p.querySelectorAll('.tr-word');
  const box = document.getElementById('trBox');
  box.onscroll = () => {
    const r = Math.min(1, 0.2 + box.scrollTop / (box.scrollHeight - box.clientHeight));
    spans.forEach((s, i) => s.classList.toggle('is-lit', i / spans.length <= r));
  };
</script>`,
  },
  {
    id: '02-stagger',
    themeId: '02-scroll-anim',
    number: '07',
    globalIndex: 15,
    titleKo: '스태거 순차 격자',
    titleEn: 'Stagger',
    shortDef: '대시보드 타일이 파도처럼 순차 등장',
    descriptionKo:
      '여러 개의 메트릭 타일이나 갤러리 카드가 동시에 딱딱하게 뜨지 않고, 인덱스별 지연 시간(50ms 간격)을 두고 물결처럼 등장하는 효과입니다.',
    uxGuide: [
      '개별 지연 시간은 40~70ms로 짧게 설정해 마지막 카드까지 총 0.5초 내외에 완료되게 합니다.',
      '다시 재생 버튼을 제공하거나 스크롤 진입 시 1회만 재생합니다.',
      '스켈레톤에서 실데이터로 전환될 때도 스태거를 적용하면 완성도가 높아집니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 6개의 대시보드 KPI 타일이 60ms 간격의 스태거 지연으로 순차 등장하는 Stagger Grid 컴포넌트를 작성해줘.',
    reactCode: `import { useEffect, useState } from 'react';

const METRICS = ['12%', '19%', '28%', '33%', '60%', '67%'];

export function StaggerGridDemo() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setShown(true), 60);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div className="w-full max-w-sm rounded-2xl bg-[#0B1017] p-4 text-white">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-bold">Dashboard</span>
        <button
          type="button"
          onClick={() => {
            setShown(false);
            window.setTimeout(() => setShown(true), 60);
          }}
          className="text-[11px] font-semibold text-[#60A5FA]"
        >
          다시 재생
        </button>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        {METRICS.map((val, idx) => (
          <div
            key={val}
            style={{ transitionDelay: \`\${idx * 65}ms\` }}
            className={\`rounded-xl border border-slate-800 bg-[#151D2B] p-3 transition-all duration-400 \${
              shown ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-3 scale-95 opacity-0'
            }\`}
          >
            <div className="mb-2 h-2.5 w-2.5 rounded bg-[#60A5FA]" />
            <p className="text-sm font-black">{val}</p>
          </div>
        ))}
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="stagger-grid" id="stGrid">
  <div class="st-item" style="transition-delay:0ms">12%</div>
  <div class="st-item" style="transition-delay:60ms">19%</div>
  <div class="st-item" style="transition-delay:120ms">28%</div>
  <div class="st-item" style="transition-delay:180ms">33%</div>
</div>
<style>
  .stagger-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; max-width: 280px; }
  .st-item { padding: 16px; border-radius: 12px; background: #151d2b; color: #fff; font-weight: 800; opacity: 0; transform: translateY(12px); transition: all 0.35s ease; }
  .stagger-grid.is-in .st-item { opacity: 1; transform: translateY(0); }
</style>
<script>
  requestAnimationFrame(() => document.getElementById('stGrid').classList.add('is-in'));
</script>`,
  },
  {
    id: '02-progress-bar',
    themeId: '02-scroll-anim',
    number: '08',
    globalIndex: 16,
    titleKo: '읽기 진행 바',
    titleEn: 'Progress bar',
    shortDef: '아티클 스크롤 위치를 상단 게이지로 표시',
    descriptionKo:
      '블로그 글, 기술 문서, 약관 화면 상단에 3px 두께의 진행 바를 고정해 사용자가 현재 몇 %까지 읽었는지 즉시 파악하게 합니다.',
    uxGuide: [
      'width 대신 `transform: scaleX()`를 `origin-left`로 쓰면 60fps 성능을 유지할 수 있습니다.',
      '진행 바 높이는 2~4px로 얇게 유지해 본문 상단 콘텐츠를 가리지 않게 합니다.',
      '스크롤 가능한 높이가 0일 때는 0으로 방어 처리(NaN 방지)합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 아티클 컨테이너 스크롤 비율을 상단 고정 3px 프로그레스 바(scaleX)에 실시간 반영해줘.',
    reactCode: `import { useState } from 'react';

export function ReadingProgressBar() {
  const [ratio, setRatio] = useState(0);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1017] text-white">
      <div className="h-1 w-full bg-slate-800">
        <div
          className="h-full origin-left bg-[#60A5FA] transition-transform duration-75"
          style={{ transform: \`scaleX(\${ratio})\` }}
        />
      </div>
      <div
        onScroll={(e) => {
          const el = e.currentTarget;
          const max = el.scrollHeight - el.clientHeight;
          setRatio(max > 0 ? Math.min(1, el.scrollTop / max) : 0);
        }}
        className="h-56 space-y-3 overflow-y-auto p-4 text-xs leading-relaxed text-slate-300"
      >
        <p className="font-bold text-white">스크롤 읽기 진행률: {Math.round(ratio * 100)}%</p>
        {Array.from({ length: 8 }, (_, i) => (
          <p key={i}>
            문단 {i + 1}: 긴 아티클이나 디자인 시스템 문서를 읽을 때 상단 진행 바는 사용자의 남은 분량을 직관적으로 알려줍니다.
          </p>
        ))}
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="read-wrap">
  <div class="read-track"><div class="read-bar" id="readBar"></div></div>
  <div class="read-body" id="readBody">
    <p>문단 1 · 스크롤하면 상단 바가 채워집니다.</p><p>문단 2</p><p>문단 3</p><p>문단 4</p><p>문단 5</p><p>문단 6</p>
  </div>
</div>
<style>
  .read-wrap { max-width: 320px; border-radius: 14px; overflow: hidden; background: #0b1017; color: #cbd5e1; }
  .read-track { height: 3px; background: #1e293b; }
  .read-bar { height: 100%; background: #60a5fa; transform-origin: left; transform: scaleX(0); }
  .read-body { height: 180px; overflow-y: auto; padding: 14px; font-size: 13px; }
</style>
<script>
  const rb = document.getElementById('readBody');
  rb.onscroll = () => {
    const r = rb.scrollTop / Math.max(1, rb.scrollHeight - rb.clientHeight);
    document.getElementById('readBar').style.transform = \`scaleX(\${r})\`;
  };
</script>`,
  },

  // ===========================================================================
  // 03. 하단 내비게이션 디자인 Pt.1 (03-bottom-nav-1, #17~#24)
  // ===========================================================================
  {
    id: '03-sliding-bar',
    themeId: '03-bottom-nav-1',
    number: '01',
    globalIndex: 17,
    titleKo: '슬라이딩 인디케이터 바',
    titleEn: 'Sliding bar',
    shortDef: '상단 막대가 활성 탭 위로 슬라이드',
    descriptionKo:
      '하단 탭 바의 윗변을 따라 얇은 하이라이트 바가 부드럽게 미끄러지며 현재 활성화된 탭을 직관적으로 가리키는 클래식한 모션입니다.',
    uxGuide: [
      '인디케이터 바의 너비는 탭 너비의 40~50%로 두어 여백 균형을 맞춥니다.',
      '`cubic-bezier(0.22, 1, 0.36, 1)` 이징으로 빠르게 도착해 부드럽게 멈추게 합니다.',
      '탭 아이콘 색상도 바 이동과 동시에 동기화합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 하단 탭 바 상단에 활성 탭 위치로 미끄러지는 슬라이딩 바 인디케이터를 구현해줘.',
    reactCode: `import { useState } from 'react';
import { Home, Search, Bookmark, User } from 'lucide-react';

const TABS = [
  { label: 'Home', icon: Home },
  { label: 'Search', icon: Search },
  { label: 'Saved', icon: Bookmark },
  { label: 'Profile', icon: User },
];

export function SlidingIndicatorBottomNav() {
  const [idx, setIdx] = useState(2);

  return (
    <nav className="relative mx-auto grid w-full max-w-sm grid-cols-4 rounded-2xl border border-slate-800 bg-[#0F141D] py-2">
      <span
        className="absolute top-0 left-0 h-0.5 w-1/4 transition-transform duration-300 ease-out"
        style={{ transform: \`translateX(\${idx * 100}%)\` }}
      >
        <span className="mx-auto block h-full w-8 rounded-full bg-[#60A5FA]" />
      </span>
      {TABS.map(({ label, icon: Icon }, i) => (
        <button
          key={label}
          type="button"
          onClick={() => setIdx(i)}
          className={\`flex flex-col items-center gap-1 py-1 text-[11px] font-semibold \${
            idx === i ? 'text-[#60A5FA]' : 'text-slate-400'
          }\`}
        >
          <Icon className="h-4 w-4" />
          {label}
        </button>
      ))}
    </nav>
  );
}`,
    htmlCode: `<nav class="sb-nav">
  <span class="sb-bar" id="sbBar"></span>
  <button class="sb-tab" data-i="0">Home</button>
  <button class="sb-tab" data-i="1">Search</button>
  <button class="sb-tab is-active" data-i="2">Saved</button>
  <button class="sb-tab" data-i="3">Profile</button>
</nav>
<style>
  .sb-nav { position: relative; display: grid; grid-template-columns: repeat(4,1fr); background: #0f141d; border-radius: 14px; padding: 10px 0; max-width: 340px; }
  .sb-bar { position: absolute; top: 0; left: 0; width: 25%; height: 2px; background: #60a5fa; transform: translateX(200%); transition: transform 0.25s ease; }
  .sb-tab { border: 0; background: transparent; color: #94a3b8; font-size: 12px; cursor: pointer; }
  .sb-tab.is-active { color: #60a5fa; font-weight: 700; }
</style>
<script>
  document.querySelectorAll('.sb-tab').forEach((b) => {
    b.onclick = () => {
      document.querySelectorAll('.sb-tab').forEach((x) => x.classList.remove('is-active'));
      b.classList.add('is-active');
      document.getElementById('sbBar').style.transform = \`translateX(\${Number(b.dataset.i) * 100}%)\`;
    };
  });
</script>`,
  },
  {
    id: '03-expanding',
    themeId: '03-bottom-nav-1',
    number: '02',
    globalIndex: 18,
    titleKo: '확장형 라벨 탭',
    titleEn: 'Expanding',
    shortDef: '선택된 탭만 알약형으로 펼쳐지며 라벨 노출',
    descriptionKo:
      '비활성 탭은 아이콘만 깔끔하게 보여주고, 사용자가 선택한 활성 탭만 가로로 부드럽게 확장되며 라벨과 배경 캡슐이 나타나는 모션입니다.',
    uxGuide: [
      '확장 전환 시 다른 아이콘이 급격히 밀리지 않도록 `gap`과 `padding` 비율을 조율합니다.',
      '텍스트는 `whitespace-nowrap`으로 설정해 확장 도중 글자가 줄바꿈되지 않게 합니다.',
      '4개 이하의 탭에서 가장 안정적으로 동작합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 비활성 탭은 아이콘만, 활성 탭만 캡슐 형태로 넓어지며 라벨이 나타나는 Expanding Bottom Nav를 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Home, Search, Bookmark, User } from 'lucide-react';

const ITEMS = [
  { id: 'home', label: '홈', icon: Home },
  { id: 'search', label: '탐색', icon: Search },
  { id: 'saved', label: '저장', icon: Bookmark },
  { id: 'user', label: '프로필', icon: User },
];

export function ExpandingBottomNav() {
  const [active, setActive] = useState('saved');

  return (
    <nav className="mx-auto flex w-full max-w-sm items-center justify-between rounded-2xl border border-slate-800 bg-[#0F141D] px-3 py-2">
      {ITEMS.map(({ id, label, icon: Icon }) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => setActive(id)}
            className={\`flex items-center gap-2 overflow-hidden rounded-full py-2 transition-all duration-300 \${
              isActive ? 'bg-[#3182F6]/20 px-4 text-[#60A5FA]' : 'px-3 text-slate-400 hover:text-white'
            }\`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span className={\`whitespace-nowrap text-xs font-bold transition-all duration-300 \${isActive ? 'max-w-20 opacity-100' : 'max-w-0 opacity-0'}\`}>
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}`,
    htmlCode: `<nav class="exp-nav">
  <button class="exp-btn"><span>🏠</span><em>홈</em></button>
  <button class="exp-btn"><span>🔍</span><em>탐색</em></button>
  <button class="exp-btn is-active"><span>🔖</span><em>저장</em></button>
  <button class="exp-btn"><span>👤</span><em>마이</em></button>
</nav>
<style>
  .exp-nav { display: flex; justify-content: space-between; background: #0f141d; padding: 8px 12px; border-radius: 16px; max-width: 340px; }
  .exp-btn { display: flex; align-items: center; gap: 6px; border: 0; background: transparent; color: #94a3b8; padding: 8px 10px; border-radius: 999px; cursor: pointer; transition: all 0.28s ease; }
  .exp-btn em { font-style: normal; font-size: 12px; font-weight: 700; max-width: 0; overflow: hidden; opacity: 0; transition: all 0.28s ease; white-space: nowrap; }
  .exp-btn.is-active { background: rgba(49,130,246,0.2); color: #60a5fa; padding: 8px 14px; }
  .exp-btn.is-active em { max-width: 60px; opacity: 1; }
</style>
<script>
  document.querySelectorAll('.exp-btn').forEach((b) => {
    b.onclick = () => {
      document.querySelectorAll('.exp-btn').forEach((x) => x.classList.remove('is-active'));
      b.classList.add('is-active');
    };
  });
</script>`,
  },
  {
    id: '03-center-button',
    themeId: '03-bottom-nav-1',
    number: '03',
    globalIndex: 19,
    titleKo: '중앙 액션 버튼',
    titleEn: 'Center button',
    shortDef: '중앙 + 버튼에서 부채꼴 퀵 액션 전개',
    descriptionKo:
      '하단 내비게이션 정중앙에 강조된 원형 `+` 버튼을 두고, 탭하면 좌·상·우 부채꼴 위치로 빠른 실행 아이콘이 펼쳐지는 패턴입니다.',
    uxGuide: [
      '좌우 탭 개수를 대칭(2+중앙+2)으로 배치해 시각적 균형을 잡습니다.',
      '중앙 버튼은 Primary 컬러(#3182F6 또는 #60A5FA)로 위계를 명확히 분리합니다.',
      '팝업 액션이 열리면 배경을 살짝 어둡게 눌러 집중도를 높입니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 하단 내비게이션 중앙의 원형 + 버튼을 누르면 3개의 퀵 액션이 부채꼴로 펼쳐지는 Center Button 독을 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Home, Compass, Plus, Bell, User, Camera, FileText, Mic } from 'lucide-react';

export function CenterActionBottomNav() {
  const [open, setOpen] = useState(true);

  return (
    <div className="relative flex h-56 w-full max-w-sm flex-col justify-end rounded-2xl bg-[#0B1017] p-3 text-white">
      <div className="relative flex items-center justify-around rounded-2xl border border-slate-800 bg-[#0F141D] py-2.5">
        <button type="button" className="p-2 text-slate-400 hover:text-white"><Home className="h-4 w-4" /></button>
        <button type="button" className="p-2 text-slate-400 hover:text-white"><Compass className="h-4 w-4" /></button>
        <div className="relative flex items-center justify-center">
          {[
            { icon: Camera, x: '-translate-x-14 -translate-y-12' },
            { icon: FileText, x: 'translate-x-0 -translate-y-16' },
            { icon: Mic, x: 'translate-x-14 -translate-y-12' },
          ].map(({ icon: Icon, x }, idx) => (
            <button
              key={idx}
              type="button"
              className={\`absolute flex h-9 w-9 items-center justify-center rounded-full bg-[#1E293B] text-[#60A5FA] shadow-md transition-all duration-300 \${
                open ? \`\${x} scale-100 opacity-100\` : 'pointer-events-none translate-x-0 translate-y-0 scale-50 opacity-0'
              }\`}
            >
              <Icon className="h-4 w-4" />
            </button>
          ))}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#60A5FA] text-[#0B1017] shadow-lg transition-transform"
          >
            <Plus className={\`h-5 w-5 transition-transform \${open ? 'rotate-45' : ''}\`} />
          </button>
        </div>
        <button type="button" className="p-2 text-slate-400 hover:text-white"><Bell className="h-4 w-4" /></button>
        <button type="button" className="p-2 text-slate-400 hover:text-white"><User className="h-4 w-4" /></button>
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="cb-wrap">
  <div class="cb-arc is-open" id="cbArc">
    <button style="transform:translate(-48px,-46px)">📷</button>
    <button style="transform:translate(0,-62px)">📝</button>
    <button style="transform:translate(48px,-46px)">🎤</button>
  </div>
  <button class="cb-main" id="cbMain">+</button>
</div>
<style>
  .cb-wrap { position: relative; height: 150px; display: flex; align-items: flex-end; justify-content: center; background: #0b1017; border-radius: 16px; padding-bottom: 14px; }
  .cb-main { position: relative; z-index: 2; width: 44px; height: 44px; border-radius: 999px; border: 0; background: #60a5fa; color: #0b1017; font-size: 22px; font-weight: 900; cursor: pointer; }
  .cb-arc button { position: absolute; left: 50%; bottom: 18px; margin-left: -17px; width: 34px; height: 34px; border-radius: 999px; border: 0; background: #1e293b; color: #fff; transition: all 0.25s; }
  .cb-arc:not(.is-open) button { transform: translate(0,0) scale(0.4) !important; opacity: 0; pointer-events: none; }
</style>
<script>
  document.getElementById('cbMain').onclick = () => document.getElementById('cbArc').classList.toggle('is-open');
</script>`,
  },
  {
    id: '03-floating',
    themeId: '03-bottom-nav-1',
    number: '04',
    globalIndex: 20,
    titleKo: '플로팅 독',
    titleEn: 'Floating',
    shortDef: '글래스 블러가 적용된 다크 플로팅 독',
    descriptionKo:
      '반투명 다크 배경에 `backdrop-blur`를 적용해 스크롤되는 카드 위로 떠 있으면서도 하단 콘텐츠의 컬러감이 은은하게 비치는 글래스 독입니다.',
    uxGuide: [
      '반투명 배경 뒤로 밝은 카드가 지나갈 때도 아이콘이 묻히지 않게 얇은 테두리(`border-white/15`)를 더합니다.',
      '활성 아이콘에는 밝은 원형 스포트라이트 배경을 주어 시선을 고정합니다.',
      '스크롤 영역 최하단에 `pb-20` 여백을 추가합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 backdrop-blur-md와 반투명 다크 표면을 가진 글래스 플로팅 하단 독(Floating Dock)을 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Home, Compass, ShoppingBag, User } from 'lucide-react';

const DOCK = [Home, Compass, ShoppingBag, User];

export function GlassFloatingDock() {
  const [active, setActive] = useState(3);

  return (
    <div className="relative h-52 w-full max-w-sm overflow-hidden rounded-2xl bg-gradient-to-b from-[#0B1017] to-[#1E3A5F] p-4">
      <div className="space-y-2.5">
        <div className="h-16 rounded-xl bg-white/10" />
        <div className="h-16 rounded-xl bg-gradient-to-r from-[#38BDF8]/60 to-[#3182F6]/60" />
      </div>
      <nav className="absolute inset-x-4 bottom-3 flex items-center justify-around rounded-full border border-white/15 bg-[#0F172A]/80 px-2 py-1.5 backdrop-blur-md shadow-xl">
        {DOCK.map((Icon, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActive(i)}
            className={\`flex h-9 w-9 items-center justify-center rounded-full transition-all \${
              active === i ? 'bg-[#7DD3FC] text-[#0B1017]' : 'text-slate-300 hover:text-white'
            }\`}
          >
            <Icon className="h-4 w-4" />
          </button>
        ))}
      </nav>
    </div>
  );
}`,
    htmlCode: `<nav class="glass-dock">
  <button class="gd-btn">⌂</button>
  <button class="gd-btn">🧭</button>
  <button class="gd-btn">🛍</button>
  <button class="gd-btn is-active">👤</button>
</nav>
<style>
  .glass-dock { display: flex; justify-content: space-around; max-width: 300px; padding: 6px; border-radius: 999px; background: rgba(15,23,42,0.78); backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.16); }
  .gd-btn { width: 36px; height: 36px; border-radius: 999px; border: 0; background: transparent; color: #cbd5e1; cursor: pointer; }
  .gd-btn.is-active { background: #7dd3fc; color: #0b1017; }
</style>`,
  },
  {
    id: '03-hide-on-scroll',
    themeId: '03-bottom-nav-1',
    number: '05',
    globalIndex: 21,
    titleKo: '스크롤 시 자동 숨김',
    titleEn: 'Hide on scroll',
    shortDef: '아래로 스크롤하면 숨고 위로 올리면 복귀',
    descriptionKo:
      '피드 탐색 중 아래로 스크롤할 때는 하단 바를 화면 아래로 숨겨 열람 면적을 넓히고, 조금이라도 위로 스크롤하면 즉시 되돌리는 패턴입니다.',
    uxGuide: [
      '미세한 터치 떨림에 깜빡이지 않도록 최소 스크롤 임계값(예: 6px)을 둡니다.',
      '최상단(scrollTop < 12)에 도달하면 항상 노출 상태를 복원합니다.',
      '200~250ms `translateY(100%)` 전환으로 자연스럽게 숨깁니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 스크롤 방향(Down=숨김, Up=노출)을 감지해 하단 탭 바가 자동으로 나타나고 사라지는 Hide-on-scroll 내비게이션을 구현해줘.',
    reactCode: `import { useRef, useState } from 'react';
import { Home, Search, User } from 'lucide-react';

export function HideOnScrollBottomNav() {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  return (
    <div className="relative h-60 w-full max-w-sm overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1017] text-white">
      <div
        onScroll={(e) => {
          const y = e.currentTarget.scrollTop;
          if (y < 10) setHidden(false);
          else if (y - lastY.current > 6) setHidden(true);
          else if (lastY.current - y > 6) setHidden(false);
          lastY.current = y;
        }}
        className="h-full space-y-2.5 overflow-y-auto p-3 pb-16"
      >
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="rounded-xl bg-[#151D2B] p-3 text-xs">
            피드 아이템 #{n} — 아래로 내리면 탭 바가 숨겨집니다
          </div>
        ))}
      </div>
      <nav
        className={\`absolute inset-x-0 bottom-0 flex justify-around border-t border-slate-800 bg-[#0F141D]/95 py-2.5 transition-transform duration-200 \${
          hidden ? 'translate-y-full' : 'translate-y-0'
        }\`}
      >
        <Home className="h-4 w-4 text-[#60A5FA]" />
        <Search className="h-4 w-4 text-slate-400" />
        <User className="h-4 w-4 text-slate-400" />
      </nav>
    </div>
  );
}`,
    htmlCode: `<div class="hos-wrap">
  <div class="hos-list" id="hosList">
    <div class="hos-item">피드 1</div><div class="hos-item">피드 2</div><div class="hos-item">피드 3</div><div class="hos-item">피드 4</div><div class="hos-item">피드 5</div>
  </div>
  <nav class="hos-bar" id="hosBar">홈 · 검색 · 마이</nav>
</div>
<style>
  .hos-wrap { position: relative; height: 210px; max-width: 300px; overflow: hidden; border-radius: 14px; background: #0b1017; color: #fff; }
  .hos-list { height: 100%; overflow-y: auto; padding: 12px 12px 56px; display: grid; gap: 8px; }
  .hos-item { padding: 16px; background: #151d2b; border-radius: 10px; font-size: 12px; }
  .hos-bar { position: absolute; inset: auto 0 0 0; padding: 12px; text-align: center; background: #0f141d; transition: transform 0.2s ease; }
  .hos-bar.is-hidden { transform: translateY(100%); }
</style>
<script>
  let prev = 0;
  const list = document.getElementById('hosList');
  list.onscroll = () => {
    const y = list.scrollTop;
    document.getElementById('hosBar').classList.toggle('is-hidden', y > prev && y > 12);
    prev = y;
  };
</script>`,
  },
  {
    id: '03-badges',
    themeId: '03-bottom-nav-1',
    number: '06',
    globalIndex: 22,
    titleKo: '알림 배지 탭',
    titleEn: 'Badges',
    shortDef: '읽지 않은 알림 수 또는 붉은 점 표시',
    descriptionKo:
      '알림·채팅·장바구니 탭 아이콘 우측 상단에 숫자 배지나 상태 점을 띄워 새로운 소식이 있음을 알리고, 탭을 열면 배지를 해제하는 패턴입니다.',
    uxGuide: [
      '숫자가 99를 넘기면 `99+`로 축약해 배지가 아이콘을 가리지 않도록 합니다.',
      '단순 신규 여부만 알릴 때는 숫자 대신 6~8px 작은 원형 Dot을 사용합니다.',
      '배지가 사라질 때 `scale(0)` 전환을 주면 완료 피드백이 깔끔합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 알림 숫자 배지와 상태 닷(Dot)이 결합되고 클릭 시 읽음 처리되는 하단 탭 바를 구현해줘.',
    reactCode: `import { useState } from 'react';
import { Home, Compass, Bell, User } from 'lucide-react';

export function BadgedBottomNav() {
  const [unread, setUnread] = useState(4);
  const [active, setActive] = useState('bell');

  return (
    <div className="w-full max-w-sm space-y-2">
      <nav className="flex justify-around rounded-2xl border border-slate-800 bg-[#0F141D] py-2.5 text-slate-400">
        <button type="button" onClick={() => setActive('home')} className={active === 'home' ? 'text-[#60A5FA]' : ''}>
          <Home className="h-4 w-4" />
        </button>
        <button type="button" onClick={() => setActive('explore')} className={active === 'explore' ? 'text-[#60A5FA]' : ''}>
          <Compass className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => {
            setActive('bell');
            setUnread(0);
          }}
          className={\`relative \${active === 'bell' ? 'text-[#60A5FA]' : ''}\`}
        >
          <Bell className="h-4 w-4" />
          {unread > 0 && (
            <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-extrabold text-white">
              {unread > 99 ? '99+' : unread}
            </span>
          )}
        </button>
        <button type="button" onClick={() => setActive('user')} className={active === 'user' ? 'text-[#60A5FA]' : ''}>
          <User className="h-4 w-4" />
        </button>
      </nav>
      <button type="button" onClick={() => setUnread((c) => c + 1)} className="text-[11px] font-bold text-[#3182F6]">
        + 알림 추가 테스트 ({unread}건)
      </button>
    </div>
  );
}`,
    htmlCode: `<nav class="bd-nav">
  <button>홈</button>
  <button id="bellBtn" class="bd-bell">알림 <span id="bdCount" class="bd-badge">4</span></button>
  <button>마이</button>
</nav>
<style>
  .bd-nav { display: flex; justify-content: space-around; max-width: 300px; background: #0f141d; padding: 12px; border-radius: 14px; }
  .bd-nav button { border: 0; background: transparent; color: #cbd5e1; position: relative; cursor: pointer; }
  .bd-badge { position: absolute; top: -6px; right: -14px; background: #ef4444; color: #fff; font-size: 10px; padding: 1px 5px; border-radius: 99px; }
  .bd-badge.is-empty { display: none; }
</style>
<script>
  document.getElementById('bellBtn').onclick = () => document.getElementById('bdCount').classList.add('is-empty');
</script>`,
  },
  {
    id: '03-notch',
    themeId: '03-bottom-nav-1',
    number: '07',
    globalIndex: 23,
    titleKo: '노치 컷아웃 독',
    titleEn: 'Notch',
    shortDef: '상단 바가 오목하게 파인 돌출형 액션 독',
    descriptionKo:
      '하단 바 중앙이 오목하게 파인(SVG Curve Notch) 자리 위로 주 액션 버튼이 떠 있는 형태로, 핵심 행동을 가장 강력하게 부각합니다.',
    uxGuide: [
      '노치 곡선과 원형 버튼 사이의 간격(Gap)을 4~6px로 일정하게 유지합니다.',
      'SVG Path로 컷아웃을 그리면 해상도에 관계없이 계단 현상 없이 매끈합니다.',
      '핵심 생성/스캔/결제 등 단일 최우선 액션이 있을 때 적합합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS + SVG Path로 중앙이 곡선으로 파인 노치(Notch) 하단 내비게이션 바와 돌출형 원형 버튼을 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Home, LayoutGrid, Plus, User } from 'lucide-react';

export function NotchBottomNav() {
  const [count, setCount] = useState(0);

  return (
    <div className="relative mx-auto w-full max-w-sm pt-6">
      <button
        type="button"
        onClick={() => setCount((c) => c + 1)}
        aria-label="새 항목 추가"
        className="absolute left-1/2 top-0 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-[#60A5FA] text-[#0B1017] shadow-[0_8px_24px_rgba(96,165,250,0.45)] transition-transform active:scale-95"
      >
        <Plus className="h-5 w-5" />
      </button>
      <div className="relative overflow-hidden rounded-2xl bg-[#0F141D] px-6 py-3.5 text-slate-400">
        <svg viewBox="0 0 360 18" className="pointer-events-none absolute inset-x-0 top-0 h-4 w-full" preserveAspectRatio="none">
          <path d="M0,0 H130 C148,0 155,16 180,16 C205,16 212,0 230,0 H360 V18 H0 Z" fill="#0F141D" />
        </svg>
        <div className="flex items-center justify-between">
          <Home className="h-4 w-4 text-[#60A5FA]" />
          <LayoutGrid className="h-4 w-4 mr-14" />
          <span className="ml-14 text-[11px] font-bold text-slate-300">+{count}</span>
          <User className="h-4 w-4" />
        </div>
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="notch-wrap">
  <button class="notch-fab">+</button>
  <div class="notch-bar"><span>홈</span><span>메뉴</span></div>
</div>
<style>
  .notch-wrap { position: relative; max-width: 320px; padding-top: 22px; }
  .notch-fab { position: absolute; left: 50%; top: 0; transform: translateX(-50%); width: 44px; height: 44px; border-radius: 999px; border: 4px solid #0b1017; background: #60a5fa; font-weight: 900; font-size: 20px; }
  .notch-bar { display: flex; justify-content: space-between; padding: 14px 28px; border-radius: 16px; background: #151d2b; color: #cbd5e1; font-size: 12px; }
</style>`,
  },
  {
    id: '03-dot',
    themeId: '03-bottom-nav-1',
    number: '08',
    globalIndex: 24,
    titleKo: '도트 인디케이터',
    titleEn: 'Dot',
    shortDef: '아이콘 아래 작은 점이 부드럽게 점등',
    descriptionKo:
      '라벨을 생략한 미니멀 아이콘 탭 바 아래쪽에 작은 원형/알약형 도트(Dot)를 두어 현재 위치를 은은하게 알리는 패턴입니다.',
    uxGuide: [
      '아이콘만 있을 때는 `aria-label`과 툴팁을 반드시 제공해 접근성을 지킵니다.',
      '활성 도트가 좌우로 이동하거나 `scale-100`으로 팝인되게 처리하면 세련됩니다.',
      '아이콘 의미가 보편적인(홈·검색·추가·알림·마이) 앱에 적합합니다.',
    ],
    vibePrompt:
      'React + Tailwind CSS로 미니멀 아이콘 하단에 활성 도트(Dot) 인디케이터가 따라다니는 하단 내비게이션을 만들어줘.',
    reactCode: `import { useState } from 'react';
import { Home, Search, PlusCircle, Heart, User } from 'lucide-react';

const ICONS = [Home, Search, PlusCircle, Heart, User];

export function DotIndicatorBottomNav() {
  const [active, setActive] = useState(3);

  return (
    <nav className="relative mx-auto grid w-full max-w-sm grid-cols-5 rounded-2xl border border-slate-800 bg-[#0F141D] py-3">
      {ICONS.map((Icon, i) => (
        <button
          key={i}
          type="button"
          onClick={() => setActive(i)}
          className="flex flex-col items-center gap-1.5"
        >
          <Icon className={\`h-4 w-4 transition-colors \${active === i ? 'text-[#60A5FA]' : 'text-slate-500'}\`} />
          <span
            className={\`h-1.5 rounded-full bg-[#60A5FA] transition-all duration-250 \${
              active === i ? 'w-3 opacity-100' : 'w-1 opacity-0'
            }\`}
          />
        </button>
      ))}
    </nav>
  );
}`,
    htmlCode: `<nav class="dot-nav">
  <button class="dn-btn" data-i="0">⌂<i></i></button>
  <button class="dn-btn" data-i="1">🔍<i></i></button>
  <button class="dn-btn is-active" data-i="2">♥<i></i></button>
  <button class="dn-btn" data-i="3">👤<i></i></button>
</nav>
<style>
  .dot-nav { display: grid; grid-template-columns: repeat(4,1fr); max-width: 300px; background: #0f141d; border-radius: 14px; padding: 10px 0; }
  .dn-btn { border: 0; background: transparent; color: #64748b; display: flex; flex-direction: column; align-items: center; gap: 5px; cursor: pointer; }
  .dn-btn i { width: 10px; height: 4px; border-radius: 99px; background: #60a5fa; opacity: 0; transition: opacity 0.2s; }
  .dn-btn.is-active { color: #60a5fa; }
  .dn-btn.is-active i { opacity: 1; }
</style>
<script>
  document.querySelectorAll('.dn-btn').forEach((b) => {
    b.onclick = () => {
      document.querySelectorAll('.dn-btn').forEach((x) => x.classList.remove('is-active'));
      b.classList.add('is-active');
    };
  });
</script>`,
  },
];
