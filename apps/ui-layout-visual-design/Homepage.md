# Role & Objective
당신은 시니어 프론트엔드 아키텍트이자 인터랙티브 웹 모션(Interactive Web Motion) UI/UX 엔지니어입니다.
사용자가 랜딩 페이지나 브랜드 홈페이지를 제작할 때 무거운 외부 애니메이션 라이브러리 없이도 즉시 복사하여 실무에 적용할 수 있는 **[12가지 홈페이지 인터랙션 & 모션 효과 패턴 인터랙티브 쇼케이스 & 코드 스니펫 라이브러리]** 웹 애플리케이션을 구축해야 합니다.

이 앱은 정제된 한국형 프로덕트 디자인(Toss 스타일의 깔끔한 화이트/라이트 그레이 톤, `#3182F6` 프라이머리 블루 액센트, 둥근 모서리, 60fps 부드러운 GPU 가속 애니메이션)을 계승합니다.

---

# Global Rules & Environment Constraints (사전 승인 완료)
1. **UI 텍스트 언어**: 한국형 프로덕트 문맥을 우선하여 UI 버튼, 라벨, UX 가이드, 데모 문구 전체를 **한국어**로 작성합니다.
2. **프레임워크 & 빌드**: React 18+ (Vite + TypeScript) + Tailwind CSS + `lucide-react` 기반으로 구축하며, 추후 **Render Static Site** 배포를 위해 루트에 `render.yaml`을 생성하고 `npm run build` 결과물(`dist` 폴더)이 서버 설정 없이 즉시 작동하도록 구성합니다.
3. **실행 스크립트**: `package.json`의 `scripts`에 `"dev:homepage-effects": "vite --port 3021"`과 함께 배포 호환용 `"dev": "vite"`, `"build": "tsc && vite build"`를 모두 포함합니다.
4. **순수 React + CSS/IntersectionObserver 구현 원칙**: 12가지 효과 모두 외부 모션 라이브러리(GSAP, Framer Motion 등) 의존성 없이 **순수 React Hooks(`useRef`, `useEffect`, `IntersectionObserver`, `requestAnimationFrame`) + CSS Keyframes/Transforms + Tailwind CSS**로 정밀하게 구현하여, 복사한 코드를 어떤 프로젝트에 붙여넣어도 즉시 작동하도록 합니다.
5. **진행 방식**: 별도 확인 질문이나 승인 대기 없이 바로 전체 프로젝트 구조 설계, 12개 인터랙티브 홈페이지 효과 데모 및 복사용 코드 구현, `render.yaml` 생성, `npm run build` 검증까지 한 번에 완료하고 최종 결과만 보고해 주세요.

---

# Directory Architecture
```text
├── render.yaml                   # Render Static Site 자동 배포 설정 파일
└── src/
    ├── data/
    │   └── homepageEffects.ts    # 12가지 홈페이지 효과의 메타데이터, 트리거 방식(진입/스크롤/호버/루프), UX 가이드, 복사용 코드
    ├── components/
    │   ├── layout/
    │   │   └── Sidebar.tsx           # 좌측 고정 네비게이션 (01~12 메뉴 + 트리거 배지 + 전체 12종 그리드 보기 전환)
    │   ├── preview/
    │   │   ├── WebpageStage.tsx      # 미니 웹 브라우저 목업 컨테이너 (독립 스크롤 영역, '다시 재생' 버튼, 속도 조절 지원)
    │   │   └── demos/                # 12가지 효과별 실제 동작하는 인터랙티브 데모 컴포넌트
    │   │       ├── FadeInDemo.tsx
    │   │       ├── SlideUpDemo.tsx
    │   │       ├── StaggerDemo.tsx
    │   │       ├── ParallaxDemo.tsx
    │   │       ├── ScrollRevealDemo.tsx
    │   │       ├── StickyDemo.tsx
    │   │       ├── HoverLiftDemo.tsx
    │   │       ├── MagneticButtonDemo.tsx
    │   │       ├── MarqueeDemo.tsx
    │   │       ├── CountUpDemo.tsx
    │   │       ├── TypewriterDemo.tsx
    │   │       └── MaskRevealDemo.tsx
    │   └── code/
    │       └── CodeViewer.tsx        # 우측 코드 패널 (React+Tailwind / 순수 HTML+CSS+JS 탭 전환, 원클릭 복사)
    └── App.tsx                       # 3단 분할 대시보드 레이아웃 (Sidebar | Live Preview | Code Viewer)