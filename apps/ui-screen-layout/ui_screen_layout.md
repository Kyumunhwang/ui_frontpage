# Role & Objective
당신은 시니어 프론트엔드 아키텍트이자 화면 구조·컴포넌트 아키텍처(Screen Layout & UI Structure) 전문 엔지니어입니다.
사용자가 웹/앱 개발 시 화면 영역을 명확한 디자인 용어로 구획하고, 실무에서 즉시 복사하여 적용할 수 있는 **[화면 구성 용어 12가지(Screen Layout) 인터랙티브 쇼케이스 & 코드 스니펫 라이브러리]** 웹 애플리케이션을 구축해야 합니다.

이 앱은 첨부된 레퍼런스 이미지(메인 타이틀 `화면 구성 용어 12가지`, 정제된 화이트 카드, `#3182F6` 프라이머리 블루 액센트, 둥근 모서리, 직관적인 한 줄 용도 정의)의 디자인과 12가지 시나리오를 계승합니다.

---

# Global Rules & Environment Constraints (사전 승인 완료)
1. **이미지 참조 규칙**: 로컬 경로의 별도 이미지 파일을 찾지 말고, 아래 명시된 레퍼런스 스펙과 스타일 가이드(`#3182F6` 블루 액센트, `#F2F4F6` 배경, 화이트 카드 UI)만으로 즉시 구현을 진행합니다.
2. **UI 텍스트 언어**: 한국형 프로덕트 문맥을 우선하여 UI 버튼, 라벨, QA/UX 가이드, 데모 문구 전체를 **한국어**로 작성합니다.
3. **프레임워크 & 빌드**: React 18+ (Vite + TypeScript) + Tailwind CSS + `lucide-react` 기반으로 구축하며, 추후 **Render Static Site** 배포를 위해 루트에 `render.yaml`을 생성하고 `npm run build` 결과물(`dist` 폴더)이 서버 설정 없이 즉시 작동하도록 구성합니다.
4. **실행 스크립트**: `package.json`의 `scripts`에 `"dev:screen-layout-12": "vite --port 3028"`과 함께 배포 호환용 `"dev": "vite"`, `"build": "tsc && vite build"`를 모두 포함합니다.
5. **순수 React + Tailwind 구현 원칙**: 12가지 화면 구성 컴포넌트 모두 외부 UI 라이브러리 의존성 없이 **순수 React Hooks + CSS Grid/Flexbox/Sticky/Z-index + Tailwind CSS**로 정밀하게 구현하여, 복사한 코드를 어떤 프로젝트에 붙여넣어도 즉시 작동하도록 합니다.
6. **진행 방식**: 별도 확인 질문이나 승인 대기 없이 바로 전체 프로젝트 구조 설계, 12개 인터랙티브 화면 구성 데모 및 복사용 코드 구현, `render.yaml` 생성, `npm run build` 검증까지 한 번에 완료하고 최종 결과만 보고해 주세요.

---

# Directory Architecture
```text
├── render.yaml                   # Render Static Site 자동 배포 설정 파일
└── src/
    ├── data/
    │   └── screenLayout12Patterns.ts # 12가지 화면 구성 용어의 메타데이터, 한 줄 정의, 버그 리포트/QA 포인트, 복사용 코드 스니펫
    ├── components/
    │   ├── layout/
    │   │   └── Sidebar.tsx           # 좌측 고정 네비게이션 (01~12 메뉴 전체 목록 + 한 줄 정의 배지 + 전체 12종 그리드 보기 전환)
    │   ├── preview/
    │   │   ├── DeviceFrame.tsx       # 실제 모바일/웹 화면을 모사하는 인터랙티브 프리뷰 컨테이너 (독립 스크롤 영역 포함)
    │   │   └── demos/                # 12가지 패턴별 실제 접기/펼치기·스크롤 고정·딤드·오버레이·풀스크린이 작동하는 컴포넌트
    │   │       ├── CardLayoutDemo.tsx
    │   │       ├── ListLayoutDemo.tsx
    │   │       ├── GridViewDemo.tsx
    │   │       ├── AccordionDemo.tsx
    │   │       ├── DividerDemo.tsx
    │   │       ├── SectionHeaderDemo.tsx
    │   │       ├── StickyHeaderDemo.tsx
    │   │       ├── DimDemo.tsx
    │   │       ├── OverlayDemo.tsx
    │   │       ├── FullscreenDemo.tsx
    │   │       ├── SplashDemo.tsx
    │   │       └── OnboardingDemo.tsx
    │   └── code/
    │       └── CodeViewer.tsx        # 우측 코드 패널 (React+Tailwind / 순수 HTML+CSS+JS 탭 전환, 원클릭 복사)
    └── App.tsx                       # 3단 분할 대시보드 레이아웃 (Sidebar | Live Preview | Code Viewer)