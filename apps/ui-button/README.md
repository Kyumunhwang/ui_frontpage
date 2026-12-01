# 9가지 UI/UX 버튼 상태 쇼케이스 & 코드 스니펫 라이브러리

웹/앱 개발 시 버튼의 모든 생애주기 상태(기본, 호버, 눌림, 포커스, 비활성, 로딩, 성공, 오류, 선택됨)를 직접 조작·검증하고, 접근성(ARIA/키보드)과 마이크로 인터랙션이 포함된 코드를 즉시 복사할 수 있는 React + TypeScript + Tailwind CSS 대시보드입니다.

## 주요 기능

- **전체 한눈에 보기 (3×3 그리드)**: 9가지 버튼 상태를 한 화면에서 비교하고 선택
- **인터랙티브 프리뷰 스테이지**: 각 상태별 실제 클릭/호버/키보드(`Tab`)/이메일 유효성/로딩/재시도 시뮬레이션 및 실시간 상태 이벤트 로그
- **CSS 토큰 & 접근성(A11y) 가이드**: 클릭 복사 가능한 디자인 토큰과 Do/Don't, ARIA/명도 대비 명세
- **코드 스니펫 뷰어**: `React + Tailwind` 및 `HTML + CSS + JS` 탭 전환 및 원클릭 복사 (외부 UI 라이브러리 미사용)

## 로컬 실행

```bash
npm install
npm run dev:button-states
```

브라우저에서 `http://localhost:3020`으로 접속합니다.

## 프로덕션 빌드

```bash
npm run build
```

`dist/` 폴더에 정적 파일이 생성됩니다.

## Render Static Site 배포 설정

- **Build Command**: `npm install && npm run build`
- **Publish Directory**: `dist`
- 포함된 `render.yaml` Blueprint로도 바로 배포할 수 있습니다.
