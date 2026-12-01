# 화면 구성 용어 12가지 (Screen Layout & UI Structure)

웹/앱 화면 설계 및 QA 실무에서 사용하는 핵심 화면 구성 용어 12가지를 인터랙티브 프리뷰와 복사용 코드 스니펫으로 정리한 쇼케이스 라이브러리입니다.

## 수록 패턴 12종

| 번호 | 용어 (한글) | 영문명 | 한 줄 정의 | 분류 |
| --- | --- | --- | --- | --- |
| 01 | 카드 | Card | 묶음 상자 | 구조 · 배치 |
| 02 | 리스트 | List | 세로 목록 | 구조 · 배치 |
| 03 | 그리드 뷰 | Grid View | 바둑판 배치 | 구조 · 배치 |
| 04 | 아코디언 | Accordion | 접기 · 펼치기 | 구조 · 배치 |
| 05 | 디바이더 | Divider | 구분선 | 구획 · 탐색 |
| 06 | 섹션 헤더 | Section Header | 묶음 제목 | 구획 · 탐색 |
| 07 | 스티키 헤더 | Sticky Header | 붙어 있는 제목 | 구획 · 탐색 |
| 08 | 딤 | Dim | 어둡게 덮기 | 계층 · 전환 |
| 09 | 오버레이 | Overlay | 위에 겹친 층 | 계층 · 전환 |
| 10 | 풀스크린 | Fullscreen | 전체 화면 | 계층 · 전환 |
| 11 | 스플래시 | Splash | 앱 첫 화면 | 계층 · 전환 |
| 12 | 온보딩 | Onboarding | 처음 안내 | 계층 · 전환 |

## 실행 및 빌드

```bash
# 의존성 설치
npm install

# 개발 서버 실행 (포트 3028)
npm run dev:screen-layout-12

# 타입 체크 및 프로덕션 빌드
npm run build
```

## 배포 및 Frontpage 연동

- 루트의 [`render.yaml`](./render.yaml)을 통해 Render Static Site(`./dist`)로 바로 배포할 수 있습니다.
- `ui_frontpage` 포털 추가 가이드는 [`FRONTPAGE_INTEGRATION.md`](./FRONTPAGE_INTEGRATION.md)를 참고하세요.
