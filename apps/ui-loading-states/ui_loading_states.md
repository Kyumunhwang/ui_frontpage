# Role & Objective
당신은 시니어 프론트엔드 아키텍트이자 비동기 상태·로딩 UX(Loading States & QA Edge Cases) 전문 엔지니어입니다.
사용자가 웹/앱 개발 시 느린 네트워크 환경과 예외(실패, 연타, 타임아웃, 취소, 롤백) 상황에서도 결함 없이 작동하는 12가지 로딩 UI 컴포넌트를 즉시 복사·적용할 수 있는 **[로딩 표시 12가지, QA는 이걸 봐요(Loading States & QA Checks) 인터랙티브 쇼케이스 & 코드 스니펫 라이브러리]** 웹 애플리케이션을 구축해야 합니다.

이 앱은 첨부된 레퍼런스 이미지(메인 타이틀 `로딩 표시 12가지, QA는 이걸 봐요`, 정제된 화이트 카드, `#3182F6` 프라이머리 블루 액센트, 둥근 모서리, 각 카드 하단의 핵심 QA 체크 질문)의 디자인과 12가지 시나리오를 계승합니다.

---

# Global Rules & Environment Constraints (사전 승인 완료)
1. **이미지 참조 규칙**: 로컬 경로의 별도 이미지 파일을 찾지 말고, 아래 명시된 레퍼런스 스펙과 스타일 가이드(`#3182F6` 블루 액센트, `#F2F4F6` 배경, 화이트 카드 UI, 오류 경고 `#F04452`)만으로 즉시 구현을 진행합니다.
2. **UI 텍스트 언어**: 한국형 프로덕트 문맥을 우선하여 UI 버튼, 라벨, QA 검증 포인트, 데모 문구 전체를 **한국어**로 작성합니다.
3. **프레임워크 & 빌드**: React 18+ (Vite + TypeScript) + Tailwind CSS + `lucide-react` 기반으로 구축하며, 추후 **Render Static Site** 배포를 위해 루트에 `render.yaml`을 생성하고 `npm run build` 결과물(`dist` 폴더)이 서버 설정 없이 즉시 작동하도록 구성합니다.
4. **실행 스크립트**: `package.json`의 `scripts`에 `"dev:loading-qa-12": "vite --port 3031"`과 함께 배포 호환용 `"dev": "vite"`, `"build": "tsc && vite build"`를 모두 포함합니다.
5. **순수 React + Tailwind 구현 원칙**: 12가지 로딩 컴포넌트 모두 외부 UI 라이브러리 의존성 없이 **순수 React Hooks(`useState`, `useEffect`, `useRef`, `AbortController` 패턴) + CSS Animations + Tailwind CSS**로 정밀하게 구현하여 복사 즉시 어떤 프로젝트에서도 작동하도록 합니다.
6. **진행 방식**: 별도 확인 질문이나 승인 대기 없이 바로 전체 프로젝트 구조 설계, 12개 인터랙티브 로딩 & QA 예외 시뮬레이션 데모 및 복사용 코드 구현, `render.yaml` 생성, `npm run build` 검증까지 한 번에 완료하고 최종 결과만 보고해 주세요.

---

# Directory Architecture
```text
├── render.yaml                   # Render Static Site 자동 배포 설정 파일
└── src/
    ├── data/
    │   └── loadingStates12Patterns.ts # 12가지 로딩 표시 패턴의 메타데이터, QA 핵심 질문, 예외 처리 코드 스니펫
    ├── components/
    │   ├── layout/
    │   │   └── Sidebar.tsx           # 좌측 고정 네비게이션 (01~12 메뉴 전체 목록 + QA 질문 배지 + 전체 12종 그리드 보기 전환)
    │   ├── preview/
    │   │   ├── QaSimulatorFrame.tsx  # 모바일 목업 + 상단 네트워크 속도(Fast / Slow 3G) & 실패 주입(Force Error) 컨트롤 바
    │   │   └── demos/                # 12가지 로딩 패턴별 실제 비동기 지연·중복 방지·롤백·취소가 작동하는 데모 컴포넌트
    │   │       ├── SpinnerDemo.tsx
    │   │       ├── SkeletonDemo.tsx
    │   │       ├── ProgressBarDemo.tsx
    │   │       ├── IndeterminateBarDemo.tsx
    │   │       ├── PullToRefreshDemo.tsx
    │   │       ├── InfiniteScrollDemo.tsx
    │   │       ├── ButtonLoadingDemo.tsx
    │   │       ├── SplashScreenDemo.tsx
    │   │       ├── UploadProgressDemo.tsx
    │   │       ├── TypingIndicatorDemo.tsx
    │   │       ├── ProgressiveImageDemo.tsx
    │   │       └── OptimisticUiDemo.tsx
    │   └── code/
    │       └── CodeViewer.tsx        # 우측 코드 패널 (React+Tailwind / 순수 HTML+CSS+JS 탭 전환, 원클릭 복사)
    └── App.tsx                       # 3단 분할 대시보드 레이아웃 (Sidebar | Live Preview | Code Viewer)