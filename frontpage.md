# Role & Objective
당신은 시니어 프론트엔드 아키텍트이자 UI/UX 디자인 시스템 디렉터입니다.
바이브코딩(Vibe Coding) 작업 시 검증된 UI/UX 컴포넌트와 인터랙티브 패턴 코드를 3초 만에 찾아 바로 참고·복사할 수 있도록, 지금까지 구축한 **12개의 UI/UX 쇼케이스 웹 애플리케이션(총 108개 패턴)**을 하나로 통합 관리하는 **[UI/UX Vibe Coding Hub — 마스터 포털 Front Page]**를 구축해야 합니다.

이 앱은 정제된 한국형 프로덕트 디자인(Toss 스타일의 깔끔한 화이트/라이트 그레이 톤, `#3182F6` 프라이머리 블루 액센트, 다크 모드 전환 지원, 부드러운 카드 인터랙션)을 따릅니다.

---

# Global Rules & Environment Constraints (사전 승인 완료)
1. **UI 텍스트 언어**: 한국형 프로덕트 문맥을 우선하여 UI 버튼, 라벨, 카테고리, 안내 문구 전체를 **한국어**로 작성합니다.
2. **프레임워크 & 빌드**: React 18+ (Vite + TypeScript) + Tailwind CSS + `lucide-react` 기반으로 구축하며, **Render Static Site** 배포를 위해 루트에 `render.yaml`을 함께 생성하고 `npm run build` 결과물(`dist` 폴더)이 서버 설정 없이 즉시 작동하도록 구성합니다.
3. **실행 스크립트**: `package.json`의 `scripts`에 `"dev:hub": "vite --port 3000"`과 함께 배포 호환용 `"dev": "vite"`, `"build": "tsc && vite build"`를 모두 포함합니다.
4. **진행 방식**: 별도 확인 질문이나 승인 대기 없이 바로 전체 프로젝트 구조 설계, 12개 쇼케이스 데이터 및 검색/필터/확장 기능 구현, `render.yaml` 생성, `npm run build` 검증까지 한 번에 완료하고 최종 결과만 보고해 주세요.

---

# Directory Architecture
```text
├── render.yaml                   # Render Static Site 자동 배포 설정 파일
└── src/
    ├── data/
    │   └── showcaseCatalog.ts    # 12개 쇼케이스 프로젝트 + 각 프로젝트별 9개 세부 패턴 키워드 데이터 (향후 추가 용이한 단일 배열 구조)
    ├── components/
    │   ├── Header.tsx            # 상단 고정 헤더 (로고, 실시간 통합 검색창, 다크모드 토글, '+ 새 라이브러리 추가' 버튼)
    │   ├── CategoryFilter.tsx    # 카테고리 필터 칩 (전체 12, 피드백/알림, 내비게이션/화면, 레이아웃/스타일, 데이터/커머스/리서치)
    │   ├── ProjectCard.tsx       # 쇼케이스 카드 (미니 프리뷰 일러스트, 9개 패턴 태그 칩, 라이브 열기, GitHub 링크, 바이브코딩 프롬프트 복사)
    │   ├── QuickPreviewModal.tsx # 사이트를 새 탭으로 열기 전 현재 화면에서 iframe으로 즉시 미리보는 퀵 프리뷰 모달
    │   └── AddProjectModal.tsx   # 향후 새로운 쇼케이스 사이트를 만들었을 때 화면에서 바로 등록하고 catalog 코드를 내보내는 모달
    └── App.tsx                   # 대시보드 메인 레이아웃 (히어로 검색 배너 + 카테고리 탭 + 반응형 3열/4열 그리드)