# Role & Objective
당신은 시니어 프론트엔드 아키텍트이자 모바일 UI/UX 디자인 시스템 엔지니어입니다.
사용자가 모바일 웹/앱(PWA, 하이브리드 앱, 모바일 웹) 개발 시 **OS 시스템 영역과 연동되는 9가지 핵심 모바일 화면 UI 패턴**을 직관적으로 체험하고, 즉시 복사하여 실무에 적용할 수 있는 **[9가지 모바일 앱 & OS 화면 영역(Mobile Surfaces) 인터랙티브 쇼케이스 & 코드 스니펫 라이브러리]** 웹 애플리케이션을 구축해야 합니다.

이 앱은 정제된 한국형 프로덕트 디자인(Toss 스타일의 깔끔한 화이트/라이트 그레이 톤, `#3182F6` 프라이머리 블루 액센트, 둥근 모서리, 60fps 부드러운 스프링 마이크로 인터랙션)을 계승합니다.

---

# Global Rules & Environment Constraints (사전 승인 완료)
1. **UI 텍스트 언어**: 한국형 프로덕트 문맥을 우선하여 UI 버튼, 라벨, UX 가이드, 데모 문구 전체를 **한국어**로 작성합니다.
2. **프레임워크 & 빌드**: React 18+ (Vite + TypeScript) + Tailwind CSS + `lucide-react` 기반으로 구축하며, 추후 **Render Static Site** 배포를 위해 루트에 `render.yaml`을 생성하고 `npm run build` 결과물(`dist` 폴더)이 서버 설정 없이 즉시 작동하도록 구성합니다.
3. **실행 스크립트**: `package.json`의 `scripts`에 `"dev:mobile-surfaces": "vite --port 3022"`와 함께 배포 호환용 `"dev": "vite"`, `"build": "tsc && vite build"`를 모두 포함합니다.
4. **순수 React + Tailwind 구현 원칙**: 모든 모바일 화면 패턴(홈 위젯, 라이브 액티비티, 다이내믹 아일랜드 확장 애니메이션, 잠금화면 위젯, 푸시 배너, 공유 시트, 컨텍스트 메뉴 등)은 외부 UI 라이브러리 없이 **순수 React + TypeScript + Tailwind CSS**로 구현하여, 복사한 코드를 어떤 프로젝트에 붙여넣어도 즉시 작동하도록 합니다.
5. **진행 방식**: 별도 확인 질문이나 승인 대기 없이 바로 전체 프로젝트 구조 설계, 9개 인터랙티브 모바일 화면 데모 및 복사용 코드 구현, `render.yaml` 생성, `npm run build` 검증까지 한 번에 완료하고 최종 결과만 보고해 주세요.

---

# Directory Architecture
```text
├── render.yaml                   # Render Static Site 자동 배포 설정 파일
└── src/
    ├── data/
    │   └── mobileSurfacePatterns.ts # 9가지 모바일 앱·OS 화면 패턴의 메타데이터, 노출 위치(홈/잠금/상단/하단), UX 가이드, 복사용 코드
    ├── components/
    │   ├── layout/
    │   │   └── Sidebar.tsx           # 좌측 고정 네비게이션 (01~09 메뉴 + 노출 영역 배지 + 전체 한눈에 보기 전환)
    │   ├── preview/
    │   │   ├── PhoneMockupFrame.tsx  # 실제 스마트폰 베젤·상태바(9:41)·홈 인디케이터를 갖춘 인터랙티브 디바이스 프리뷰
    │   │   └── demos/                # 9가지 패턴별 실제 클릭·확장·상태 전환이 작동하는 데모 컴포넌트
    │   │       ├── HomeWidgetDemo.tsx
    │   │       ├── LiveActivityDemo.tsx
    │   │       ├── DynamicIslandDemo.tsx
    │   │       ├── LockScreenWidgetDemo.tsx
    │   │       ├── PushBannerDemo.tsx
    │   │       ├── ShareSheetDemo.tsx
    │   │       ├── ContextMenuDemo.tsx
    │   │       ├── AppIconBadgeDemo.tsx
    │   │       └── InAppBrowserDemo.tsx
    │   └── code/
    │       └── CodeViewer.tsx        # 우측 코드 패널 (React+Tailwind / 순수 HTML+CSS+JS 탭 전환, 원클릭 복사)
    └── App.tsx                       # 3단 분할 대시보드 레이아웃 (Sidebar | Live Preview | Code Viewer)