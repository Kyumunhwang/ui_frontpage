# `ui_frontpage` 포털 연동 가이드

이 프로젝트는 [`https://github.com/Kyumunhwang/ui_frontpage.git`](https://github.com/Kyumunhwang/ui_frontpage.git) 의 `apps/` 서브앱 구조 및 통합 빌드 규격(`npx vite build --base=/apps/ui-138/ --outDir ...`)과 바로 호환되도록 구성되어 있습니다.
또한 포털(`http://localhost:3001/`)과 동일한 Toss 스타일 팔레트(`#F2F4F6` 배경, `#FFFFFF` 카드, `#3182F6` 블루 액센트, 다크 모드 전환 지원, Pretendard Variable 폰트)를 따릅니다.

## 1. 서브앱 폴더 복사 (`ui_frontpage/apps/ui-138/`)

`ui_frontpage` 저장소의 `apps/ui-138/` 경로에 아래 파일·폴더를 복사합니다 (`node_modules`, `dist` 제외).

- `package.json`
- `tsconfig.json`
- `vite.config.ts` (`writeBundle` 훅이 `pics/` 폴더를 빌드 출력 `pics/`로 자동 복사합니다)
- `render.yaml`
- `index.html`
- `pics/` (18개 테마 레퍼런스 이미지)
- `src/`

## 2. `src/data/showcaseCatalog.ts` 추가용 스니펫

`ui_frontpage/src/data/showcaseCatalog.ts`의 `SHOWCASE_CATALOG` 배열에 아래 객체를 추가하세요.

```ts
  {
    id: 'ui-138',
    title: 'UI/UX 모션 & 인터랙션 138',
    subtitle: '18 Themes · 138 Motion & UI Patterns',
    description:
      '모바일 내비게이션, 스크롤, 하단 독, 차트, 삭제, 입력 필드, 로딩, 알림, 온보딩, 팝업, 팝오버, 진행 단계, 당겨서 새로고침, 사이드 내비, 슬라이더, 타이핑까지 18개 테마 · 총 138개 패턴의 인터랙티브 라이브 데모·pics 시안 비교·바이브코딩 프롬프트를 제공합니다.',
    category: '모션 & 모바일',
    liveUrl: '/apps/ui-138/',
    externalUrl: 'https://ui-motion-interaction-hub.onrender.com',
    githubUrl: 'https://github.com/Kyumunhwang/ui_138',
    patterns: [
      '모바일·하단·사이드 내비 (32종)',
      '스크롤 애니메이션 (16종)',
      '차트·슬라이더 UI (14종)',
      '삭제·당겨서 새로고침 (14종)',
      '입력 필드·진행 단계 (16종)',
      '로딩·타이핑 애니메이션 (14종)',
      '알림·팝업·팝오버 (24종)',
      '온보딩 UX 디자인 (8종)',
    ],
    keywords: [
      'motion',
      'interaction',
      'mobile navigation',
      'scroll animation',
      'bottom navigation',
      'chart',
      'delete animation',
      'input field',
      'loading',
      'notification',
      'vibe coding',
      '모션',
      '인터랙션',
      '138',
    ],
    previewTheme: 'layout',
    accentColor: '#3182F6',
    vibePrompt:
      'React + TypeScript + Tailwind CSS로 Toss 스타일(#3182F6 블루 액센트, #F2F4F6 배경, 다크모드 지원)의 18개 UI/UX 모션·인터랙션 테마(138개 패턴 전체 라이브 데모 + pics 시안 비교 + 코드/프롬프트 복사기) 마스터 라이브러리를 구현해줘.',
  },
```

> 참고: `previewTheme` 타입은 `ui_frontpage/src/data/showcaseCatalog.ts`의 유니온 타입에 맞춰 `'layout'` 또는 `'menu-button'` 중 하나를 사용하세요. `githubUrl`과 `externalUrl`은 실제 업로드/배포 주소에 맞게 조정하세요.

## 3. `ui_frontpage` 통합 빌드 검증

```bash
node scripts/build-all.mjs
```
