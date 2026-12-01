# 디자인 QA 내비게이션 용어 12가지 (Navigation & Routing UX)

웹·모바일 프로덕트 개발 시 화면 이동, 계층 탐색, 스크롤 및 뒤로 가기 상태 보존(State Restoration)까지 바로 테스트·복사할 수 있는 **내비게이션 패턴 12종 인터랙티브 쇼케이스 & 코드 스니펫 라이브러리**입니다.

## 수록 패턴 12가지

| 번호 | 용어 (한글) | 영문명 | 한 줄 용도 정의 |
| --- | --- | --- | --- |
| 01 | 앱바 | App Bar | 맨 위 제목 줄 |
| 02 | 탭 바 | Tab Bar | 하단 주요 메뉴 |
| 03 | 탭 | Tabs | 같은 화면 안 전환 |
| 04 | 햄버거 메뉴 | Hamburger Menu | 줄 세 개 아이콘 |
| 05 | 사이드 드로어 | Side Drawer | 옆에서 나오는 메뉴 |
| 06 | 브레드크럼 | Breadcrumb | 현재 위치 경로 |
| 07 | 페이지네이션 | Pagination | 페이지 번호 |
| 08 | 무한 스크롤 | Infinite Scroll | 내리면 계속 |
| 09 | 뒤로 가기 | Back | 이전 화면 |
| 10 | 플로팅 버튼 | FAB | 떠 있는 버튼 |
| 11 | 캐러셀 | Carousel | 옆으로 넘기기 |
| 12 | 맨 위로 | Scroll to Top | 한 번에 올라가기 |

## 기술 스택 및 특징

- **React 18 + TypeScript + Vite + Tailwind CSS + `lucide-react`**
- 외부 라우팅·UI 라이브러리 의존성 없이 **순수 React Hooks + CSS Transitions/Scroll**로 구현된 복사용 코드 제공 (`React + Tailwind` / `순수 HTML + CSS + JS` 탭 전환 및 원클릭 복사)
- 각 패턴별 **언제 사용하나요?**, **디자인 QA 체크리스트**, **접근성(ARIA)·키보드 규격** 제공
- **전체 12종 그리드 보기**와 **개별 상세 보기** 즉시 전환 지원

## 실행 및 빌드

```bash
npm install
npm run dev:navigation-12   # http://localhost:3027
npm run build               # dist/ 정적 빌드 생성
```

## 배포 및 포털 연동

- **Render Static Site**: 루트의 [`render.yaml`](./render.yaml)로 `dist/` 정적 사이트 자동 배포
- **`ui_frontpage` 연동**: [`FRONTPAGE_INTEGRATION.md`](./FRONTPAGE_INTEGRATION.md) 참고
